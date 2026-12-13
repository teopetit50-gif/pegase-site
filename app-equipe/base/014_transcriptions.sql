-- Omega Équipe : la transcription d'un rendez-vous, gardée telle quelle pour la traçabilité.
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 013_pieces.sql.
-- La salle de R1 (Teo, 04/12/2026) : la transcription vient de Fathom, après le rendez-vous.
--
-- Une ligne par transcription : le texte complet, collé ou déposé dans l'app, ou rangé par Claude.
-- Ce qui garantit la traçabilité :
--   - le texte ne se réécrit jamais : la base refuse toute modification de texte, client_id et cree_le ;
--     une erreur se corrige en mettant la ligne à la corbeille et en rangeant la bonne ;
--   - empreinte : le SHA-256 du texte, calculé par la base, preuve qu'il n'a pas bougé depuis qu'il est rangé ;
--   - auteur, via (app ou claude) et cree_le disent qui l'a rangée et quand.
-- Une seule transcription vivante par rendez-vous.
-- Comme les autres tables : lire, ajouter, modifier (titre, lien, rendez-vous, corbeille), jamais effacer.

begin;

-- L'empreinte d'un texte. convert_to n'est que « stable » pour Postgres, qui le refuse dans une colonne générée ;
-- la base est en UTF-8 et ne change pas d'encodage : le résultat ne dépend que du texte, d'où « immutable ».
create or replace function public.equipe_empreinte(t text) returns text
language sql immutable strict parallel safe set search_path = ''
as $$ select encode(pg_catalog.sha256(pg_catalog.convert_to(t, 'UTF8')), 'hex') $$;
revoke all on function public.equipe_empreinte(text) from public, anon;
grant execute on function public.equipe_empreinte(text) to authenticated;

create table if not exists public.equipe_transcriptions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  rdv_id uuid references public.equipe_rendez_vous (id) on delete set null,
  titre text not null check (length(titre) between 1 and 200),
  source text not null default 'fathom' check (source in ('fathom', 'autre')),
  lien text check (lien is null or (lien ~* '^https://' and length(lien) <= 500)),
  texte text not null check (length(texte) between 200 and 600000),
  empreinte text generated always as (public.equipe_empreinte(texte)) stored,
  auteur text,
  via text not null default 'app' check (via in ('app', 'claude')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_transcriptions is 'App équipe Omega : la transcription complète d''un rendez-vous (Fathom), jamais réécrite, avec son empreinte SHA-256.';
create index if not exists equipe_transcriptions_client_idx on public.equipe_transcriptions (client_id);
create unique index if not exists equipe_transcriptions_un_par_rdv on public.equipe_transcriptions (rdv_id)
  where rdv_id is not null and supprime_le is null;

-- Le texte, le client et la date de dépôt ne bougent plus.
create or replace function public.equipe_transcription_figee() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if new.texte is distinct from old.texte or new.client_id is distinct from old.client_id or new.cree_le is distinct from old.cree_le then
    raise exception 'Une transcription ne se réécrit pas : mettez-la à la corbeille et rangez la bonne.';
  end if;
  return new;
end;
$$;
revoke all on function public.equipe_transcription_figee() from public, anon, authenticated;

drop trigger if exists equipe_transcriptions_figee on public.equipe_transcriptions;
create trigger equipe_transcriptions_figee before update on public.equipe_transcriptions
  for each row execute function public.equipe_transcription_figee();
drop trigger if exists equipe_transcriptions_toucher on public.equipe_transcriptions;
create trigger equipe_transcriptions_toucher before update on public.equipe_transcriptions
  for each row execute function public.equipe_toucher();

-- ——— droits : lire, ajouter, modifier ; jamais effacer ———
alter table public.equipe_transcriptions enable row level security;
revoke all on public.equipe_transcriptions from anon, authenticated;
grant select, insert, update on public.equipe_transcriptions to authenticated;
drop policy if exists "equipe_transcriptions : par client" on public.equipe_transcriptions;
create policy "equipe_transcriptions : par client" on public.equipe_transcriptions for all to authenticated
  using ((select public.equipe_voit_tout()) or public.equipe_voit_client(client_id))
  with check ((select public.equipe_voit_tout()) or public.equipe_voit_client(client_id));

commit;
