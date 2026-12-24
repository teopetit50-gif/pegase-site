"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  ChartColumn,
  Database,
  FileCheck,
  FolderOpen,
  Landmark,
  Mail,
  Package,
  Receipt,
  Send,
  Table2,
  type LucideIcon,
} from "lucide-react";
import "./schema.css";
import { Reduit } from "@/components/ui/Reduit";

/* ══════════════════════════════════════════════════════════════════════
   Le schéma « Aujourd'hui / Avec Omega » (12/12/2026)

   Teo : « on avait sur les fiches de compte rendu un schéma : sans Omega,
   il y avait écrit à la main, à la main, à la main ; et avec Omega, où ça
   remplaçait tout. Va chercher un composant sur 21st.dev pour recréer un
   schéma similaire. »

   ORIGINE. `flowchart` de @shehryarali8709 (21st.dev) :
   https://21st.dev/@shehryarali8709/components/flowchart — une toile à
   grille de points, des cartes (icône, titre, légende) coiffées d'une
   étiquette de couleur, des fils courbes et des pastilles posées sur les
   fils. Le registre de 21st.dev ne livre plus le code sans compte : le
   dessin est relevé sur son aperçu public (rayons, corps, ombres, pas de
   la grille, courbe des fils, animation d'entrée) et réécrit ici.

   CE QUI VIENT DES COMPTES RENDUS. Les deux onglets, la carte en
   pointillé coiffée de « À la main », et le pivot « Omega prépare, vous
   validez » : c'est le schéma « Vos outils, aujourd'hui et avec Omega »
   des récapitulatifs de rendez-vous. La carte à clauses de la référence
   (son « If / Else ») porte ce pivot.

   ÉCARTS VOULUS. La référence mesure la toile et place ses cartes en
   pixels, côté navigateur, et les rend déplaçables. Ici tout est posé en
   CSS (colonnes égales, fils en SVG étiré à trait constant) : le schéma
   est rendu par le serveur, ne saute pas au chargement et tient à 390 px.
   Les vues sont empilées dans la même case : la toile garde la hauteur de
   la plus haute, rien ne bouge sous elle quand on change d'onglet.
   ══════════════════════════════════════════════════════════════════════ */

export type IconeSchema =
  | "logiciel"
  | "relance"
  | "tableau"
  | "document"
  | "banque"
  | "stock"
  | "courriel"
  | "dossier"
  | "chiffres"
  | "facture";

/* neutre : ce qui existe déjà ; main : ce qui finit à la main ; omega :
   ce qu'Omega prépare */
export type TonSchema = "neutre" | "main" | "omega";

export type NoeudSchema = {
  titre: string;
  legende?: string;
  icone: IconeSchema;
  etiquette?: string;
  ton?: TonSchema;
};

export type PivotSchema = {
  etiquette: string;
  lignes: { qui: string; verbe: string; quoi: string }[];
};

export type VueSchema = {
  id: string;
  /** l'intitulé de l'onglet */
  onglet: string;
  /** la phrase posée au-dessus du dessin */
  phrase: string;
  /** le dessin dit en une phrase, pour les lecteurs d'écran */
  description: string;
  source?: NoeudSchema;
  /** l'étiquette du fil entre la source et le pivot */
  lien?: string;
  pivot?: PivotSchema;
  /** les étiquettes des fils qui descendent vers les feuilles */
  fils?: (string | undefined)[];
  /** fils en pointillé : ce qui se fait à la main */
  pointille?: boolean;
  feuilles: NoeudSchema[];
  note: string;
};

const ICONES: Record<IconeSchema, LucideIcon> = {
  logiciel: Database,
  relance: Send,
  tableau: Table2,
  document: FileCheck,
  banque: Landmark,
  stock: Package,
  courriel: Mail,
  dossier: FolderOpen,
  chiffres: ChartColumn,
  facture: Receipt,
};

/* la géométrie des fils de la référence : une cubique qui part droit vers
   le bas et arrive droit sur la carte, tirée de 55 % de la hauteur */
const LARGEUR = 600;
const HAUTEUR = 100;
const TIRANT = HAUTEUR * 0.55;

function Carte({ noeud, classe = "" }: { noeud: NoeudSchema; classe?: string }) {
  const Icone = ICONES[noeud.icone];
  return (
    <div className={`sch-noeud sch-ton-${noeud.ton ?? "neutre"} ${classe}`}>
      {/* la place de l'étiquette est toujours tenue : les fils arrivent à la même hauteur sur chaque carte */}
      <span className="sch-etiquette" data-vide={noeud.etiquette ? undefined : ""}>
        {noeud.etiquette}
      </span>
      <div className="sch-carte">
        <span className="sch-icone" aria-hidden>
          <Icone size={16} strokeWidth={1.8} />
        </span>
        <span className="sch-texte">
          <span className="sch-nom">{noeud.titre}</span>
          {noeud.legende && <span className="sch-legende">{noeud.legende}</span>}
        </span>
      </div>
    </div>
  );
}

