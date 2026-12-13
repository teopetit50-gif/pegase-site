-- ══ 039 · LES DOCUMENTS D'OMEGA — 10/12/2026 ════════════════════════════════
-- La page Documents de l'app (#/documents, src/v2/pages/DocumentsOmega.tsx) : un document par partie de l'entreprise,
-- au dessin « Bleu nuit » des comptes rendus clients. Le premier est « Notre manière de travailler : le parcours d'un
-- client » (version 2 du 10/12/2026) ; « La carte d'Omega » et « L'argent » viendront s'y ranger de la même façon.
--
-- Pourquoi en base : le texte cite des prospects et leurs chiffres. Comme un compte rendu (equipe_comptes_rendus), il
-- vit ici et jamais dans Git ; le dépôt ne porte que le gabarit (src/lib/document-bleu-nuit.js et ./bleu-nuit.css).
--
-- Une ligne = un document :
--   cle             l'adresse de sa page, #/documents/<cle> (minuscules, chiffres, tirets) ;
--   titre, ordre    son nom dans le volet, et sa place (du plus petit au plus grand) ;
--   resume          une ligne sous son nom, dans le volet (facultatif) ;
--   contenu         l'export Markdown du Doc, tel quel (outil Claude Docs « export », format markdown) ;
--   couverture      le panneau bleu nuit : { puces, marque, surtitre, accroche, tuiles: [{ chiffre, texte }] } ;
--   schemas         chaque « embedded content » du Doc, redessiné : { "<nom dans le Doc>": { sorte: "boucle", … } } ;
--   source_url, source_version   le Doc d'où vient le texte, et sa version à l'export ;
--   pdf             le nom du PDF de ce document, que la construction de l'app copie dans dist/documents/ depuis
--                   « Omega - documents/App Omega Équipe/ » (hors du dépôt) ; vide : pas de bouton PDF.
--
-- Ranger ou mettre à jour un document : Claude le fait (outil Supabase execute_sql, insert ou update sur la clé), après
-- un nouvel export du Doc. L'app ne fait que lire : aucun droit d'écrire pour les comptes de l'équipe. Lecture réservée
-- à ceux qui voient tous les clients (equipe_voit_tout), puisque le texte en cite plusieurs.
-- Sans la table, l'app s'ouvre comme avant et la page Documents dit qu'aucun document n'est rangé.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.equipe_documents_omega (
  id uuid primary key default gen_random_uuid(),
  cle text not null check (cle ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(cle) <= 60),
  titre text not null check (length(titre) between 1 and 200),
  ordre integer not null default 100,
  resume text check (resume is null or length(resume) <= 200),
  contenu text not null check (length(contenu) between 1 and 400000),
  couverture jsonb not null default '{}'::jsonb check (jsonb_typeof(couverture) = 'object'),
  schemas jsonb not null default '{}'::jsonb check (jsonb_typeof(schemas) = 'object'),
  source_url text check (source_url is null or source_url ~ '^https://'),
  source_version integer,
  pdf text check (pdf is null or pdf ~ '^[a-z0-9]+(-[a-z0-9]+)*\.pdf$'),
  auteur text,
  source text not null default 'claude' check (source in ('claude', 'import')),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now(),
  supprime_le timestamptz
);
comment on table public.equipe_documents_omega is 'App équipe Omega : les documents de l''entreprise (un par partie), au dessin Bleu nuit, page Documents.';
comment on column public.equipe_documents_omega.contenu is 'L''export Markdown du Doc, tel quel. Cite des prospects : ne jamais le copier dans un dépôt Git.';
comment on column public.equipe_documents_omega.pdf is 'Nom du PDF copié dans l''app à la construction, depuis « Omega - documents/App Omega Équipe/ ».';
create unique index if not exists equipe_documents_omega_cle on public.equipe_documents_omega (cle) where supprime_le is null;

-- ——— les droits : lecture seule pour l'équipe qui voit tout ; aucune écriture depuis l'app, aucun effacement ———
do $$
declare t text := 'equipe_documents_omega';
begin
  execute format('drop trigger if exists %I on public.%I', t || '_toucher', t);
  execute format('create trigger %I before update on public.%I for each row execute function public.equipe_toucher()', t || '_toucher', t);
  execute format('alter table public.%I enable row level security', t);
  execute format('revoke all on public.%I from anon, authenticated', t);
  execute format('grant select on public.%I to authenticated', t);
  execute format('drop policy if exists %I on public.%I', t || ' : lire', t);
  execute format('create policy %I on public.%I for select to authenticated using ((select public.equipe_voit_tout()))', t || ' : lire', t);
end $$;
