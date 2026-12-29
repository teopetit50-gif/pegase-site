import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import Faq from "@/components/charte/Faq";
import EnMarche from "@/components/studio/EnMarche";
// en:retirer-debut
import { Scene as SceneCharte } from "@/components/charte/Cartes";
import Film from "@/components/studio/Film";
import { DEMONSTRATION } from "@/components/studio/textes";
// en:retirer-fin
import { Calcul, Controle, Essai, LogoStudio, Pile, Regle, Roue, Scene, Sources } from "@/components/studio/Sections";
import { APPEL, CHEMIN, ESSAI, HEROS, META, PARCOURS, QUESTIONS, RESERVER, TEMPS, TOUS, VERIFICATION } from "@/components/studio/textes";
import "./studio.css";

/* ══════════════════════════════════════════════════════════════════════
   /studio — « Dites ce qui vous manque. Omega Studio le construit. » (26/12/2026)

   Teo : « on va faire une page, tout de A à Z », puis « moi, je
   veux que ça finisse dans le sens où le mec voit le truc, voilà à quoi ça
   ressemblerait dans le dashboard ». Le haut de page est donc une vraie
   conversation, pour huit métiers, qui finit sur l'écran du client et sur ce
   qu'il fait ensuite : accepter le prix d'un clic, ou demander un devis.

   29/12/2026 — Teo : le film « Voici Omega Studio » va « sur la première
   section ». Il se pose sous le titre ; la démonstration le suit, dans sa
   propre section. Le film n'existe qu'en français : la page anglaise garde
   la démonstration sous le titre.

   Le fil : le film, la démonstration, le parcours de A à Z (01), le temps gagné (02),
   l'essai sur trois mois (03), la vérification (04), tous les métiers (05),
   les questions.

   Textes : components/studio/textes.ts. Métiers et écrans : metiers.ts.
   Sections : Sections.tsx, mises en marche par moteur.ts.
   Page anglaise : /en/studio, fabriquée par outils/en/traduire.mjs (27/12/2026).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({ chemin: CHEMIN, titre: META.titre, description: META.description, court: true });

const appel = (texte: string) => (
  <Bouton href={RESERVER} icone="calendrier">
    {texte}
  </Bouton>
);

const demonstration = (
  <>
    <Regle />
    <Scene />
  </>
);
// en:retirer-debut
const sousLeTitre = (
  <div className="ch-contenu">
    <SceneCharte trame className="kr-scene-film">
      <Film />
    </SceneCharte>
  </div>
);
const ensuite = (
  <Section>
    <EnTeteSection pastille={DEMONSTRATION.pastille} titre={DEMONSTRATION.titre} suite={DEMONSTRATION.suite} />
    {demonstration}
  </Section>
);
// en:retirer-fin
// en:ajouter const sousLeTitre = demonstration;
// en:ajouter const ensuite = null;

export default function PageStudio() {
  return (
    <PageShell>
      <Cadre>
        <div className="kr-page">
          <Section>
            <EnTeteSection niveau={1} haut pastille={<LogoStudio />} titre={HEROS.titre} suite={HEROS.suite} chapo={HEROS.chapo} actions={appel(HEROS.bouton)} />
            {sousLeTitre}
          </Section>

          {ensuite}

          <Section>
            <EnTeteSection pastille={PARCOURS.pastille} titre={PARCOURS.titre} suite={PARCOURS.suite} chapo={PARCOURS.chapo} />
            <Pile />
          </Section>

          <Section>
            <EnTeteSection pastille={TEMPS.pastille} titre={TEMPS.titre} suite={TEMPS.suite} chapo={TEMPS.chapo} />
            <Calcul />
          </Section>

          <Section>
            <EnTeteSection pastille={ESSAI.pastille} titre={ESSAI.titre} suite={ESSAI.suite} chapo={ESSAI.chapo} />
            <Essai />
          </Section>

          <Section>
            <EnTeteSection pastille={VERIFICATION.pastille} titre={VERIFICATION.titre} suite={VERIFICATION.suite} chapo={VERIFICATION.chapo} />
            <Controle />
          </Section>

          <Section>
            <EnTeteSection pastille={TOUS.pastille} titre={TOUS.titre} suite={TOUS.suite} chapo={TOUS.chapo} />
            <Roue />
          </Section>

          <Faq pastille={QUESTIONS.pastille} titre={QUESTIONS.titre} questions={QUESTIONS.liste} />

          <Appel titre={APPEL.titre} suite={APPEL.suite} chapo={APPEL.chapo} actions={appel(APPEL.bouton)} />

          <Section>
            <Sources />
          </Section>

          <EnMarche />
        </div>
      </Cadre>
    </PageShell>
  );
}
