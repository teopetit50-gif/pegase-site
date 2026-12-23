/* ══════════════════════════════════════════════════════════════════════
   /offres — cellules.tsx

   Les quatre cellules numérotées du « 01 — Le produit » de
   /secteurs/architectes (Produit.tsx) : deux colonnes puis quatre dès
   1024, filets d'encre à 6 % qui courent sur toute la fenêtre, et un
   canevas de pixels qui s'allume en encre au survol de chaque cellule.
   Les quatre copies identiques de la source deviennent une boucle ; les
   filets internes suivent la position de la cellule, comme à la source.
   ══════════════════════════════════════════════════════════════════════ */
import type React from "react";
import PixelCanvas from "./pixels";

/* Palette claire des pixels, celle que la page modèle donne au héros. */
const PIXELS_CLAIRS = ["#404040", "#525252CC", "#73737399", "#A3A3A3"];

/* Filets internes : la 2e cellule a un filet à gauche ; la 3e un filet en
   haut (deux colonnes) ; la 4e les deux. Dès 1024 : un filet à gauche pour
   les trois dernières, aucun en haut. */
const FILETS = [
  "lg:border-t-0",
  "border-l border-[#0a0a0a]/[0.06] lg:border-t-0",
  "border-t border-[#0a0a0a]/[0.06] lg:border-l lg:border-t-0",
  "border-l border-t border-[#0a0a0a]/[0.06] lg:border-t-0",
];

export default function Cellules({ items }: { items: { titre: string; texte: string }[] }) {
  return (
    <div className="border-y border-[#0a0a0a]/[0.06]">
      <div className="mx-[30px] grid grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item, i) => (
          <div
            key={item.titre}
            className={`relative overflow-hidden px-6 py-8 ${FILETS[i]}`}
            data-reveal="1"
            style={{ "--reveal-y": "8px" } as React.CSSProperties}
          >
            <PixelCanvas
              colors={PIXELS_CLAIRS}
              trigger="hover"
              position="middle"
              gap={8}
              pixelSize={3}
              speed={70}
              backgroundColor="transparent"
              padding={0}
              borderWidth={0}
              radius={0}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-[#ffffff]/95 via-[#ffffff]/75 to-[#ffffff]/90"
            />
            <div className="relative z-10">
              <span className="text-[14px] tabular-nums text-[var(--omega-bleu-texte)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-[18px] font-medium tracking-tight text-[#0a0a0a]">{item.titre}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#0a0a0a]/45">{item.texte}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
