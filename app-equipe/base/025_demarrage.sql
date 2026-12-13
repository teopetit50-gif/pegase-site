-- Omega Équipe : le démarrage chez le client (étape 13 du parcours), de la veille de la bascule à la fin de
-- l'accompagnement serré, confirmée par écrit par le client. Posé par apply_migration (connecteur Supabase) le
-- 06/12/2026, d'après la recherche du même jour (Teo : « lance la construction sans me demander »), avec ses réglages :
-- trente jours d'accompagnement serré, un point quotidien de quinze minutes la première semaine puis deux par semaine,
-- la sortie sur critères (jamais sur une date), l'ancien logiciel en lecture quatre-vingt-dix jours. Le calcul est dans
-- src/lib/demarrage.js, les écrans dans src/v2/daliro/DemarrageEquipe.tsx.
--
-- Une ligne par client (la dernière qui n'est pas à la corbeille fait foi) :
--   « le »           la date de la bascule (par défaut celle de la formation, sinon saisie par l'équipe)
--   « go »           { le, par, note } : le go de la veille, noté par l'équipe sur une courte liste objective
--   « controles »    [{ id, quoi, attendu, constate, juste (true|false|null), le, par }] : les contrôles chiffrés du jour J
--   « agents »       [{ id, nom, lot, reel_le, par, valideur }] : chaque agent passe d'« à blanc » au réel ; « valideur »,
--                    la personne qui valide ce qui part chez le client ; « par », qui l'a noté chez nous
--   « journal »      [{ id, type: question|incident, gravite: bloquant|gene|question, geste, qui, texte, reponse,
--                    cree_le, resolu_le, resolu_par, corrections: [{ le, par, texte }] }] : un seul journal, chaque correction tracée
--   « points »       [{ le, notes, par }] : les points de l'accompagnement (quotidiens la première semaine, puis deux par semaine)
--   « utilisateurs » [{ id, nom, gestes, autonome_le, par }] : chacun autonome sur ses gestes, noté par l'équipe
--   « cloture »      { mois, faite_le, par } : la première clôture du mois faite dans Omega
--   « mails »        { veille: { envoye_le, par, objet }, fin: { envoye_le, par, objet } } : partis de la page Mail
--   « fin »          { confirme_le, par } : la fin de l'accompagnement, confirmée par écrit par le client
-- Claude prépare (ranger_demarrage : la liste des contrôles, les questions et incidents dictés par Teo) ; l'équipe seule
-- note le go, un contrôle juste, un passage au réel, une résolution, un envoi et la fin confirmée. Comme les autres
-- tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_demarrages (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  mise_en_place_id uuid references public.equipe_mises_en_place (id) on delete set null,
  le date,
  go jsonb not null default '{}'::jsonb,
  controles jsonb not null default '[]'::jsonb,
  agents jsonb not null default '[]'::jsonb,
  journal jsonb not null default '[]'::jsonb,
  points jsonb not null default '[]'::jsonb,
  utilisateurs jsonb not null default '[]'::jsonb,
  cloture jsonb not null default '{}'::jsonb,
  mails jsonb not null default '{}'::jsonb,
  fin jsonb not null default '{}'::jsonb,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_demarrages is 'App équipe Omega : le démarrage chez le client (go de la veille, contrôles de bascule, agents passés au réel, journal des questions et incidents, trente jours d''accompagnement serré, fin confirmée par écrit).';
create index if not exists equipe_demarrages_client_idx on public.equipe_demarrages (client_id);

drop trigger if exists equipe_demarrages_toucher on public.equipe_demarrages;
create trigger equipe_demarrages_toucher before update on public.equipe_demarrages
  for each row execute function public.equipe_toucher();

alter table public.equipe_demarrages enable row level security;
revoke all on public.equipe_demarrages from anon, authenticated;
grant select, insert, update on public.equipe_demarrages to authenticated;
drop policy if exists "equipe_demarrages : membres" on public.equipe_demarrages;
create policy "equipe_demarrages : membres" on public.equipe_demarrages for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
