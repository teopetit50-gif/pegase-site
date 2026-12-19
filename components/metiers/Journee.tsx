/* ══════════════════════════════════════════════════════════════════════
   /metiers — Journee.tsx (19/12/2026)
   « Une journée au cabinet / au dépôt / dans l'entreprise » : trois
   moments, l'heure en orange, sur les filets du gabarit Nivara.
   ══════════════════════════════════════════════════════════════════════ */
import type { Metier } from "./textes";

export default function Journee({ metier }: { metier: Metier }) {
  return (
    <section
      aria-labelledby="journee-title"
      className="mx-auto w-full max-w-[1600px] px-4 pt-28 min-[810px]:px-8 min-[810px]:pt-40"
    >
      <h2 id="journee-title" className="font-display text-h3">
        {metier.journee.titre}
      </h2>
      <ol className="mt-12 grid gap-10 min-[810px]:mt-14 min-[810px]:grid-cols-3 min-[810px]:gap-8 min-[1200px]:gap-16">
        {metier.journee.moments.map((m) => (
          <li key={m.heure} className="border-t border-ink pt-5">
            <p className="text-small text-accent">{m.heure}</p>
            <h3 className="mt-3 font-display text-h4">{m.titre}</h3>
            <p className="mt-4 max-w-[38ch] text-graphite">{m.texte}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
