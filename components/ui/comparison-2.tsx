import type { ReactNode } from "react";
import { Check } from "lucide-react";

/* ══════════════════════════════════════════════════════════════════════
   Comparison2 — deux cartes côte à côte, une liste cochée dans chacune.
   Repris de 21st.dev (« Us vs Them Comparison », 23/12/2026) pour les deux
   hébergements de /vos-donnees.

   Gardé : les deux cartes jumelles, le titre et sa phrase, le filet, la
   liste à coches carrées, le pied de carte.
   Changé :
   · pas de gagnant ni de perdant : les deux colonnes sont cochées, plus de
     croix, de badge « Recommended » ni de bouton par carte ;
   · un dessin en tête de carte ; le pied dit ce qu'il faut savoir avant de
     choisir ;
   · l'icône vient de lucide, déjà installé (l'original : @remixicon/react).
   ══════════════════════════════════════════════════════════════════════ */

export function Comparison2({ children }: { children: ReactNode }) {
  return <div className="k2">{children}</div>;
}

export function CarteComparaison({
  dessin,
  titre,
  texte,
  points,
  pied,
}: {
  dessin: ReactNode;
  titre: string;
  texte: string;
  points: string[];
  pied: { titre: string; texte: string };
}) {
  return (
    <article className="k2-carte" data-apparitions="bloc">
      {dessin}
      <div className="k2-tete">
        <h3>{titre}</h3>
        <p>{texte}</p>
      </div>
      <ul>
        {points.map((p) => (
          <li key={p}>
            <span className="k2-coche" aria-hidden="true">
              <Check size={13} strokeWidth={2.4} />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <p className="k2-pied">
        <strong>{pied.titre}</strong>
        {pied.texte}
      </p>
    </article>
  );
}
