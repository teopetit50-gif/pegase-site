/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/sur-mesure/Lu.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* /sur-mesure — Lu.tsx : la grille de mots sous le héros (12/12/2026).

   COPIÉ le 12/12/2026 de `components/secteurs/btp/Lu.tsx` (la grille « Trusted by » de Vertex, portée le
   24/09) : mêmes croix d'angle, même grille 2 × 5 à filets, sans rien changer au balisage. Le composant
   affiche des mots typographiques, jamais un logo. Sur le modèle ils disaient ce que Daliro lit ; ici ils
   disent ce que nous entendons en rendez-vous (textes.ts, `LU`). Les filets `divide-x divide-y` sans
   couleur sont peints par la règle de base de app/sur-mesure/sur-mesure.css (#e6e6e6). */
import * as React from "react";
import { cn } from "@/lib/cn";
import { LU } from "@/components/en/sur-mesure/textes";

type Mot = { name: string; fontFamily?: string; fontWeight?: number; fontSize?: number; italic?: boolean; uppercase?: boolean; letterSpacing?: string };

function MotMarque({ m }: { m: Mot }) {
  return (
    <span
      className="text-[#171717]/65 transition-colors hover:text-[#171717]"
      style={{
        fontFamily: m.fontFamily, fontWeight: m.fontWeight ?? 600, fontStyle: m.italic ? "italic" : "normal",
        fontSize: `${m.fontSize ?? 18}px`, letterSpacing: m.letterSpacing, textTransform: m.uppercase ? "uppercase" : "none",
        whiteSpace: "nowrap", lineHeight: 1,
      }}
    >
      {m.name}
    </span>
  );
}

function Croix({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute size-3", className)}>
      <span className="absolute inset-0 m-auto block h-px w-full bg-[#171717]/30" />
      <span className="absolute inset-0 m-auto block h-full w-px bg-[#171717]/30" />
    </div>
  );
}

export function Logos() {
  return (
    <section className="bg-[#ffffff] py-16 md:py-24" aria-label={LU.aria}>
      <div className="px-6 sm:px-8 lg:px-12">
        <div className="relative">
          <Croix className="-translate-x-1/2 -translate-y-1/2 top-0 left-0" />
          <Croix className="-translate-y-1/2 top-0 right-0 translate-x-1/2" />
          <Croix className="-translate-x-1/2 bottom-0 left-0 translate-y-1/2" />
          <Croix className="right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
          <div className="grid grid-cols-2 divide-x divide-y border border-[#171717]/15 md:grid-cols-5">
            {LU.items.map((m) => (
              <div key={m.name} className="flex items-center justify-center px-4 py-7 transition-colors hover:bg-[#171717]/5">
                <MotMarque m={m} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
