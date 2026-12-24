"use client";

import { useEffect, useState, type RefObject } from "react";

/* Vrai tant que l'élément est à l'écran : les animations de la page
   s'arrêtent dès qu'on ne les voit plus. */
export function useVisible(ref: RefObject<HTMLElement | null>, seuil = 0.3) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: seuil });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, seuil]);
  return visible;
}

export const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
