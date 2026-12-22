import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

/* Les photos de la vitrine, placées comme chez Scale AI (relevé du 22/12/2026
   sur scale.com : accueil, entreprises, secteur public, carrières, à propos).
   Quatre placements, pas un de plus :
   1. une grande photo seule, sous le titre d'une section (GrandePhoto) ;
   2. une photo seule au-dessus d'un texte ;
   3. le texte à gauche, la photo seule à droite ;
   4. la fin de page : une grande photo, et dessus un titre et un bouton
      seulement (AppelPhoto).
   JAMAIS une carte, un écran ou un dessin posé sur une photo : Teo l'a refusé
   le 22/12 (« tu peux pas mettre une image derrière un composant comme ça »).

   Le choix des photos suit la règle du 14/08 (public/photos/CREDITS.txt) :
   architecture ou geste de travail, pas de marque, pas de texte lisible. Elles
   gardent leurs couleurs : ni voile noir, ni filtre (Teo, 21/10). */

type Cliche = {
  src: string;
  sizes: string;
  /** le point de la photo à garder quand elle est rognée (object-position) */
  cadrage?: string;
  /** vrai pour une photo visible dès l'arrivée sur la page */
  tot?: boolean;
};

/** Remplit son cadre : le parent est en `position: relative` et `overflow: hidden`. */
export default function Photo({ src, sizes, cadrage = "50% 50%", tot = false }: Cliche) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      loading={tot ? "eager" : "lazy"}
      style={{ objectFit: "cover", objectPosition: cadrage }}
    />
  );
}

export function GrandePhoto({ src, cadrage, tot }: Omit<Cliche, "sizes">) {
  return (
    <div className="ch-grande-photo">
      <Photo src={src} cadrage={cadrage} tot={tot} sizes="(max-width: 1280px) 100vw, 1240px" />
    </div>
  );
}

/** La fin de page. La photo est choisie sombre en bas à gauche, là où se lit le texte. */
export function AppelPhoto({
  src,
  cadrage,
  titre,
  suite,
  chapo,
  points,
  actions,
  telephone,
}: Omit<Cliche, "sizes" | "tot"> & {
  titre: ReactNode;
  suite?: ReactNode;
  chapo?: ReactNode;
  points?: readonly string[];
  actions: ReactNode;
  /** au téléphone, la photo est agrandie d'un quart et calée en bas : le texte
      tombe alors sur la partie sombre. La valeur est le cadrage horizontal. */
  telephone?: string;
}) {
  return (
    <section className="ch-section">
      <div className="ch-bloc ch-appel-photo" data-gutter-guide="bottom">
        <div
          className="ch-appel-cadre"
          data-telephone={telephone ? "" : undefined}
          style={telephone ? ({ "--ch-tel": telephone } as CSSProperties) : undefined}
        >
          <Photo src={src} cadrage={cadrage} sizes="(max-width: 760px) 250vw, (max-width: 1280px) 100vw, 1280px" />
          <div className="ch-appel-texte">
            <h2 className="ch-titre">
              {titre}
              {suite && (
                <>
                  <br />
                  <span>{suite}</span>
                </>
              )}
            </h2>
            {chapo && <p>{chapo}</p>}
            <div className="ch-actions">{actions}</div>
            {points && (
              <ul>
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
