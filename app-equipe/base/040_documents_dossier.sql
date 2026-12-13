-- ══ 040 · UN DOCUMENT QUI S'OUVRE EN DOSSIER — 13/12/2026 ═══════════════════
-- Teo, 13/12 : « l'artefact complet, c'est long, c'est du défilement […] mets-le sous la forme de la fiche client ».
-- Un document trop long pour la feuille Bleu nuit (« Appliquer à Omega les leçons des vingt vidéos » : six onglets,
-- 268 lignes) s'ouvre comme une fiche : un aperçu, une page par onglet du Doc, des sous-pages, et chaque ligne de
-- tableau dans la feuille de droite (src/v2/efferd/pages/Dossier.tsx).
--
--   dossier   le nom du fichier du dossier (<cle>.json), que la construction de l'app copie dans dist/documents/ depuis
--             « Omega - documents/App Omega Équipe/ » (hors du dépôt, comme les PDF : le texte cite des prospects).
--             Vide : le document reste une feuille Bleu nuit, comme avant.
--
-- Le contenu (Markdown) du document reste obligatoire : ses titres ## donnent les parties du volet (« Dans ce
-- document »), dans l'ordre des pages du dossier, et c'est lui que montre une app plus ancienne, qui ne connaît pas
-- les dossiers. Une app à jour construite sans le fichier dit que le dossier manque et renvoie au Doc.
-- Sans cette colonne, l'app s'ouvre comme avant.
-- ═══════════════════════════════════════════════════════════════════════════

alter table public.equipe_documents_omega
  add column if not exists dossier text check (dossier is null or dossier ~ '^[a-z0-9]+(-[a-z0-9]+)*\.json$');
comment on column public.equipe_documents_omega.dossier is 'Nom du fichier du dossier (JSON) copié dans l''app à la construction, depuis « Omega - documents/App Omega Équipe/ ». Vide : feuille Bleu nuit.';
