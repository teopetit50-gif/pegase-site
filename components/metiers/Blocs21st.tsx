/* ══════════════════════════════════════════════════════════════════════
   /metiers — quatre blocs de 21st.dev (19/12/2026)

   Choisis par Teo sur planche le 19/12 (« Ok, go, choisis ce que tu
   veux » sur F, G, N, S, W). Relevés sur le rendu de leur démo
   (cdn.21st.dev/…/bundle.html) : mêmes classes, mêmes mesures ; seules
   les couleurs passent à la DA d'Omega (filet #dcdcda, carte blanche,
   gris #84877f, encre #121212) et le contenu aux métiers.
     G  clevision · shadcn-studio-bento-cards-10  → CarteFlux.tsx (client)
     F  ln-dev7 · bento-01                         → GrilleModules (6)
     S  olewandowski1 · timeline-3                 → FilJournee
     W  ln-dev7 · how-it-works-09                  → EtapesLigne
   N (olewandowski1 · features-4) est écarté : ses onglets cachent cinq
   des six modules derrière des clics.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowRight, type LucideProps } from "lucide-react";

type Icone = ComponentType<LucideProps>;

/* ── F · la grille de tuiles : pictogramme, titre, texte ── */
export function GrilleModules({ cases }: { cases: { nom: string; texte: string; icone: Icone }[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
      {cases.map(({ nom, texte, icone: Ic }) => (
        /* une dernière tuile seule sur sa ligne prend toute la largeur */
        <div key={nom} className="flex flex-col gap-5 rounded-2xl border border-[#dcdcda] bg-white p-6 min-[640px]:p-8 min-[640px]:max-[1023px]:[&:last-child:nth-child(odd)]:col-span-2 min-[1024px]:[&:last-child:nth-child(3n+1)]:col-span-3">
          <div className="grid size-10 place-items-center rounded-xl border border-[#dcdcda] bg-[#ffffff] text-[#121212]">
            <Ic size={18} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#121212]">{nom}</h3>
            <p className="m-long mt-1.5 text-sm leading-relaxed text-pretty text-[#84877f]">{texte}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── S · le fil d'activité : séparateur daté, pastilles reliées ── */
export function FilJournee({
  jour,
  moments,
}: {
  jour: string;
  moments: { heure: string; titre: string; bref: string; texte: string; icone: Icone }[];
}) {
  return (
    <div className="mx-auto w-full max-w-[720px] rounded-2xl border border-[#dcdcda] bg-white px-6 py-8 max-sm:rounded-none max-sm:border-0 min-[640px]:px-10">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 text-xs font-medium text-[#84877f] before:h-px before:flex-1 before:bg-[#dcdcda] after:h-px after:flex-1 after:bg-[#dcdcda]">
          <span className="shrink-0 px-1 tracking-wide uppercase">{jour}</span>
        </div>
        <ol className="relative flex flex-col gap-6">
          <span className="absolute top-3 bottom-3 left-[18px] w-px bg-[#dcdcda]" aria-hidden="true" />
          {moments.map(({ heure, titre, bref, texte, icone: Ic }) => (
            <li key={heure} className="relative flex items-start gap-3">
              <span className="relative shrink-0">
                <span className="relative flex size-9 items-center justify-center rounded-full border border-[#dcdcda] bg-[#ffffff] text-[#121212]">
                  <Ic size={16} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </span>
              <p className="flex-1 pt-[7px] text-sm leading-relaxed text-[#84877f]">
                <span className="font-medium text-[#121212]">{titre}.</span> <span className="m-long">{texte}</span>
                <span className="m-bref">{bref}</span>
              </p>
              <span className="shrink-0 pt-[9px] text-xs text-[#84877f] tabular-nums">{heure}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ── W · trois étapes sur une ligne, bouton dessous ── */
export function EtapesLigne({
  etapes,
  bouton,
}: {
  etapes: { titre: string; texte: string }[];
  bouton: { href: string; texte: string };
}) {
  return (
    <div>
      <div className="relative grid grid-cols-1 gap-8 min-[768px]:grid-cols-3">
        <div className="absolute inset-x-0 top-6 hidden h-px bg-[#dcdcda] min-[768px]:block" />
        {etapes.map((e, n) => (
          <div key={e.titre} className="relative flex flex-col items-center gap-4 text-center">
            <div className="relative z-10 flex size-12 items-center justify-center rounded-full border border-[#dcdcda] bg-[#ffffff]">
              <span className="text-xs font-semibold text-[#84877f] tabular-nums">{String(n + 1).padStart(2, "0")}</span>
            </div>
            <div className="flex max-w-[300px] flex-col gap-2">
              <h3 className="font-semibold tracking-tight text-[#121212]">{e.titre}</h3>
              <p className="text-sm leading-relaxed text-[#84877f]">{e.texte}</p>
            </div>
            {n < etapes.length - 1 ? (
              <ArrowRight aria-hidden="true" className="mt-2 size-4 rotate-90 text-[#84877f]/40 min-[768px]:hidden" />
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-14 flex justify-center">
        <Link
          href={bouton.href}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#121212] px-8 text-sm font-medium whitespace-nowrap text-white shadow transition-colors hover:bg-[#121212]/90"
        >
          {bouton.texte}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}
