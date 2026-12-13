-- Omega Équipe : la transcription Fathom arrive seule, se découpe question par question et devient un compte rendu.
-- Demande de Teo du 10/12/2026 : « tous nos audits, on va les faire avec Fathom […] tu vas découper la transcription par
-- rapport aux questions », puis « c'est toi qui devras faire le compte rendu automatiquement dès que tu reçois le truc ».
--
-- Le circuit (fonction Supabase « fathom », supabase/functions/fathom) :
--   1. Fathom envoie la réunion terminée (webhook signé). La fonction la rattache au rendez-vous du client (heure, lien
--      Meet, adresse du client parmi les invités) et range la transcription, via « fathom ». Une réunion interne ne se
--      range pas ; une réunion sans client reconnu attend ici (statut sans_client) avec son texte.
--   2. Découpage : Claude relie chaque question de la fiche d'audit aux passages de la transcription. Les extraits sont
--      recopiés du texte par la fonction, jamais réécrits : equipe_audits.decoupage.
--   3. Compte rendu : Claude l'écrit au format de la skill compte-rendu ; il se range « à relire » (source claude), avec
--      une note dans le suivi et une tâche « Relire le compte rendu ». Rien ne part chez le client.
-- Chaque étape est un appel court : l'offre gratuite coupe une fonction à 150 s. pg_cron relance la fonction chaque
-- minute tant qu'un travail attend ; trois essais au plus, puis une tâche d'équipe dit de le faire à la main.
-- Posé par apply_migration (connecteur Supabase).

begin;

-- ——— 1. la transcription venue de Fathom ———
alter table public.equipe_transcriptions drop constraint if exists equipe_transcriptions_via_check;
alter table public.equipe_transcriptions add constraint equipe_transcriptions_via_check check (via in ('app', 'claude', 'fathom'));
alter table public.equipe_transcriptions add column if not exists fathom_id text;
create unique index if not exists equipe_transcriptions_fathom on public.equipe_transcriptions (fathom_id)
  where fathom_id is not null and supprime_le is null;

-- ——— 2. le découpage, sur la fiche d'audit ———
-- { transcription_id, fait_le, questions: { "c3.q2": { statut, resume, extraits: [{ debut, qui, texte }] } },
--   hors_trame: [{ titre, resume, extraits }] }. Les réponses notées à la main restent dans « reponses ».
alter table public.equipe_audits add column if not exists decoupage jsonb
  check (decoupage is null or jsonb_typeof(decoupage) = 'object');
alter table public.equipe_audits add column if not exists decoupe_le timestamptz;

-- ——— 3. les réunions reçues et leur traitement ———
create table if not exists public.equipe_fathom (
  id uuid primary key default gen_random_uuid(),
  webhook_id text unique,                      -- le même à chaque renvoi de Fathom : on ne range jamais deux fois
  recording_id text,
  titre text,
  debut timestamptz,
  lien text,
  invites jsonb not null default '[]'::jsonb,
  statut text not null default 'recu' check (statut in ('recu', 'interne', 'sans_client', 'range', 'erreur')),
  client_id uuid references public.equipe_clients (id) on delete set null,
  rdv_id uuid references public.equipe_rendez_vous (id) on delete set null,
  transcription_id uuid references public.equipe_transcriptions (id) on delete set null,
  audit_id uuid references public.equipe_audits (id) on delete set null,
  compte_rendu_id uuid references public.equipe_comptes_rendus (id) on delete set null,
  texte text,                                  -- gardé seulement quand aucun client n'est reconnu
  etape text check (etape in ('decoupage', 'compte_rendu', 'fini')),
  etat text not null default 'sans_suite' check (etat in ('sans_suite', 'a_faire', 'en_cours', 'fait', 'erreur')),
  essai boolean not null default false,        -- rejouer une transcription passée : le résultat reste ici, rien chez le client
  resultat jsonb not null default '{}'::jsonb,
  tentatives integer not null default 0,
  commence_le timestamptz,
  erreur text,
  signale_le timestamptz,
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now()
);
comment on table public.equipe_fathom is 'App équipe Omega : chaque réunion reçue de Fathom, son rattachement au client et l''avancement du découpage et du compte rendu.';
create index if not exists equipe_fathom_a_faire on public.equipe_fathom (cree_le) where etat in ('a_faire', 'en_cours');

drop trigger if exists equipe_fathom_toucher on public.equipe_fathom;
create trigger equipe_fathom_toucher before update on public.equipe_fathom
  for each row execute function public.equipe_toucher();

alter table public.equipe_fathom enable row level security;
revoke all on public.equipe_fathom from anon, authenticated;
grant select on public.equipe_fathom to authenticated;
drop policy if exists "equipe_fathom : lecture" on public.equipe_fathom;
create policy "equipe_fathom : lecture" on public.equipe_fathom for select to authenticated
  using ((select public.equipe_voit_tout()) or (client_id is not null and public.equipe_voit_client(client_id)));

-- Prendre le prochain travail : un seul à la fois, repris s'il est resté en cours plus de quatre minutes.
create or replace function public.equipe_fathom_prendre() returns setof public.equipe_fathom
language sql security definer set search_path = ''
as $$
  update public.equipe_fathom f set etat = 'en_cours', commence_le = now(), tentatives = f.tentatives + 1, erreur = null
  where f.id = (
    select x.id from public.equipe_fathom x
    where x.tentatives < 3 and (x.etat = 'a_faire' or (x.etat = 'en_cours' and x.commence_le < now() - interval '4 minutes'))
    order by x.cree_le limit 1 for update skip locked
  )
  returning f.*;
$$;

-- Les travaux qui ont épuisé leurs trois essais : ils passent en erreur, une seule fois.
create or replace function public.equipe_fathom_epuises() returns setof public.equipe_fathom
language sql security definer set search_path = ''
as $$
  update public.equipe_fathom f set etat = 'erreur', erreur = coalesce(f.erreur, 'Trois essais sans résultat.')
  where f.tentatives >= 3 and (f.etat = 'a_faire' or (f.etat = 'en_cours' and f.commence_le < now() - interval '4 minutes'))
  returning f.*;
$$;

revoke all on function public.equipe_fathom_prendre() from public, anon, authenticated;
revoke all on function public.equipe_fathom_epuises() from public, anon, authenticated;
grant execute on function public.equipe_fathom_prendre() to service_role;
grant execute on function public.equipe_fathom_epuises() to service_role;

commit;

-- ——— 4. la relance, chaque minute, seulement quand un travail attend ———
create extension if not exists pg_net schema extensions; -- hors du schéma public (conseil de Supabase)
create extension if not exists pg_cron;

create or replace function public.equipe_fathom_relancer() returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if exists (select 1 from public.equipe_fathom where etat in ('a_faire', 'en_cours')) then
    perform net.http_post(
      url := 'https://ohwolvyjtceisvtkiftb.supabase.co/functions/v1/fathom',
      body := '{"avancer": true}'::jsonb,
      headers := '{"Content-Type": "application/json"}'::jsonb,
      timeout_milliseconds := 10000
    );
  end if;
end;
$$;
revoke all on function public.equipe_fathom_relancer() from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname = 'omega-fathom';
select cron.schedule('omega-fathom', '* * * * *', 'select public.equipe_fathom_relancer()');
