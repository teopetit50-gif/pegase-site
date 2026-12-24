/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/erx/Charte.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { ReactNode } from "react";
import Image from "next/image";
import EcranLogiciel from "@/components/ui/EcranLogiciel";
import Verre from "@/components/erx/Verre";
import { HEROS } from "@/components/en/erx/textes";

/* ══════════════════════════════════════════════════════════════════════
   /erx à la présentation d'Omega (19/12/2026)

   Teo : « la page ERX et Logiciel ne reprennent pas la DA d'Omega : garde
   leur design, mais adapte-le à la DA d'Omega, c'est-à-dire la manière
   de montrer les sections ». Les blocs gardent leur dessin (le verre et
   les deux écrans, le schéma, le survol, le carrousel, l'accordéon) ;
   leurs titres passent dans l'en-tête de la charte (pastille, titre en
   deux tons, à gauche), dans le cadre hachuré, sections séparées d'un
   filet. Ces deux pièces sont celles qui n'existaient pas encore.
   ══════════════════════════════════════════════════════════════════════ */

/* Le héros devient une scène : le verre animé derrière, les deux écrans
   du logiciel superposés, la légende dessous. */
export function SceneHeros() {
  const [grand, petit] = HEROS.ecrans;
  return (
    <figure className="ch-contenu erx-ch-heros">
      <div className="erx-ch-heros-fond">
        <div className="grp-heros-verre" aria-hidden="true">
          <Verre />
        </div>
        <div className="grp-heros-ecrans">
          <EcranLogiciel
            src={grand.src}
            width={grand.l}
            height={grand.h}
            alt={grand.alt}
            sizes="(max-width: 760px) 82vw, 56vw"
            loading="eager"
            fetchPriority="high"
          />
          {/* masqué sur téléphone, donc sans `preload` : il n'y est pas téléchargé */}
          <Image
            src={petit.src}
            width={petit.l}
            height={petit.h}
            alt={petit.alt}
            sizes="(max-width: 760px) 48vw, 30vw"
          />
        </div>
      </div>
      <figcaption className="erx-ch-legende">{HEROS.legende}</figcaption>
    </figure>
  );
}

/* Les paragraphes d'un énoncé, en colonnes séparées d'un filet. */
export function Colonnes({ children }: { children: ReactNode }) {
  return <div className="ch-contenu erx-ch-colonnes">{children}</div>;
}
