/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Modules.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import Link from "next/link";
import EcranLogiciel from "@/components/ui/EcranLogiciel";
import { Fleche } from "@/components/logiciel/icones";
import Sommaire from "@/components/en/logiciel/Sommaire";
import { LIENS, MODULES } from "@/components/en/logiciel/textes";

/* Les modules, un par un : le nom, une carte claire, la phrase et son lien,
   puis l'écran du module qui dépasse par le bas, sur la mer. Le dernier, les
   agents, garde l'ancre #catalogue de l'ancienne page. */
const ecran = (id: string) => `/offres/ecrans/${id === "catalogue" ? "agents" : id}.webp`;

export default function Modules() {
  return (
    <section className="lg-bande">
      <div className="lg-large">
        <p className="lg-etiquette">{MODULES.etiquette}</p>
        <h2 className="lg-titre">
          {MODULES.titre} <span className="lg-gris">{MODULES.suite}</span>
        </h2>
        <div className="lg-modules">
          <Sommaire />
          <div className="lg-liste">
            {MODULES.liste.map((m) => (
              <article key={m.id} id={m.id} className="lg-module">
                <h3 className="lg-nom">{m.nom}</h3>
                <div className="lg-carte lg-module-carte">
                  <div className="lg-module-texte">
                    <p>
                      <strong>{m.fort}</strong> {m.texte}
                    </p>
                    <Link href={m.lien.href} className="lg-lien">
                      {m.lien.libelle}
                      <Fleche />
                    </Link>
                  </div>
                  <div className="lg-module-scene">
                    <div className="lg-mer" aria-hidden="true">
                      <Image src="/offres/mer.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 78vw" />
                    </div>
                    <div className="lg-fenetre">
                      <EcranLogiciel src={ecran(m.id)} alt={m.alt} width={2880} height={1872} sizes="66vw" />
                    </div>
                  </div>
                </div>
                {m.id === "catalogue" && (
                  <ul className="lg-agents">
                    {MODULES.agents.map((a) => (
                      <li key={a.href}>
                        <Link href={a.href}>
                          <strong>{a.nom}</strong>
                          <span>{a.texte}</span>
                          <Fleche />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
            <div className="lg-carte lg-surmesure">
              <p>
                <strong>{MODULES.surMesure.titre}</strong> {MODULES.surMesure.suite}
              </p>
              <Link href={LIENS.surMesure} className="lg-btn lg-btn--clair">
                {MODULES.surMesure.bouton}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
