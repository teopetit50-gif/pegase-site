-- Omega Équipe : les groupes de sociétés et leur schéma (quel pôle, quelle société, suivie par quelle fiche).
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- Un groupe (equipe_groupes) porte ce qu'on sait de lui : territoire, siège, site, dirigeant, d'où vient l'information.
-- Son schéma est un arbre (equipe_groupe_societes) : « parent_id » vide = directement sous le groupe.
-- « genre » dit ce qu'est la case : un pôle, une société, une enseigne ou une direction du groupe (DSI, direction générale).
-- « client_id » relie une case à la fiche client qui la suit ; plusieurs cases peuvent mener à la même fiche.
-- « sources » dit d'où vient l'information (site du groupe, appel, annuaire) : aucune case n'est inventée.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_groupes (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  territoire text,
  siege text,
  site text,
  dirigeant text,
  presentation text,
  sources text,
  client_id uuid references public.equipe_clients (id) on delete set null,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_groupes is 'App équipe Omega : les groupes de sociétés suivis par l''équipe.';

create table if not exists public.equipe_groupe_societes (
  id uuid primary key default gen_random_uuid(),
  groupe_id uuid not null references public.equipe_groupes (id) on delete cascade,
  parent_id uuid references public.equipe_groupe_societes (id) on delete set null,
  nom text not null,
  genre text not null default 'societe' check (genre in ('pole', 'societe', 'enseigne', 'direction')),
  activite text,
  territoire text,
  contact text,
  telephone text,
  siren text,
  note text,
  sources text,
  client_id uuid references public.equipe_clients (id) on delete set null,
  rang integer not null default 0,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_groupe_societes is 'App équipe Omega : le schéma d''un groupe, case par case (pôles, sociétés, enseignes, directions).';

create index if not exists equipe_groupes_client_idx on public.equipe_groupes (client_id);
create index if not exists equipe_groupe_societes_groupe_idx on public.equipe_groupe_societes (groupe_id);
create index if not exists equipe_groupe_societes_parent_idx on public.equipe_groupe_societes (parent_id);
create index if not exists equipe_groupe_societes_client_idx on public.equipe_groupe_societes (client_id);

drop trigger if exists equipe_groupes_toucher on public.equipe_groupes;
create trigger equipe_groupes_toucher before update on public.equipe_groupes
  for each row execute function public.equipe_toucher();
drop trigger if exists equipe_groupe_societes_toucher on public.equipe_groupe_societes;
create trigger equipe_groupe_societes_toucher before update on public.equipe_groupe_societes
  for each row execute function public.equipe_toucher();

alter table public.equipe_groupes enable row level security;
revoke all on public.equipe_groupes from anon, authenticated;
grant select, insert, update on public.equipe_groupes to authenticated;
alter table public.equipe_groupe_societes enable row level security;
revoke all on public.equipe_groupe_societes from anon, authenticated;
grant select, insert, update on public.equipe_groupe_societes to authenticated;

drop policy if exists "equipe_groupes : membres" on public.equipe_groupes;
create policy "equipe_groupes : membres" on public.equipe_groupes
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
drop policy if exists "equipe_groupe_societes : membres" on public.equipe_groupe_societes;
create policy "equipe_groupe_societes : membres" on public.equipe_groupe_societes
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
