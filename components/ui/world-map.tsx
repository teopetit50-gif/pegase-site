"use client";

/* ══════════════════════════════════════════════════════════════════════
   WorldMap — la carte en points et ses arcs.
   Repris de 21st.dev (« World Map », Aceternity UI, 23/12/2026) pour le
   héros de /vos-donnees.

   Gardé : le fond en points, les arcs courbes qui se tracent l'un après
   l'autre, le point qui bat à l'arrivée.
   Changé :
   · la courbe des arcs, faite pour un pays et non pour un planisphère ;
   · les points arrivent tout prêts (`fonds`, des tracés) : `dotted-map` et
     `next-themes` ne sont pas installés chez le visiteur ;
   · tous les arcs finissent au même endroit (`arrivee`) ;
   · le battement est en CSS, donc coupé par prefers-reduced-motion (les
     <animate> d'origine ne l'étaient pas) ;
   · les couleurs viennent de la feuille de la page (classes `wm-*`).
   ══════════════════════════════════════════════════════════════════════ */

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Point = [number, number];

/* La courbe se creuse sur le côté du trajet, vers le haut et l'extérieur.
   L'original la levait toujours vers le haut : juste entre deux continents,
   mais les départs du sud y montaient tous en faisceau. */
function arc([x1, y1]: Point, [x2, y2]: Point) {
  const [dx, dy] = [x2 - x1, y2 - y1];
  const sens = dy * Math.sign(-dx) * 0.6 + dx > 0 ? 1 : -1;
  const creux = 0.24 * sens;
  const x = (x1 + x2) / 2 + dy * creux;
  const y = (y1 + y2) / 2 - dx * creux;
  return `M${x1} ${y1}Q${x.toFixed(2)} ${y.toFixed(2)} ${x2} ${y2}`;
}

export function WorldMap({
  largeur,
  hauteur,
  fonds,
  departs,
  arrivee,
  children,
  className = "",
}: {
  largeur: number;
  hauteur: number;
  /** les nappes de points, de la plus pâle à la plus vive */
  fonds: { trace: string; classe: string }[];
  departs: Point[];
  arrivee: Point;
  /** l'étiquette posée sur l'arrivée */
  children?: ReactNode;
  className?: string;
}) {
  const calme = useReducedMotion();
  return (
    <div className={`wm ${className}`} style={{ aspectRatio: `${largeur} / ${hauteur}` }}>
      <svg viewBox={`0 0 ${largeur} ${hauteur}`} fill="none" aria-hidden="true" focusable="false">
        {fonds.map((f) => (
          <path key={f.classe} className={f.classe} d={f.trace} strokeWidth="0.56" strokeLinecap="round" strokeDasharray="0 1" />
        ))}
        {departs.map((d, i) => (
          <motion.path
            key={`${d[0]}-${d[1]}`}
            className="wm-arc"
            d={arc(d, arrivee)}
            strokeWidth="0.28"
            strokeLinecap="round"
            initial={calme ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.7 + i * 0.16, ease: "easeOut", opacity: { duration: 0.01, delay: 0.7 + i * 0.16 } }}
          />
        ))}
        {departs.map((d) => (
          <circle key={`${d[0]}-${d[1]}`} className="wm-depart" cx={d[0]} cy={d[1]} r="0.62" strokeWidth="0.26" />
        ))}
        <circle className="wm-onde" cx={arrivee[0]} cy={arrivee[1]} r="3.4" />
        <circle className="wm-arrivee" cx={arrivee[0]} cy={arrivee[1]} r="1.15" strokeWidth="0.42" />
      </svg>
      {children && (
        <div className="wm-repere" style={{ left: `${(arrivee[0] / largeur) * 100}%`, top: `${(arrivee[1] / hauteur) * 100}%` }}>
          {children}
        </div>
      )}
    </div>
  );
}
