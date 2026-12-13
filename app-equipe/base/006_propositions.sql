-- Omega Équipe : les propositions, écrites après un rendez-vous, validées par Teo, puis envoyées par une personne.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- « contenu » est le texte de la proposition, aux règles de lecture de src/lib/audit.js (cartes « ## »), tout en lecture.
--   La carte « À régler avant l'envoi » est interne : elle ne se copie pas avec la proposition.
--   La carte dont le titre commence par « Mail » porte le brouillon du mail d'envoi : l'app l'affiche tel quel, à copier.
-- « chiffrage » : ce que rend le calcul de la skill /proposition (prix au mois, prix payé une fois, première année, gain par an).
-- « page_url » : la page ou le PDF mis en forme pour le client, s'il y en a un.
-- « validee_le » et « validee_par » : Teo l'a validée. Une proposition validée ne se réécrit plus depuis Claude.
-- « envoyee_le » et « envoyee_par » : une personne l'a envoyée elle-même et le note ici. Rien ne part de l'app.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_propositions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  compte_rendu_id uuid references public.equipe_comptes_rendus (id) on delete set null,
  audit_id uuid references public.equipe_audits (id) on delete set null,
  titre text not null,
  pour text,
  a_envoyer_avant timestamptz,
  contenu text not null,
  chiffrage jsonb,
  page_url text,
  sources text,
  validee_le timestamptz,
  validee_par text,
  envoyee_le timestamptz,
  envoyee_par text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_propositions is 'App équipe Omega : les propositions, écrites après un rendez-vous, validées par Teo, puis envoyées par une personne.';

create index if not exists equipe_propositions_client_idx on public.equipe_propositions (client_id);
create index if not exists equipe_propositions_compte_rendu_idx on public.equipe_propositions (compte_rendu_id);
create index if not exists equipe_propositions_audit_idx on public.equipe_propositions (audit_id);

drop trigger if exists equipe_propositions_toucher on public.equipe_propositions;
create trigger equipe_propositions_toucher before update on public.equipe_propositions
  for each row execute function public.equipe_toucher();

alter table public.equipe_propositions enable row level security;
revoke all on public.equipe_propositions from anon, authenticated;
grant select, insert, update on public.equipe_propositions to authenticated;

drop policy if exists "equipe_propositions : membres" on public.equipe_propositions;
create policy "equipe_propositions : membres" on public.equipe_propositions
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
