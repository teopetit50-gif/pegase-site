-- Omega Équipe : la page suivie de la proposition, sur omegaai.fr (brique 4, 05/12/2026).
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme les autres scripts de base/.
--
-- Le parcours :
--   1. Claude fait la page (skill proposition, mettre-en-page.py) et la range avec ranger_page_proposition :
--      page_html, et page_texte (le texte d'où elle a été faite, pour savoir si elle est à jour).
--   2. Teo la publie dans l'onglet Proposition : page_en_ligne reçoit une copie de page_html, et la base tire
--      le jeton du lien (omegaai.fr/proposition/<jeton>) et le sel des lecteurs. Les deux ne changent plus jamais :
--      le lien envoyé au client reste le même, même après « Retirer » puis « Publier ».
--      Claude peut refaire la page autant qu'il veut : rien ne change en ligne sans le clic de Teo.
--   3. omegaai.fr sert page_en_ligne par proposition_en_ligne(jeton), et note la lecture par noter_lecture(...).
--
-- La mesure de lecture (equipe_propositions_lectures) ne dépose aucun cookie et ne garde ni l'adresse IP ni le
-- navigateur : le site en fait une empreinte (sha256), que la base sale avec le sel de la proposition. Une ligne
-- par ouverture de la page : nombre d'ouvertures, lecteurs distincts (environ), temps de lecture, parties lues.
-- Conservation : 13 mois au plus (noter_lecture efface les lignes plus anciennes).

-- ——— la page, sur la proposition ———
alter table public.equipe_propositions add column if not exists page_html text;
alter table public.equipe_propositions add column if not exists page_texte text;
alter table public.equipe_propositions add column if not exists page_faite_le timestamptz;
alter table public.equipe_propositions add column if not exists page_en_ligne text;
alter table public.equipe_propositions add column if not exists page_jeton text;
alter table public.equipe_propositions add column if not exists page_sel text;
alter table public.equipe_propositions add column if not exists page_publiee_le timestamptz;
alter table public.equipe_propositions add column if not exists page_publiee_par text;
alter table public.equipe_propositions add column if not exists page_retiree_le timestamptz;

comment on column public.equipe_propositions.page_html is 'La dernière page faite par Claude (ranger_page_proposition). Pas en ligne tant que Teo ne la publie pas.';
comment on column public.equipe_propositions.page_texte is 'Le texte (contenu) d''où la page a été faite : si contenu a changé depuis, la page est à refaire.';
comment on column public.equipe_propositions.page_en_ligne is 'La page servie sur omegaai.fr/proposition/<jeton> : copie de page_html faite par « Publier ».';
comment on column public.equipe_propositions.page_jeton is 'Le jeton du lien, tiré par la base à la première publication, jamais changé ensuite.';
comment on column public.equipe_propositions.page_sel is 'Le sel des empreintes de lecteurs, tiré avec le jeton. Jamais rendu par les fonctions publiques.';
comment on column public.equipe_propositions.page_retiree_le is 'Rempli par « Retirer » : la page n''est plus servie. « Publier » le vide.';

alter table public.equipe_propositions drop constraint if exists equipe_propositions_page_jeton_forme;
alter table public.equipe_propositions add constraint equipe_propositions_page_jeton_forme check (page_jeton is null or page_jeton ~ '^[0-9a-f]{32}$');
create unique index if not exists equipe_propositions_page_jeton on public.equipe_propositions (page_jeton) where page_jeton is not null;

-- Le jeton et le sel ne viennent que de la base. Une page ne se met en ligne que sur une proposition validée.
create or replace function public.equipe_propositions_page() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.page_jeton := null;
    new.page_sel := null;
  else
    new.page_jeton := old.page_jeton;
    new.page_sel := old.page_sel;
  end if;
  if new.page_en_ligne is not null
     and (tg_op = 'INSERT' or new.page_en_ligne is distinct from old.page_en_ligne)
     and new.validee_le is null then
    raise exception 'La proposition doit être validée par Teo avant que sa page soit mise en ligne.';
  end if;
  if new.page_en_ligne is not null and new.page_jeton is null then
    new.page_jeton := replace(gen_random_uuid()::text, '-', '');
    new.page_sel := replace(gen_random_uuid()::text, '-', '');
  end if;
  return new;
end $$;
revoke all on function public.equipe_propositions_page() from public, anon, authenticated;

drop trigger if exists equipe_propositions_page on public.equipe_propositions;
create trigger equipe_propositions_page before insert or update on public.equipe_propositions
  for each row execute function public.equipe_propositions_page();

-- ——— les lectures ———
create table if not exists public.equipe_propositions_lectures (
  id uuid primary key default gen_random_uuid(),
  proposition_id uuid not null references public.equipe_propositions (id) on delete cascade,
  visite text not null,
  lecteur text not null,
  appareil text,
  secondes integer not null default 0,
  parties text[] not null default '{}',
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  unique (proposition_id, visite)
);
comment on table public.equipe_propositions_lectures is 'Les ouvertures de la page suivie d''une proposition (omegaai.fr), sans cookie ni adresse IP. Écrites par noter_lecture seulement.';
comment on column public.equipe_propositions_lectures.visite is 'Tirée au hasard par la page à chaque ouverture, gardée en mémoire seulement (rien sur l''appareil).';
comment on column public.equipe_propositions_lectures.lecteur is 'Empreinte salée de l''adresse IP et du navigateur : ni l''une ni l''autre ne sont gardés. Compte les lecteurs, environ.';
comment on column public.equipe_propositions_lectures.secondes is 'Temps de lecture de cette ouverture : page visible et lecteur actif, 4 h au plus.';
comment on column public.equipe_propositions_lectures.parties is 'Les titres des parties restées à l''écran au moins quelques secondes.';
comment on column public.equipe_propositions_lectures.supprime_le is 'Jamais rempli : le lecteur générique de l''app filtre sur cette colonne.';

create index if not exists equipe_propositions_lectures_prop on public.equipe_propositions_lectures (proposition_id, cree_le);
create index if not exists equipe_propositions_lectures_cree on public.equipe_propositions_lectures (cree_le);

alter table public.equipe_propositions_lectures enable row level security;
revoke all on public.equipe_propositions_lectures from public, anon, authenticated;
grant select on public.equipe_propositions_lectures to authenticated;
drop policy if exists "equipe_propositions_lectures : par client" on public.equipe_propositions_lectures;
create policy "equipe_propositions_lectures : par client" on public.equipe_propositions_lectures
  for select to authenticated
  using (exists (
    select 1 from public.equipe_propositions p
    where p.id = proposition_id and ((select public.equipe_voit_tout()) or public.equipe_voit_client(p.client_id))
  ));

-- ——— ce qu'omegaai.fr appelle, avec la clé publique ———
-- La page en ligne, par son jeton. Rien d'autre ne sort : ni le client, ni le sel, ni le texte interne.
create or replace function public.proposition_en_ligne(p_jeton text) returns text
language sql stable security definer set search_path = '' as $$
  select p.page_en_ligne from public.equipe_propositions p
  where p_jeton ~ '^[0-9a-f]{32}$' and p.page_jeton = p_jeton
    and p.page_en_ligne is not null and p.page_retiree_le is null and p.supprime_le is null
$$;
revoke all on function public.proposition_en_ligne(text) from public;
grant execute on function public.proposition_en_ligne(text) to anon, authenticated;

-- Une lecture : à l'ouverture, puis toutes les 30 s et au départ (le temps et les parties s'ajoutent à la même visite).
-- p_empreinte : sha256 (hex) de « IP|navigateur », calculé par le site ; la base le sale et n'en garde que 24 signes.
create or replace function public.noter_lecture(
  p_jeton text, p_visite text, p_empreinte text,
  p_appareil text default null, p_secondes integer default 0, p_parties text[] default '{}'
) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_sel text;
  v_parties text[];
