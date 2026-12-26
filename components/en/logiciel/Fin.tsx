/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Fin.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import AppelCharte from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import Peinture from "@/components/charte/Peinture";
import Section from "@/components/charte/Section";
import { APPEL, LIENS, PAROLE } from "@/components/en/logiciel/textes";

/* La phrase de la maison, sans guillemets : Omega n'invente aucun client. À
   gauche, la peinture seule dans sa case. */
export function Parole() {
  return (
    <Section>
      <div className="lg-parole">
        <div className="lg-parole-toile">
          <div className="lg-scene" data-apparitions="bloc">
            <Peinture x={74} y={62} zoom={1.7} />
          </div>
        </div>
        <div className="lg-parole-texte">
          <p className="lg-phrase">{PAROLE.phrase}</p>
          <div>
            <p className="lg-parole-titre">{PAROLE.titre}</p>
            <p>{PAROLE.texte}</p>
            <Link href={LIENS.agents} className="ch-lien">
              {PAROLE.lien}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Appel() {
  return (
    <AppelCharte
      titre={APPEL.titre}
      suite={APPEL.texte}
      actions={
        <Bouton href={LIENS.audit} icone="calendrier">
          {APPEL.bouton}
        </Bouton>
      }
    />
  );
}
