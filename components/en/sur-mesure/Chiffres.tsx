/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/sur-mesure/Chiffres.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /sur-mesure — Chiffres.tsx : les quatre repères, la courbe, les quatre étapes (12/12/2026)

   COPIÉ le 12/12/2026 de `components/secteurs/btp/Chiffres.tsx` (section « Vos équipes n'ont aucune
   application à installer » de Daliro, portée du gabarit Vertex le 24/09). Le modèle était un balisage
   d'une seule ligne, sorti d'un assembleur ; il est ici RÉÉCRIT À LA MAIN, piloté par deux tableaux, avec
   EXACTEMENT les mêmes classes, le même SVG et le même ordre de blocs. Rien du dessin ne bouge.

   AUCUN CHIFFRE INVENTÉ (docs/08). Les quatre repères ne mesurent rien : ils comptent les pièces de la
   méthode et sont vrais par construction (un rendez-vous où tout se raconte, un récapitulatif écrit,
   trois réponses possibles à une demande, un seul logiciel au bout). Aucun gain, aucun pourcentage,
   aucun délai. La courbe bleue est le décor du modèle : elle n'a ni axe ni valeur, et ne représente
   aucune donnée.

   Les quatre colonnes du bas sont les quatre étapes de la méthode ; leurs icônes (lucide) remplacent
   les quatre du modèle, au même gabarit (`size-4`, gris #737373).
   ══════════════════════════════════════════════════════════════════════ */
import React from "react";
import { MessagesSquare, ListChecks, Split, Power, type LucideIcon } from "lucide-react";

const REPERES: { valeur: string; libelle: string }[] = [
  { valeur: "1", libelle: "Meeting to tell us everything" },
  { valeur: "1", libelle: "Written summary, to correct" },
  { valeur: "3", libelle: "Possible answers to a request" },
  { valeur: "1", libelle: "Single piece of software at the end" },
];

const ETAPES: { icone: LucideIcon; titre: string; texte: string }[] = [
  {
    icone: MessagesSquare,
    titre: "1. You tell us",
    texte: "You tell us what takes up your time each week, in whatever order it comes to you: in writing, by voice message or in a meeting.",
  },
  {
    icone: ListChecks,
    titre: "2. You correct",
    texte: "Your story comes back to you in writing, as numbered topics. You reply “11 is wrong” and we rework that topic.",
  },
  {
    icone: Split,
    titre: "3. We propose",
    texte: "For each topic, we say whether a setting is enough, an existing module, or something to build. You read the priced proposal before committing.",
  },
  {
    icone: Power,
    titre: "4. You use it",
    texte: "Your teams work in the software. Settings keep being adjusted with use, as they notice things.",
  },
];

export function Stats() {
  return (
    <section>
      <div className="border-[#e6e6e6] border-t border-dashed" />
      <div className="px-6 pt-24 pb-12 sm:px-8 sm:pb-20 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-semibold text-4xl text-[#171717]">You don&apos;t have to write any specifications</h2>
          <p className="mt-4 text-balance text-lg text-[#737373]">
             You talk about your days in your own words. The summary we send back takes their place: we write it, you correct it. </p>
        </div>
      </div>
      <div className="relative overflow-hidden border-[#e6e6e6] border-y border-dashed">
        <svg aria-hidden="true" viewBox="0 0 1400 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="services-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#266DF0" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#266DF0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 0 560 C 700 540 1100 200 1400 40 L 1400 600 L 0 600 Z" fill="url(#services-curve-fill)" />
          <path d="M 0 560 C 700 540 1100 200 1400 40" fill="none" stroke="#266DF0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="relative px-6 pt-12 pb-72 sm:px-8 sm:pt-16 sm:pb-80 lg:px-12 lg:pt-20 lg:pb-96">
          <div className="max-w-md lg:max-w-lg">
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12">
              {REPERES.map((r) => (
                <div key={r.libelle} className="flex flex-col gap-1.5 sm:gap-2">
                  <span className="border-[#171717]/40 border-l pl-3 font-semibold text-[#171717] text-xl tabular-nums sm:pl-4 sm:text-2xl lg:text-3xl xl:text-4xl">{r.valeur}</span>
                  <span className="pl-3 text-[#737373] text-xs sm:pl-4 sm:text-sm">{r.libelle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-[#e6e6e6] border-b border-dashed">
        <div className="grid divide-y divide-dashed divide-[#e6e6e6] md:grid-cols-4 md:divide-x md:divide-y-0">
          {ETAPES.map(({ icone: Icone, titre, texte }) => (
            <div key={titre} className="p-5 sm:p-6 lg:p-8">
              <Icone className="size-4 text-[#737373]" aria-hidden="true" />
              <h4 className="mt-5 font-semibold text-[#171717] text-sm">{titre}</h4>
              <p className="mt-1.5 text-balance text-[#737373] text-xs">{texte}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="py-12" />
    </section>
  );
}
