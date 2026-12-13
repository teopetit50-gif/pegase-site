-- Omega Équipe : la proposition, terminée le 05/12/2026 (« À trancher » en un clic, contrôle avant « Valider »).
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme les autres scripts de base/.
-- Les droits de la table ne changent pas (lire, ajouter, modifier, jamais effacer) : ce sont trois colonnes de plus.
--
-- « a_trancher » : ce que Claude prépare au rangement (src/lib/proposition.js, lireATrancher).
--   { base : le texte tel que Claude l'a rangé,
--     points : [{ id, titre, question, choix : [{ lettre, titre, detail, modifs : [{ remplacer, par }] }] }] }
--   Le texte affiché (contenu) est « base » plus la réécriture de chaque choix fait.
-- « tranches »   : les choix de Teo, faits dans l'app. { <id du point> : { choix, par, le, fige_le } }.
--   fige_le : Claude a rangé un nouveau texte après ce choix, qui le reprend.
-- « controle »   : ce qu'une personne a confirmé à la main dans le contrôle avant « Valider ».
--   { scenes : { P1 : { par, le } }, non : { P2 : { par, le } }, demarrer : { par, le }, prix : { par, le } }.
-- Le chiffrage (colonne existante) accepte aussi { options : [2 ou 3 options], a_fixer } : aucun changement de schéma.
-- La colonne a_envoyer_avant reste, ignorée : aucun délai ne s'affiche plus pour une proposition (Teo, 05/12/2026).

alter table public.equipe_propositions add column if not exists a_trancher jsonb;
alter table public.equipe_propositions add column if not exists tranches jsonb;
alter table public.equipe_propositions add column if not exists controle jsonb;

comment on column public.equipe_propositions.a_trancher is 'Les points à trancher préparés par Claude : texte de départ et choix, chacun avec sa réécriture.';
comment on column public.equipe_propositions.tranches is 'Les choix faits par Teo dans l''app, par point.';
comment on column public.equipe_propositions.controle is 'Ce qu''une personne a confirmé à la main dans le contrôle avant « Valider ».';
comment on column public.equipe_propositions.a_envoyer_avant is 'Ignorée depuis le 05/12/2026 : aucun délai ne s''affiche pour une proposition.';
