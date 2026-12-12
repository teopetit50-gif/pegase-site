/* ══════════════════════════════════════════════════════════════════════
   /offres — bouton-filet.tsx

   Le bouton secondaire de l'appel final de /secteurs/architectes
   (« Voir les formules » : fond d'encre à 5 %, anneau à 10 %, 40 px de
   haut comme le bouton étoilé qu'il accompagne), en `Lien` pour les
   pages du site. Sert partout où l'ancienne page /offres posait un
   second bouton à côté du premier.
   ══════════════════════════════════════════════════════════════════════ */
import type React from "react";
import Lien from "@/components/Lien";

export default function BoutonFilet({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Lien
      href={href}
      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[6px] bg-[#0a0a0a]/5 px-5 text-sm font-medium text-[#0a0a0a] shadow-sm shadow-black/10 ring-1 ring-[#0a0a0a]/10 transition-colors duration-200 hover:bg-[#f5f5f5]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a] active:scale-[0.98]"
    >
      {children}
    </Lien>
  );
}
