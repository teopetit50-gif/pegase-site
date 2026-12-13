-- Omega Équipe : le registre du socle (lot 3 de la méthode terrain, points 13, 52, 53, 54, 55 et 59).
-- Préparé le 06/12/2026. Rien n'est appliqué : la migration attend l'accord de Teo. Sans ces tables, l'app s'ouvre avec un
-- registre vide (TABLES_LOTS de src/donnees/depot.js rend etat.socle = [] et etat.socleMissions = []).
--
-- equipe_socle : une ligne par demande qui revient du terrain.
--   « nom » : la demande, en une phrase ; « sorte » : bricolage (fait vite chez un client, signalé) ou brique (prête pour
--   les suivants) ; « decision » : entre au socle, attend un deuxième client, reste chez le client (null = à trancher à la
--   revue du lundi), avec « tranchee_par » et « tranchee_le » (point 54 : chaque décision porte un nom) ;
--   « modeles » : avec les modèles, le service se renforce ou devient banal (point 13) ;
--   « sans_yacer » : posée sans Yacer, oui ou non, null tant qu'elle n'a pas été posée ; « refusee_terrain » et
--   « refus_note » : le terrain l'a refusée, et pourquoi ; « installe_par » : qui va l'installer (point 59) ;
--   « reglage_client » : un réglage du socle propre à un client (la traçabilité des explosifs chez Sodimat) ;
--   « remontees » : les identifiants des lignes « ce qui remonte au socle » du lot 2 rattachées à cette demande (le
--   registre ne les modifie jamais) ; « vus_chez » : un client noté à la main, [{ client_id, nom, le }] ;
--   « reponses » : les réponses retenues que cette brique couvre, « <id de equipe_reponses>:<P1> », pour la part du socle.
--
-- equipe_socle_missions : la brique laissée au socle par une mission, une ligne par synthèse d'audit (point 55).
--   « reponse » : brique (« brique_id » dit laquelle) ou aucune ; « par » et « le » : qui a répondu, et quand.
--
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_socle (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (length(btrim(nom)) > 0),
  detail text,
  sorte text not null default 'bricolage' check (sorte in ('bricolage', 'brique')),
  decision text check (decision is null or decision in ('entre', 'attend', 'reste')),
  tranchee_par text,
  tranchee_le date,
  modeles text check (modeles is null or modeles in ('renforce', 'banal')),
  sans_yacer boolean,
  refusee_terrain boolean not null default false,
  refus_note text,
  installe_par text,
  reglage_client boolean not null default false,
  remontees jsonb not null default '[]'::jsonb check (jsonb_typeof(remontees) = 'array'),
  vus_chez jsonb not null default '[]'::jsonb check (jsonb_typeof(vus_chez) = 'array'),
  reponses jsonb not null default '[]'::jsonb check (jsonb_typeof(reponses) = 'array'),
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_socle_tranchee check (decision is null or (tranchee_par is not null and tranchee_le is not null))
);
comment on table public.equipe_socle is 'App équipe Omega : le registre du socle, une ligne par demande revenue du terrain (lot 3, 06/12/2026).';
create index if not exists equipe_socle_a_trancher_idx on public.equipe_socle (decision) where supprime_le is null;

create table if not exists public.equipe_socle_missions (
  id uuid primary key default gen_random_uuid(),
  synthese_id uuid not null references public.equipe_syntheses_audit (id) on delete cascade,
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  mission_id uuid references public.equipe_missions_audit (id) on delete set null,
  reponse text not null check (reponse in ('brique', 'aucune')),
  brique_id uuid references public.equipe_socle (id) on delete set null,
  note text,
  par text not null check (length(btrim(par)) > 0),
  le date not null default current_date,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_socle_missions_brique check (reponse = 'aucune' or brique_id is not null)
);
comment on table public.equipe_socle_missions is 'App équipe Omega : la brique laissée au socle par chaque mission, une ligne par synthèse d''audit (lot 3, 06/12/2026).';
create unique index if not exists equipe_socle_missions_synthese_idx on public.equipe_socle_missions (synthese_id) where supprime_le is null;

drop trigger if exists equipe_socle_toucher on public.equipe_socle;
create trigger equipe_socle_toucher before update on public.equipe_socle
  for each row execute function public.equipe_toucher();
drop trigger if exists equipe_socle_missions_toucher on public.equipe_socle_missions;
create trigger equipe_socle_missions_toucher before update on public.equipe_socle_missions
  for each row execute function public.equipe_toucher();

alter table public.equipe_socle enable row level security;
revoke all on public.equipe_socle from anon, authenticated;
grant select, insert, update on public.equipe_socle to authenticated;
drop policy if exists "equipe_socle : membres" on public.equipe_socle;
create policy "equipe_socle : membres" on public.equipe_socle for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));

alter table public.equipe_socle_missions enable row level security;
revoke all on public.equipe_socle_missions from anon, authenticated;
grant select, insert, update on public.equipe_socle_missions to authenticated;
drop policy if exists "equipe_socle_missions : membres" on public.equipe_socle_missions;
create policy "equipe_socle_missions : membres" on public.equipe_socle_missions for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
