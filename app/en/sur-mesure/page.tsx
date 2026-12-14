/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/sur-mesure/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import type React from "react";
import { NOM_SITE } from "@/components/en/espace2/portail";
import PageShell from "@/components/en/PageShell";
import Voisines from "@/components/en/idees/Voisines";
import { Hero } from "@/components/en/sur-mesure/Heros";
import { Logos } from "@/components/en/sur-mesure/Lu";
import { Features } from "@/components/en/sur-mesure/Fonctions";
import { Stats } from "@/components/en/sur-mesure/Chiffres";
import { Testimonials } from "@/components/en/sur-mesure/Metiers";
import { Pricing } from "@/components/en/sur-mesure/Formules";
import { Faq } from "@/components/en/sur-mesure/Questions";
import { Cta } from "@/components/en/sur-mesure/Appel";
import { Bande } from "@/components/sur-mesure/Bande";
import "@/app/sur-mesure/sur-mesure.css";
import "@/app/sur-mesure/mobile.css";

/* ══════════════════════════════════════════════════════════════════════
   /sur-mesure — « Votre façon de travailler devient votre logiciel. »
   (12/12/2026)

   L'une des trois pages d'idée demandées par Teo le 12/12 : « l'idée de
   l'ERX, le sur-mesure, le fait d'avoir deux choix […] il manque beaucoup
   de choses », puis « on reprend juste exactement leur design et on change
   tout le contenu ». /erx dit ce qu'est un ERX, /garder-ou-remplacer les
   deux chemins, celle-ci le sur-mesure.

   LE DESSIN EST CELUI DE /secteurs/btp, AU TRAIT PRÈS. Même suite de blocs
   (héros et pile de fiches, grille de mots, méthode et maquettes, repères
   et courbe, rubans de cartes, trois formules, questions, appel), mêmes
   classes, mêmes bandes hachurées. Les composants sont des COPIES posées
   dans components/sur-mesure/ ; le modèle (components/secteurs/btp/) n'est
   pas touché, et les deux pages vivent leur vie. La peau `.p-btp` devient
   `.p-mesure`, le préfixe `btp-` devient `msr-` (sur-mesure.css).

   CE QUI CHANGE
   · Tout le contenu : textes, données d'exemple, icônes, écrans dessinés.
     Plus un mot du bâtiment (components/sur-mesure/textes.ts).
   · Rien du site dédié à Daliro : ni `titreSite`, ni `canoniqueSecteur`,
     ni `sansOmega`. La page n'existe que sur omegaai.fr.
   · `<SeCombine slug="btp" />` laisse la place à `<Voisines />`, les deux
     autres pages d'idée, posé comme lui HORS de l'enveloppe `.p-mesure`.
   · Pas de schéma « Aujourd'hui / Avec Omega » ici : il est sur /erx.

   /offres/sur-mesure reste en ligne (le module sur mesure du catalogue,
   lié depuis /offres) : cette page-ci n'en reprend rien et ne la remplace
   pas.

   Règles de texte (docs/08) : aucun prix, aucun délai, aucun chiffre sans
   source, aucun client ni logiciel du marché nommé.
   ══════════════════════════════════════════════════════════════════════ */

const TITRE = "Custom · the way you work becomes your software";
const DESCRIPTION =
  "You describe once what you keep redoing by hand: the morning spreadsheet, the stock alert, the quote follow-up. Omega hands it back to you in writing, as numbered items, then builds it into your software, with your rules.";

export const metadata: Metadata = {
  /* l'onglet porte le nom du site, comme les autres pages d'omegaai.fr */
  title: `${TITRE} | ${NOM_SITE}`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/sur-mesure" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: NOM_SITE,
    title: TITRE,
    description: DESCRIPTION,
    url: "/en/sur-mesure",
    /* Déclarer un bloc openGraph remplace celui que Next déduit, image
       comprise : sans cette ligne la page partirait sans visuel. */
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

/* Le contenu est centré section par section par `.msr-conteneur` ; les
   bandes hachurées passent hors conteneur et prennent toute la largeur de
   la fenêtre, comme sur le modèle. */
function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-monde="clair" className={className}>
      <div className="msr-conteneur">{children}</div>
    </div>
  );
}

export default function PageSurMesure() {
  return (
    <PageShell>
      <div data-monde="clair" className="p-mesure flex flex-col">
        <Section className="relative z-20 w-full bg-[#ffffff] pt-24 md:pt-32">
          <Hero />
        </Section>
        <Bande />
        <Section>
          <Logos />
        </Section>
        <Bande />
        <Section>
          <Features />
        </Section>
        <Bande />
        <Section>
          <Stats />
        </Section>
        <Bande />
        <Section>
          <Testimonials />
        </Section>
        <Bande />
        <section id="pricing" data-monde="clair" className="scroll-mt-20">
          <div className="msr-conteneur">
            <Pricing />
          </div>
        </section>
        <Bande />
        <section id="faq" data-monde="clair" className="scroll-mt-20">
          <div className="msr-conteneur">
            <Faq />
          </div>
        </section>
        <Bande />
        <Section>
          <Cta />
        </Section>
      </div>
      <Voisines page="sur-mesure" />
    </PageShell>
  );
}
