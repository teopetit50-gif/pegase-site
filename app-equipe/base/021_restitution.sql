-- Omega Équipe : l'étape Restitution du parcours (J+7 à J+10 après l'audit sur site).
-- Posé par apply_migration (connecteur Supabase) le 06/12/2026, validé par Teo (« oui construit »).
--
-- La restitution suit les méthodes relevées le 06/12/2026 : l'appel « pas de surprise » au dirigeant deux jours avant,
-- la réunion qui commence par la réponse, ses circuits qu'il corrige, la grille gain et effort où il choisit le premier
-- lot, des noms et des dates, puis le récapitulatif sous 24 heures qu'il confirme par retour de mail.
--
-- Un seul changement : une fiche d'audit peut être celle de la restitution (version « RESTITUTION »). Elle porte la
-- préparation et l'appel (son texte), et la salle de la réunion dans ses réponses (clés « rst.* » : circuits corrigés,
-- problèmes confirmés, premier lot choisi, qui et quand par lot, sa décision, l'envoi du récapitulatif, le plan validé).
-- Même table, mêmes droits que les autres fiches d'audit.

alter table public.equipe_audits drop constraint if exists equipe_audits_version_check;
alter table public.equipe_audits add constraint equipe_audits_version_check check (version in ('R1', 'R2', 'LANCEMENT', 'RESTITUTION'));
