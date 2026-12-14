/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/SurMesure.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — SurMesure.tsx, « 02 — Sur mesure »

   Le dessin : l'en-tête de section de /secteurs/architectes
   (Fonctionnalites.tsx) — étiquette à chasse fixe, titre en deux tons,
   planche d'architecte au trait à 22 % en fond, masquée. Le contenu : le
   bloc « Sur mesure » de l'ancienne page /offres, et son bouton vers
   /sur-mesure, ici le bouton étoilé de la page modèle.

   Ce qui part : le mot-symbole « Omega » sur panneau rouge de l'ancienne
   page. La page modèle est en noir et blanc ; un panneau rouge y ferait
   une tache. Le signe d'Omega revient dans la tuile de l'appel final.
   ══════════════════════════════════════════════════════════════════════ */
/* eslint-disable @next/next/no-img-element -- planche décorative à 22 % d'opacité, masquée en CSS : pas d'optimiseur. */
import StarButton from "@/components/offres-archi/bouton-etoile";
import { LIENS, SUR_MESURE } from "@/components/en/offres-archi/textes";

export default function SurMesure() {
  return (
    <section className="relative isolate py-16 md:py-20">
      <div
        aria-hidden="true"
        data-reveal="1"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[300px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)] md:h-[290px] lg:h-[260px]"
      >
        <img
          alt=""
          loading="lazy"
          decoding="async"
          width="1600"
          height="1000"
          src="/offres/plans/salle-circulaire.webp"
          className="absolute -top-[90px] right-[-2%] w-[min(66%,940px)] max-w-none select-none opacity-[0.22] [mask-image:radial-gradient(ellipse_62%_62%_at_58%_46%,black_32%,transparent_80%)] max-md:top-0 max-md:right-[-42%] max-md:w-[118%] max-md:opacity-[0.13]"
        />
      </div>
      <div className="mx-auto max-w-7xl px-6">
        <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
          {SUR_MESURE.etiquette}
        </span>
        <h2 className="max-w-4xl text-balance text-4xl font-medium tracking-tight text-[#737373]">
          <span className="text-[#0a0a0a]">{SUR_MESURE.titre}</span> <br /> {SUR_MESURE.sous}
        </h2>
        <div className="mt-8">
          <StarButton href={LIENS.surMesure}>{SUR_MESURE.bouton}</StarButton>
        </div>
      </div>
    </section>
  );
}
