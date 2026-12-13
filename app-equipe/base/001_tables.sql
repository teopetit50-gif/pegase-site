-- ══════════════════════════════════════════════════════════════════════
-- APP ÉQUIPE OMEGA — les tables propres à l'app (02/12/2026)
--
-- Projet Supabase du tableau des associés (ohwolvyjtceisvtkiftb), schéma
-- public, préfixe equipe_. Aucune table du tableau n'est modifiée.
--
-- Accès : réservé aux comptes inscrits dans equipe_membres (Teo seul
-- pour l'instant). Ajouter quelqu'un de l'équipe = une ligne dans
-- equipe_membres, rien d'autre.
--
-- Suppressions : aucun droit DELETE n'est donné à l'app. « Supprimer »
-- remplit supprime_le (corbeille) ; rien ne s'efface pour de bon.
--
-- Posé par execute_sql (connecteur Supabase), sans ligne dans
-- schema_migrations, pour ne pas gêner la chaîne de migrations du
-- dépôt omega-metiers.
-- ══════════════════════════════════════════════════════════════════════

begin;

-- ——— qui a le droit d'ouvrir l'app ———
create table public.equipe_membres (
  user_id uuid primary key references auth.users (id) on delete cascade,
  nom text not null,
  role text not null default 'Administration',
  cree_le timestamptz not null default now()
);
comment on table public.equipe_membres is 'App équipe Omega : les comptes autorisés. Une ligne par compte.';

-- ——— les clients et prospects suivis ———
create table public.equipe_clients (
  id uuid primary key default gen_random_uuid(),
  -- la fiche du tableau des associés d'où elle vient (public.prospects.id), vide pour une fiche créée ici
  origine_id uuid unique,
  nom text not null,
  contact text,
  secteur text,
  territoire text,
  email text,
  telephone text,
  source text,
  statut text not null default 'nouveau' check (statut in ('nouveau', 'contacte', 'rdv', 'pilote', 'client', 'perdu')),
  etape text,
  prochaine_action text,
  prochaine_action_le date,
  notes text,
  suivi_par text,
  voie text,
  probleme text,
  probleme_chiffre text,
  priorites_dirigeant text,
  porteur text,
  proposition jsonb,
  couleur text,
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_clients is 'App équipe Omega : les fiches clients. Donnée personnelle B2B : en base seulement, jamais dans le dépôt.';
create index equipe_clients_statut on public.equipe_clients (statut) where supprime_le is null;

-- ——— le suivi : une ligne datée par note, appel, prochaine action ou changement de statut ———
create table public.equipe_suivi (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  type text not null check (type in ('note', 'appel', 'action', 'statut')),
  contenu text,
  -- la date de l'entrée (le jour de l'appel, de la note…), pas forcément celle de la saisie
  date_le timestamptz not null default now(),
  -- pour une prochaine action : son échéance, et le moment où elle a été faite
  echeance date,
  fait_le timestamptz,
  -- pour un changement de statut
  ancien_statut text,
  nouveau_statut text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_suivi is 'App équipe Omega : l''historique de suivi d''un client, une entrée datée par ligne.';
create index equipe_suivi_client on public.equipe_suivi (client_id, date_le desc);
create index equipe_suivi_recent on public.equipe_suivi (date_le desc) where supprime_le is null;

-- ——— l'agenda ———
create table public.equipe_rendez_vous (
  id uuid primary key default gen_random_uuid(),
  -- le rendez-vous du tableau des associés d'où il vient (public.rendez_vous.id)
  origine_id uuid unique,
  client_id uuid references public.equipe_clients (id) on delete set null,
  titre text not null,
  debut timestamptz not null,
  fin timestamptz,
  duree_min integer,
  type text not null default 'rdv' check (type in ('rdv', 'call', 'recontact')),
  lieu text,
  notes text,
  preparation text,
  lien_visio text,
  associe text,
  avec_teo boolean not null default true,
  invite_nom text,
  invite_email text,
  invite_telephone text,
  fait boolean not null default false,
  fait_le timestamptz,
  annule_le timestamptz,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_rendez_vous is 'App équipe Omega : les rendez-vous de l''agenda, rattachés à un client quand c''est le cas.';
create index equipe_rdv_debut on public.equipe_rendez_vous (debut) where supprime_le is null;
create index equipe_rdv_client on public.equipe_rendez_vous (client_id);

-- ——— les pages rattachées à un client (préparation, audit, proposition, démo) ———
create table public.equipe_documents (
  id uuid primary key default gen_random_uuid(),
  origine_id uuid unique,
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  type text,
  titre text,
  url text,
  notes text,
  cree_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_documents is 'App équipe Omega : les pages rattachées à un client.';
create index equipe_documents_client on public.equipe_documents (client_id);

-- ——— maj_le suit chaque modification ———
create function public.equipe_toucher() returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  new.maj_le := now();
  return new;
end;
$$;
revoke all on function public.equipe_toucher() from public, anon, authenticated;

create trigger equipe_clients_toucher before update on public.equipe_clients
  for each row execute function public.equipe_toucher();
create trigger equipe_rdv_toucher before update on public.equipe_rendez_vous
  for each row execute function public.equipe_toucher();

-- ——— droits : rien pour anon ; lecture, ajout, modification pour un compte connecté ; jamais DELETE ———
revoke all on public.equipe_membres, public.equipe_clients, public.equipe_suivi, public.equipe_rendez_vous, public.equipe_documents from anon, authenticated;
grant select on public.equipe_membres to authenticated;
grant select, insert, update on public.equipe_clients, public.equipe_suivi, public.equipe_rendez_vous, public.equipe_documents to authenticated;

-- ——— RLS : seuls les comptes de equipe_membres voient et écrivent ———
alter table public.equipe_membres enable row level security;
alter table public.equipe_clients enable row level security;
alter table public.equipe_suivi enable row level security;
alter table public.equipe_rendez_vous enable row level security;
alter table public.equipe_documents enable row level security;

create policy "equipe_membres : ma ligne" on public.equipe_membres
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy "equipe_clients : membres" on public.equipe_clients
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

create policy "equipe_suivi : membres" on public.equipe_suivi
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

create policy "equipe_rendez_vous : membres" on public.equipe_rendez_vous
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

create policy "equipe_documents : membres" on public.equipe_documents
  for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

commit;
