/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Fin.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import Link from "next/link";
import { Fleche } from "@/components/logiciel/icones";
import { APPEL, LIENS, PAROLE } from "@/components/en/logiciel/textes";

/* Chez eux, le portrait et la phrase d'un client. Omega n'invente aucun
   client : une photo de façade, et la phrase est la nôtre, sans guillemets. */
export function Parole() {
  return (
    <section className="lg-bande lg-parole">
      <div className="lg-large lg-parole-grille">
        <div className="lg-parole-photo">
          <Image src={PAROLE.photo} alt="" fill sizes="(max-width: 767px) 100vw, 44vw" />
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
