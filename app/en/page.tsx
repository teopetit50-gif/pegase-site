/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import DonneesStructurees from "@/components/seo/DonneesStructurees";
import { PHRASE } from "@/lib/en/identite";
import { COURRIEL, TELEPHONE_AFFICHE } from "@/lib/en/reservation";
import { SITE_URL } from "@/lib/en/site";
import { googleSansAccueil } from "@/app/_polices/google-sans-accueil";
import "@/components/accueil-sx/sx.css";
import "@/components/accueil-sx/ac/ac.css";
import SxNav from "@/components/en/accueil-sx/gen/SxNav";
import SxFilets from "@/components/accueil-sx/gen/SxFilets";
import SxHero from "@/components/en/accueil-sx/gen/SxHero";
import SxPlateforme from "@/components/en/accueil-sx/gen/SxPlateforme";
import SxVideo from "@/components/en/accueil-sx/SxVideo";
import SxSecurite from "@/components/en/accueil-sx/gen/SxSecurite";
import SxBande from "@/components/accueil-sx/gen/SxBande";
import SxFaq from "@/components/en/accueil-sx/gen/SxFaq";
import SxAppel from "@/components/en/accueil-sx/gen/SxAppel";
import SxPied from "@/components/en/accueil-sx/gen/SxPied";
import SxMenuMobile from "@/components/en/accueil-sx/SxMenuMobile";
import SxComportements from "@/components/en/accueil-sx/SxComportements";
import Gestion from "@/components/en/accueil-sx/ac/Gestion";
import Metiers from "@/components/en/accueil-sx/ac/Metiers";
import Studio from "@/components/en/accueil-sx/ac/Studio";
import Analyse from "@/components/en/accueil-sx/ac/Analyse";
import Outils from "@/components/en/accueil-sx/ac/Outils";
import Changement from "@/components/en/accueil-sx/ac/Changement";
import EnMarche from "@/components/accueil-sx/ac/EnMarche";

/* ══════════════════════════════════════════════════════════════════════
   / — la page d'accueil (25/11/2026)

   Teo : « refaire celle-là en 1:1, sans faute […] l'arc de la première
   section en bleu, c'est le seul changement ». Référence :
   un gabarit de page « logiciel IA » publié sur 21st.dev (adresse dans outils/sx/LISEZ-MOI.md).

   Méthode (skill methode-site), dans l'ordre :
     1. le HTML rendu de la référence est porté MÉCANIQUEMENT en TSX par
        outils/sx/convertir.py — un fichier par bloc dans
        components/accueil-sx/gen, classes intactes ;
     2. ses règles maison sont recopiées, scopées sous `.sx`, dans
        components/accueil-sx/sx.css ; ses utilitaires sont régénérés par
        le Tailwind du site ;
     3. outils/sx/compare.mjs marche les deux DOM côte à côte et compare
        les styles calculés élément par élément, aux cinq largeurs.

   27/12/2026 — Teo : « le gars arrive, il lit tout l'accueil, il comprend
   tout Omega de A à Z ». Même dessin, onze sections aux textes validés par
   lui. Les nouvelles vivent dans components/accueil-sx/ac (ac.css,
   moteur.ts pour les onglets) ; SxAgents, SxClients, SxMarque, SxFiche et
   SxIntegrations ne sont plus montées.

   L'ancien accueil (décalque d'agent-ai-v1.21st.app, components/accueil-v3)
   reste dans l'historique git : commit e984ba60, app/page.tsx.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/en",
  titre: "Business management software with AI agents",
  description:
    "Omega brings sales, purchasing, stock, banking and accounting together. AI agents prepare follow-ups, data entry and replies. You approve.",
});

export default function Home() {
  return (
    /* `.sx` : la racine qui porte tout le CSS de la page (sx.css) et la
       police Google Sans. `flex flex-col min-h-full` reprend le <body> de
       la référence, dont l'enveloppe et le pied sont les deux enfants. */
    <div className={`sx flex min-h-full flex-col ${googleSansAccueil.variable}`}>
      {/* 23/12/2026 — qui est Omega et ce qu'est le logiciel, pour Google et
          les IA : rien ici que le site ne dise déjà.
          24/12/2026 — le téléphone et l'e-mail (page Contact), et la société
          éditrice telle que l'écrivent les mentions légales : elle édite le
          SITE. Le jour où Omega est immatriculée, la changer ici aussi. */}
      <DonneesStructurees
        donnees={{
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organisation`,
              name: "Omega",
              alternateName: ["Omega ERX", "Omega AI", "Omega.AI"],
              url: SITE_URL,
              logo: `${SITE_URL}/icones/omega-apple.png`,
              description: PHRASE,
              areaServed: ["Guadeloupe", "Martinique", "France", "Europe"],
              telephone: TELEPHONE_AFFICHE,
              email: COURRIEL,
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                telephone: TELEPHONE_AFFICHE,
                email: COURRIEL,
                url: `${SITE_URL}/contact`,
              },
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#editeur`,
              name: "ORVAL CONSULTING",
              legalName: "ORVAL CONSULTING",
              identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "981 724 602" },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#site`,
              name: "Omega",
              alternateName: ["Omega ERX", "Omega AI", "Omega.AI"],
              url: SITE_URL,
              about: { "@id": `${SITE_URL}/#organisation` },
              publisher: { "@id": `${SITE_URL}/#editeur` },
            },
            {
              "@type": "SoftwareApplication",
              name: "Omega",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description: PHRASE,
              publisher: { "@id": `${SITE_URL}/#organisation` },
            },
          ],
        }}
      />
      <div className="relative isolate bg-[#ffffff]">
        <SxNav />
        <SxFilets />
        <SxHero />
        <SxVideo />
        {/* 27/12/2026 (Teo : « en ayant lu tout l'accueil, il comprend tout
            Omega de A à Z ») : la gestion, les agents, le métier, Omega Studio,
            l'analyse, vos outils, l'installation, vos limites. Textes validés
            par Teo, à ne pas changer sans lui. */}
        <Gestion />
        <SxPlateforme />
        <Metiers />
        <Studio />
        <Analyse />
        <Outils />
        <Changement />
        <SxSecurite />
        <SxBande />
        <SxFaq />
        <SxAppel />
      </div>
      <SxPied />
      {/* le panneau du bouton « menu » : absent de la référence, voir le composant */}
      <SxMenuMobile />
      <SxComportements />
      <EnMarche />
    </div>
  );
}
