/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Citation.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Citation.tsx, « 07 — Le problème qu'ils règlent »

   Le dessin : l'étiquette et le grand texte des sections de
   /secteurs/architectes, à côté d'une photo en noir et blanc qui reprend
   sa couleur au survol, dans le cadre à 16 px d'arrondi des cartes
   « Métiers ». Le contenu : le bloc « citation » de l'ancienne page
   /offres, mot pour mot — la phrase, sa signature, sa portée — et sa
   photo, un mur-rideau de verre (ni personne ni marque).
   ══════════════════════════════════════════════════════════════════════ */
import Image from "next/image";
import { CITATION } from "@/components/en/offres-archi/textes";

/* « 01 — En ligne » → « En ligne » : la pastille de la charte ne porte pas de numéro (19/12) */
const sansNumero = (t: string) => t.replace(/^\d+\s*—\s*/, "");

export default function Citation({ charte = false }: { charte?: boolean }) {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
        <div>
          {charte ? (
            <span className="ch-pastille">{sansNumero(CITATION.etiquette)}</span>
          ) : (
            <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
              {CITATION.etiquette}
            </span>
          )}
          <p className="text-balance text-3xl leading-[1.15] font-medium tracking-tight text-[#0a0a0a] md:text-4xl">
            {CITATION.phrase}
          </p>
          <p className="mt-6 max-w-lg text-pretty text-lg text-[#737373]">{CITATION.signature}</p>
          {charte ? (
            <span className="ch-pastille">{sansNumero(CITATION.portee)}</span>
          ) : (
            <span className="mt-6 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
              {CITATION.portee}
            </span>
          )}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e5e5e5] bg-[#fafafa] md:aspect-[4/5] lg:aspect-[5/4]">
          <Image
            src={CITATION.photo}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover grayscale transition duration-700 ease-out hover:grayscale-0"
          />
        </div>
      </div>
    </section>
  );
}
