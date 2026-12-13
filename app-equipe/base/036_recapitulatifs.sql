-- ══ 036 · LE RÉCAPITULATIF SUIVI D'UN RENDEZ-VOUS — 09/12/2026 ═════════════
-- omegaai.fr/echange/<jeton> : la page interactive qui récapitule un rendez-vous
-- (R1) pour le client, envoyée en lien dans le mail de suivi. Un mail ne fait rien
-- tourner d'interactif et un PDF non plus : d'où une page, sur notre adresse.
--
-- Même principe que la page suivie d'une proposition (018_page_suivie.sql) :
-- · la page vit ici, jamais dans Git (aucune donnée client dans le dépôt du site) ;
-- · le site la lit par recapitulatif_en_ligne(jeton), avec la clé publique, et
--   la fonction ne rend rien d'autre que la page ;
-- · noter_lecture compte aussi ses lectures (ouvertures, temps, parties), dans
--   equipe_recapitulatifs_lectures ; la route /api/lecture du site ne change pas.
--
-- Mise en ligne et retrait : pas encore de bouton dans l'app. Sur le « oui » de
-- Teo dans la conversation, Claude remplit page_en_ligne (copie de page_html) ;
-- « retirer » remplit page_retiree_le, et la page n'est plus servie aussitôt.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.equipe_recapitulatifs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  compte_rendu_id uuid references public.equipe_comptes_rendus (id) on delete set null,
  titre text not null,
  page_html text not null,
  page_en_ligne text,
  page_jeton text,
  page_sel text,
  page_publiee_le timestamptz,
  page_publiee_par text,
  page_retiree_le timestamptz,
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_recapitulatifs_page_jeton_forme check (page_jeton is null or page_jeton ~ '^[0-9a-f]{32}$')
);
comment on table public.equipe_recapitulatifs is 'Le récapitulatif interactif d''un rendez-vous, servi sur omegaai.fr/echange/<jeton> une fois publié.';
comment on column public.equipe_recapitulatifs.page_html is 'La page telle que Claude l''a faite (fichier HTML entier). Pas en ligne tant qu''elle n''est pas publiée.';
comment on column public.equipe_recapitulatifs.page_en_ligne is 'La page servie sur omegaai.fr/echange/<jeton> : copie de page_html faite à la publication.';
comment on column public.equipe_recapitulatifs.page_jeton is 'Le jeton du lien, tiré par la base à la première publication, jamais changé ensuite.';
comment on column public.equipe_recapitulatifs.page_sel is 'Le sel des empreintes de lecteurs, tiré avec le jeton. Jamais rendu par les fonctions publiques.';
comment on column public.equipe_recapitulatifs.page_retiree_le is 'Rempli au retrait : la page n''est plus servie. Une nouvelle publication le vide.';

create unique index if not exists equipe_recapitulatifs_page_jeton on public.equipe_recapitulatifs (page_jeton) where page_jeton is not null;
create index if not exists equipe_recapitulatifs_client on public.equipe_recapitulatifs (client_id, cree_le);

create or replace function public.equipe_recapitulatifs_page() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.page_jeton := null;
    new.page_sel := null;
  else
    new.page_jeton := old.page_jeton;
    new.page_sel := old.page_sel;
  end if;
  if new.page_en_ligne is not null and new.page_jeton is null then
    new.page_jeton := replace(gen_random_uuid()::text, '-', '');
    new.page_sel := replace(gen_random_uuid()::text, '-', '');
  end if;
  new.maj_le := now();
  return new;
end $$;
revoke all on function public.equipe_recapitulatifs_page() from public, anon, authenticated;
drop trigger if exists equipe_recapitulatifs_page on public.equipe_recapitulatifs;
create trigger equipe_recapitulatifs_page before insert or update on public.equipe_recapitulatifs
  for each row execute function public.equipe_recapitulatifs_page();

alter table public.equipe_recapitulatifs enable row level security;
revoke all on public.equipe_recapitulatifs from public, anon, authenticated;
grant select on public.equipe_recapitulatifs to authenticated;
drop policy if exists "equipe_recapitulatifs : par client" on public.equipe_recapitulatifs;
create policy "equipe_recapitulatifs : par client" on public.equipe_recapitulatifs
  for select to authenticated
  using ((select public.equipe_voit_tout()) or public.equipe_voit_client(client_id));

