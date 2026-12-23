/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Situations.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — trois situations de départ (12/12/2026)

   La section « matières » de la page Avocats (dessin Radius) : tête
   (amorce, titre), puis trois cartes photo 3:4 (1 → 2 → 3 colonnes), un
   voile noir qui monte du bas, un bouton rond « + » en haut à droite, et
   en bas une amorce, un titre et un texte blancs.
   Les photos du Palais de justice deviennent trois photos de bureau déjà
   servies par le site (public/photos, crédits dans CREDITS.txt) : un
   plateau de bureaux, des piles de dossiers, une réunion. Les mots :
   SITUATIONS (textes.ts) — à quoi vous reconnaissez le chemin qui vous
   convient.
   ══════════════════════════════════════════════════════════════════════ */
import Image from "next/image";
import { Plus } from "lucide-react";
import { AMORCES, SITUATIONS } from "@/components/en/garder/textes";
import { Amorce, Conteneur, SECTION, Titre } from "@/components/garder/ui";

export default function Situations() {
  return (
    <section id="situations" data-monde="clair" className={SECTION} aria-labelledby="situations-titre">
      <Conteneur>
        <header className="mb-10 flex flex-col gap-4 sm:mb-12 md:mb-16">
          <Amorce>{AMORCES.situations}</Amorce>
          <Titre id="situations-titre">{SITUATIONS.titre}</Titre>
        </header>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10">
          {SITUATIONS.cartes.map((c) => (
            <article key={c.titre} className="group relative overflow-hidden rounded-lg bg-[#f4f4f5]">
              <div className="relative aspect-[3/4] w-full">
                <Image alt={c.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" src={c.photo} />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span aria-hidden="true" className="absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-full bg-[#0f0e0d]/70 text-white backdrop-blur-sm transition group-hover:bg-[#0f0e0d] sm:right-5 sm:top-5 sm:h-9 sm:w-9">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-5 text-white sm:p-6">
                  <p className="text-xs font-normal leading-tight text-white/85 sm:text-sm">{c.amorce}</p>
                  <h3 className="text-base font-medium leading-[1.25] sm:text-lg">{c.titre}</h3>
                  <p className="mt-1 max-w-[26ch] text-xs leading-normal text-white/85 sm:text-sm">{c.signes.join(" · ")}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Conteneur>
    </section>
  );
}
