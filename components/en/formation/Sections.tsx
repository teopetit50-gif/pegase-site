/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Sections.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — un composant par section (22/12/2026)

   Teo, 22/12 : « même la page formation, aussi fais-la ». Trois sections
   sur quatre étaient des grilles de cartes. Maintenant :
     01 Partage    qui fait quoi, une barre partagée par ligne
     02 (Videos.tsx) le lecteur et sa liste de lecture
     03 Frise      les six étapes, et le but qui reste à l'écran
     04 Raisons    quatre phrases en grand, sur fond sombre
   Aucune apparition au défilement (charte, décision 5).
   Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { Briefcase, Calculator, Clapperboard, UserPlus } from "lucide-react";
import { ETAPES, POURQUOI, REFLEXE } from "@/components/en/formation/textes";

/* ─── 01 · qui fait quoi ────────────────────────────────────────────── */
export function Partage() {
  return (
    <ul className="fo-partage">
      {REFLEXE.cartes.map((c) => (
        <li key={c.titre}>
          <div>
            <h3>{c.titre}</h3>
            <p>{c.texte}</p>
          </div>
          <div className="fo-barre" aria-hidden="true">
            <span className="fo-barre-omega" style={{ flexGrow: c.omega }}>
              {REFLEXE.jauge.omega}
            </span>
            {c.omega < 100 && (
              <span className="fo-barre-vous" style={{ flexGrow: 100 - c.omega }}>
                {REFLEXE.jauge.vous}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ─── 03 · les six étapes et le but ─────────────────────────────────── */
export function Frise() {
  return (
    <div className="fo-frise">
      <div className="fo-frise-but">
        <p>{ETAPES.but}</p>
      </div>
      <ol>
        {ETAPES.etapes.map((e, i) => (
          <li key={e.titre}>
            <span className="fo-numero" aria-hidden="true">{i + 1}</span>
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ─── 04 · les raisons, en grand ────────────────────────────────────── */
const SIGNES = [Briefcase, Clapperboard, UserPlus, Calculator];

export function Raisons() {
  return (
    <ul className="fo-raisons">
      {POURQUOI.cartes.map((c, i) => {
        const Signe = SIGNES[i];
        return (
          <li key={c.titre}>
            {c.titre}
            <Signe size={34} strokeWidth={1.3} aria-hidden="true" />
          </li>
        );
      })}
    </ul>
  );
}
