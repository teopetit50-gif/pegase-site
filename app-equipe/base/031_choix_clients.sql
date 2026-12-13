-- Omega Équipe : le choix des clients (lot 1 de la mise en application des 91 points, 06/12/2026).
-- PRÉPARÉ, PAS APPLIQUÉ : à poser par apply_migration (connecteur Supabase) avec l'accord de Teo.
-- L'app s'ouvre sans cette table (src/donnees/depot.js, TABLES_LOTS) : la fiche montre alors des pilules grises.
--
-- Les points 8, 11, 28, 29 et 34 de la charte terrain demandent, sur la fiche client et la liste des clients :
--   la voie          « pack standard » ou « travail sur place » ; la règle la propose (moins de 10 personnes, ou un
--                    seul problème déjà connu : pack standard), l'équipe la choisit (voie, voie_par, voie_le) ;
--                    l'effectif sert à la règle ;
--   au fond          trois clients au plus (déclencheur plus bas) ; les autres voient la démo commune ;
--   deja             ce qu'il a déjà : [{ id, nom, sorte: 'logiciel' | 'maison' | 'dort', note, par, le }] ;
--   calendrier       [{ id, sorte: 'logiciel' | 'contrat', quoi, texte, du, au, preavis_mois, par, le }] : le
--                    changement de logiciel prévu (la période dite, du → au) et la fin des contrats (du = au = la fin)
--                    avec leur préavis ; l'alerte s'ouvre six mois avant la date utile (src/lib/choix-client.js) ;
--   recommande_par   { nom, client_id, par, le } : qui nous l'a recommandé ;
--   presentes        [{ id, nom, client_id, par, le }] : à qui il nous a présentés.
-- Une ligne par client. Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_profils_clients (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  voie text check (voie in ('pack', 'sur_place')),
  voie_par text,
  voie_le timestamptz,
  effectif integer check (effectif is null or (effectif > 0 and effectif < 100000)),
  au_fond boolean not null default false,
  au_fond_par text,
  au_fond_le timestamptz,
  deja jsonb not null default '[]'::jsonb,
  calendrier jsonb not null default '[]'::jsonb,
  recommande_par jsonb,
  presentes jsonb not null default '[]'::jsonb,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_profils_clients_listes check (
    jsonb_typeof(deja) = 'array' and jsonb_array_length(deja) <= 40
    and jsonb_typeof(calendrier) = 'array' and jsonb_array_length(calendrier) <= 40
    and jsonb_typeof(presentes) = 'array' and jsonb_array_length(presentes) <= 60
    and (recommande_par is null or jsonb_typeof(recommande_par) = 'object')
  )
);
comment on table public.equipe_profils_clients is 'App équipe Omega : le choix des clients (voie, au fond, ce qu''il a déjà, calendrier, recommandations), une ligne par client.';
create unique index if not exists equipe_profils_clients_un_par_client on public.equipe_profils_clients (client_id) where supprime_le is null;
create index if not exists equipe_profils_clients_au_fond_idx on public.equipe_profils_clients (client_id) where au_fond and supprime_le is null;

drop trigger if exists equipe_profils_clients_toucher on public.equipe_profils_clients;
create trigger equipe_profils_clients_toucher before update on public.equipe_profils_clients
  for each row execute function public.equipe_toucher();

-- Trois clients au fond, pas un de plus (point 11) : l'app le refuse déjà, la base aussi.
create or replace function public.equipe_profils_clients_trois_au_fond()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.au_fond and new.supprime_le is null and (
    select count(*) from public.equipe_profils_clients p
    where p.au_fond and p.supprime_le is null and p.id <> new.id
  ) >= 3 then
    raise exception 'Trois clients sont déjà au fond : en retirer un d''abord.' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;
drop trigger if exists equipe_profils_clients_au_fond on public.equipe_profils_clients;
create trigger equipe_profils_clients_au_fond before insert or update of au_fond, supprime_le on public.equipe_profils_clients
  for each row execute function public.equipe_profils_clients_trois_au_fond();

alter table public.equipe_profils_clients enable row level security;
revoke all on public.equipe_profils_clients from anon, authenticated;
grant select, insert, update on public.equipe_profils_clients to authenticated;
drop policy if exists "equipe_profils_clients : membres" on public.equipe_profils_clients;
create policy "equipe_profils_clients : membres" on public.equipe_profils_clients for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
