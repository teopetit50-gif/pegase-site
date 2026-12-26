/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Modules.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import Link from "next/link";
import Bouton from "@/components/charte/Bouton";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Peinture from "@/components/charte/Peinture";
import Section from "@/components/charte/Section";
import { Fleche } from "@/components/logiciel/icones";
import Sommaire from "@/components/en/logiciel/Sommaire";
import { LIENS, MODULES } from "@/components/en/logiciel/textes";

/* Les modules, un par un, séparés par des filets qui se prolongent dans les
   marges : le nom, la phrase et son lien, puis l'écran du module qui dépasse
   par le bas, sur la peinture. Le dernier, les agents, garde l'ancre
   #catalogue de l'ancienne page. */
const ecran = (id: string) => `/offres/ecrans/${id === "catalogue" ? "agents" : id}.webp`;

/* le morceau de toile de chaque module : x, y, zoom. Tous pris dans les vagues
   et l'écume : le ciel sombre, répété sept fois, alourdissait la page. */
const MORCEAUX: [number, number, number][] = [
  [10, 100, 1.6],
  [95, 80, 1.5],
  [45, 95, 1.7],
  [0, 75, 1.6],
  [100, 100, 1.4],
  [60, 85, 1.8],
  [25, 90, 1.5],
];

export default function Modules() {
  return (
    <Section>
      <EnTeteSection pastille={MODULES.etiquette} titre={MODULES.titre} suite={MODULES.suite} />
      <div className="lg-modules">
        <div className="lg-colonne">
          <Sommaire />
        </div>
        <div className="lg-liste">
          {MODULES.liste.map((m, i) => {
            const [x, y, zoom] = MORCEAUX[i];
            return (
              <article key={m.id} id={m.id} className="lg-module" data-gutter-guide="bottom">
                <div className="lg-module-tete">
                  <h3 className="lg-nom">{m.nom}</h3>
                  <p>
                    <strong>{m.fort}</strong> {m.texte}
                  </p>
                  <Link href={m.lien.href} className="ch-lien">
                    {m.lien.libelle}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="lg-module-cadre">
                  <div className="lg-scene lg-scene--module">
                    <Peinture x={x} y={y} zoom={zoom} />
                    <div className="lg-fenetre">
                      <Image src={ecran(m.id)} alt={m.alt} width={2880} height={1872} sizes="(max-width: 767px) 85vw, 66vw" />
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
            );
          })}
        </div>
      </div>
      <div className="lg-surmesure">
        <p>
          <strong>{MODULES.surMesure.titre}</strong> {MODULES.surMesure.suite}
        </p>
        <Bouton href={LIENS.surMesure} icone="chevron">
          {MODULES.surMesure.bouton}
        </Bouton>
      </div>
    </Section>
  );
}
