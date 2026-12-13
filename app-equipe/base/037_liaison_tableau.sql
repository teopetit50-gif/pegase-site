-- ══════════════════════════════════════════════════════════════════════
-- APP ÉQUIPE OMEGA — la liaison avec le tableau des associés (10/12/2026)
--
-- Demande de Teo : « Connecte mon dashboard de l'app Omega au CRM du
-- tableau des associés. Si le tableau des associés n'est pas à jour,
-- mets-le à jour. »
--
-- Avant ce fichier, la base de l'app était une copie du tableau faite le
-- 02/12 (002_import.sql) : rien ne passait plus de l'un à l'autre.
-- Désormais, dans la base elle-même, chaque écriture d'un côté est
-- recopiée de l'autre, dans les deux sens et sur-le-champ :
--
--   equipe_clients      ⇄  prospects      (lien : equipe_clients.origine_id = prospects.id)
--   equipe_rendez_vous  ⇄  rendez_vous    (lien : equipe_rendez_vous.origine_id = rendez_vous.id)
--
-- Ni l'app ni le tableau n'ont changé de code : ils lisent et écrivent
-- leurs tables comme avant. Le tableau voit les changements de l'app
-- aussitôt (il relit la base en temps réel) ; l'app les voit à sa
-- prochaine lecture (menu « Actualiser » ou réouverture).
--
-- Règles :
-- • Une fiche ou un rendez-vous créé d'un côté est créé de l'autre.
-- • Une modification est recopiée champ par champ, seulement si quelque
--   chose diffère : pas de boucle. Les normalisations du tableau (prénom
--   « Timothée », étape en minuscules, couleur verte en r1/r2/r3)
--   reviennent dans l'app au tour suivant, puis tout s'arrête.
-- • Fiche mise à la corbeille dans l'app : la fiche du tableau reste
--   telle quelle (l'effacer là-bas effacerait aussi ses propositions et
--   documents). Restaurée dans l'app, elle reprend sa place.
-- • Fiche effacée dans le tableau : elle part dans la corbeille de l'app
--   (rien n'est effacé pour de bon).
-- • Rendez-vous mis à la corbeille dans l'app : il est marqué annulé dans
--   le tableau. Rendez-vous effacé dans le tableau : corbeille de l'app.
-- • Google Agenda : un identifiant d'événement passe d'un côté à l'autre
--   seulement quand il vient d'être créé et que le compte Google est
--   celui de l'associé dans le tableau (table comptes_google) : les deux
--   outils parlent alors du même événement, sans doublon. Les anciens
--   identifiants ne sont pas recopiés.
-- • Une recopie refusée (contrainte du tableau, par exemple) n'empêche
--   jamais l'écriture d'origine : elle est notée dans
--   equipe_liaison_journal, et l'écriture d'origine passe.
--
-- Fiches et rendez-vous écartés le 02/12 (fiche « TEST Claude », fiche
-- « DOUBLON », leur rendez-vous de test) et la fiche d'essai de l'app
-- ne sont pas reliés : ils restent chacun de leur côté.
--
-- Remise à jour faite le 10/12 avant la pose (par execute_sql, détail dans
-- docs/app-equipe/README.md) ; sauvegarde des quatre tables dans le schéma
-- `sauvegardes` (*_20261210), hors de l'API.
--
-- Pour débrancher : drop trigger des six déclencheurs « liaison_* » plus
-- bas. Les données restent où elles sont.
--
-- Posé par execute_sql (connecteur Supabase), sans ligne dans
-- schema_migrations, comme les autres fichiers de ce dossier.
-- Aucun nom de client dans ce fichier.
-- ══════════════════════════════════════════════════════════════════════

begin;

-- ——— le journal des recopies refusées ———
create table if not exists public.equipe_liaison_journal (
  id bigint generated always as identity primary key,
  quand timestamptz not null default now(),
  sens text not null,
  ligne uuid,
  erreur text
);
comment on table public.equipe_liaison_journal is 'App équipe Omega : recopies vers ou depuis le tableau des associés qui ont échoué. L''écriture d''origine, elle, est passée.';
alter table public.equipe_liaison_journal enable row level security;
drop policy if exists "equipe_liaison_journal : lecture équipe" on public.equipe_liaison_journal;
create policy "equipe_liaison_journal : lecture équipe" on public.equipe_liaison_journal
  for select to authenticated using ((select public.equipe_voit_tout()));
revoke all on public.equipe_liaison_journal from anon;
revoke insert, update, delete on public.equipe_liaison_journal from authenticated;

-- ══════════════════════ FICHES ══════════════════════

-- Une fiche créée dans l'app reçoit tout de suite l'identifiant de sa ligne du tableau.
create or replace function public.liaison_clients_avant()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.origine_id is null then new.origine_id := gen_random_uuid(); end if;
  return new;
end $$;

-- app → tableau
create or replace function public.liaison_clients_vers_tableau()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_etape text := case when lower(trim(new.etape)) in ('nouveau','appel1','appel2','appel3','r1','r2','r3','complique','signe','perdu','rc1','rc2','rc4','rc6') then lower(trim(new.etape)) end;
  v_couleur text := case when new.couleur in ('vert','jaune','orange','rouge','bleu','violet') then new.couleur end;
  v_voie text := case when new.voie in ('produit','deployee') then new.voie end;
begin
  if pg_trigger_depth() > 6 or new.origine_id is null or new.supprime_le is not null then return null; end if;
  begin
    update public.prospects p set
      nom = new.nom, contact = new.contact, secteur = new.secteur, territoire = new.territoire, email = new.email,
      telephone = new.telephone, source = new.source, statut = new.statut, etape = coalesce(v_etape, p.etape),
      prochaine_action = new.prochaine_action, prochaine_action_le = new.prochaine_action_le, notes = new.notes,
      proprietaire = new.suivi_par, voie = v_voie, probleme = new.probleme, probleme_chiffre = new.probleme_chiffre,
      priorites_dirigeant = new.priorites_dirigeant, porteur = new.porteur, proposition = new.proposition, couleur = v_couleur
    where p.id = new.origine_id
      and (p.nom, p.contact, p.secteur, p.territoire, p.email, p.telephone, p.source, p.statut, p.etape, p.prochaine_action,
           p.prochaine_action_le, p.notes, p.proprietaire, p.voie, p.probleme, p.probleme_chiffre, p.priorites_dirigeant,
           p.porteur, p.proposition::text, p.couleur)
      is distinct from
          (new.nom, new.contact, new.secteur, new.territoire, new.email, new.telephone, new.source, new.statut, coalesce(v_etape, p.etape), new.prochaine_action,
           new.prochaine_action_le, new.notes, new.suivi_par, v_voie, new.probleme, new.probleme_chiffre, new.priorites_dirigeant,
           new.porteur, new.proposition::text, v_couleur);
    if not found and not exists (select 1 from public.prospects where id = new.origine_id) then
      insert into public.prospects (id, cree_le, nom, contact, secteur, territoire, email, telephone, source, statut, etape,
        prochaine_action, prochaine_action_le, notes, proprietaire, voie, probleme, probleme_chiffre, priorites_dirigeant, porteur, proposition, couleur)
      values (new.origine_id, new.cree_le, new.nom, new.contact, new.secteur, new.territoire, new.email, new.telephone, new.source, new.statut, coalesce(v_etape, 'nouveau'),
        new.prochaine_action, new.prochaine_action_le, new.notes, new.suivi_par, v_voie, new.probleme, new.probleme_chiffre, new.priorites_dirigeant, new.porteur, new.proposition, v_couleur);
    end if;
  exception when others then
    insert into public.equipe_liaison_journal (sens, ligne, erreur) values ('app → tableau (fiche)', new.id, sqlerrm);
  end;
  return null;
end $$;

-- tableau → app
create or replace function public.liaison_prospects_vers_app()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if pg_trigger_depth() > 6 then return null; end if;
  begin
    if tg_op = 'DELETE' then
      update public.equipe_clients set supprime_le = now() where origine_id = old.id and supprime_le is null;
      return null;
    end if;
    update public.equipe_clients c set
      nom = trim(new.nom), contact = nullif(trim(new.contact), ''), secteur = nullif(trim(new.secteur), ''), territoire = nullif(trim(new.territoire), ''),
      email = nullif(trim(new.email), ''), telephone = nullif(trim(new.telephone), ''), source = nullif(trim(new.source), ''), statut = new.statut,
      etape = nullif(trim(new.etape), ''), prochaine_action = nullif(trim(new.prochaine_action), ''), prochaine_action_le = new.prochaine_action_le,
      notes = nullif(trim(new.notes), ''), suivi_par = nullif(trim(new.proprietaire), ''), voie = new.voie, probleme = nullif(trim(new.probleme), ''),
      probleme_chiffre = nullif(trim(new.probleme_chiffre), ''), priorites_dirigeant = nullif(trim(new.priorites_dirigeant), ''),
      porteur = nullif(trim(new.porteur), ''), proposition = new.proposition, couleur = new.couleur
    where c.origine_id = new.id and c.supprime_le is null
      and (c.nom, c.contact, c.secteur, c.territoire, c.email, c.telephone, c.source, c.statut, c.etape, c.prochaine_action,
           c.prochaine_action_le, c.notes, c.suivi_par, c.voie, c.probleme, c.probleme_chiffre, c.priorites_dirigeant,
           c.porteur, c.proposition::text, c.couleur)
      is distinct from
          (trim(new.nom), nullif(trim(new.contact), ''), nullif(trim(new.secteur), ''), nullif(trim(new.territoire), ''), nullif(trim(new.email), ''),
           nullif(trim(new.telephone), ''), nullif(trim(new.source), ''), new.statut, nullif(trim(new.etape), ''), nullif(trim(new.prochaine_action), ''),
           new.prochaine_action_le, nullif(trim(new.notes), ''), nullif(trim(new.proprietaire), ''), new.voie, nullif(trim(new.probleme), ''),
           nullif(trim(new.probleme_chiffre), ''), nullif(trim(new.priorites_dirigeant), ''), nullif(trim(new.porteur), ''), new.proposition::text, new.couleur);
    if not found and tg_op = 'INSERT' and not exists (select 1 from public.equipe_clients where origine_id = new.id) then
      insert into public.equipe_clients (origine_id, nom, contact, secteur, territoire, email, telephone, source, statut, etape,
        prochaine_action, prochaine_action_le, notes, suivi_par, voie, probleme, probleme_chiffre, priorites_dirigeant, porteur, proposition, couleur, cree_le)
      values (new.id, trim(new.nom), nullif(trim(new.contact), ''), nullif(trim(new.secteur), ''), nullif(trim(new.territoire), ''), nullif(trim(new.email), ''),
        nullif(trim(new.telephone), ''), nullif(trim(new.source), ''), new.statut, nullif(trim(new.etape), ''), nullif(trim(new.prochaine_action), ''),
        new.prochaine_action_le, nullif(trim(new.notes), ''), nullif(trim(new.proprietaire), ''), new.voie, nullif(trim(new.probleme), ''),
        nullif(trim(new.probleme_chiffre), ''), nullif(trim(new.priorites_dirigeant), ''), nullif(trim(new.porteur), ''), new.proposition, new.couleur, new.cree_le);
    end if;
  exception when others then
    insert into public.equipe_liaison_journal (sens, ligne, erreur) values ('tableau → app (fiche)', coalesce(new.id, old.id), sqlerrm);
  end;
  return null;
end $$;

-- ══════════════════════ RENDEZ-VOUS ══════════════════════

create or replace function public.liaison_rdv_avant()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.origine_id is null then new.origine_id := gen_random_uuid(); end if;
  return new;
end $$;

-- app → tableau
create or replace function public.liaison_rdv_vers_tableau()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_pid uuid;
  v_associe text := coalesce(new.associe, 'Teo');
  v_compte text;
  v_gid text;
begin
  if pg_trigger_depth() > 6 or new.origine_id is null then return null; end if;
  begin
    if new.supprime_le is not null then
      update public.rendez_vous set annule_le = new.supprime_le where id = new.origine_id and annule_le is null;
      return null;
    end if;
    select c.origine_id into v_pid from public.equipe_clients c where c.id = new.client_id;
    select g.email into v_compte from public.comptes_google g where g.associe = v_associe;
    -- un événement Google que l'app vient de créer, dans le compte de l'associé tel que le tableau le connaît
    if new.google_event_id is not null and new.google_compte = v_compte
       and (tg_op = 'INSERT' or old.google_event_id is distinct from new.google_event_id) then
      v_gid := new.google_event_id;
    end if;
    update public.rendez_vous r set
      titre = new.titre, debut = new.debut, fin = new.fin, lieu = new.lieu, notes = new.notes, preparation = new.preparation,
      lien_visio = new.lien_visio, associe = v_associe, avec_teo = new.avec_teo, invite_nom = new.invite_nom, invite_email = new.invite_email,
      invite_telephone = new.invite_telephone, annule_le = new.annule_le, type = new.type, duree = new.duree_min, fait = new.fait,
      fait_le = new.fait_le, prospect_id = v_pid, google_event_id = coalesce(v_gid, r.google_event_id)
    where r.id = new.origine_id
      and (r.titre, r.debut, r.fin, r.lieu, r.notes, r.preparation, r.lien_visio, r.associe, r.avec_teo, r.invite_nom, r.invite_email,
           r.invite_telephone, r.annule_le, r.type, r.duree, r.fait, r.fait_le, r.prospect_id, r.google_event_id)
      is distinct from
          (new.titre, new.debut, new.fin, new.lieu, new.notes, new.preparation, new.lien_visio, v_associe, new.avec_teo, new.invite_nom, new.invite_email,
           new.invite_telephone, new.annule_le, new.type, new.duree_min, new.fait, new.fait_le, v_pid, coalesce(v_gid, r.google_event_id));
    if not found and not exists (select 1 from public.rendez_vous where id = new.origine_id) then
      insert into public.rendez_vous (id, associe, titre, debut, fin, lieu, notes, prospect_id, cree_le, preparation, invite_nom, invite_email,
        invite_telephone, lien_visio, annule_le, type, avec_teo, duree, fait, fait_le, google_event_id)
      values (new.origine_id, v_associe, new.titre, new.debut, new.fin, new.lieu, new.notes, v_pid, new.cree_le, new.preparation, new.invite_nom, new.invite_email,
        new.invite_telephone, new.lien_visio, new.annule_le, new.type, new.avec_teo, new.duree_min, new.fait, new.fait_le,
        case when new.google_compte = v_compte then new.google_event_id end);
    end if;
  exception when others then
    insert into public.equipe_liaison_journal (sens, ligne, erreur) values ('app → tableau (rendez-vous)', new.id, sqlerrm);
  end;
  return null;
end $$;

-- tableau → app
create or replace function public.liaison_rdv_vers_app()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_associe text;
  v_cid uuid;
  v_compte text;
  v_nouveau_gid boolean := false;
begin
  if pg_trigger_depth() > 6 then return null; end if;
  begin
    if tg_op = 'DELETE' then
      update public.equipe_rendez_vous set supprime_le = now() where origine_id = old.id and supprime_le is null;
      return null;
    end if;
    v_associe := case when new.associe ilike 'timoth%' then 'Timothée' else nullif(trim(new.associe), '') end;
    select c.id into v_cid from public.equipe_clients c where c.origine_id = new.prospect_id and c.supprime_le is null limit 1;
    select g.email into v_compte from public.comptes_google g where g.associe = v_associe;
    -- un événement Google que le tableau vient de créer
    v_nouveau_gid := new.google_event_id is not null and v_compte is not null
                     and (tg_op = 'INSERT' or old.google_event_id is distinct from new.google_event_id);
    update public.equipe_rendez_vous e set
      client_id = v_cid, titre = new.titre, debut = new.debut, fin = new.fin, duree_min = new.duree, type = coalesce(new.type, 'rdv'),
      lieu = nullif(trim(new.lieu), ''), notes = nullif(trim(new.notes), ''), preparation = nullif(trim(new.preparation), ''),
      lien_visio = nullif(trim(new.lien_visio), ''), associe = v_associe, avec_teo = coalesce(new.avec_teo, true),
      invite_nom = nullif(trim(new.invite_nom), ''), invite_email = nullif(trim(new.invite_email), ''), invite_telephone = nullif(trim(new.invite_telephone), ''),
      fait = coalesce(new.fait, false), fait_le = new.fait_le, annule_le = new.annule_le,
      google_event_id = case when v_nouveau_gid then new.google_event_id else e.google_event_id end,
      google_compte = case when v_nouveau_gid then v_compte else e.google_compte end
    where e.origine_id = new.id and e.supprime_le is null
      and (e.client_id, e.titre, e.debut, e.fin, e.duree_min, e.type, e.lieu, e.notes, e.preparation, e.lien_visio, e.associe, e.avec_teo,
           e.invite_nom, e.invite_email, e.invite_telephone, e.fait, e.fait_le, e.annule_le, e.google_event_id, e.google_compte)
      is distinct from
          (v_cid, new.titre, new.debut, new.fin, new.duree, coalesce(new.type, 'rdv'), nullif(trim(new.lieu), ''), nullif(trim(new.notes), ''),
           nullif(trim(new.preparation), ''), nullif(trim(new.lien_visio), ''), v_associe, coalesce(new.avec_teo, true),
           nullif(trim(new.invite_nom), ''), nullif(trim(new.invite_email), ''), nullif(trim(new.invite_telephone), ''), coalesce(new.fait, false),
           new.fait_le, new.annule_le,
           case when v_nouveau_gid then new.google_event_id else e.google_event_id end,
           case when v_nouveau_gid then v_compte else e.google_compte end);
    if not found and tg_op = 'INSERT' and not exists (select 1 from public.equipe_rendez_vous where origine_id = new.id) then
      insert into public.equipe_rendez_vous (origine_id, client_id, titre, debut, fin, duree_min, type, lieu, notes, preparation, lien_visio, associe,
        avec_teo, invite_nom, invite_email, invite_telephone, fait, fait_le, annule_le, source, cree_le, google_event_id, google_compte)
      values (new.id, v_cid, new.titre, new.debut, new.fin, new.duree, coalesce(new.type, 'rdv'), nullif(trim(new.lieu), ''), nullif(trim(new.notes), ''),
        nullif(trim(new.preparation), ''), nullif(trim(new.lien_visio), ''), v_associe, coalesce(new.avec_teo, true),
        nullif(trim(new.invite_nom), ''), nullif(trim(new.invite_email), ''), nullif(trim(new.invite_telephone), ''), coalesce(new.fait, false),
        new.fait_le, new.annule_le, 'import', new.cree_le,
        case when v_compte is not null then new.google_event_id end, case when v_compte is not null and new.google_event_id is not null then v_compte end);
    end if;
  exception when others then
    insert into public.equipe_liaison_journal (sens, ligne, erreur) values ('tableau → app (rendez-vous)', coalesce(new.id, old.id), sqlerrm);
  end;
  return null;
end $$;

revoke all on function public.liaison_clients_avant(), public.liaison_clients_vers_tableau(), public.liaison_prospects_vers_app(),
  public.liaison_rdv_avant(), public.liaison_rdv_vers_tableau(), public.liaison_rdv_vers_app() from public, anon, authenticated;

-- ——— les déclencheurs ———
drop trigger if exists liaison_avant on public.equipe_clients;
create trigger liaison_avant before insert on public.equipe_clients for each row execute function public.liaison_clients_avant();
drop trigger if exists liaison_vers_tableau on public.equipe_clients;
create trigger liaison_vers_tableau after insert or update on public.equipe_clients for each row execute function public.liaison_clients_vers_tableau();
drop trigger if exists liaison_vers_app on public.prospects;
create trigger liaison_vers_app after insert or update or delete on public.prospects for each row execute function public.liaison_prospects_vers_app();

drop trigger if exists liaison_avant on public.equipe_rendez_vous;
create trigger liaison_avant before insert on public.equipe_rendez_vous for each row execute function public.liaison_rdv_avant();
drop trigger if exists liaison_vers_tableau on public.equipe_rendez_vous;
create trigger liaison_vers_tableau after insert or update on public.equipe_rendez_vous for each row execute function public.liaison_rdv_vers_tableau();
drop trigger if exists liaison_vers_app on public.rendez_vous;
create trigger liaison_vers_app after insert or update or delete on public.rendez_vous for each row execute function public.liaison_rdv_vers_app();

commit;
