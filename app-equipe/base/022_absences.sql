-- Omega Équipe : les absences de l'équipe (congés, maladie, formation, indisponible), posées sur le planning.
-- Posé par apply_migration (connecteur Supabase) le 06/12/2026.
--
-- Demande de Teo (06/12/2026) : une section « Équipe » dans la barre latérale, avec tout ce qui touche à l'équipe,
-- « genre gestion des plannings ». Le planning (src/v2/daliro/PlanningEquipe.tsx) montre les rendez-vous de chacun et
-- les jours d'audit sur site, qui existent déjà ; il ne manquait que les absences.
--
-- equipe_absences
--   « qui » : le nom tel qu'il est écrit dans l'app (Teo, Timothée, Yacer, ou le nom d'un renfort) ;
--   « renfort_id » : le renfort, quand c'en est un ; « du » et « au » : les jours, inclus.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_absences (
  id uuid primary key default gen_random_uuid(),
  qui text not null check (length(btrim(qui)) > 0),
  renfort_id uuid references public.equipe_renforts (id) on delete set null,
  du date not null,
  au date not null,
  motif text not null default 'conges' check (motif in ('conges', 'maladie', 'formation', 'indisponible', 'autre')),
  note text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_absences_dates check (au >= du)
);
comment on table public.equipe_absences is 'App équipe Omega : les absences de l''équipe (associés et renforts), montrées sur le planning.';
create index if not exists equipe_absences_jours_idx on public.equipe_absences (du, au) where supprime_le is null;

drop trigger if exists equipe_absences_toucher on public.equipe_absences;
create trigger equipe_absences_toucher before update on public.equipe_absences
  for each row execute function public.equipe_toucher();

alter table public.equipe_absences enable row level security;
revoke all on public.equipe_absences from anon, authenticated;
grant select, insert, update on public.equipe_absences to authenticated;
drop policy if exists "equipe_absences : membres" on public.equipe_absences;
create policy "equipe_absences : membres" on public.equipe_absences for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