function Pivot({ pivot }: { pivot: PivotSchema }) {
  return (
    <div className="sch-noeud sch-ton-omega sch-pivot">
      <span className="sch-etiquette">{pivot.etiquette}</span>
      <div className="sch-carte sch-clauses">
        {pivot.lignes.map((ligne) => (
          <div key={ligne.qui} className="sch-clause">
            <span className="sch-puce-source">{ligne.qui}</span>
            <span className="sch-verbe">{ligne.verbe}</span>
            <span className="sch-puce-valeur">
              <i aria-hidden />
              {ligne.quoi}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Eventail({
  nombre,
  etiquettes,
  pointille,
}: {
  nombre: number;
  etiquettes?: (string | undefined)[];
  pointille?: boolean;
}) {
  const milieu = LARGEUR / 2;
  const arrivees = Array.from({ length: nombre }, (_, i) => (LARGEUR * (2 * i + 1)) / (2 * nombre));
  return (
    <div className="sch-eventail" data-pointille={pointille ? "" : undefined} aria-hidden>
      <svg viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`} preserveAspectRatio="none">
        {arrivees.map((x) => (
          <path
            key={x}
            d={`M ${milieu} 0 C ${milieu} ${TIRANT}, ${x} ${HAUTEUR - TIRANT}, ${x} ${HAUTEUR}`}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {arrivees.map((x, i) =>
        etiquettes?.[i] ? (
          <span key={x} className="sch-pastille" style={{ left: `${((milieu + x) / 2 / LARGEUR) * 100}%` }}>
            {etiquettes[i]}
          </span>
        ) : null,
      )}
    </div>
  );
}

export default function Schema({ vues, nom }: { vues: VueSchema[]; nom: string }) {
  const [courante, setCourante] = useState(0);
  const base = useId();
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);

  const auClavier = (e: KeyboardEvent<HTMLButtonElement>) => {
    const pas: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    let cible: number | null = null;
    if (e.key in pas) cible = (courante + pas[e.key] + vues.length) % vues.length;
    else if (e.key === "Home") cible = 0;
    else if (e.key === "End") cible = vues.length - 1;
    if (cible === null) return;
    e.preventDefault();
    setCourante(cible);
    onglets.current[cible]?.focus();
  };

  return (
    <div className="sch">
      <div role="tablist" aria-label={nom} className="sch-onglets">
        {vues.map((vue, i) => (
          <button
            key={vue.id}
            ref={(el) => {
              onglets.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-onglet-${i}`}
            aria-selected={i === courante}
            aria-controls={`${base}-vue-${i}`}
            tabIndex={i === courante ? 0 : -1}
            className="sch-onglet"
            onClick={() => setCourante(i)}
            onKeyDown={auClavier}
          >
            {vue.onglet}
          </button>
        ))}
      </div>

      <div className="sch-pile">
        {vues.map((vue, i) => (
          <div
            key={vue.id}
            role="tabpanel"
            id={`${base}-vue-${i}`}
            aria-labelledby={`${base}-onglet-${i}`}
            aria-hidden={i !== courante}
            data-actif={i === courante ? "" : undefined}
            className="sch-vue"
          >
            <figure className="sch-fig">
              <p className="sch-phrase">{vue.phrase}</p>
              <Reduit ecran={960}>
              <div className="sch-toile">
                <div className="sch-flux" role="img" aria-label={vue.description}>
                  {vue.source && <Carte noeud={vue.source} classe="sch-source" />}
                  {vue.source && vue.pivot && (
                    <div className="sch-fil" aria-hidden>
                      {vue.lien && <span className="sch-pastille">{vue.lien}</span>}
                    </div>
                  )}
                  {vue.pivot && <Pivot pivot={vue.pivot} />}
                  <Eventail nombre={vue.feuilles.length} etiquettes={vue.fils} pointille={vue.pointille} />
                  <div className="sch-feuilles" style={{ "--sch-n": vue.feuilles.length } as CSSProperties}>
                    {vue.feuilles.map((feuille) => (
                      <Carte key={feuille.titre} noeud={feuille} />
                    ))}
                  </div>
                </div>
              </div>
              </Reduit>
              <figcaption className="sch-note">{vue.note}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
}
