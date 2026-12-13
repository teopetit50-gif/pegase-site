-- Omega Équipe : l'étape du parcours en 16 étapes, corrigée à la main.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- Décision de Teo (04/12/2026) : la barre latérale et la fiche client suivent le parcours complet,
-- 8 étapes pour vendre et 8 pour livrer (src/lib/parcours.js). L'app déduit l'étape de ce qui est rangé ;
-- une personne peut la corriger. Ces colonnes ne gardent que la correction : vide, l'app décide seule.
-- Rien d'autre ne change dans la table ; les anciennes colonnes statut et etape restent telles quelles.

alter table public.equipe_clients
  add column if not exists etape_parcours text,
  add column if not exists etape_parcours_le timestamptz,
  add column if not exists etape_parcours_par text;

alter table public.equipe_clients drop constraint if exists equipe_clients_etape_parcours_check;
alter table public.equipe_clients add constraint equipe_clients_etape_parcours_check check (
  etape_parcours is null or etape_parcours in (
    'mise-en-relation', 'r1', 'compte-rendu', 'reponses', 'demo', 'r2', 'proposition', 'signature',
    'lancement', 'audit-sur-site', 'synthese', 'restitution', 'mise-en-place', 'formation', 'demarrage', 'suivi-mensuel'
  )
);

comment on column public.equipe_clients.etape_parcours is
  'Étape du parcours corrigée à la main (16 clés, voir src/lib/parcours.js). Vide : l''app la déduit de ce qui est rangé.';
comment on column public.equipe_clients.etape_parcours_le is 'Quand l''étape a été corrigée à la main.';
comment on column public.equipe_clients.etape_parcours_par is 'Qui l''a corrigée.';
