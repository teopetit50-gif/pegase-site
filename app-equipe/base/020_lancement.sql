-- Omega Équipe : l'étape Lancement du parcours (J-10 à J-5 avant l'audit sur site).
-- Posé par apply_migration (connecteur Supabase) le 05/12/2026, validé par Teo (« Oui, construis »).
--
-- Le plan « Omega : grandir et auditer sur site, de A à Z » (03/12/2026) fixe l'avant-audit :
--   J-10 une heure en visio avec le dirigeant (sites, pôles, dates, référent, qui on voit) ;
--   J-7 on envoie le planning des entretiens, la liste des documents à préparer et la confidentialité ;
--   J-5 on reçoit l'organigramme, les logiciels et leur coût, le contrat de l'intégrateur, des exports
--   et un exemple réel de chaque document.
--
-- Trois changements :
--   1. une fiche d'audit peut être celle de la visio de lancement (version « LANCEMENT ») : même table, même page ;
--   2. la mission garde le coût d'une heure chez le client, donné au lancement (la synthèse le reprend) ;
--   3. equipe_pieces_attendues : les documents demandés au client, « demandé » puis « reçu ».
--      Une ligne reçue pointe la pièce déposée (piece_id) ou porte seulement recu_le (reçu sur papier).
--      Mêmes droits que les pièces : voir le client, et le droit « sensible » pour une ligne sensible.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

begin;

-- ——— 1. la fiche de la visio de lancement ———
alter table public.equipe_audits drop constraint if exists equipe_audits_version_check;
alter table public.equipe_audits add constraint equipe_audits_version_check check (version in ('R1', 'R2', 'LANCEMENT'));

-- ——— 2. le coût d'une heure, sur la mission ———
alter table public.equipe_missions_audit
  add column if not exists cout_horaire numeric check (cout_horaire is null or (cout_horaire > 0 and cout_horaire < 1000));
comment on column public.equipe_missions_audit.cout_horaire is 'Le coût d''une heure chez le client, charges comprises, donné à la visio de lancement. La synthèse le reprend quand elle n''a pas le sien.';

-- ——— 3. les documents attendus ———
create table if not exists public.equipe_pieces_attendues (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  quoi text not null check (length(quoi) between 1 and 200),
  detail text check (detail is null or length(detail) <= 500),
  pole text check (pole is null or length(pole) <= 80),
  sensible boolean not null default false,
  ordre integer not null default 0,
  piece_id uuid references public.equipe_pieces (id) on delete set null,
  recu_le timestamptz,
  recu_par text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_pieces_attendues is 'App équipe Omega : les documents demandés au client avant l''audit sur site (demandé, puis reçu avec la pièce déposée).';
create index if not exists equipe_pieces_attendues_client_idx on public.equipe_pieces_attendues (client_id);
create index if not exists equipe_pieces_attendues_piece_idx on public.equipe_pieces_attendues (piece_id);

drop trigger if exists equipe_pieces_attendues_toucher on public.equipe_pieces_attendues;
create trigger equipe_pieces_attendues_toucher before update on public.equipe_pieces_attendues
  for each row execute function public.equipe_toucher();

alter table public.equipe_pieces_attendues enable row level security;
revoke all on public.equipe_pieces_attendues from anon, authenticated;
grant select, insert, update on public.equipe_pieces_attendues to authenticated;
drop policy if exists "equipe_pieces_attendues : par client" on public.equipe_pieces_attendues;
create policy "equipe_pieces_attendues : par client" on public.equipe_pieces_attendues for all to authenticated
  using (public.equipe_voit_client(client_id) and (not sensible or public.equipe_voit_sensible(client_id)))
  with check (public.equipe_voit_client(client_id) and (not sensible or public.equipe_voit_sensible(client_id)));

commit;
