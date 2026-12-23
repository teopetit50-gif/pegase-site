/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/tarifs/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import HerosOffre from "@/components/en/tarifs/HerosOffre";
import ToutCompris from "@/components/en/tarifs/ToutCompris";
import Proposition from "@/components/en/tarifs/Proposition";
import Parcours from "@/components/en/tarifs/Parcours";
import FaqCartes from "@/components/en/tarifs/FaqCartes";
import Bouton from "@/components/charte/Bouton";
import { AppelPhoto } from "@/components/charte/Photo";
import { APPEL, BOUTON, COMPRIS, RESERVER } from "@/components/en/tarifs/textes";
import "@/app/tarifs/tarifs.css";

/* ══════════════════════════════════════════════════════════════════════
   /tarifs — v5 (21/12/2026)

   Teo : « Il faut refaire la page tarif d'Omega. J'aime pas du tout. […]
   La page commence un petit peu trop à se ressembler [aux autres]. Donc,
   il faut le même design […] les mêmes polices, etc. Mais avec des
   différences, avec des sections que tu vas récupérer sur 21st.dev. »

   La charte reste (Cadre, sections à filet, Google Sans, encre et gris,
   bouton blanc « Réserver un appel ») ; les blocs changent. Six sections,
   six blocs, chacun dans components/tarifs/ avec ses écarts en tête. Depuis
   le 22/12, trois viennent de deux modèles que Teo a achetés, AetherFlow et
   Folio, avec leur façon de mettre de la couleur (charte.css, « la couleur ») :
     1. AetherFlow · pricing                     → HerosOffre
     2. Folio · suggested queries, how it works  → ToutCompris
     3. systra-tools · lifted-step-deck          → Proposition
     4. floodesign · process-stepper-line-art    → Parcours
     5. AetherFlow · FAQ                         → FaqCartes
     6. la fin de page en photo, comme Scale     → charte/Photo (AppelPhoto)
   Le 22/12, tous les textes ont été réécrits et le bloc 3 a changé deux
   fois (raisons en tête de Proposition.tsx).
   Les textes et leurs sources : components/tarifs/textes.ts. Aucun
   montant (décision du 07/12).

   L'ancienne page (v4, « grille » au dessin de /reserver-un-audit, packs à
   onglets, quatre règles, agenda) est dans l'historique git ; ses
   composants (Grille, Packs, ReglesFacturation, AppelFinal, FaqTarifs,
   monde) restent pour /tarifs/site et /contact.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/en/tarifs",
  titre: "Pricing: one flat fee per company, fixed-price setup",
  description:
    "One flat monthly fee per company, unlimited users, and setup at a fixed price. The amount is written in your proposal, before you sign.",
  court: true,
});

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
              <FaqCartes />
            </div>
          </Section>

          <AppelPhoto
            src="/photos/brief.jpg"
            cadrage="0% 50%"
            titre={APPEL.titre}
            chapo={APPEL.chapo}
            points={APPEL.points}
            actions={
              <Bouton href={RESERVER} icone="calendrier">
                {BOUTON}
              </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
