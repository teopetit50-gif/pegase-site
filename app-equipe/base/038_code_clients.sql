-- Omega Équipe, points 135 à 137 de la méthode terrain (10/12/2026, recherche sur Palantir) : la seule chose que l'app
-- n'a nulle part ailleurs pour les trois chiffres ajoutés à la page des huit chiffres.
--
--   point 135  un seul code pour tous les clients : sur quel code tourne chaque client (le produit commun à sa dernière
--              version, une version d'avant, ou une copie propre à lui, à résorber). Avant la première installation,
--              Yacer confirme que le client tournera sur le produit commun (« prévu sur le produit commun »).
--   point 136  le délai jusqu'aux données : rien ici. Il se calcule sur ce qui est déjà rangé (la signature datée dans
--              le suivi, l'export réel reçu dans les documents attendus).
--   point 137  la marge de chaque client et sa phase : rien ici. Elle se calcule sur equipe_jours, equipe_montants
--              (base/035) et le tarif des renforts (base/016).
--
-- Une table, sur le modèle de base/035_chiffres_equipe.sql : RLS réservée aux membres, aucun droit d'effacer, la
-- corbeille est la colonne supprime_le ; auteur et source comme ailleurs. Une seule ligne vivante par client : la
-- nouvelle saisie remplace l'ancienne (l'app la modifie). Sans la table, l'app s'ouvre comme avant et le chiffre dit
-- « pas encore mesuré ».

create table if not exists public.equipe_code_clients (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  code text not null check (code in ('prevu_commun', 'commun_a_jour', 'commun_en_retard', 'copie')),
  note text check (note is null or length(note) <= 500),
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_code_clients is 'App équipe Omega : sur quel code tourne chaque client, le produit commun ou une copie à résorber (point 135).';
create unique index if not exists equipe_code_clients_client_idx on public.equipe_code_clients (client_id) where supprime_le is null;

-- ——— les droits, comme base/035_chiffres_equipe.sql ———
do $$
declare t text := 'equipe_code_clients';
begin
  execute format('drop trigger if exists %I on public.%I', t || '_toucher', t);
  execute format('create trigger %I before update on public.%I for each row execute function public.equipe_toucher()', t || '_toucher', t);
  execute format('alter table public.%I enable row level security', t);
  execute format('revoke all on public.%I from anon, authenticated', t);
  execute format('grant select, insert, update on public.%I to authenticated', t);
  execute format('drop policy if exists %I on public.%I', t || ' : membres', t);
  execute format('create policy %I on public.%I for all to authenticated using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid()))) with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))', t || ' : membres', t);
end $$;
