/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Fin.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import Dessin from "@/components/en/charte/Dessins";
import { Fleche } from "@/components/logiciel/icones";
import { APPEL, LIENS, PAROLE } from "@/components/en/logiciel/textes";

/* Chez eux, le portrait et la phrase d'un client. Omega n'invente aucun
   client : la phrase est la nôtre, sans guillemets, et le dessin montre le chiffre
   qui manque (charte/Dessins.tsx). */
export function Parole() {
  return (
    <section className="lg-bande lg-parole">
      <div className="lg-large lg-parole-grille">
        <div className="lg-parole-dessin">
          <Dessin nom="manque" />
        </div>
        <div className="lg-parole-texte">
          <p className="lg-phrase">{PAROLE.phrase}</p>
          <div>
            <p className="lg-parole-titre">{PAROLE.titre}</p>
            <p>{PAROLE.texte}</p>
            <Link href={LIENS.agents} className="lg-lien">
              {PAROLE.lien}
              <Fleche />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Appel() {
  return (
    <section className="lg-bande lg-appel">
      <div className="lg-large">
        <div>
          <h2>{APPEL.titre}</h2>
          <p>{APPEL.texte}</p>
        </div>
        <Link href={LIENS.audit} className="lg-btn">
          {APPEL.bouton}
        </Link>
      </div>
    </section>
  );
}
