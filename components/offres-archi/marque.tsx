/* ══════════════════════════════════════════════════════════════════════
   /offres — marque.tsx

   La tuile de l'appel final de /secteurs/architectes (marque.tsx), avec
   le signe d'Omega à la place de celui de Lorani : public/logo-pegase.png,
   le signe de l'entête du site (components/Header.tsx), 512 × 512, noir
   sur fond transparent. Il est lu comme MASQUE ALPHA : un fond
   `currentColor` découpé par `mask-image`, préfixe `-webkit-` compris,
   donc teinté par `text-…`. La tuile claire porte un filet : blanc sur
   blanc ne découperait rien.
   ══════════════════════════════════════════════════════════════════════ */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const SIGNE: CSSProperties = {
  WebkitMaskImage: "url(/logo-pegase.png)",
  maskImage: "url(/logo-pegase.png)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

/* Le signe d'Omega, teinté par `text-…`. */
export function Signe({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block aspect-square shrink-0 bg-current", className)}
      style={SIGNE}
    />
  );
}

/* L'icône d'application : tuile claire filetée, signe à l'encre (les
   proportions de public/marque.svg : tuile 88/96, signe 54/96). */
export function TuileSigne({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex aspect-square shrink-0 items-center justify-center rounded-[35%] border border-[#e5e5e5] bg-[#fafafa] text-[#0a0a0a]",
        className,
      )}
    >
      <Signe className="size-[62%]" />
    </span>
  );
}
