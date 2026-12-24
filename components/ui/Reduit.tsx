/* ══════════════════════════════════════════════════════════════════════
   Reduit — au téléphone, une maquette est celle de l'ordinateur, réduite
   d'un seul bloc (Teo, 24/12/2026 : « exactement les mêmes, juste ils sont
   réduits »).

   <Reduit ecran={1248} marges={48}><Maquette /></Reduit>

   `ecran`  : la largeur de la maquette à 1440 px.
   `marges` : ce qu'il reste de chaque côté au téléphone, additionné
              (48 si rien n'est dit : 24 à gauche, 24 à droite).
   `facteur` : à la place d'`ecran`, une réduction fixe.
   `tablette` : la réduction vaut aussi sur une tablette en portrait (768 à
              1 023 px), pour un écran dont la composition d'ordinateur n'y
              tient pas.

   À l'ordinateur les deux boîtes n'existent pas (`display: contents`) : la
   maquette garde sa place et ses règles. La réduction est dans
   app/telephone.css, section 9.

   Jamais `zoom` : sur iPhone, Safari réduit les cadres mais pas les
   textes, et refuse de les afficher sous 9 px. Tout se chevauchait
   (Teo, 23/12/2026, captures à l'appui).

   Dedans, ni flou, ni liste qui défile, ni toile WebGL : chacun oblige
   l'iPhone à garder toute la maquette en mémoire à la taille de
   l'ordinateur, et la page finit par se recharger toute seule (Teo,
   24/12/2026). Les flous et les `will-change` y sont retirés d'office ;
   le reste se mesure avec outils/iphone/memoire.sh.
   ══════════════════════════════════════════════════════════════════════ */

import type { CSSProperties, ReactNode } from "react";

type Props = { ecran?: number; marges?: number; facteur?: number; tablette?: boolean; className?: string; children: ReactNode };

export function Reduit({ ecran, marges, facteur, tablette, className = "", children }: Props) {
  return (
    /* `bloc` : la maquette entre d'un seul tenant (components/Apparitions.tsx),
       sinon son entrée remplacerait la réduction */
    <div
      className={`reduit ${tablette ? "reduit-tablette " : ""}${className}`.trim()}
      data-apparitions="bloc"
      style={{ "--ecran": ecran, "--marges": marges, "--k": facteur } as CSSProperties}
    >
      <div>{children}</div>
    </div>
  );
}
