-- Omega Équipe : les tâches et décisions d'équipe, celles qui ne tiennent à aucun client.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- « Actions à faire » ne lisait que la prochaine action de chaque fiche client (equipe_clients.prochaine_action) :
-- une décision comme « le tarif à la journée d'un freelance » n'avait nulle part où vivre (Teo, 04/12/2026).
-- Elles s'affichent sur la page Aujourd'hui, sous « Actions à faire », dans « À trancher en équipe ».
--
-- « genre » : decision (à trancher ensemble) ou tache (à faire, sans client).
-- « decision » : ce qui a été tranché, noté quand on coche (fait_le, fait_par).
-- « sujet » et « lien » : d'où vient la tâche (un document, un message du groupe), pour la retrouver.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_taches (
  id uuid primary key default gen_random_uuid(),
  genre text not null default 'decision' check (genre in ('decision', 'tache')),
  titre text not null check (length(btrim(titre)) > 0),
  details text,
  sujet text,
  lien text,
  qui text,
  echeance date,
  decision text,
  fait_le timestamptz,
  fait_par text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_taches is 'App équipe Omega : tâches et décisions d''équipe sans client (« À trancher en équipe » sur la page Aujourd''hui).';

create index if not exists equipe_taches_ouvertes_idx on public.equipe_taches (echeance) where fait_le is null and supprime_le is null;

drop trigger if exists equipe_taches_toucher on public.equipe_taches;
create trigger equipe_taches_toucher before update on public.equipe_taches
  for each row execute function public.equipe_toucher();

alter table public.equipe_taches enable row level security;
revoke all on public.equipe_taches from anon, authenticated;
grant select, insert, update on public.equipe_taches to authenticated;

drop policy if exists "equipe_taches : membres" on public.equipe_taches;
create policy "equipe_taches : membres" on public.equipe_taches for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
