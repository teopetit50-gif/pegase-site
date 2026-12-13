-- Omega Équipe : une copie de toute la base chaque nuit, dans la base elle-même, sans rien payer.
-- Demande de Teo du 28/12/2026 : « je veux que du gratuit, tu peux pas faire en sorte de mettre une task qui fait la
-- sauvegarde automatique ? dans Supabase ». L'offre gratuite de Supabase ne fait aucune copie automatique.
--
-- Ce que ça protège : une ligne effacée, une fiche abîmée, une table vidée, par une personne ou par une IA.
-- Ce que ça ne protège pas : la suppression du projet Supabase lui-même. La copie du soir sur le Mac sert à ça.
--
-- Le schéma « sauvegardes » n'est ouvert à personne : ni l'app, ni Mistral, ni un visiteur ne peut le lire ou l'effacer
-- avec leur connexion. Seul le propriétaire de la base y entre (tableau de bord Supabase, éditeur SQL).
--
-- Relire :   select * from sauvegardes.journal order by id desc limit 10;
-- Contrôler : select * from sauvegardes.verifier();                 -- relit la dernière copie, table par table
-- Rouvrir :  select sauvegardes.ouvrir('equipe_clients');           -- pose la copie dans sauvegardes.relu_equipe_clients
-- Posé par apply_migration (connecteur Supabase).

create schema if not exists sauvegardes;
revoke all on schema sauvegardes from public, anon, authenticated, service_role;

create table if not exists sauvegardes.copies (
  copie_le timestamptz not null,
  table_nom text not null,
  lignes integer not null,
  empreinte text not null,
  contenu jsonb not null,
  primary key (copie_le, table_nom)
);
create table if not exists sauvegardes.journal (
  id bigint generated always as identity primary key,
  copie_le timestamptz not null,
  origine text not null,
  etat text not null check (etat in ('reussie', 'a_verifier', 'ratee')),
  tables integer not null default 0,
  lignes integer not null default 0,
  detail text
);
alter table sauvegardes.copies enable row level security;
alter table sauvegardes.journal enable row level security;
revoke all on all tables in schema sauvegardes from public, anon, authenticated, service_role;

-- L'empreinte d'un lot de lignes, sans tenir compte de leur ordre.
create or replace function sauvegardes.empreinte(p jsonb) returns text
language sql immutable set search_path = ''
as $$
  select md5(coalesce(string_agg(md5(e::text), '' order by md5(e::text)), '')) from jsonb_array_elements(p) e;
$$;

-- Tout relire dans la dernière copie (ou celle demandée) : le texte n'a pas bougé, et chaque ligne reprend bien ses types.
create or replace function sauvegardes.verifier(p_copie timestamptz default null)
returns table (table_nom text, lignes integer, relues integer, bon boolean, detail text)
language plpgsql set search_path = ''
as $$
declare
  r record;
  v_copie timestamptz := coalesce(p_copie, (select max(c.copie_le) from sauvegardes.copies c));
  v_empreinte text;
begin
  for r in select c.* from sauvegardes.copies c where c.copie_le = v_copie order by c.table_nom loop
    table_nom := r.table_nom; lignes := r.lignes; relues := null; bon := false; detail := null;
    if left(r.table_nom, 1) = '_' then
      relues := jsonb_array_length(r.contenu);
      bon := relues = r.lignes and sauvegardes.empreinte(r.contenu) = r.empreinte;
    elsif to_regclass(format('public.%I', r.table_nom)) is null then
      detail := 'la table n''existe plus dans la base';
    else
      begin
        execute format('select count(*)::integer, sauvegardes.empreinte(coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb)) from jsonb_populate_recordset(null::public.%I, $1) t', r.table_nom)
          into relues, v_empreinte using r.contenu;
        bon := relues = r.lignes and v_empreinte = r.empreinte;
        if not bon then detail := 'relue, mais différente (colonnes changées depuis ?)'; end if;
      exception when others then
        detail := sqlerrm;
      end;
    end if;
    return next;
  end loop;
end;
$$;

