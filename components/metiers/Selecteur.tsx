/* ══════════════════════════════════════════════════════════════════════
   /metiers — Selecteur.tsx (19/12/2026)
   Une seule page, un sélecteur qui change le contenu (Teo, 19/12). Chaque
   choix a sa propre adresse (/metiers/<métier>) pour qu'on puisse envoyer
   le lien d'un métier ; le lien garde la position dans la page.
   Mise en page : l'énoncé centré du gabarit Nivara.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { COMMUN, METIERS } from "./textes";

export default function Selecteur({ actif }: { actif: string }) {
  return (
    <section
      id="choisir"
      aria-labelledby="choisir-title"
      className="mx-auto flex w-full max-w-[1600px] scroll-mt-24 flex-col items-center px-4 pt-24 text-center min-[810px]:px-8 min-[810px]:pt-36"
    >
      <h2 id="choisir-title" className="max-w-[22ch] font-statement text-statement leading-[1.15]">
        {COMMUN.choisir}
      </h2>
      <nav aria-label="Métiers" className="mt-10 flex flex-wrap justify-center gap-3 min-[810px]:mt-14">
        {METIERS.map((m) => (
          <Link
            key={m.slug}
            href={`/metiers/${m.slug}`}
            scroll={false}
            aria-current={m.slug === actif ? "page" : undefined}
            className="choix text-small"
          >
            {m.choix}
          </Link>
        ))}
      </nav>
      <p className="mt-6 max-w-[60ch] text-pretty text-small text-graphite">{COMMUN.absent}</p>
    </section>
  );
}
