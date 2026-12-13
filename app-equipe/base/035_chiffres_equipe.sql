-- Omega Équipe, lot 5 (« Les chiffres et l'équipe », 06/12/2026) : ce que l'app n'a nulle part ailleurs pour tenir les
-- huit chiffres et suivre l'équipe. Préparé, PAS APPLIQUÉ : il s'applique avec l'accord de Teo. Sans ces tables, l'app
-- s'ouvre comme avant (depot.js rend etat.<cle> = []), la page des huit chiffres dit « pas encore mesuré » et les
-- gestes d'écriture préviennent que la table manque.
--
-- La méthode terrain d'Omega (charte du 06/12/2026, « Les 91 points ») :
--   point 86   les jours passés par client, notés à chaque étape (qui, combien, quelle étape), comparés au client
--              précédent : 27 au premier, moins de 20 au troisième ;
--   points 10 et 87   le chiffre d'affaires de chaque client, mois après mois (abonnement, IA à la pièce, modules) ;
--   point 88   les trois coûts du mois : les modèles (Teo), l'hébergement (Yacer), les humains (Timothée, Yacer) ;
--   point 51   le rôle de chacun (relation, construction, arbitre), revu au point de fin de mois ;
--   points 80, 81 et 83   le profil d'un renfort, ses tests (le centimètre, la demi-journée), l'avis après chaque
--              mission, et l'arrêt dès qu'un doute est noté.
-- Le délai par étape, l'envie en R2 et le processus d'achat se calculent sur ce qui est déjà rangé : rien ici.
-- Aucun montant n'est posé par ce script : ce qui n'est pas saisi reste vide.
--
-- Trois tables, sur le modèle de base/022_absences.sql : RLS réservée aux membres, aucun droit d'effacer, la corbeille
-- est la colonne supprime_le ; auteur et source comme ailleurs.

-- ——— equipe_jours : les jours passés chez un client ———
--   « le »     le jour où le travail a eu lieu (ou le dernier jour d'un bloc) ;
--   « qui »    le nom tel qu'il est écrit dans l'app (Teo, Timothée, Yacer, ou un renfort) ;
--   « jours »  combien, au demi-jour près ;
--   « etape »  la clé d'une étape du parcours (src/lib/parcours.js, ETAPES_PARCOURS) : pas de contrainte, pour qu'une
--              étape ajoutée au parcours (le jalon de direction du lot 4) n'oblige pas à refaire la table.
create table if not exists public.equipe_jours (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.equipe_clients (id) on delete cascade,
  le date not null,
  qui text not null check (length(btrim(qui)) > 0),
  renfort_id uuid references public.equipe_renforts (id) on delete set null,
  jours numeric(5, 1) not null check (jours > 0 and jours <= 60),
  etape text not null check (length(btrim(etape)) > 0),
  note text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_jours is 'App équipe Omega : les jours passés chez chaque client, par personne et par étape du parcours (point 86).';
create index if not exists equipe_jours_client_idx on public.equipe_jours (client_id, le) where supprime_le is null;

-- ——— equipe_montants : le chiffre d'affaires par client et les trois coûts, mois par mois ———
--   « mois »   le premier jour du mois ;
--   « sorte »  ca_abonnement, ca_ia, ca_modules (un client, obligatoire) ; cout_modeles, cout_hebergement,
--              cout_humains (sans client : le coût du mois pour Omega) ;
--   « montant »  en euros HT ; « responsable » : qui tient ce chiffre (Teo, Yacer, Timothée).
-- Une ligne par sorte, client et mois : une nouvelle saisie remplace l'ancienne (l'app modifie la ligne existante).
create table if not exists public.equipe_montants (
  id uuid primary key default gen_random_uuid(),
  mois date not null check (extract(day from mois) = 1),
  sorte text not null check (sorte in ('ca_abonnement', 'ca_ia', 'ca_modules', 'cout_modeles', 'cout_hebergement', 'cout_humains')),
  client_id uuid references public.equipe_clients (id) on delete cascade,
  montant numeric(12, 2) not null check (montant >= 0),
  responsable text,
  note text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_montants_client check ((sorte like 'ca\_%') = (client_id is not null))
);
comment on table public.equipe_montants is 'App équipe Omega : le chiffre d''affaires de chaque client et les trois coûts d''Omega, mois par mois (points 10, 87 et 88).';
create unique index if not exists equipe_montants_un_par_mois on public.equipe_montants (sorte, coalesce(client_id, '00000000-0000-0000-0000-000000000000'::uuid), mois) where supprime_le is null;

-- ——— equipe_personnes_suivi : le rôle de chacun, et le suivi des renforts ———
--   « sorte »   role   le rôle revu au point de fin de mois : « valeur » = relation, construction ou arbitre ;
--               test   un test passé par un renfort : « cle » = centimetre ou demi_journee,
--                      « valeur » = reussi, a_revoir ou echoue ;
--               avis   l'avis après une mission (« mission_id ») : « valeur » = confiance ou doute ;
--               arret  la collaboration arrêtée (après un doute) ; equipe_renforts.statut passe aussi à « arrete ».
--   « qui »     la personne (son nom dans l'app) ; « renfort_id » quand c'est un renfort ;
--   « le »      le jour du test, de l'avis, de la revue ; « par » : qui l'a noté.
create table if not exists public.equipe_personnes_suivi (
  id uuid primary key default gen_random_uuid(),
  sorte text not null check (sorte in ('role', 'test', 'avis', 'arret')),
  qui text not null check (length(btrim(qui)) > 0),
  renfort_id uuid references public.equipe_renforts (id) on delete cascade,
  mission_id uuid references public.equipe_missions_audit (id) on delete set null,
  cle text,
  valeur text,
  le date not null default current_date,
  par text,
  note text,
  auteur text,
  source text not null default 'app' check (source in ('app', 'claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz,
  constraint equipe_personnes_suivi_valeur check (
    (sorte = 'role' and valeur in ('relation', 'construction', 'arbitre'))
    or (sorte = 'test' and cle in ('centimetre', 'demi_journee') and valeur in ('reussi', 'a_revoir', 'echoue'))
    or (sorte = 'avis' and valeur in ('confiance', 'doute'))
    or (sorte = 'arret')
  )
);
comment on table public.equipe_personnes_suivi is 'App équipe Omega : le rôle de chacun revu en fin de mois, les tests, l''avis après chaque mission et l''arrêt d''un renfort (points 51, 80, 81 et 83).';
create index if not exists equipe_personnes_suivi_qui_idx on public.equipe_personnes_suivi (qui, le desc) where supprime_le is null;

-- ——— les droits, comme base/022_absences.sql ———
do $$
declare t text;
begin
  foreach t in array array['equipe_jours', 'equipe_montants', 'equipe_personnes_suivi'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_toucher', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.equipe_toucher()', t || '_toucher', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update on public.%I to authenticated', t);
    execute format('drop policy if exists %I on public.%I', t || ' : membres', t);
    execute format('create policy %I on public.%I for all to authenticated using (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid()))) with check (exists (select 1 from public.equipe_membres m where m.user_id = (select auth.uid())))', t || ' : membres', t);
  end loop;
end $$;