begin
  if coalesce(p_jeton, '') !~ '^[0-9a-f]{32}$' or coalesce(p_visite, '') !~ '^[a-z0-9]{12,40}$'
     or coalesce(p_empreinte, '') !~ '^[0-9a-f]{64}$' then
    return false;
  end if;
  select p.id, p.page_sel into v_id, v_sel from public.equipe_propositions p
  where p.page_jeton = p_jeton and p.page_en_ligne is not null and p.page_retiree_le is null and p.supprime_le is null;
  if v_id is null then
    return false;
  end if;
  select coalesce(array_agg(distinct left(btrim(t.x), 80)) filter (where btrim(t.x) <> ''), '{}')
    into v_parties
    from unnest(coalesce(p_parties, '{}')) with ordinality as t(x, n)
    where t.n <= 40;
  insert into public.equipe_propositions_lectures as l (proposition_id, visite, lecteur, appareil, secondes, parties)
  select v_id, p_visite,
         left(encode(sha256(convert_to(v_sel || ':' || p_empreinte, 'UTF8')), 'hex'), 24),
         case when p_appareil in ('ordinateur', 'mobile', 'tablette') then p_appareil end,
         least(greatest(coalesce(p_secondes, 0), 0), 14400),
         v_parties
  -- Au plus 300 ouvertures nouvelles par jour et par page : un lien qui circule ne remplit pas la base.
  where (select count(*) from public.equipe_propositions_lectures x where x.proposition_id = v_id and x.cree_le > now() - interval '1 day') < 300
     or exists (select 1 from public.equipe_propositions_lectures x where x.proposition_id = v_id and x.visite = p_visite)
  on conflict (proposition_id, visite) do update
    set secondes = greatest(l.secondes, excluded.secondes),
        parties = (select coalesce(array_agg(distinct y), '{}') from unnest(l.parties || excluded.parties) as y),
        maj_le = now();
  -- Conservation : 13 mois au plus.
  delete from public.equipe_propositions_lectures where cree_le < now() - interval '13 months';
  return true;
end $$;
revoke all on function public.noter_lecture(text, text, text, text, integer, text[]) from public;
grant execute on function public.noter_lecture(text, text, text, text, integer, text[]) to anon, authenticated;
