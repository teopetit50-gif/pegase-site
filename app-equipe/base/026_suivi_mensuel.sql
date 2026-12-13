-- Omega Équipe : le suivi mensuel du client (étape 14 du parcours, la dernière), une fois Omega en service chez lui.
-- Posé par apply_migration (connecteur Supabase) le 06/12/2026, après la recherche des étapes suivantes demandée par Teo
-- (« lance la construction sans me redemander »), avec ses réglages : un point par mois, un bilan tous les trois mois,
-- trois états de santé. Le calcul est dans src/lib/suivi-mensuel.js, les écrans dans src/v2/daliro/SuiviMensuelEquipe.tsx.
--
-- Une ligne par client (la dernière qui n'est pas à la corbeille fait foi). La base de départ est la synthèse de l'audit
-- (les heures par mois de chaque problème, le coût d'une heure) : la table ne garde que ce qu'on note chaque mois.
--   « mois »          [{ mois: 'AAAA-MM', point_le, mesures: [{ code, heures_mois, source }], volumes: [{ agent, traites, accords }],
--                       satisfaction (0 à 10, une question), notes, envoye_le, par, objet, doc: mois|trimestre }]
--   « ameliorations » [{ id, texte, origine: point|incident|agent|equipe, cree_le, prevue_pour: 'AAAA-MM', faite_le }]
--   « demandes »      [{ id, texte, montant (€ HT, chiffré par Teo), chiffre_le, validee_le (son accord écrit), clos_le }]
--   « incidents »     [{ id, texte, le, clos_le }] : ce qui coince
--   « interlocuteur » { nom, role, depuis, precedent: { nom, jusqu_au } } : qui suit chez le client, et depuis quand
--   « abonnement »    ce que coûte Omega au client par mois, en € HT, posé par Teo (pour le retour sur investissement du bilan)
-- La santé du client se calcule, elle ne s'écrit pas : elle reste interne. Claude prépare (ranger_suivi_mensuel) ; l'équipe
-- seule note une mesure, une note de satisfaction, un montant, un point tenu, un envoi, un accord. Comme les autres tables :
-- aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_suivis_mensuels (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  synthese_id uuid references public.equipe_syntheses_audit (id) on delete set null,
  mois jsonb not null default '[]'::jsonb,
  ameliorations jsonb not null default '[]'::jsonb,
  demandes jsonb not null default '[]'::jsonb,
  incidents jsonb not null default '[]'::jsonb,
  interlocuteur jsonb not null default '{}'::jsonb,
  abonnement numeric check (abonnement is null or abonnement >= 0),
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_suivis_mensuels is 'App équipe Omega : le suivi mensuel du client (point du mois contre la base de l''audit, bilan du trimestre, améliorations, demandes en plus, ce qui coince, interlocuteur).';
create index if not exists equipe_suivis_mensuels_client_idx on public.equipe_suivis_mensuels (client_id);

drop trigger if exists equipe_suivis_mensuels_toucher on public.equipe_suivis_mensuels;
create trigger equipe_suivis_mensuels_toucher before update on public.equipe_suivis_mensuels
  for each row execute function public.equipe_toucher();

alter table public.equipe_suivis_mensuels enable row level security;
revoke all on public.equipe_suivis_mensuels from anon, authenticated;
grant select, insert, update on public.equipe_suivis_mensuels to authenticated;
drop policy if exists "equipe_suivis_mensuels : membres" on public.equipe_suivis_mensuels;
create policy "equipe_suivis_mensuels : membres" on public.equipe_suivis_mensuels for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