-- La copie : toutes les tables de « public », la liste des comptes (sans mot de passe) et le plan de la base.
create or replace function sauvegardes.copier(p_origine text default 'nuit') returns text
language plpgsql set search_path = ''
as $$
declare
  r record;
  v jsonb;
  v_le timestamptz := clock_timestamp();
  v_tables integer := 0;
  v_lignes integer := 0;
  v_avant timestamptz;
  v_alertes text[] := '{}';
  v_etat text := 'reussie';
  v_detail text;
begin
  begin
    select max(j.copie_le) into v_avant from sauvegardes.journal j where j.etat = 'reussie';

    for r in
      select c.relname::text as nom from pg_catalog.pg_class c
      where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p') and not c.relispartition order by 1
    loop
      -- La clé qui ouvre Google n'est pas recopiée : après une remise en place, on relie Google à nouveau.
      execute format('select coalesce(jsonb_agg(to_jsonb(t)%s), ''[]''::jsonb) from public.%I t',
        case when r.nom = 'comptes_google' then ' || ''{"refresh_token": "non copié"}''::jsonb' else '' end, r.nom) into v;
      insert into sauvegardes.copies values (v_le, r.nom, jsonb_array_length(v), sauvegardes.empreinte(v), v);
      v_tables := v_tables + 1;
      v_lignes := v_lignes + jsonb_array_length(v);
    end loop;

    select coalesce(jsonb_agg(jsonb_build_object('id', u.id, 'email', u.email, 'cree_le', u.created_at)), '[]'::jsonb) into v from auth.users u;
    insert into sauvegardes.copies values (v_le, '_comptes', jsonb_array_length(v), sauvegardes.empreinte(v), v);

    select coalesce(jsonb_agg(x.j), '[]'::jsonb) into v from (
      select jsonb_build_object('sorte', 'colonne', 'table', c.table_name, 'nom', c.column_name, 'rang', c.ordinal_position, 'type', c.udt_name, 'vide_permis', c.is_nullable, 'defaut', c.column_default, 'calcul', c.generation_expression) j
        from information_schema.columns c where c.table_schema = 'public'
      union all select jsonb_build_object('sorte', 'contrainte', 'table', k.conrelid::regclass::text, 'nom', k.conname, 'texte', pg_get_constraintdef(k.oid))
        from pg_catalog.pg_constraint k where k.connamespace = 'public'::regnamespace and k.conrelid <> 0
      union all select jsonb_build_object('sorte', 'index', 'table', i.tablename, 'nom', i.indexname, 'texte', i.indexdef) from pg_catalog.pg_indexes i where i.schemaname = 'public'
      union all select jsonb_build_object('sorte', 'droit', 'table', p.tablename, 'nom', p.policyname, 'pour', p.cmd, 'roles', p.roles::text, 'lire', p.qual, 'ecrire', p.with_check) from pg_catalog.pg_policies p where p.schemaname = 'public'
      union all select jsonb_build_object('sorte', 'fonction', 'nom', f.proname, 'texte', pg_get_functiondef(f.oid)) from pg_catalog.pg_proc f where f.pronamespace = 'public'::regnamespace and f.prokind in ('f', 'p')
      union all select jsonb_build_object('sorte', 'declencheur', 'table', t.tgrelid::regclass::text, 'nom', t.tgname, 'texte', pg_get_triggerdef(t.oid)) from pg_catalog.pg_trigger t join pg_catalog.pg_class c on c.oid = t.tgrelid where c.relnamespace = 'public'::regnamespace and not t.tgisinternal
      union all select jsonb_build_object('sorte', 'vue', 'nom', w.viewname, 'texte', w.definition) from pg_catalog.pg_views w where w.schemaname = 'public'
    ) x;
    insert into sauvegardes.copies values (v_le, '_plan', jsonb_array_length(v), sauvegardes.empreinte(v), v);

    -- Relue tout de suite : une copie qu'on ne peut pas relire n'est pas une copie.
    select coalesce(array_agg(z.table_nom || ' ne se relit pas' || coalesce(' (' || z.detail || ')', '')), '{}') into v_alertes
      from sauvegardes.verifier(v_le) z where not z.bon;

    -- Une table disparue, ou qui a perdu plus d'un cinquième de ses lignes : on le dit, et on n'efface aucune ancienne copie.
    select v_alertes || coalesce(array_agg(a.table_nom || ' : ' || a.lignes || ' lignes avant, ' || coalesce(n.lignes::text, 'plus aucune table') || ' maintenant'), '{}') into v_alertes
      from sauvegardes.copies a left join sauvegardes.copies n on n.copie_le = v_le and n.table_nom = a.table_nom
      where a.copie_le = v_avant and left(a.table_nom, 1) <> '_' and (n.table_nom is null or (a.lignes >= 10 and n.lignes < a.lignes * 0.8));

    if v_tables = 0 or v_lignes = 0 then v_alertes := v_alertes || 'la copie est vide'::text; end if;
    if pg_catalog.pg_database_size(pg_catalog.current_database()) > 350 * 1024 * 1024 then
      v_alertes := v_alertes || 'la base dépasse 350 Mo : l''offre gratuite s''arrête à 500 Mo'::text;
    end if;
    if cardinality(v_alertes) > 0 then v_etat := 'a_verifier'; v_detail := array_to_string(v_alertes, ' ; '); end if;

    -- On garde les 30 derniers jours, plus la première copie de chaque mois pendant un an.
    if v_etat = 'reussie' then
      delete from sauvegardes.copies c where c.copie_le < v_le - interval '1 year'
        or (c.copie_le < v_le - interval '30 days'
            and c.copie_le not in (select min(m.copie_le) from sauvegardes.copies m group by date_trunc('month', m.copie_le)));
    end if;
  exception when others then
    v_etat := 'ratee'; v_detail := sqlerrm; v_tables := 0; v_lignes := 0;
  end;

  insert into sauvegardes.journal (copie_le, origine, etat, tables, lignes, detail) values (v_le, p_origine, v_etat, v_tables, v_lignes, v_detail);

  -- Une panne se voit : elle devient une tâche pour Teo, une seule tant qu'elle reste ouverte.
  if v_etat <> 'reussie' and not exists (
    select 1 from public.equipe_taches t where t.sujet = 'Sauvegarde' and t.source = 'claude' and t.fait_le is null and t.supprime_le is null
  ) then
    insert into public.equipe_taches (genre, titre, details, sujet, qui, echeance, auteur, source)
    values ('tache', 'La sauvegarde de la base est à vérifier', left('Copie de cette nuit : ' || v_detail, 1500), 'Sauvegarde', 'Teo', (v_le at time zone 'America/Guadeloupe')::date, 'Sauvegarde automatique', 'claude');
  end if;
  return v_etat || coalesce(' : ' || v_detail, '');
