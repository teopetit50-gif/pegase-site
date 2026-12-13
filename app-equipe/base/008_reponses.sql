-- Omega Équipe : les réponses possibles aux problèmes d'un client, et ce que l'équipe en retient pour la R2.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- Étape 3 de la méthode (Teo, 03/12/2026) : le compte rendu de la R1 numérote les problèmes (P1, P2…) ;
-- pour chacun, Claude propose deux ou trois réponses ; l'équipe coche les problèmes qu'on construit pour la R2
-- et retient une réponse par problème coché ; de ces choix sort la liste de construction de la démo du client.
--
-- « problemes » : [{ numero, probleme, cout, reponses: [{ titre, recoit, montre, construit, fournit, conseillee }] }].
--   « numero », « probleme » et « cout » sont recopiés du compte rendu au moment du rangement (src/lib/reponses.js).
-- « choix » : ce que l'équipe a choisi, par numéro de problème :
--   { "P1": { coche, reponse ("A", "B" ou "C"), par, construit, construit_par, construit_le } }.
--   Claude ne l'écrit jamais : aucun outil ne le lui permet. Une réponse retenue ne se réécrit plus depuis Claude.
-- « demo_url » : l'adresse de la démo réglée pour ce client, quand elle existe.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_reponses (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  compte_rendu_id uuid references public.equipe_comptes_rendus (id) on delete set null,
  titre text not null,
  problemes jsonb not null,
  choix jsonb not null default '{}'::jsonb,
  choix_maj_le timestamptz,
  choix_par text,
  demo_url text,
  sources text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_reponses is 'App équipe Omega : les réponses possibles aux problèmes d''un client (compte rendu de la R1), et ce que l''équipe retient pour la R2.';

create index if not exists equipe_reponses_client_idx on public.equipe_reponses (client_id);
create index if not exists equipe_reponses_compte_rendu_idx on public.equipe_reponses (compte_rendu_id);

drop trigger if exists equipe_reponses_toucher on public.equipe_reponses;
create trigger equipe_reponses_toucher before update on public.equipe_reponses
  for each row execute function public.equipe_toucher();

alter table public.equipe_reponses enable row level security;
revoke all on public.equipe_reponses from anon, authenticated;
grant select, insert, update on public.equipe_reponses to authenticated;

drop policy if exists "equipe_reponses : membres" on public.equipe_reponses;
create policy "equipe_reponses : membres" on public.equipe_reponses
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
