-- Omega Équipe : la mise en place chez le client (étape 12 du parcours), du plan validé par écrit à « Omega prêt ».
-- Posé par apply_migration (connecteur Supabase) le 06/12/2026, validé par Teo (« go ») avec ses trois réglages :
-- le lot 1 visé à 30 jours au plus après « Plan validé », deux semaines à blanc pour les agents, deux heures par semaine
-- du référent. Le calcul est dans src/lib/mise-en-place.js, les écrans dans src/v2/daliro/MiseEnPlaceEquipe.tsx.
--
-- Une ligne par client (la dernière qui n'est pas à la corbeille fait foi). Les lots sont ceux du plan arrêté en
-- réunion de restitution (src/lib/restitution.js, planArrete) ; la table ne garde que leur suivi :
--   « lots »       { [numero]: { creneau, parametrage: a_faire|en_cours|montre|pret, pret_le, seances: [{ le, remarques }], feu_vert: { le, par } } }
--   « donnees »    [{ id, cle, quoi, fichier, qui, controles: [libellés], demande_le, recu_le, essais: [{ n, le, controles: [{ quoi, source, omega }], note }],
--                    valide_le, valide_par (le responsable chez le client), note_par, sans_objet }]
--   « agents »     [{ id, nom, lot, debut, seuil (en %), cas: [{ type, accords, ecarts }], notes }] : à blanc, l'agent ne fait rien partir
--   « scenarios »  [{ id, lot, code, titre, etapes, attendu, resultat: reussi|reserve|echec, bloquante, note, joue_le, cree_le }]
--   « pv »         { [numero]: { envoye_le, envoye_par, objet, signe_le, signe_note_par } }
--   « journal »    [{ id, type: risque|action|probleme|decision|demande, texte, qui, pour_le, cree_le, clos_le,
--                    montant (€ HT, une demande en plus, chiffrée par Teo), chiffre_le, validee_le }]
--   « points »     [{ semaine (lundi), envoye_le, par, objet }] : le point de la semaine, parti de Mail
--   « facture_electronique » { plateforme, verifie_le, par } ; « retour » { prevu_le, par, note } : le retour arrière.
-- Claude prépare (ranger_mise_en_place) ; l'équipe seule note un fichier reçu, une validation, un PV signé, un montant,
-- le feu vert. Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_mises_en_place (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  synthese_id uuid references public.equipe_syntheses_audit (id) on delete set null,
  lots jsonb not null default '{}'::jsonb,
  donnees jsonb not null default '[]'::jsonb,
  agents jsonb not null default '[]'::jsonb,
  scenarios jsonb not null default '[]'::jsonb,
  pv jsonb not null default '{}'::jsonb,
  journal jsonb not null default '[]'::jsonb,
  points jsonb not null default '[]'::jsonb,
  facture_electronique jsonb not null default '{}'::jsonb,
  retour jsonb not null default '{}'::jsonb,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_mises_en_place is 'App équipe Omega : la mise en place chez le client (reprise des données, paramétrage, agents à blanc, recette et PV, point de la semaine, journal, feu vert par lot).';
create index if not exists equipe_mises_en_place_client_idx on public.equipe_mises_en_place (client_id);

drop trigger if exists equipe_mises_en_place_toucher on public.equipe_mises_en_place;
create trigger equipe_mises_en_place_toucher before update on public.equipe_mises_en_place
  for each row execute function public.equipe_toucher();

alter table public.equipe_mises_en_place enable row level security;
revoke all on public.equipe_mises_en_place from anon, authenticated;
grant select, insert, update on public.equipe_mises_en_place to authenticated;
drop policy if exists "equipe_mises_en_place : membres" on public.equipe_mises_en_place;
create policy "equipe_mises_en_place : membres" on public.equipe_mises_en_place for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
