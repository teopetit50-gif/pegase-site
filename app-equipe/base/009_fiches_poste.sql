-- Omega Équipe : l'audit sur site d'un client signé, une fiche par poste rencontré.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- L'audit sur site se fait après la signature, payé, comme phase 1 du projet (Teo, 03/12/2026).
-- Avant de descendre, l'équipe liste les postes à voir (pôle, poste, effectif) ; sur place, chaque entretien
-- remplit la fiche de son poste ; après, les problèmes relevés de toutes les fiches font la synthèse de l'audit.
--
-- « statut » : a_voir (prévu), en_cours (entretien commencé), faite (cochée par l'équipe, jamais par Claude).
-- « contenu » : ce qui se note pendant l'entretien (src/lib/fiches-poste.js) :
--   { taches: [{ tache, frequence, duree, volume, outil }], ressaisies, documents, irritants,
--     problemes: [{ code, texte, temps }], sensibles, idees, a_redemander }.
--   « code » est donné à la création du problème, par pôle et dans l'ordre (ATE-1, CPT-2…), puis ne bouge plus.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_fiches_poste (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  pole text,
  poste text,
  effectif integer check (effectif is null or effectif > 0),
  personne text,
  auditeur text,
  vu_le date,
  statut text not null default 'a_voir' check (statut in ('a_voir', 'en_cours', 'faite')),
  contenu jsonb not null default '{}'::jsonb,
  contenu_maj_le timestamptz,
  contenu_par text,
  sources text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_fiches_poste is 'App équipe Omega : l''audit sur site d''un client signé, une fiche par poste rencontré (tâches, ressaisies, documents, irritants, problèmes).';

create index if not exists equipe_fiches_poste_client_idx on public.equipe_fiches_poste (client_id);

drop trigger if exists equipe_fiches_poste_toucher on public.equipe_fiches_poste;
create trigger equipe_fiches_poste_toucher before update on public.equipe_fiches_poste
  for each row execute function public.equipe_toucher();

alter table public.equipe_fiches_poste enable row level security;
revoke all on public.equipe_fiches_poste from anon, authenticated;
grant select, insert, update on public.equipe_fiches_poste to authenticated;

drop policy if exists "equipe_fiches_poste : membres" on public.equipe_fiches_poste;
create policy "equipe_fiches_poste : membres" on public.equipe_fiches_poste for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
