-- Omega Équipe : les fiches d'audit, préparées avant un rendez-vous et remplies pendant.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- « contenu » est le texte de la fiche (les règles de lecture sont dans src/lib/audit.js).
-- « reponses » porte ce qui est noté pendant le rendez-vous : { "c3.q2": "…", "c5.k1": true }.
-- Les clés tiennent au rang des cartes et des questions : le contenu d'une fiche remplie ne se réécrit pas.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_audits (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  rdv_id uuid references public.equipe_rendez_vous (id) on delete set null,
  titre text not null,
  version text not null default 'R1' check (version in ('R1', 'R2')),
  quand text,
  contenu text not null,
  reponses jsonb not null default '{}'::jsonb,
  reponses_maj_le timestamptz,
  reponses_par text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_audits is 'App équipe Omega : les fiches d''audit, préparées avant un rendez-vous et remplies pendant.';

create index if not exists equipe_audits_client_idx on public.equipe_audits (client_id);
create index if not exists equipe_audits_rdv_idx on public.equipe_audits (rdv_id);

drop trigger if exists equipe_audits_toucher on public.equipe_audits;
create trigger equipe_audits_toucher before update on public.equipe_audits
  for each row execute function public.equipe_toucher();

alter table public.equipe_audits enable row level security;
revoke all on public.equipe_audits from anon, authenticated;
grant select, insert, update on public.equipe_audits to authenticated;

drop policy if exists "equipe_audits : membres" on public.equipe_audits;
create policy "equipe_audits : membres" on public.equipe_audits
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
