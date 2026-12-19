/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/offres/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import PageShell from "@/components/en/PageShell";
import { DecorHeros } from "@/components/en/offres-archi/Heros";
import Outils from "@/components/en/offres-archi/Outils";
import EnLigne from "@/components/en/offres-archi/EnLigne";
import Controle from "@/components/en/offres-archi/Controle";
import Agent from "@/components/en/offres-archi/Agent";
import Agents from "@/components/en/offres-archi/Agents";
import Ressources from "@/components/en/offres-archi/Ressources";
import Citation from "@/components/en/offres-archi/Citation";
import Appel from "@/components/en/offres-archi/Appel";
import Apparition from "@/components/offres-archi/apparition";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import { AGENT, AGENTS, CONTROLE, EN_LIGNE, HERO, LIENS, RESSOURCES, SUR_MESURE } from "@/components/en/offres-archi/textes";
import "@/app/offres/nos-offres.css";
import "@/app/offres/archi.css";
import "@/app/offres/archi-mobile.css";
import "@/app/offres/charte.css";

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

/* « 01 — En ligne » → « En ligne » : la pastille de la charte ne porte pas de numéro */
const sansNumero = (t: string) => t.replace(/^\d+\s*—\s*/, "");

/* 19/12/2026 — Teo : « la page ERX et Logiciel ne reprennent pas la DA
   d'Omega : garde leur design, mais adapte-le ». Les blocs gardent leur
   dessin (le décor à pixels et la grille 3D, la rangée d'outils, le globe,
   la capture, le cycle et ses cellules, les cartes, les rayons) ; la page
   les pose dans la charte : cadre hachuré, sections à filet, en-têtes à
   pastille et titre en deux tons. Les étiquettes numérotées, les planches
   d'architecte et les bandes de points partent (prop `charte` des blocs).
   Mise en page complémentaire : ./charte.css. */
export default function OffresPage() {
  return (
    <PageShell>
      <Cadre>
        <div className="offres p-offres oa-charte">
          <Section>
            <EnTeteSection
              niveau={1}
              haut
              pastille="Software"
              titre={HERO.titre}
              chapo={HERO.texte}
              actions={
                <>
                  <Bouton href={LIENS.audit} icone="calendrier">
                    {HERO.commencer}
                  </Bouton>
                  <Bouton href={LIENS.erx} icone="chevron">
                    {HERO.comprendre}
                  </Bouton>
                </>
              }
            />
            <div className="ch-contenu">
              <DecorHeros />
              <Outils />
            </div>
          </Section>

          <Section>
            <EnTeteSection
              pastille={sansNumero(EN_LIGNE.etiquette)}
              titre={EN_LIGNE.titre}
              suite={EN_LIGNE.sous}
            />
            <div className="oa-ch-plein">
              <EnLigne charte />
            </div>
          </Section>

          <Section>
            <EnTeteSection
              pastille={sansNumero(SUR_MESURE.etiquette)}
              titre={SUR_MESURE.titre}
              suite={SUR_MESURE.sous}
              actions={
                <Bouton href={LIENS.surMesure} icone="chevron">
                  {SUR_MESURE.bouton}
                </Bouton>
              }
            />
          </Section>

          <Section>
            <EnTeteSection
              pastille={sansNumero(CONTROLE.etiquette)}
              titre={CONTROLE.titre}
              suite={CONTROLE.sous}
            />
            <div className="ch-contenu">
              <Controle charte />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={sansNumero(AGENT.etiquette)} titre={AGENT.titre} suite={AGENT.sous} />
            <div className="ch-contenu">
              <Agent charte />
            </div>
          </Section>

          <Section id="catalogue">
            <EnTeteSection
              pastille={sansNumero(AGENTS.etiquette)}
              titre={AGENTS.titreFonce}
              suite={AGENTS.titreClair}
            />
            <div className="ch-contenu">
              <Agents charte />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={sansNumero(RESSOURCES.etiquette)} titre={`${RESSOURCES.titre}.`} />
            <div className="ch-contenu">
              <Ressources charte />
            </div>
          </Section>

          <Section>
            <div className="ch-contenu">
              <Citation charte />
            </div>
          </Section>

          <Section filet="aucun">
            <div className="oa-ch-plein">
              <Appel charte />
            </div>
          </Section>
        </div>
        <Apparition />
      </Cadre>
    </PageShell>
  );
}
