-- App équipe Omega, étape 3 (03/12/2026) : le lien entre un rendez-vous de l'app et son reflet dans Google Agenda.
-- Appliquée sur le projet Supabase le 03/12/2026 (migration « equipe_rendez_vous_google »).
-- Aucune autorisation Google n'est gardée en base : elle reste sur le Mac de la personne.
-- Les droits de la table (lecture, ajout, modification pour un compte connecté, jamais DELETE) couvrent ces colonnes.

alter table public.equipe_rendez_vous
  add column if not exists google_event_id text,
  add column if not exists google_compte text,
  add column if not exists google_maj text;

comment on column public.equipe_rendez_vous.google_event_id is 'L''événement Google Agenda qui reflète ce rendez-vous, s''il y en a un.';
comment on column public.equipe_rendez_vous.google_compte is 'Le compte Google où se trouve cet événement.';
comment on column public.equipe_rendez_vous.google_maj is 'La marque de mise à jour de l''événement Google au dernier accord avec l''app.';
