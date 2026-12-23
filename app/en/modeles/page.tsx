/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/modeles/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { langues } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/en/PageShell";
import PageMotion from "@/components/PageMotion";
import HeroDefile from "@/components/en/modeles/HeroDefile";
import BandeauFaits from "@/components/modeles/BandeauFaits";
import Galerie from "@/components/en/modeles/Galerie";
import BoucleFaisceaux from "@/components/en/modeles/BoucleFaisceaux";
import { MODELES } from "@/components/en/modeles/donnees";
import ClotureAppel from "@/components/en/modeles/ClotureAppel";

/* ══════════════════════════════════════════════════════════════════════
   /modeles — la galerie de modèles de sites (03/08/2026)

   PAGE DE RÉFÉRENCE : scale.com/generative-ai-data-engine, demandée par
   Teo. Mêmes sections dans le même ordre, mêmes proportions, même
   typographie — relevé au computed style sur viewport 1440, tokens dans le
   bloc `.modeles` de globals.css.

   L'ordre de la référence, repris tel quel :
     1. hero — collage plein cadre dans un bloc arrondi, titre blanc dessus
     2. bandeau de confiance sous le hero
     3. sur-titre monospace + titre centré + chapô + panneau gris à cartes
     4. deuxième section de même facture (« Improve Your Models… »)
     5. clôture pleine largeur, sombre, titre blanc

   Ce qui change : le CONTENU. Là où la référence aligne des logos clients
   et des chiffres de preuve sociale, on met ce qu'on peut tenir — les
   modèles réels et visitables, et quatre faits vérifiables. Reprendre la
   copie et les logos d'un tiers n'aurait ni sens commercial ni base
   légale, et le site s'est déjà donné cette règle sur /offres et
   /reserver-un-audit.

   06/08 — le catalogue passe de 22 à 21 : AssetX est retiré, sa provenance
   et donc sa licence n'ayant pas pu être établies (motif complet dans
   components/modeles/donnees.ts, à l'emplacement de l'entrée supprimée).
   Tous les compteurs de la page suivent — métadonnée, bandeau de faits,
   hero, bouton d'ancre et intertitre.

   03/08 (vague 2) — le catalogue passe de 7 à 22 modèles, et chaque carte
   montre désormais les PAGES INTÉRIEURES du site sous sa capture
   d'accueil : un patron de petite entreprise se demande toujours à quoi ressemblent les
   autres pages, autant y répondre avant qu'il pose la question.

   Ce que cette page ne fait pas : vendre. Aucun prix, aucun bouton
   « commander ». Le parcours est « audit d'abord » depuis le 31/07 ;
   les CTA mènent tous à /tarifs (28/08 : entrée neutre « Commencer », les deux portes).
   02/09 — l'achat existe (/tarifs/site → /site/commande) ; les deux
   « Commencer » de la page (hero, clôture) mènent DIRECTEMENT à /tarifs/site
   (Teo : « pas vers les 3 cartes ») ; la galerie
   reste un lieu de découverte, avec sous chaque carte un petit lien
   « Commander avec ce modèle » qui pré-sélectionne le modèle dans le
   tunnel — discret : ce n'est pas une page de vente.

   14/09/2026 — REFONTE par composants repris (Teo : « fais comme tu le
   sens, je veux des beaux trucs bien développés et pro »). Même ordre de
   sections, mêmes textes, mêmes liens ; ce qui change est la matière :
     1. hero      → <HeroDefile>      (Aceternity « Hero Parallax » : trois
                                       rangées de captures qui glissent)
     2. faits     → <BandeauFaits>    (Tailark « stats » : carte à filets)
     2 bis ruban  → SUPPRIMÉ : le hero montre déjà les modèles en
                    mouvement ; deux défilés à la suite se cannibalisaient.
                    <Ruban> reste au dépôt, plus appelé.
     3. modèles   → <Galerie>         (puces de filtre par usage + grille
                                       animée + effet « focus » d'Aceternity)
     4. boucle    → <BoucleFaisceaux> (Magic UI « Animated Beam » : la
                                       lueur parcourt les cinq jalons et
                                       revient au premier)
     5. clôture   → <ClotureAppel>    (shadcnblocks cta10 : carte sombre)
   Chaque composant porte son en-tête ORIGINE / POURQUOI ICI / CE QUI EST
   JETÉ / ÉCARTS ASSUMÉS et sa propre feuille CSS scopée sous `.modeles`.
   Mosaique, Ruban, Categorie, CarteModele, Boucle et Cloture ne sont plus
   importés ici (orphelins, gardés le temps de la recette).
   « Je veux ce modèle » mène à /reserver-un-audit?modele=<slug> (14/09,
   Teo) et non plus à WhatsApp.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: langues("/en/modeles"),
  title: "Website templates | Omega",
  description:
    `${MODELES.length} website templates online, ready to browse now, connected to your systems: every request goes into your workspace and gets followed up.`,
};

/* ——— les quatre faits sous le hero ———
   À la place des logos clients de la référence : on n'a pas de clients à
   afficher, et on n'en invente pas. Ces quatre-là se vérifient. */
