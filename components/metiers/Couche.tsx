/* ══════════════════════════════════════════════════════════════════════
   /metiers — Couche.tsx (19/12/2026)
   Ce que le visiteur doit comprendre d'un coup d'œil : il a Omega, plus
   ce que son métier demande. Mise en page de la section « Moments » du
   gabarit Nivara (titre sur 4 colonnes, chapô à partir de la 6e), puis
   deux colonnes à filets : ce que tout le monde a, ce que son métier
   ajoute (pastille orange, le seul accent du site). Dessous, l'écran du
   produit, comme les captures de l'accueil.
   ══════════════════════════════════════════════════════════════════════ */
import Image from "next/image";
import { COMMUN, type Metier } from "./textes";

function Liste({ titre, items, accent }: { titre: string; items: string[]; accent?: boolean }) {
  return (
    <div>
      <h3 className="text-small text-graphite">{titre}</h3>
      <ul className="mt-5">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-3 border-t border-rule py-3.5 text-lead leading-[1.3] tracking-[-0.01em]">
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${accent ? "bg-accent" : "bg-rule"}`}
            />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Couche({ metier }: { metier: Metier }) {
  return (
    <section
      aria-labelledby="couche-title"
      className="mx-auto w-full max-w-[1600px] px-4 pt-24 min-[810px]:px-8 min-[810px]:pt-36"
    >
      <div className="grid gap-6 min-[810px]:grid-cols-12">
        <h2 id="couche-title" className="font-display text-h3 min-[810px]:col-span-5">
          {metier.titre}
        </h2>
        <p className="max-w-[40ch] font-statement text-h4 text-graphite min-[810px]:col-span-6 min-[810px]:col-start-7">
          {metier.texte}
        </p>
      </div>

      <div className="mt-14 grid gap-12 min-[810px]:grid-cols-2 min-[810px]:gap-8 min-[1200px]:gap-16">
        <Liste titre={COMMUN.omega.titre} items={COMMUN.omega.modules} />
        <Liste titre={metier.enPlus.titre} items={metier.enPlus.items} accent />
      </div>

      <figure className="mt-16 overflow-hidden rounded-xl border border-rule bg-paper-light p-2 min-[810px]:mt-20 min-[810px]:p-3">
        {(() => {
          const e = metier.ecran;
          const z = e.zone ?? { x: 0, y: 0, l: e.largeur, h: e.hauteur };
          return (
            <div
              className="relative w-full overflow-hidden rounded-lg border border-rule bg-paper"
              style={{ aspectRatio: `${z.l} / ${z.h}` }}
            >
              <Image
                src={e.src}
                alt={e.alt}
                width={e.largeur}
                height={e.hauteur}
                sizes="(min-width: 1600px) 2000px, 130vw"
                className="absolute max-w-none"
                style={{
                  width: `${(e.largeur / z.l) * 100}%`,
                  height: "auto",
                  left: `${(-z.x / z.l) * 100}%`,
                  top: `${(-z.y / z.h) * 100}%`,
                }}
              />
            </div>
          );
        })()}
      </figure>
    </section>
  );
}
