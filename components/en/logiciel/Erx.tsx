/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Erx.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Faq from "@/components/charte/Faq";
import Section from "@/components/charte/Section";
import Tableau from "@/components/charte/Tableau";
import Accordeon from "@/components/en/erx/Accordeon";
import Carrousel from "@/components/en/erx/Carrousel";
import { ACCORDEON, CARROUSEL, DEFINITION, ENONCE_2, QUESTIONS_ERX } from "@/components/en/erx/textes";
import DonneesStructurees from "@/components/seo/DonneesStructurees";
import "@/app/erx/erx.css";
import "@/app/erx/mobile.css";
import "@/app/erx/charte.css";

/* ══════════════════════════════════════════════════════════════════════
   Ce que la page /erx était seule à dire (27/12/2026)

   Teo : « pourquoi on ferait pas une et même page ? […] ça va commencer à
   faire trop de pages dans le menu ». /erx mène ici (next.config.ts), et
   ces quatre blocs en viennent, mot pour mot : la définition et son
   tableau, les situations, les garanties, les questions.

   Restés là-bas, parce que la page Logiciel les montre déjà : les deux
   écrans du haut, le constat, le principe, le schéma ERP / ERX (le tableau
   dit la même chose) et « Une journée avec Omega ».

   Leur dessin est celui de /erx : portée `.p-erx`, feuilles d'app/erx/.
   ══════════════════════════════════════════════════════════════════════ */

export function Definition() {
  return (
    <Section id="erx" className="p-erx erx-charte">
      <DonneesStructurees
        donnees={{
          "@type": "DefinedTerm",
          name: "ERX",
          alternateName: "Enterprise Resource Execution",
          description: `${DEFINITION.texte} ${DEFINITION.origine}`,
        }}
      />
      <EnTeteSection
        pastille={DEFINITION.pastille}
        titre={DEFINITION.titre}
        chapo={<time dateTime={DEFINITION.maj.iso}>{DEFINITION.maj.texte}</time>}
      />
      <div className="ch-contenu">
        <div className="erx-definition">
          <p>
            <dfn>{DEFINITION.texte}</dfn>
          </p>
          <p>{DEFINITION.origine}</p>
        </div>
        <Tableau
          legende={DEFINITION.tableau.legende}
          colonnes={DEFINITION.tableau.colonnes}
          lignes={DEFINITION.tableau.lignes.map((l) => ({ cle: l[0], cases: l }))}
          accent={2}
        />
      </div>
    </Section>
  );
}

export function Situations() {
  return (
    <Section id="postes" className="p-erx erx-charte">
      <EnTeteSection pastille={CARROUSEL.etiquette} titre={`${CARROUSEL.titre}.`} />
      <div className="ch-contenu">
        <Carrousel sansTitre />
      </div>
    </Section>
  );
}

export function Garanties() {
  return (
    <Section className="p-erx erx-charte">
      <EnTeteSection pastille="Guarantees" titre={`${ACCORDEON.titre}.`} />
      <div className="ch-contenu">
        <Accordeon sansTitre />
      </div>
    </Section>
  );
}

export function QuestionsErx() {
  const { lien } = ENONCE_2.renvoi;
  return (
    <Faq
      pastille={QUESTIONS_ERX.pastille}
      titre={QUESTIONS_ERX.titre}
      suite={QUESTIONS_ERX.suite}
      questions={QUESTIONS_ERX.liste}
      action={
        <Link className="ch-lien" href={lien.href}>
          {lien.texte}
          <span aria-hidden="true">→</span>
        </Link>
      }
    />
  );
}
