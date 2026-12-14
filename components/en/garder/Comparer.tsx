"use client";
/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Comparer.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — les deux chemins côte à côte (12/12/2026)

   La section « formules » de la page Avocats : tête centrée, bascule à
   deux positions en commande segmentée à filet, puis deux cartes
   asymétriques à filet — à gauche l'étroite (2/5), soudée au bord de la
   seconde dès `md` ; à droite la large (3/5), en deux colonnes. Jetons
   de la page : fond #fafaf9, filets #e5e5e3 à 1 px, encre #0f0e0d, texte
   #524f49, rayon .75rem, ombre quasi nulle.

   CE QUE LES CASES PORTENT ICI. La bascule choisit le chemin (« Vous
   gardez » / « Vous remplacez ») et change les deux cartes :
   · à gauche, « Ce que vous gardez » : cinq lignes ;
   · à droite, « Ce qui s'ajoute » : ce que cela vous demande (à la place
     de la description de formule), puis six lignes.
   AUCUN PRIX, aucune durée (règle maison) : la grande ligne où le modèle
   affichait un prix dit ce que vous gardez, ou « Chiffré à l'audit ».
   Les cartes sont reliées à l'onglet actif (`aria-controls`) et les
   flèches du clavier passent de l'un à l'autre, ce que le modèle ne
   faisait pas. Les mots : COMPARER (textes.ts).
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AMORCES, COMPARER, CONTACT, type Chemin } from "@/components/en/garder/textes";
import { Amorce, Chapo, Conteneur, SECTION, Titre } from "@/components/garder/ui";

const BOUTON_FILET =
  "inline-flex h-10 w-full items-center justify-center rounded-md border border-[#e5e5e3] bg-white px-4 text-sm font-medium text-[#0f0e0d] transition-colors hover:bg-[#f2f1f0] active:scale-[0.98]";
const BOUTON_PLEIN =
  "inline-flex h-10 w-full items-center justify-center rounded-md bg-[#0f0e0d] px-4 text-sm font-medium text-[#fafaf9] transition-colors hover:bg-[#2a2826] active:scale-[0.98]";

function Coche() {
  return (
    <svg viewBox="0 0 16 16" className="mt-[5px] h-3 w-3 shrink-0 text-[#0f0e0d]" fill="none" aria-hidden="true">
      <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Liste({ lignes }: { lignes: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {lignes.map((l) => (
        <li key={l} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#524f49]">
          <Coche />
          <span>{l}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Comparer() {
  const [chemin, setChemin] = useState<Chemin>(COMPARER.bascule[0]);
  const base = useId();
  const { gauche, droite } = COMPARER;
  const onglet = `${base}-onglet-${COMPARER.bascule.indexOf(chemin)}`;
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  /* les flèches passent d'un chemin à l'autre, comme sur les onglets du schéma */
  const auClavier = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = COMPARER.bascule.length;
    const cible = (COMPARER.bascule.indexOf(chemin) + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    setChemin(COMPARER.bascule[cible]);
    boutons.current[cible]?.focus();
  };
  return (
    <section id="comparer" data-monde="clair" className={SECTION} aria-labelledby="comparer-titre">
      <Conteneur>
        <header className="mb-10 flex flex-col items-center gap-6 text-center sm:mb-12 md:mb-16">
          <div className="flex flex-col items-center gap-4">
            <Amorce>{AMORCES.comparer}</Amorce>
            <Titre id="comparer-titre" className="max-w-3xl">
              {COMPARER.titreL1}
              <br className="max-sm:hidden" /> {COMPARER.titreL2}
            </Titre>
            <Chapo className="max-w-xl">{COMPARER.texte}</Chapo>
          </div>
          <div role="tablist" aria-label={COMPARER.nomBascule} className="inline-flex items-center rounded-lg border border-[#e5e5e3] bg-white p-1">
            {COMPARER.bascule.map((c, i) => {
              const actif = c === chemin;
              return (
                <button
                  key={c}
                  ref={(el) => {
                    boutons.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${base}-onglet-${i}`}
                  aria-selected={actif}
                  aria-controls={`${base}-cartes`}
                  tabIndex={actif ? 0 : -1}
                  onClick={() => setChemin(c)}
                  onKeyDown={auClavier}
                  className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${actif ? "bg-[#0f0e0d] text-[#fafaf9]" : "text-[#524f49] hover:text-[#0f0e0d]"}`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </header>

        <div id={`${base}-cartes`} role="tabpanel" aria-labelledby={onglet} className="mx-auto grid max-w-[1040px] gap-6 md:grid-cols-5 md:gap-0">
          {/* ——— ce que vous gardez ——— */}
          <article className="flex flex-col justify-between gap-8 rounded-xl border border-[#e5e5e3] bg-white p-6 md:col-span-2 md:my-2 md:rounded-r-none md:border-r-0 lg:p-8">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium text-[#0f0e0d]">{gauche.titre}</h3>
                <span className="my-3 block text-2xl font-medium tracking-[-0.01em] text-[#0f0e0d]">{gauche.ligne[chemin]}</span>
                <p className="text-sm leading-normal text-[#524f49]">{gauche.note[chemin]}</p>
              </div>
              <Link href={CONTACT.audit} className={BOUTON_FILET}>
                {COMPARER.bouton}
              </Link>
              <hr className="border-dashed border-[#e5e5e3]" />
              <Liste lignes={gauche.liste[chemin]} />
            </div>
          </article>

          {/* ——— ce qui s'ajoute, la carte mise en avant ——— */}
          <article className="rounded-xl border border-[#e5e5e3] bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] md:col-span-3 lg:p-8">
            <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-medium text-[#0f0e0d]">{droite.titre}</h3>
                  <span className="my-3 block text-2xl font-medium tracking-[-0.01em] text-[#0f0e0d]">{droite.ligne}</span>
                  <p className="text-sm leading-normal text-[#524f49]">{droite.note[chemin]}</p>
                </div>
                <Link href={CONTACT.audit} className={BOUTON_PLEIN}>
                  {COMPARER.bouton}
                </Link>
                <p className="text-sm leading-relaxed text-[#524f49]">{droite.demande[chemin]}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#0f0e0d]">{droite.tete[chemin]}</p>
                <div className="mt-4">
                  <Liste lignes={droite.liste[chemin]} />
                </div>
              </div>
            </div>
          </article>
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-xs leading-normal text-[#6e6a65] sm:mt-12 sm:text-sm">{COMPARER.note}</p>
      </Conteneur>
    </section>
  );
}
