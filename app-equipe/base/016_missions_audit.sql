-- Omega Équipe : la mission d'audit sur site d'un client (qui part, quand, comment) et les renforts de l'équipe.
-- Posé par apply_migration (connecteur Supabase) le 05/12/2026.
--
-- Le plan « Omega : grandir et auditer sur site, de A à Z » (décidé avec l'équipe le 03/12/2026) fixe le déroulé :
--   avant (J-10 à J-1), deux jours sur place heure par heure, après (J+1 à J+10), et la liste « l'audit est fini quand… ».
-- Les fiches poste restent dans equipe_fiches_poste ; la mission dit qui les mène, quand et dans quel ordre.
--
-- equipe_missions_audit
--   « debut » : le jour 1 sur place (vide tant que la date n'est pas fixée) ; « jours » : le nombre de jours sur place.
--   « auditeurs » : [{ lettre: 'A', nom: 'Teo', renfort_id: null }] ; la lettre sert au programme.
--   « etapes » : ce que l'équipe a coché, par clé (src/lib/missions-audit.js) : { 'j-10': { le, par, note } }.
--     Les cases se cochent dans l'app, par l'équipe, jamais par Claude.
--   « programme » : [{ jour: 1, debut: '09:00', fin: '12:30', qui: 'A' | 'B' | 'tous', quoi, fiches: [uuid] }].
-- equipe_renforts
--   Les freelances à la journée (décision du 03/12/2026) : profil, niveau (il regarde, il mène, seul), tarif.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_missions_audit (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  debut date,
  jours integer not null default 2 check (jours between 1 and 10),
  lieu text,
  referent text,
  auditeurs jsonb not null default '[]'::jsonb,
  etapes jsonb not null default '{}'::jsonb,
  programme jsonb not null default '[]'::jsonb,
  notes text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_missions_audit is 'App équipe Omega : la mission d''audit sur site d''un client (dates, auditeurs, étapes avant et après, programme des jours sur place).';
create index if not exists equipe_missions_audit_client_idx on public.equipe_missions_audit (client_id);

drop trigger if exists equipe_missions_audit_toucher on public.equipe_missions_audit;
create trigger equipe_missions_audit_toucher before update on public.equipe_missions_audit
  for each row execute function public.equipe_toucher();

alter table public.equipe_missions_audit enable row level security;
revoke all on public.equipe_missions_audit from anon, authenticated;
grant select, insert, update on public.equipe_missions_audit to authenticated;
drop policy if exists "equipe_missions_audit : membres" on public.equipe_missions_audit;
create policy "equipe_missions_audit : membres" on public.equipe_missions_audit for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

create table if not exists public.equipe_renforts (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  profil text not null check (profil in ('auditeur', 'consultant', 'developpeur')),
  niveau text not null default 'nouveau' check (niveau in ('nouveau', 'regarde', 'mene', 'seul')),
  statut text not null default 'piste' check (statut in ('piste', 'accueilli', 'actif', 'arrete')),
  tarif_jour numeric check (tarif_jour is null or tarif_jour > 0),
  zone text,
  contact text,
  forme_par text,
  notes text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_renforts is 'App équipe Omega : les renforts à la journée (auditeurs, consultants, développeur), leur niveau et qui les forme.';

drop trigger if exists equipe_renforts_toucher on public.equipe_renforts;
create trigger equipe_renforts_toucher before update on public.equipe_renforts
  for each row execute function public.equipe_toucher();

alter table public.equipe_renforts enable row level security;
revoke all on public.equipe_renforts from anon, authenticated;
grant select, insert, update on public.equipe_renforts to authenticated;
drop policy if exists "equipe_renforts : membres" on public.equipe_renforts;
create policy "equipe_renforts : membres" on public.equipe_renforts for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
