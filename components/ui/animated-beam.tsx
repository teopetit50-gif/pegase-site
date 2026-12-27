"use client";

/* ══════════════════════════════════════════════════════════════════════
   AnimatedBeam — un trait entre deux éléments, avec une lumière qui le
   parcourt. Repris de 21st.dev (« Animated Beam », Magic UI, 23/12/2026)
   pour le trajet de /vos-donnees.

   Gardé : la mesure des deux éléments dans leur conteneur, la courbe, le
   dégradé qui glisse, `reverse` pour le sens du retour.
   Changé :
   · les couleurs par défaut : le bleu d'Omega, pas l'orange et le violet ;
   · `duration` est fixe (l'original tirait au sort à chaque rendu) ;
   · prefers-reduced-motion : le trait reste, la lumière ne part pas ;
   · la mesure est ramenée aux pixels du conteneur : au téléphone, le
     schéma entier est réduit (components/ui/Reduit.tsx) ;
   · les deux éléments sont aussi observés, pas seulement le conteneur :
     une étiquette qui passe à la ligne déplace le départ du trait ;
   · la lumière ne court que si le schéma est à l'écran : elle réécrit son
     dégradé à chaque image, et le faisait encore dix écrans plus bas.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useId, useState, type RefObject } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export type AnimatedBeamProps = {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  /** la lumière va de droite à gauche */
  reverse?: boolean;
  /** faux : la lumière seule, sur un trait déjà posé */
  trait?: boolean;
  delay?: number;
  duration?: number;
  pathColor?: string;
  gradientStartColor?: string;
  gradientStopColor?: string;
};

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  trait = true,
  delay = 0,
  duration = 5,
  pathColor = "#b9cdf3",
  gradientStartColor = "#7fb3fb",
  gradientStopColor = "#0a55ff",
}: AnimatedBeamProps) {
  const id = useId();
  const calme = useReducedMotion();
  const enVue = useInView(containerRef, { margin: "200px 0px" });
  const [mesure, setMesure] = useState({ d: "", l: 0, h: 0 });

  useEffect(() => {
    const boite = containerRef.current;
    const a = fromRef.current;
    const b = toRef.current;
    if (!boite || !a || !b) return;
    const tracer = () => {
      const c = boite.getBoundingClientRect();
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const e = c.width / (boite.offsetWidth || c.width || 1) || 1;
      const x1 = (ra.left - c.left + ra.width / 2) / e;
      const y1 = (ra.top - c.top + ra.height / 2) / e;
      const x2 = (rb.left - c.left + rb.width / 2) / e;
      const y2 = (rb.top - c.top + rb.height / 2) / e;
      setMesure({ d: `M ${x1},${y1} Q ${(x1 + x2) / 2},${y1 - curvature} ${x2},${y2}`, l: c.width / e, h: c.height / e });
    };
    /* l'observateur appelle une première fois dès qu'on l'arme */
    const ro = new ResizeObserver(tracer);
    ro.observe(boite);
    ro.observe(a);
    ro.observe(b);
    return () => ro.disconnect();
  }, [containerRef, fromRef, toRef, curvature]);

  const glisse = reverse
    ? { x1: ["90%", "-10%"], x2: ["100%", "0%"] }
    : { x1: ["10%", "110%"], x2: ["0%", "100%"] };

  return (
    <svg
      className="ab-trait"
      fill="none"
      width={mesure.l}
      height={mesure.h}
      viewBox={`0 0 ${mesure.l} ${mesure.h}`}
      aria-hidden="true"
      focusable="false"
    >
      {trait && <path d={mesure.d} stroke={pathColor} strokeWidth="1.5" strokeLinecap="round" />}
      {!calme && enVue && (
        <>
          <path d={mesure.d} stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" />
          <defs>
            <motion.linearGradient
              id={id}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{ ...glisse, y1: ["0%", "0%"], y2: ["0%", "0%"] }}
              transition={{ delay, duration, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 0 }}
            >
              <stop stopColor={gradientStartColor} stopOpacity="0" />
              <stop stopColor={gradientStartColor} />
              <stop offset="32.5%" stopColor={gradientStopColor} />
              <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </>
      )}
    </svg>
  );
}
