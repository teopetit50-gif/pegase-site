/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/tarifs/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import HerosOffre from "@/components/en/tarifs/HerosOffre";
import ToutCompris from "@/components/en/tarifs/ToutCompris";
import Proposition from "@/components/en/tarifs/Proposition";
import Parcours from "@/components/en/tarifs/Parcours";
import FaqDeuxColonnes from "@/components/en/tarifs/FaqDeuxColonnes";
import AppelCarte from "@/components/en/tarifs/AppelCarte";
import { COMPRIS, META } from "@/components/en/tarifs/textes";
import "@/app/tarifs/tarifs.css";

/* ══════════════════════════════════════════════════════════════════════
   /tarifs — v5 (21/12/2026)

   Teo : « Il faut refaire la page tarif d'Omega. J'aime pas du tout. […]
   La page commence un petit peu trop à se ressembler [aux autres]. Donc,
   il faut le même design […] les mêmes polices, etc. Mais avec des
   différences, avec des sections que tu vas récupérer sur 21st.dev. »

   La charte reste (Cadre, sections à filet, Google Sans, encre et gris,
   bouton blanc « Réserver un appel ») ; les blocs changent. Six sections,
   six blocs de 21st.dev parus en novembre-décembre 2026, chacun dans
   components/tarifs/ avec ses écarts en tête :
     1. wrapcoders · split-hero-pricing          → HerosOffre
     2. vora-aryan · prestige-marquee-rows       → ToutCompris
     3. kedhareswer · dot-matrix-feature-accordion → Proposition
     4. floodesign · process-stepper-line-art    → Parcours
     5. shadcn · dual-column-faq                 → FaqDeuxColonnes
     6. my · cta-section (karaui)                → AppelCarte
   Le 22/12, le bloc 3 a changé (le premier, xevrion · feature-spotlight,
   zoomait dans un document flou) et tous les textes ont été réécrits.
   Les textes et leurs sources : components/tarifs/textes.ts. Aucun
   montant (décision du 07/12).

   L'ancienne page (v4, « grille » au dessin de /reserver-un-audit, packs à
   onglets, quatre règles, agenda) est dans l'historique git ; ses
   composants (Grille, Packs, ReglesFacturation, AppelFinal, FaqTarifs,
   monde) restent pour /tarifs/site et /contact.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/en/tarifs" },
  title: `${META.titre} | Omega.AI`,
  description: META.description,
};

export default function TarifsPage() {
  return (
    <PageShell>
      <Cadre>
        <div className="tf-v5">
          <Section>
            <div className="ch-contenu tf-haut">
              <HerosOffre />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={COMPRIS.pastille} titre={COMPRIS.titre} suite={COMPRIS.suite} chapo={COMPRIS.chapo} />
            <div className="ch-contenu">
              <ToutCompris />
            </div>
          </Section>

          <Section id="proposition">
            <div className="ch-contenu tf-propo">
              <Proposition />
            </div>
          </Section>

          <Section id="parcours">
            <div className="tf-cote">
              <Parcours />
            </div>
          </Section>

          <Section id="faq">
            <div className="ch-contenu tf-faq">
              <FaqDeuxColonnes />
            </div>
          </Section>

          <Section filet="aucun">
            <div className="ch-contenu tf-appel">
              <AppelCarte />
            </div>
          </Section>
        </div>
      </Cadre>
    </PageShell>
  );
}
