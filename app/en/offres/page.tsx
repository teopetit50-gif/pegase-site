/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/offres/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import type React from "react";
import PageShell from "@/components/en/PageShell";
import Heros from "@/components/en/offres-archi/Heros";
import Outils from "@/components/en/offres-archi/Outils";
import EnLigne from "@/components/en/offres-archi/EnLigne";
import SurMesure from "@/components/en/offres-archi/SurMesure";
import Controle from "@/components/en/offres-archi/Controle";
import Agent from "@/components/en/offres-archi/Agent";
import Agents from "@/components/en/offres-archi/Agents";
import Ressources from "@/components/en/offres-archi/Ressources";
import Citation from "@/components/en/offres-archi/Citation";
import Appel from "@/components/en/offres-archi/Appel";
import Bande from "@/components/offres-archi/Bande";
import Apparition from "@/components/offres-archi/apparition";
import "@/app/offres/nos-offres.css";
import "@/app/offres/archi.css";
import "@/app/offres/archi-mobile.css";

/* ══════════════════════════════════════════════════════════════════════
   /offres — L'ERX ET SES MODULES, AU DESSIN DE /secteurs/architectes

   12/12/2026 — Teo : « la page logicielle, j'aime pas le design. Prends
   le design d'une autre page qu'on avait avant », puis, entre Avocats et
   Architectes, « Architectes ». C'est l'inverse des pages d'idée (/erx,
   /garder-ou-remplacer, /sur-mesure) : ici on garde les MOTS, on change
   le DESSIN.

   LE DESSIN vient de la page Lorani (app/secteurs/architectes/) : peau
   claire pleine largeur, héros à pixels, grille 3D et texte qui tourne,
   étiquettes à chasse fixe numérotées, titres en deux tons, planches
   d'architecte au trait en fond d'en-tête, bandes de points entre les
   sections, bouton étoilé, cellules à pixels, globe de particules, appel
   à rayons et bande d'icônes. Il est COPIÉ, pas importé : composants dans
   components/offres-archi/, feuille portée `.p-offres` (archi.css,
   archi-mobile.css). La page métier peut changer ou partir sans toucher
   celle-ci. Les planches au trait sont recopiées dans public/offres/plans/.

   LES MOTS viennent de l'ancienne page (commit c14ddf0), mot pour mot,
   rassemblés dans components/offres-archi/textes.ts. Les anciennes
   pastilles deviennent les étiquettes numérotées du dessin
   (« 01 — En ligne »…). Liens conservés : /reserver-un-audit, /erx,
   /sur-mesure, /integrations, les quatre /offres/<agent>, les quatre
   billets du blog, et l'ancre #catalogue (entête, menu mobile, pieds).

   CORRESPONDANCE, dans l'ordre de l'ancienne page :
     héros « Un seul ERX. »          → Heros (le décor remplace l'atrium)
     bande d'outils                  → Outils (rangée qui défile)
     « En ligne », quatre arguments  → EnLigne (bande des compteurs, globe)
     « Sur mesure »                  → SurMesure (en-tête et bouton)
     « Contrôle humain »             → Controle (le « Produit » : capture
                                       du tableau de bord actuel)
     « Ce que fait un agent »        → Agent (schéma du cycle, puis les
                                       quatre temps en cellules à pixels)
     « Les agents » (#catalogue)     → Agents (les cartes des formules)
     « Ressources »                  → Ressources (les cartes « Métiers »)
     citation et façade              → Citation
     pied d'appel « Prix »           → Appel
   CE QUI PART, faute de place dans le dessin : la fenêtre animée « À
   valider » (la capture « Aujourd'hui » montre la même chose sur le vrai
   logiciel), le mot-symbole rouge « Omega » (la page modèle est en noir
   et blanc), la photo de l'atrium du héros. Les blocs de la page modèle
   sans équivalent ici (fonctionnement à onglets, maquette du dossier,
   questions, « Se combine avec ») ne sont pas repris : rien n'est inventé
   pour les remplir.

   `nos-offres.css` reste importée : le schéma du cycle
   (components/offres/Cycle.tsx) vit sous `.ofd`. `Section` et `Plein`
   sont ceux de la page modèle ; `Plein` pose hors marge ce qui court d'un
   bord à l'autre de la fenêtre. Les apparitions au défilement viennent,
   depuis le 12/12, du composant commun de PageShell
   (components/Apparitions.tsx), élément par élément ; celui du modèle,
   qui n'animait que des blocs entiers, est retiré. Apparition (les
   [data-reveal] du modèle) reste.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/en/offres" },
  title: "The ERX and its modules | Omega.AI",
  description:
    "Omega, the ERX set up by AI: sales, purchasing, inventory, banking, accounting and documents in one piece of software. Agents prepare follow-ups, replies to requests, supplier invoice entry and inactive-customer outreach; you review them before they go out.",
};

function Section({ children }: { children: React.ReactNode }) {
  return (
    <div data-monde="clair">
      <div className="mx-[30px]">
        {children}
      </div>
    </div>
  );
}
function Plein({ children }: { children: React.ReactNode }) {
  return (
    <div data-monde="clair">
      {children}
    </div>
  );
}

export default function OffresPage() {
  return (
    <PageShell>
      <div data-monde="clair" className="p-offres flex flex-col">
        <Plein>
          <Heros />
        </Plein>
        <Section>
          <Outils />
        </Section>
        <Plein>
          <Bande />
        </Plein>
        <Plein>
          <EnLigne />
        </Plein>
        <Plein>
          <Bande />
        </Plein>
        <Section>
          <SurMesure />
        </Section>
        <Plein>
          <Bande />
        </Plein>
        <Plein>
          <Controle />
        </Plein>
        <Plein>
          <Bande />
        </Plein>
        <Plein>
          <Agent />
        </Plein>
        <Plein>
          <Bande />
        </Plein>
        <Section>
          <Agents />
        </Section>
        <Plein>
          <Bande />
        </Plein>
        <Section>
          <Ressources />
        </Section>
        <Plein>
          <Bande />
        </Plein>
        <Section>
          <Citation />
        </Section>
        <Plein>
          <Bande />
        </Plein>
        <Plein>
          <Appel />
        </Plein>
        <Plein>
          <Bande />
        </Plein>
        <Apparition />
      </div>
    </PageShell>
  );
}
