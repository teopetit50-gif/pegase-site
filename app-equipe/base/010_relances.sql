-- Omega Équipe : les relances préparées chaque matin, que l'équipe valide une à une.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
--
-- Item 24 de la liste des automatisations (03/12/2026) : chaque matin, Claude (skill relances) lit dans l'app
-- les fiches à relancer (outil a_relancer : actions en retard, propositions sans réponse à J+3, J+7, J+14,
-- fiches en cours sans prochaine action) et prépare pour chacune le geste et le message (ranger_relances).
-- Les relances s'affichent dans l'écran Aujourd'hui, bloc « Relances prêtes ». Rien ne part tout seul :
-- la personne ouvre le message dans WhatsApp ou dans Mail, l'envoie elle-même, puis clique sur « Fait ».
--
-- « geste » : message (WhatsApp ou mail), appel, visite, mise_a_jour (la fiche est à mettre à jour, rien à envoyer).
-- « action », « action_le » : la prochaine action de la fiche au moment où la relance est préparée.
--   « Fait » la termine si elle est toujours celle de la fiche, puis pose « suite » comme nouvelle prochaine action.
-- « statut » : a_valider, faite, ecartee, ou remplacee (une relance plus récente a été préparée pour la même fiche).
--   Claude ne marque jamais une relance faite ou écartée : aucun outil ne le lui permet.
-- Une seule relance par fiche et par jour.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_relances (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  jour date not null,
  pour text,
  motif text not null check (motif in ('action_en_retard', 'proposition_sans_reponse', 'sans_action')),
  palier text check (palier in ('J+3', 'J+7', 'J+14')),
  geste text not null check (geste in ('message', 'appel', 'visite', 'mise_a_jour')),
  canal text check (canal in ('whatsapp', 'mail', 'telephone', 'sur_place')),
  action text,
  action_le date,
  proposition_id uuid references public.equipe_propositions (id) on delete set null,
  objet text,
  texte text,
  pourquoi text not null,
  suite text,
  suite_le date,
  statut text not null default 'a_valider' check (statut in ('a_valider', 'faite', 'ecartee', 'remplacee')),
  faite_le timestamptz,
  faite_par text,
  ecartee_le timestamptz,
  ecartee_par text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_relances is 'App équipe Omega : les relances préparées chaque matin (skill relances), validées une à une dans l''écran Aujourd''hui.';

create unique index if not exists equipe_relances_client_jour_idx on public.equipe_relances (client_id, jour) where supprime_le is null;
create index if not exists equipe_relances_jour_idx on public.equipe_relances (jour);

drop trigger if exists equipe_relances_toucher on public.equipe_relances;
create trigger equipe_relances_toucher before update on public.equipe_relances
  for each row execute function public.equipe_toucher();

alter table public.equipe_relances enable row level security;
revoke all on public.equipe_relances from anon, authenticated;
grant select, insert, update on public.equipe_relances to authenticated;

drop policy if exists "equipe_relances : membres" on public.equipe_relances;
create policy "equipe_relances : membres" on public.equipe_relances
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
