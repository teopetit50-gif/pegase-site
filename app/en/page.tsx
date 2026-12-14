/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { googleSansAccueil } from "@/app/_polices/google-sans-accueil";
import "@/components/accueil-sx/sx.css";
import SxNav from "@/components/en/accueil-sx/gen/SxNav";
import SxFilets from "@/components/accueil-sx/gen/SxFilets";
import SxHero from "@/components/en/accueil-sx/gen/SxHero";
import SxPlateforme from "@/components/en/accueil-sx/gen/SxPlateforme";
import SxVideo from "@/components/en/accueil-sx/SxVideo";
import SxFiche from "@/components/en/accueil-sx/gen/SxFiche";
import SxAgents from "@/components/en/accueil-sx/gen/SxAgents";
import SxIntegrations from "@/components/en/accueil-sx/gen/SxIntegrations";
import SxMarque from "@/components/en/accueil-sx/gen/SxMarque";
import SxSecurite from "@/components/en/accueil-sx/gen/SxSecurite";
import SxClients from "@/components/en/accueil-sx/gen/SxClients";
import SxTarifs from "@/components/en/accueil-sx/gen/SxTarifs";
import SxBande from "@/components/accueil-sx/gen/SxBande";
import SxFaq from "@/components/en/accueil-sx/gen/SxFaq";
import SxAppel from "@/components/en/accueil-sx/gen/SxAppel";
import SxPied from "@/components/en/accueil-sx/gen/SxPied";
import SxMenuMobile from "@/components/en/accueil-sx/SxMenuMobile";
import SxComportements from "@/components/en/accueil-sx/SxComportements";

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

   L'ancien accueil (décalque d'agent-ai-v1.21st.app, components/accueil-v3)
   reste dans l'historique git : commit e984ba60, app/page.tsx.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/en" },
  /* 10/12 (Teo) — Omega est un ERX, partout sur le site : « ERP » ne
     désigne plus que le logiciel actuel du client, ou sert à expliquer la
     différence (FAQ). 26/11 (Teo) — on gardait le terme ERP ; textes calqués sur la façon
     d'écrire des ERP IA américains (Light, Campfire, Rillet) et de Dust :
     titre = la catégorie et le gain, sous-titre = ce qu'on remplace, qui
     travaille, qui valide. Correspondances : outils/sx/refonte-erx.json. */
  title: "Omega.AI | Your whole back office in one ERX",
  description:
    "Replace your business software and the tools around it with a single ERX: sales, purchasing, inventory, banking and accounting. AI agents prepare the follow-ups, the data entry and the replies to customers. Our AI sets it up for you. Free 30-minute audit.",
};

export default function Home() {
  return (
    /* `.sx` : la racine qui porte tout le CSS de la page (sx.css) et la
       police Google Sans. `flex flex-col min-h-full` reprend le <body> de
       la référence, dont l'enveloppe et le pied sont les deux enfants. */
    <div className={`sx flex min-h-full flex-col ${googleSansAccueil.variable}`}>
      <div className="relative isolate bg-[#f5f5f2]">
        <SxNav />
        <SxFilets />
        <SxHero />
        <SxVideo />
        <SxPlateforme />
        {/* 25/11 (Teo) : les tarifs montent juste au-dessus de « Prêt dès
            le jour J » — déplacés, pas échangés : le reste garde son ordre. */}
        <SxTarifs />
        <SxFiche />
        <SxAgents />
        <SxIntegrations />
        <SxMarque />
        <SxSecurite />
        <SxClients />
        <SxBande />
        <SxFaq />
        <SxAppel />
      </div>
      <SxPied />
      {/* le panneau du bouton « menu » : absent de la référence, voir le composant */}
      <SxMenuMobile />
      <SxComportements />
    </div>
  );
}
