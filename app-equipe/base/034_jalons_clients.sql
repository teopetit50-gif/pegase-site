-- Omega Équipe : lot 4 (06/12/2026), ce qui suit la bascule chez le client. PAS ENCORE APPLIQUÉ : l'app s'ouvre sans
-- cette table (etat.jalonsClients = [], etat.tablesPosees.jalonsClients = faux) et n'y écrit rien tant qu'elle manque.
--
-- D'après les vidéos analysées le 06/12 (Palantir, YC, ServiceTitan), points 43 et 64 du document des 91 points :
--   « premier_resultat » { le, quoi, vu_par, note_par } : le premier résultat vu par le client (une relance partie, une
--                         facture fournisseur traitée), attendu dans les sept jours après la bascule ; au huitième jour
--                         sans lui, l'app le dit (src/lib/jalon-direction.js, etatPremierResultat) ;
--   « jalon »           { tenu_le, presents, demande, decision, note, note_par } : le jalon de direction, six à huit
--                         semaines après la bascule, une heure avec le dirigeant, Timothée et Teo ; le gain promis face
--                         au gain mesuré, puis la demande du module suivant. decision : module-suivant | se-revoir |
--                         pas-maintenant.
-- Une ligne par client (index unique sur client_id, hors corbeille). Les volontaires de la formation (point 50) et les
-- euros mesurés chaque mois (point 63) vont dans des colonnes jsonb existantes (equipe_formations.personnes,
-- equipe_suivis_mensuels.mois) : aucune colonne nouvelle ailleurs.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_jalons_clients (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  premier_resultat jsonb not null default '{}'::jsonb,
  jalon jsonb not null default '{}'::jsonb,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_jalons_clients_objets check (jsonb_typeof(premier_resultat) = 'object' and jsonb_typeof(jalon) = 'object')
);
comment on table public.equipe_jalons_clients is 'App équipe Omega (lot 4) : le premier résultat vu par le client après la bascule et le jalon de direction, six à huit semaines après.';
create unique index if not exists equipe_jalons_clients_client_idx on public.equipe_jalons_clients (client_id) where supprime_le is null;

drop trigger if exists equipe_jalons_clients_toucher on public.equipe_jalons_clients;
create trigger equipe_jalons_clients_toucher before update on public.equipe_jalons_clients
  for each row execute function public.equipe_toucher();

alter table public.equipe_jalons_clients enable row level security;
revoke all on public.equipe_jalons_clients from anon, authenticated;
grant select, insert, update on public.equipe_jalons_clients to authenticated;
drop policy if exists "equipe_jalons_clients : membres" on public.equipe_jalons_clients;
create policy "equipe_jalons_clients : membres" on public.equipe_jalons_clients for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

-- Coordination, 06/12/2026 : l'étape « Jalon de direction » (clé jalon-direction, src/lib/parcours.js) dans la contrainte de base/011.
-- Sans ce bloc, choisir l'étape à la main dans la fiche serait refusé par la base. L'app ne propose cette clé que si 034 est appliqué.
alter table public.equipe_clients drop constraint if exists equipe_clients_etape_parcours_check;
alter table public.equipe_clients add constraint equipe_clients_etape_parcours_check check (
  etape_parcours is null or etape_parcours in (
    'mise-en-relation', 'r1', 'compte-rendu', 'reponses', 'demo', 'r2', 'proposition', 'signature',
    'lancement', 'audit-sur-site', 'synthese', 'restitution', 'mise-en-place', 'formation', 'demarrage', 'jalon-direction', 'suivi-mensuel'
  )
);
comment on column public.equipe_clients.etape_parcours is
  'Étape du parcours corrigée à la main (17 clés, voir src/lib/parcours.js). Vide : l''app la déduit de ce qui est rangé.';
