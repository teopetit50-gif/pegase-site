-- Omega Équipe : la synthèse et le plan d'un audit sur site (étape 9 du parcours, J+1 à J+5 après l'audit).
-- Posé par apply_migration (connecteur Supabase) le 05/12/2026, validé par Teo (« Oui, construis »).
--
-- Le plan « Omega : grandir et auditer sur site, de A à Z » (03/12/2026) fixe l'après-audit :
--   J+1 mise en commun (on fusionne les problèmes, on liste les trous), J+2 compte rendu d'audit (problèmes numérotés par
--   pôle, chacun chiffré temps × volume, et le schéma des circuits), J+3 deux ou trois réponses par problème (l'équipe
--   retient), J+5 plan de mise en place (lots, ordre, dates, qui côté client ; les volumes relevés aident à fixer le prix à
--   la pièce). La restitution chez le client (J+7 à J+10) est l'étape suivante du parcours.
--
-- Une ligne par client (la dernière qui n'est pas à la corbeille fait foi). Claude écrit (ranger_synthese_audit) :
--   « problemes »     [{ code, fusionnes: [codes], titre, pole, r1: 'P3', minutes, fois_mois, source, reponses: [{ lettre, titre, recoit, effort, type }] }]
--                     les codes viennent des fiches poste (ATE-1, CPT-2…) et ne changent plus ;
--                     « type » (omega, pack, sur_mesure) reste interne : il ne s'écrit jamais au client.
--   « a_redemander »  [{ id, quoi, a_qui, code }] ; « circuits » [{ nom, etapes: [{ etape, qui, outil, ressaisie, problemes }] }]
--   « lots »          [{ numero, nom, problemes: [codes], debut, fin, qui_client, qui_omega, livre, charge_jours }]
--   « volumes »       [{ quoi, par_mois, source }] : interne, pour le prix à la pièce que Teo fixe lui-même.
--   « document »      le compte rendu d'audit et le plan, en cartes « ## Titre » (une carte « ## À régler avant l'envoi » reste interne).
-- L'équipe fait le reste dans l'app, jamais Claude : « choix » (la réponse retenue par problème), « recus » (ce qui est
-- revenu de la liste à redemander), « Valider », « Noter l'envoi ». « cout_horaire » : le coût d'une heure chez le client,
-- donné par lui au lancement ; sans lui, tout se dit en heures.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_syntheses_audit (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  mission_id uuid references public.equipe_missions_audit (id) on delete set null,
  problemes jsonb not null default '[]'::jsonb,
  a_redemander jsonb not null default '[]'::jsonb,
  circuits jsonb not null default '[]'::jsonb,
  lots jsonb not null default '[]'::jsonb,
  volumes jsonb not null default '[]'::jsonb,
  document text,
  cout_horaire numeric check (cout_horaire is null or (cout_horaire > 0 and cout_horaire < 1000)),
  choix jsonb not null default '{}'::jsonb,
  recus jsonb not null default '{}'::jsonb,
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
comment on table public.equipe_syntheses_audit is 'App équipe Omega : la synthèse et le plan d''un audit sur site (problèmes fusionnés et chiffrés, circuits, réponses retenues, lots, compte rendu d''audit à valider).';
create index if not exists equipe_syntheses_audit_client_idx on public.equipe_syntheses_audit (client_id);

drop trigger if exists equipe_syntheses_audit_toucher on public.equipe_syntheses_audit;
create trigger equipe_syntheses_audit_toucher before update on public.equipe_syntheses_audit
  for each row execute function public.equipe_toucher();

alter table public.equipe_syntheses_audit enable row level security;
revoke all on public.equipe_syntheses_audit from anon, authenticated;
grant select, insert, update on public.equipe_syntheses_audit to authenticated;
drop policy if exists "equipe_syntheses_audit : membres" on public.equipe_syntheses_audit;
create policy "equipe_syntheses_audit : membres" on public.equipe_syntheses_audit for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
