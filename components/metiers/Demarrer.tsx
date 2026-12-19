/* ══════════════════════════════════════════════════════════════════════
   /metiers — Demarrer.tsx (19/12/2026)
   « Comment on démarre » : les trois étapes, puis le bouton de l'appel
   offert d'une heure (Teo, 19/12 : « je veux toujours ce call gratuit
   d'une heure pour vendre ») et la ligne vers le sur-mesure.
   ══════════════════════════════════════════════════════════════════════ */
import Bouton, { Lien } from "./Bouton";
import { COMMUN, RESERVER, SUR_MESURE } from "./textes";

export default function Demarrer() {
  const d = COMMUN.demarrer;
  return (
    <section
      aria-labelledby="demarrer-title"
      className="mx-auto w-full max-w-[1600px] px-4 pt-28 min-[810px]:px-8 min-[810px]:pt-40"
    >
      <div className="grid gap-6 min-[810px]:grid-cols-12">
        <h2 id="demarrer-title" className="font-display text-h3 min-[810px]:col-span-5">
          {d.titre}
        </h2>
      </div>
      <ol className="mt-12 grid gap-10 min-[810px]:mt-14 min-[810px]:grid-cols-3 min-[810px]:gap-8 min-[1200px]:gap-16">
        {d.etapes.map((e, i) => (
          <li key={e.titre} className="border-t border-rule pt-5">
            <p className="text-small text-graphite">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-3 max-w-[24ch] text-lead leading-[1.3] tracking-[-0.01em]">
              {e.titre} {e.texte ? <span className="text-graphite">{e.texte}</span> : null}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-14 flex flex-col items-start gap-6 min-[810px]:flex-row min-[810px]:items-center min-[810px]:gap-10">
        <Bouton href={RESERVER}>{COMMUN.bouton}</Bouton>
        <p className="text-small text-graphite">
          {d.surMesure} <Lien href={SUR_MESURE} className="text-ink">{d.surMesureLien}</Lien>
        </p>
      </div>
    </section>
  );
}