const FAITS: [string, string][] = [
  [`${MODELES.length} templates`, "online, ready to visit now"],
  ["Content rewritten", "for your trade and your brand"],
  ["Connected to your systems", "requests, follow-ups, reviews"],
  ["Several brands", "managed in one workspace"],
];

export default function ModelesPage() {
  return (
    <PageShell>
      <PageMotion />

      <div className="modeles">
        {/* ═══════════ 1 · hero — trois rangées de captures qui glissent ═══════════ */}
        <HeroDefile ancreCatalogue="#modeles" />

        {/* ═══════════ 2 · bandeau de faits ═══════════ */}
        <section data-monde="clair" className="m-wrap py-[clamp(3.5rem,7vw,5.5rem)]">
          <p className="text-center text-[15px] text-[color:var(--m-doux)]">
             Every template is already online and ready to browse.{" "}
            <a href="#modeles" className="text-[color:var(--m-encre)] underline underline-offset-4">
               See the demos → </a>
          </p>

          <BandeauFaits faits={FAITS} className="mt-11" />
        </section>

        {/* ═══════════ 3 · les modèles ═══════════ */}
        <section
          id="modeles"
          data-monde="clair"
          className="m-wrap scroll-mt-24 pb-[clamp(4.5rem,9vw,7.5rem)]"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="m-sur">The templates</span>
            <h2 data-intertitre className="m-h2 mt-5">
              {MODELES.length}  templates, one foundation </h2>
            <p className="m-chapo mx-auto mt-5 max-w-2xl">
               A template sets the look of the site, whatever your industry. You choose the style, we write all the content for you. Behind it, every template works the same way: what the site receives, what it records and what it triggers. </p>
          </div>

          {/* LE panneau — la figure qui porte le style de la référence :
              le contenu n'est jamais posé nu sur le blanc.

              03/08 (Teo) — il ne contient plus une grille unique de
              vingt-deux cartes, mais QUATRE familles rangées par usage,
              trois modèles visibles chacune et un bouton qui déplie le
              reste. Vingt-deux cartes d'affilée, on les faisait défiler
              sans jamais choisir ; par usage, on ne déplie que la famille
              qui nous concerne. */}
          <Galerie />

          {/* Sortie du catalogue — hors du panneau, pleine largeur : ce
              n'est pas un modèle de plus, c'est ce qu'on répond quand aucun
              ne convient. */}
          <Link
            data-reveal
            href="/en/contact"
            className="group mt-6 flex flex-col items-center rounded-[14px] border border-dashed border-black/15 p-8 text-center transition-colors hover:border-black/30"
          >
            <p className="text-[17px]">Several brands, or nothing that suits you?</p>
            <p className="mx-auto mt-3 max-w-[46ch] text-[13.5px] leading-relaxed text-[color:var(--m-doux)]">
               A site designed for you, the same foundation across several brands, a separate customer portal: we build it. Describe what you have in mind; the scope is priced after an assessment. </p>
            <span className="mt-5 inline-flex items-center justify-center gap-1.5 text-[13.5px] font-medium underline-offset-4 group-hover:underline">
               Describe your need <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

          <p className="mx-auto mt-7 max-w-3xl text-center text-[12.5px] leading-relaxed text-[color:var(--m-faible)]">
             Demos. The text and brands shown are the ones that ship with the template: your site carries your name, your brand, your visuals and your text. </p>
        </section>

        {/* ═══════════ 4 · la boucle ═══════════ */}
        <section data-monde="clair" className="m-wrap pb-[clamp(4.5rem,9vw,7.5rem)]">
          {/* 03/08 (Teo) — sur-titre « Ce qu'un site seul ne fait pas »
              retiré. Le titre attaque directement, et le `mt-5` qui le
              décollait du sur-titre part avec lui : sans ça il restait un
              blanc en haut de section qui ne compensait plus rien. */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 data-intertitre className="m-h2">
               What happens after the click </h2>
            <p className="m-chapo mx-auto mt-5 max-w-2xl">
               Acknowledgment, quote, invoice, review request: the site handles everything that follows the click. Each step goes out under your signature, after your approval, with a dated record in your workspace. </p>
          </div>

          <BoucleFaisceaux />
        </section>

        {/* ═══════════ 5 · clôture ═══════════ */}
        <section data-monde="clair" className="m-wrap pb-[clamp(4.5rem,9vw,7.5rem)]">
          <ClotureAppel />
        </section>
      </div>
    </PageShell>
  );
}
