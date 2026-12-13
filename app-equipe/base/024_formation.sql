-- Omega Équipe : la formation chez le client (étape 13 du parcours), du feu vert du lot 1 à « Prêt à démarrer ».
-- Posé par apply_migration (connecteur Supabase) le 06/12/2026, validé par Teo (« pas besoin de confirmer, lance le
-- build ») avec ses réglages : les séances dans les 10 jours ouvrés avant le démarrage, une heure et demie au plus par
-- séance, un groupe par métier ; Omega anime, le référent co-anime ; avant le démarrage, chacun refait ses gestes seul,
-- un absent a une séance de rattrapage sans bloquer les autres. Le calcul est dans src/lib/formation.js
-- (REGLAGES_FORMATION), les écrans dans src/v2/daliro/FormationEquipe.tsx.
--
-- Une ligne par client (la dernière qui n'est pas à la corbeille fait foi) :
--   « personnes »    [{ id, fiche_id, nom, poste, metier, referent, hors, gestes: [libellés], faits: { [geste]: { le, par } }, absent }]
--                    tirées des fiches poste de l'audit ; les gestes, des circuits de la synthèse et des scénarios de recette du lot 1
--   « seances »      [{ id, quand, duree (minutes), metier, personnes: [ids], lieu: sur_place|visio, rdv_id, notes (le déroulé),
--                    referent, rattrapage }]
--   « fiches »       [{ metier, texte (markdown simple), relue_le, relue_par, remise_le, remise_par }] : une page par métier
--   « demarrage_le » la date de démarrage fixée avec le client (AAAA-MM-JJ)
--   « pret »         { le, par } : « Prêt à démarrer », noté par l'équipe d'un geste confirmé
--   « planning »     { envoye_le, par, objet } : le mail du planning, parti de Mail
-- Claude prépare (ranger_formation) ; l'équipe seule note « fait seul », une fiche relue ou remise, la date de démarrage
-- et « Prêt à démarrer ». Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_formations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  synthese_id uuid references public.equipe_syntheses_audit (id) on delete set null,
  personnes jsonb not null default '[]'::jsonb,
  seances jsonb not null default '[]'::jsonb,
  fiches jsonb not null default '[]'::jsonb,
  demarrage_le date,
  pret jsonb not null default '{}'::jsonb,
  planning jsonb not null default '{}'::jsonb,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_formations is 'App équipe Omega : la formation chez le client (qui apprend quoi, séances par métier, gestes faits seul, fiches au poste, date de démarrage, Prêt à démarrer).';
create index if not exists equipe_formations_client_idx on public.equipe_formations (client_id);

drop trigger if exists equipe_formations_toucher on public.equipe_formations;
create trigger equipe_formations_toucher before update on public.equipe_formations
  for each row execute function public.equipe_toucher();

alter table public.equipe_formations enable row level security;
revoke all on public.equipe_formations from anon, authenticated;
grant select, insert, update on public.equipe_formations to authenticated;
drop policy if exists "equipe_formations : membres" on public.equipe_formations;
create policy "equipe_formations : membres" on public.equipe_formations for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
