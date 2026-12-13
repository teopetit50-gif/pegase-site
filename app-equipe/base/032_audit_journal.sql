-- Omega Équipe : le journal de l'audit sur site (lot 2 du 06/12/2026, méthode terrain, points 42, 52 et 76).
-- PAS ENCORE APPLIQUÉ : à poser par apply_migration (connecteur Supabase) avec l'accord de Teo. Sans elle, l'app s'ouvre
-- avec un journal vide (etat.auditJournal = [], etat.tablesPosees.auditJournal = false) et ne propose pas d'y écrire.
--
-- Trois sortes de lignes, toutes rattachées à un client et, quand elle existe, à sa mission d'audit :
--   « boucle »     : le journal des boucles (point 42). Chaque soir sur place, le constructeur construit ; le matin, il
--                    montre. « texte » : ce qui a été construit la veille ; « montre_a » : à qui on l'a montré le matin ;
--                    « reste » : ce qui reste à corriger le soir même.
--   « remontee »   : ce qui remonte au socle, à la mise en commun du lendemain (point 52). « texte » : la demande, en une
--                    phrase ; « socle » : 'bricolage' (signalé) ou 'brique' (déjà prête), vide tant que ce n'est pas
--                    tranché ; « reste » : le détail. Le registre du socle (lot 3) les lit par remonteesAuSocle
--                    (src/lib/socle-remontees.js) et ne les modifie jamais.
--   « mal_marche » : ce qui a mal marché pendant l'audit, à la même mise en commun (point 76). « texte » : quoi ;
--                    « reste » : ce qu'on change la prochaine fois.
-- « le » : le jour dont parle la ligne (soir de construction, jour de la mise en commun) ; « par » : qui l'a notée.
-- Comme les autres tables : aucun droit d'effacer, la corbeille est la colonne supprime_le.

create table if not exists public.equipe_audit_journal (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  mission_id uuid references public.equipe_missions_audit (id) on delete set null,
  sorte text not null check (sorte in ('boucle', 'remontee', 'mal_marche')),
  le date not null default current_date,
  par text,
  texte text not null check (length(btrim(texte)) > 0 and length(texte) <= 2000),
  montre_a text check (montre_a is null or length(montre_a) <= 300),
  reste text check (reste is null or length(reste) <= 2000),
  socle text check (socle is null or socle in ('bricolage', 'brique')),
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_audit_journal_socle check (socle is null or sorte = 'remontee'),
  constraint equipe_audit_journal_montre check (montre_a is null or sorte = 'boucle')
);
comment on table public.equipe_audit_journal is 'App équipe Omega : le journal de l''audit sur site (boucles construire-montrer, ce qui remonte au socle, ce qui a mal marché).';
create index if not exists equipe_audit_journal_client_idx on public.equipe_audit_journal (client_id, sorte, le) where supprime_le is null;

drop trigger if exists equipe_audit_journal_toucher on public.equipe_audit_journal;
create trigger equipe_audit_journal_toucher before update on public.equipe_audit_journal
  for each row execute function public.equipe_toucher();

alter table public.equipe_audit_journal enable row level security;
revoke all on public.equipe_audit_journal from anon, authenticated;
grant select, insert, update on public.equipe_audit_journal to authenticated;
drop policy if exists "equipe_audit_journal : membres" on public.equipe_audit_journal;
create policy "equipe_audit_journal : membres" on public.equipe_audit_journal for all to authenticated
  using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))
  with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())));