end;
$$;

-- Rouvrir une table telle qu'elle était, à côté de la vraie, sans y toucher.
create or replace function sauvegardes.ouvrir(p_table text, p_copie timestamptz default null) returns text
language plpgsql set search_path = ''
as $$
declare
  v_copie timestamptz := coalesce(p_copie, (select max(c.copie_le) from sauvegardes.copies c where c.table_nom = p_table));
  v_nom text := left('relu_' || p_table, 63);
  v jsonb;
  v_colonnes text;
begin
  select c.contenu into v from sauvegardes.copies c where c.copie_le = v_copie and c.table_nom = p_table;
  if v is null then raise exception 'Aucune copie de « % » à cette date.', p_table; end if;
  execute format('drop table if exists sauvegardes.%I', v_nom);
  execute format('create table sauvegardes.%I (like public.%I)', v_nom, p_table);
  execute format('alter table sauvegardes.%I enable row level security', v_nom);
  select string_agg(quote_ident(a.attname), ', ' order by a.attnum) into v_colonnes from pg_catalog.pg_attribute a
    where a.attrelid = format('public.%I', p_table)::regclass and a.attnum > 0 and not a.attisdropped;
  execute format('insert into sauvegardes.%I (%s) select %s from jsonb_populate_recordset(null::public.%I, $1)', v_nom, v_colonnes, v_colonnes, p_table) using v;
  return format('sauvegardes.%s : %s lignes, copie du %s', v_nom, jsonb_array_length(v), to_char(v_copie at time zone 'America/Guadeloupe', 'DD/MM/YYYY à HH24:MI'));
end;
$$;

revoke all on all functions in schema sauvegardes from public, anon, authenticated, service_role;

-- Chaque nuit à 3 h, heure de Guadeloupe (7 h en temps universel, celui de pg_cron).
select cron.schedule('omega-sauvegarde', '0 7 * * *', $$select sauvegardes.copier('nuit')$$);
