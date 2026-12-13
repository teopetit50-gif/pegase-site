-- Omega Équipe : les pièces d'un client (documents, exports, photos, captures, vocaux) et l'accès par client.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 001_tables.sql.
-- Étape 1 de la plateforme d'audit (Teo, 04/12/2026).
--
-- L'accès par client :
--   equipe_membres.portee   « tous » : tous les clients, comme avant (les associés) ;
--                            « clients » : seulement les clients ouverts dans equipe_acces (un renfort, un freelance).
--   equipe_membres.sensible  voit les pièces sensibles des clients qu'il voit (pour un membre « tous »).
--   equipe_acces             un client ouvert à un membre « clients », et s'il en voit les pièces sensibles.
--   Ce qui ne tient à aucun client (tâches d'équipe, groupes, rendez-vous sans fiche) reste aux membres « tous ».
--   Les comptes inscrits au 04/12/2026 sont ceux des associés : « tous », avec les pièces sensibles.
--
-- Les pièces : une ligne par fichier dans equipe_pieces, le fichier dans l'espace privé « audit-pieces »,
-- au chemin <client_id>/<id de la pièce>/<nom du fichier>. Qui peut lire le fichier se décide sur sa ligne :
-- voir le client, et avoir le droit « sensible » si la pièce est sensible. Cocher ou décocher « sensible »
-- change donc l'accès au fichier aussitôt, sans le déplacer.
--   etat : envoi (la ligne existe, le fichier part), recue (le fichier est arrivé), echec (l'envoi a échoué).
-- Comme les autres tables : aucun droit d'effacer, ni en base ni dans l'espace de stockage ; la corbeille est supprime_le.

begin;

-- ——— la portée de chaque compte ———
alter table public.equipe_membres
  add column if not exists portee text not null default 'tous' check (portee in ('tous', 'clients')),
  add column if not exists sensible boolean not null default false;
update public.equipe_membres set sensible = true where cree_le <= '2026-12-04T23:59:59-04:00';

-- ——— les clients ouverts à un membre « clients » ———
create table if not exists public.equipe_acces (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.equipe_membres (user_id) on delete cascade,
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  sensible boolean not null default false,
  donne_par text,
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  unique (user_id, client_id)
);
comment on table public.equipe_acces is 'App équipe Omega : les clients ouverts à un membre de portée « clients », et s''il en voit les pièces sensibles.';
create index if not exists equipe_acces_client_idx on public.equipe_acces (client_id);

-- ——— qui voit quoi : trois questions posées par les règles ci-dessous ———
create or replace function public.equipe_voit_tout() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid()) and m.portee = 'tous');
$$;

create or replace function public.equipe_voit_client(client uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.equipe_membres m
    where m.user_id = (select auth.uid())
      and (m.portee = 'tous'
        or exists (select 1 from public.equipe_acces a where a.user_id = m.user_id and a.client_id = client and a.supprime_le is null))
  );
$$;

create or replace function public.equipe_voit_sensible(client uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.equipe_membres m
    where m.user_id = (select auth.uid())
      and ((m.portee = 'tous' and m.sensible)
        or exists (select 1 from public.equipe_acces a where a.user_id = m.user_id and a.client_id = client and a.sensible and a.supprime_le is null))
  );
$$;

revoke all on function public.equipe_voit_tout() from public, anon;
revoke all on function public.equipe_voit_client(uuid) from public, anon;
revoke all on function public.equipe_voit_sensible(uuid) from public, anon;
grant execute on function public.equipe_voit_tout() to authenticated;
grant execute on function public.equipe_voit_client(uuid) to authenticated;
grant execute on function public.equipe_voit_sensible(uuid) to authenticated;

-- ——— les pièces ———
create table if not exists public.equipe_pieces (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  fiche_id uuid references public.equipe_fiches_poste (id) on delete set null,
  titre text not null check (length(titre) between 1 and 200),
  type text not null default 'document' check (type in ('document', 'export', 'photo', 'capture', 'vocal', 'autre')),
  nom_fichier text not null check (length(nom_fichier) between 1 and 200),
  chemin text not null unique,
  mime text,
  taille bigint check (taille is null or taille >= 0),
  sensible boolean not null default false,
  origine text not null default 'sur_place' check (origine in ('sur_place', 'mail', 'whatsapp', 'autre')),
  etat text not null default 'envoi' check (etat in ('envoi', 'recue', 'echec')),
  note text check (note is null or length(note) <= 2000),
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_pieces_chemin check (chemin like client_id::text || '/' || id::text || '/_%')
);
comment on table public.equipe_pieces is 'App équipe Omega : les pièces d''un client (documents, exports, photos, captures, vocaux), le fichier dans l''espace audit-pieces.';
create index if not exists equipe_pieces_client_idx on public.equipe_pieces (client_id);
create index if not exists equipe_pieces_fiche_idx on public.equipe_pieces (fiche_id);

drop trigger if exists equipe_pieces_toucher on public.equipe_pieces;
create trigger equipe_pieces_toucher before update on public.equipe_pieces
  for each row execute function public.equipe_toucher();
drop trigger if exists equipe_acces_toucher on public.equipe_acces;
create trigger equipe_acces_toucher before update on public.equipe_acces
  for each row execute function public.equipe_toucher();

