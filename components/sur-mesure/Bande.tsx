/* ══════════════════════════════════════════════════════════════════════
   /sur-mesure — Bande.tsx : la bande hachurée entre deux sections (12/12/2026)

   COPIÉ le 12/12/2026 de `components/secteurs/btp/Bande.tsx`, sans rien changer : pleine largeur, filets pointillés
   #e6e6e6, hachure à 315°, 40 px de haut puis 48 dès `md`. Le modèle l'avait portée du gabarit Vertex
   le 24/09, sans les croix d'angle ni la hachure du thème sombre.
   ══════════════════════════════════════════════════════════════════════ */
import React from "react";

export function Bande() {
  return (
    <>
<div aria-hidden="true" className="relative h-10 border-[#e6e6e6] border-y border-dashed bg-[size:10px_10px] [background-image:repeating-linear-gradient(315deg,rgba(0,0,0,0.05)_0_1px,transparent_0_50%)] md:h-12" />
    </>
  );
}
