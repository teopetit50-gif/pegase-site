/* Le signe d'Omega dans les maquettes de /sur-mesure (12/12/2026).

   COPIÉ le 12/12/2026 de `components/secteurs/btp/marque.tsx`. Sur le modèle, ce fichier portait la
   signature « Conçu par Omega » du héros et le signe de Daliro (`/logos/daliro-mark.png`). Ici c'est Omega
   qui parle dans les maquettes : il ne reste qu'un signe, découpé dans `/logo-pegase.png`, le fichier que
   l'entête du site affiche (components/Header.tsx). C'est un masque alpha : la teinte vient de
   `bg-current`, elle se règle par `text-…` sur l'élément ou son parent.

   Où il sert : l'avatar d'« Omega » dans le fil des fiches du héros (Heros.tsx), l'avatar de la carte
   vocale et la vignette de la demande de validation (Fonctions.tsx). */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const MASQUE: CSSProperties = {
  WebkitMaskImage: "url(/logo-pegase.png)",
  maskImage: "url(/logo-pegase.png)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

export function SigneOmega({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block shrink-0 bg-current", className)} style={MASQUE} />;
}
