import type { CSSProperties } from "react";
import Image from "next/image";

/* La peinture du site : une marine de Renoir (domaine public, crédits dans
   public/offres/CREDITS.txt), posée au fond d'une scène, derrière un écran.
   Teo, 26/12/2026 : « les photos de fond style tableau bleu, j'aime bien, tu
   peux en mettre à certains endroits sur d'autres pages, mais discret ».

   Page Logiciel : elle est chez elle, à pleine couleur. Ailleurs : une scène
   par page au plus, avec `pale`, et jamais sous un texte.

   Une seule image pour tout le site, toujours demandée à la même taille : le
   navigateur ne la charge qu'une fois. `x`, `y` et `zoom` choisissent le
   morceau de toile, pour que deux scènes ne montrent pas la même vague.
   Le parent est en `position: relative`, `isolation: isolate` et
   `overflow: hidden`. */
export default function Peinture({
  x = 50,
  y = 60,
  zoom = 1,
  pale = false,
  tot = false,
}: {
  x?: number;
  y?: number;
  zoom?: number;
  pale?: boolean;
  /** vrai si elle se voit dès l'arrivée sur la page */
  tot?: boolean;
}) {
  return (
    <div
      className={`ch-peinture ${pale ? "ch-peinture--pale" : ""}`}
      style={{ "--px": `${x}%`, "--py": `${y}%`, "--pz": zoom } as CSSProperties}
      aria-hidden="true"
      data-apparitions="non"
    >
      <Image src="/offres/mer.webp" alt="" fill sizes="100vw" loading={tot ? "eager" : "lazy"} />
    </div>
  );
}
