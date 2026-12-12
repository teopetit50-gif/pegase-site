/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — le signe (12/12/2026)

   Le modèle (components/secteurs/avocats/marque.tsx) montrait le signe de
   Tamila ; la page est celle d'Omega. Le signe est lu à sa place,
   `/logo-pegase.png` (le fichier que l'en-tête affiche, 512 × 512) :
   c'est un MASQUE ALPHA, rendu par un fond `currentColor` découpé par
   `mask-image`, préfixe `-webkit-` compris. La teinte vient de `text-…`.
   Où il sert : l'avatar d'Omega dans les fils de messages (ui.tsx), le
   rond de la carte « point du matin » (Remplacer.tsx), la pilule de la
   carte de demande (Outils.tsx).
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

/* Le signe d'Omega. Même signature que le modèle : size-6 par défaut. */
export function Glyphe({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-6 shrink-0 bg-current", className)} style={SIGNE} />;
}
