/* ══════════════════════════════════════════════════════════════════════
   Le signe d'Omega sur la page Hôtellerie

   23/12/2026, Teo : « Oui, partout ». La page parle d'Omega et porte son
   signe, en noir et sans carré. Elle disait Ostelo jusque-là, avec le signe
   de ce logiciel et la signature « Conçu par Omega » sous le héros. Le
   fichier public/logo-pegase.png est un masque : un fond `currentColor`
   découpé par `mask-image`, la teinte vient de `text-…`.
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

export function SigneOmega({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block shrink-0 bg-current", className)} style={SIGNE} />;
}
