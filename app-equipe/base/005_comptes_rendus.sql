-- Omega Équipe : les comptes rendus, écrits après un rendez-vous et relus par une personne de l'équipe.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- « contenu » est le texte du compte rendu, aux règles de lecture de src/lib/audit.js (cartes « ## »), tout en lecture.
--   La carte dont le titre commence par « Mail » porte le brouillon du mail de suivi : l'app l'affiche tel quel, à copier.
-- « verdict » : chaud, tiede ou froid. « sources » : ce sur quoi le compte rendu s'appuie (notes de la fiche d'audit, transcription…).
-- « relu_le » et « relu_par » : la personne qui l'a relu. Un compte rendu relu ne se réécrit plus depuis Claude.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_comptes_rendus (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  rdv_id uuid references public.equipe_rendez_vous (id) on delete set null,
  audit_id uuid references public.equipe_audits (id) on delete set null,
  titre text not null,
  quand text,
  verdict text check (verdict in ('chaud', 'tiede', 'froid')),
  contenu text not null,
  sources text,
  relu_le timestamptz,
  relu_par text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_comptes_rendus is 'App équipe Omega : les comptes rendus, écrits après un rendez-vous et relus par une personne de l''équipe.';

create index if not exists equipe_comptes_rendus_client_idx on public.equipe_comptes_rendus (client_id);
create index if not exists equipe_comptes_rendus_rdv_idx on public.equipe_comptes_rendus (rdv_id);
create index if not exists equipe_comptes_rendus_audit_idx on public.equipe_comptes_rendus (audit_id);

drop trigger if exists equipe_comptes_rendus_toucher on public.equipe_comptes_rendus;
create trigger equipe_comptes_rendus_toucher before update on public.equipe_comptes_rendus
  for each row execute function public.equipe_toucher();

alter table public.equipe_comptes_rendus enable row level security;
revoke all on public.equipe_comptes_rendus from anon, authenticated;
grant select, insert, update on public.equipe_comptes_rendus to authenticated;

drop policy if exists "equipe_comptes_rendus : membres" on public.equipe_comptes_rendus;
create policy "equipe_comptes_rendus : membres" on public.equipe_comptes_rendus
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