create table if not exists public.equipe_recapitulatifs_lectures (
  id uuid primary key default gen_random_uuid(),
  recapitulatif_id uuid not null references public.equipe_recapitulatifs (id) on delete cascade,
  visite text not null,
  lecteur text not null,
  appareil text,
  secondes integer not null default 0,
  parties text[] not null default '{}',
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  unique (recapitulatif_id, visite)
);
comment on table public.equipe_recapitulatifs_lectures is 'Les ouvertures d''un récapitulatif (omegaai.fr/echange), sans cookie ni adresse IP. Écrites par noter_lecture seulement.';
create index if not exists equipe_recapitulatifs_lectures_recap on public.equipe_recapitulatifs_lectures (recapitulatif_id, cree_le);
create index if not exists equipe_recapitulatifs_lectures_cree on public.equipe_recapitulatifs_lectures (cree_le);
alter table public.equipe_recapitulatifs_lectures enable row level security;
revoke all on public.equipe_recapitulatifs_lectures from public, anon, authenticated;
grant select on public.equipe_recapitulatifs_lectures to authenticated;
drop policy if exists "equipe_recapitulatifs_lectures : par client" on public.equipe_recapitulatifs_lectures;
create policy "equipe_recapitulatifs_lectures : par client" on public.equipe_recapitulatifs_lectures
  for select to authenticated
  using (exists (
    select 1 from public.equipe_recapitulatifs r
    where r.id = recapitulatif_id and ((select public.equipe_voit_tout()) or public.equipe_voit_client(r.client_id))
  ));

create or replace function public.recapitulatif_en_ligne(p_jeton text) returns text
language sql stable security definer set search_path = '' as $$
  select r.page_en_ligne from public.equipe_recapitulatifs r
  where p_jeton ~ '^[0-9a-f]{32}$' and r.page_jeton = p_jeton
    and r.page_en_ligne is not null and r.page_retiree_le is null and r.supprime_le is null
$$;
revoke all on function public.recapitulatif_en_ligne(text) from public;
grant execute on function public.recapitulatif_en_ligne(text) to anon, authenticated;

-- noter_lecture (018) : la branche des propositions est inchangée ; un jeton
-- inconnu des propositions est cherché parmi les récapitulatifs en ligne.
create or replace function public.noter_lecture(
  p_jeton text, p_visite text, p_empreinte text,
  p_appareil text default null, p_secondes integer default 0, p_parties text[] default '{}'
) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_sel text;
  v_parties text[];
  v_recap boolean := false;
begin
  if coalesce(p_jeton, '') !~ '^[0-9a-f]{32}$' or coalesce(p_visite, '') !~ '^[a-z0-9]{12,40}$'
     or coalesce(p_empreinte, '') !~ '^[0-9a-f]{64}$' then
    return false;
  end if;
  select p.id, p.page_sel into v_id, v_sel from public.equipe_propositions p
  where p.page_jeton = p_jeton and p.page_en_ligne is not null and p.page_retiree_le is null and p.supprime_le is null;
  if v_id is null then
    select r.id, r.page_sel into v_id, v_sel from public.equipe_recapitulatifs r
    where r.page_jeton = p_jeton and r.page_en_ligne is not null and r.page_retiree_le is null and r.supprime_le is null;
    v_recap := v_id is not null;
  end if;
  if v_id is null then
    return false;
  end if;
  select coalesce(array_agg(distinct left(btrim(t.x), 80)) filter (where btrim(t.x) <> ''), '{}')
    into v_parties
    from unnest(coalesce(p_parties, '{}')) with ordinality as t(x, n)
    where t.n <= 40;
  if v_recap then
    insert into public.equipe_recapitulatifs_lectures as l (recapitulatif_id, visite, lecteur, appareil, secondes, parties)
    select v_id, p_visite,
           left(encode(sha256(convert_to(v_sel || ':' || p_empreinte, 'UTF8')), 'hex'), 24),
           case when p_appareil in ('ordinateur', 'mobile', 'tablette') then p_appareil end,
           least(greatest(coalesce(p_secondes, 0), 0), 14400),
           v_parties
    where (select count(*) from public.equipe_recapitulatifs_lectures x where x.recapitulatif_id = v_id and x.cree_le > now() - interval '1 day') < 300
       or exists (select 1 from public.equipe_recapitulatifs_lectures x where x.recapitulatif_id = v_id and x.visite = p_visite)
    on conflict (recapitulatif_id, visite) do update
      set secondes = greatest(l.secondes, excluded.secondes),
          parties = (select coalesce(array_agg(distinct y), '{}') from unnest(l.parties || excluded.parties) as y),
          maj_le = now();
    delete from public.equipe_recapitulatifs_lectures where cree_le < now() - interval '13 months';
    return true;
  end if;
  insert into public.equipe_propositions_lectures as l (proposition_id, visite, lecteur, appareil, secondes, parties)
  select v_id, p_visite,
         left(encode(sha256(convert_to(v_sel || ':' || p_empreinte, 'UTF8')), 'hex'), 24),
         case when p_appareil in ('ordinateur', 'mobile', 'tablette') then p_appareil end,
         least(greatest(coalesce(p_secondes, 0), 0), 14400),
         v_parties
  where (select count(*) from public.equipe_propositions_lectures x where x.proposition_id = v_id and x.cree_le > now() - interval '1 day') < 300
     or exists (select 1 from public.equipe_propositions_lectures x where x.proposition_id = v_id and x.visite = p_visite)
  on conflict (proposition_id, visite) do update
    set secondes = greatest(l.secondes, excluded.secondes),
        parties = (select coalesce(array_agg(distinct y), '{}') from unnest(l.parties || excluded.parties) as y),
        maj_le = now();
  delete from public.equipe_propositions_lectures where cree_le < now() - interval '13 months';
  return true;
end $$;