-- ——— droits : lire, ajouter, modifier ; jamais effacer ———
alter table public.equipe_pieces enable row level security;
alter table public.equipe_acces enable row level security;
revoke all on public.equipe_pieces, public.equipe_acces from anon, authenticated;
grant select, insert, update on public.equipe_pieces, public.equipe_acces to authenticated;

drop policy if exists "equipe_pieces : par client" on public.equipe_pieces;
create policy "equipe_pieces : par client" on public.equipe_pieces for all to authenticated
  using (public.equipe_voit_client(client_id) and (not sensible or public.equipe_voit_sensible(client_id)))
  with check (public.equipe_voit_client(client_id) and (not sensible or public.equipe_voit_sensible(client_id)));

-- Un membre « tous » donne et retire les accès ; un membre « clients » voit seulement les siens.
drop policy if exists "equipe_acces : lire" on public.equipe_acces;
create policy "equipe_acces : lire" on public.equipe_acces for select to authenticated
  using ((select public.equipe_voit_tout()) or user_id = (select auth.uid()));
drop policy if exists "equipe_acces : donner" on public.equipe_acces;
create policy "equipe_acces : donner" on public.equipe_acces for insert to authenticated
  with check ((select public.equipe_voit_tout()));
drop policy if exists "equipe_acces : changer" on public.equipe_acces;
create policy "equipe_acces : changer" on public.equipe_acces for update to authenticated
  using ((select public.equipe_voit_tout())) with check ((select public.equipe_voit_tout()));

-- ——— les tables d'avant passent à l'accès par client (même résultat pour un membre « tous ») ———
drop policy if exists "equipe_clients : membres" on public.equipe_clients;
drop policy if exists "equipe_clients : par client" on public.equipe_clients;
create policy "equipe_clients : par client" on public.equipe_clients for all to authenticated
  using ((select public.equipe_voit_tout()) or public.equipe_voit_client(id))
  with check ((select public.equipe_voit_tout()) or public.equipe_voit_client(id));

do $$
declare t text;
begin
  foreach t in array array['equipe_suivi', 'equipe_documents', 'equipe_audits', 'equipe_comptes_rendus', 'equipe_propositions',
                           'equipe_reponses', 'equipe_fiches_poste', 'equipe_relances']
  loop
    execute format('drop policy if exists %I on public.%I', t || ' : membres', t);
    execute format('drop policy if exists %I on public.%I', t || ' : par client', t);
    execute format('create policy %I on public.%I for all to authenticated
      using ((select public.equipe_voit_tout()) or public.equipe_voit_client(client_id))
      with check ((select public.equipe_voit_tout()) or public.equipe_voit_client(client_id))', t || ' : par client', t);
  end loop;
end $$;

-- Un rendez-vous sans fiche (17 au 04/12/2026, souvent pris dans l'agenda de Teo) reste aux membres « tous ».
drop policy if exists "equipe_rendez_vous : membres" on public.equipe_rendez_vous;
drop policy if exists "equipe_rendez_vous : par client" on public.equipe_rendez_vous;
create policy "equipe_rendez_vous : par client" on public.equipe_rendez_vous for all to authenticated
  using ((select public.equipe_voit_tout()) or (client_id is not null and public.equipe_voit_client(client_id)))
  with check ((select public.equipe_voit_tout()) or (client_id is not null and public.equipe_voit_client(client_id)));

do $$
declare t text;
begin
  foreach t in array array['equipe_groupes', 'equipe_groupe_societes', 'equipe_taches']
  loop
    execute format('drop policy if exists %I on public.%I', t || ' : membres', t);
    execute format('drop policy if exists %I on public.%I', t || ' : equipe', t);
    execute format('create policy %I on public.%I for all to authenticated
      using ((select public.equipe_voit_tout())) with check ((select public.equipe_voit_tout()))', t || ' : equipe', t);
  end loop;
end $$;

-- ——— l'espace de stockage : privé, 50 Mo par fichier, ni remplacement ni effacement ———
insert into storage.buckets (id, name, public, file_size_limit)
values ('audit-pieces', 'audit-pieces', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

-- Le fichier se lit si sa pièce se lit (client vu, droit « sensible » si besoin), et s'envoie seulement
-- au chemin déclaré par une pièce encore « en envoi ».
create or replace function public.equipe_piece_du_fichier(nom text, pour_envoi boolean) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.equipe_pieces p
    where p.chemin = nom
      and p.client_id::text = split_part(nom, '/', 1)
      and p.id::text = split_part(nom, '/', 2)
      and (not pour_envoi or p.etat = 'envoi')
      and public.equipe_voit_client(p.client_id)
      and (not p.sensible or public.equipe_voit_sensible(p.client_id))
  );
$$;
revoke all on function public.equipe_piece_du_fichier(text, boolean) from public, anon;
grant execute on function public.equipe_piece_du_fichier(text, boolean) to authenticated;

drop policy if exists "audit-pieces : lire" on storage.objects;
create policy "audit-pieces : lire" on storage.objects for select to authenticated
  using (bucket_id = 'audit-pieces' and public.equipe_piece_du_fichier(name, false));
drop policy if exists "audit-pieces : envoyer" on storage.objects;
create policy "audit-pieces : envoyer" on storage.objects for insert to authenticated
  with check (bucket_id = 'audit-pieces' and public.equipe_piece_du_fichier(name, true));

commit;
