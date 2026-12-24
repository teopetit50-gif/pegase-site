"use client";

/* ══════════════════════════════════════════════════════════════════════
   BentoFeatures — une grande case, puis quatre, et dans chacune une petite
   démonstration qui marche. Repris de 21st.dev (« Bento Features »,
   Caliper UI, 23/12/2026) pour les garanties de /vos-donnees.

   Gardé : la grille (2 + 1, puis 1 + 1 + 1), la démo en haut et le texte
   en bas de chaque case, les interrupteurs qui répondent, le grand chiffre,
   ce qui se remplit quand la case entre dans l'écran (`useVu`).
   Changé :
   · les cinq démos disent quelque chose de la page : des interrupteurs qui
     refusent de s'ouvrir, des lignes chiffrées, un seuil, un journal, un
     export. Plus de courbe, de terminal ni d'avatars ;
   · la grille ne connaît plus le contenu des cases : elles sont passées en
     enfants (`Case`) ;
   · dessin de la charte : filets, blanc, un seul bleu.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reduit } from "@/components/ui/Reduit";

/** Vrai à partir du moment où l'élément est entré dans l'écran. */
export function useVu<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVu(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, vu] as const;
}

export function BentoFeatures({ children }: { children: ReactNode }) {
  return <div className="bf">{children}</div>;
}

export function Case({
  titre,
  texte,
  children,
  large = false,
}: {
  titre: string;
  texte: string;
  /** la démonstration */
  children: ReactNode;
  large?: boolean;
}) {
  return (
    <article className={`bf-case ${large ? "bf-case--large" : ""}`} data-apparitions="bloc">
      <Reduit ecran={large ? 377 : 357} marges={74}>
      <div className="bf-demo">{children}</div>
      </Reduit>
      <div className="bf-texte">
        <h3>{titre}</h3>
        <p>{texte}</p>
      </div>
    </article>
  );
}
