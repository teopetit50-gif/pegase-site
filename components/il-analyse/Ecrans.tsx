/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — les petits écrans dessinés en HTML (21/12/2026)

   Ce sont les écrans de la démonstration de Yacer (R1 Sodimat du 3/12),
   redessinés aux couleurs de la charte : la carte d'analyse, la liste
   des solutions acceptées (« exécuter seul » / « préparer à valider »),
   le tableau « cabinet de conseil / Omega » et le point du jour. Aucune
   donnée de client : des exemples.
   Styles : app/il-analyse/il-analyse.css (préfixe `ia-`).
   ══════════════════════════════════════════════════════════════════════ */

import { CONSEIL, DECIDE, MATIN, PROPOSITION } from "./textes";

function Signe() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M10 2.5 11.9 8.1 17.5 10 11.9 11.9 10 17.5 8.1 11.9 2.5 10 8.1 8.1Z" fill="currentColor" />
    </svg>
  );
}

/* La grande carte du héros. */
export function CarteProposition() {
  return (
    <div className="ia-carte" role="img" aria-label={`${PROPOSITION.constat} ${PROPOSITION.question}`}>
      <div className="ia-carte-tete">
        <span className="ia-signe"><Signe /></span>
        <span>{PROPOSITION.etiquette}</span>
      </div>
      <p className="ia-carte-constat">{PROPOSITION.constat}</p>
      <p className="ia-carte-question">{PROPOSITION.question}</p>
      <p className="ia-carte-note">{PROPOSITION.note}</p>
      <div className="ia-carte-boutons" aria-hidden="true">
        <span className="ia-bouton ia-bouton--plein">{PROPOSITION.oui}</span>
        <span className="ia-bouton">{PROPOSITION.non}</span>
      </div>
    </div>
  );
}

/* La petite bulle de proposition, dans les cartes de « Il propose ». */
export function Bulle({ texte }: { texte: string }) {
  return (
    <div className="ia-bulle">
      <span className="ia-signe"><Signe /></span>
      <p>{texte}</p>
      <div className="ia-bulle-boutons" aria-hidden="true">
        <span className="ia-bouton ia-bouton--plein">Oui</span>
        <span className="ia-bouton">Pas maintenant</span>
      </div>
    </div>
  );
}

/* La liste des solutions acceptées. */
export function Automatisations() {
  return (
    <div className="ia-liste">
      <p className="ia-liste-titre">{DECIDE.liste}</p>
      <ul>
        {DECIDE.lignes.map((l) => (
          <li key={l.tache}>
            <span className="ia-liste-tache">{l.tache}</span>
            <span className="ia-choix" aria-label={l.mode === "seul" ? DECIDE.seul : DECIDE.valider}>
              <span className={l.mode === "seul" ? "is-actif" : ""} aria-hidden="true">{DECIDE.seul}</span>
              <span className={l.mode === "valider" ? "is-actif" : ""} aria-hidden="true">{DECIDE.valider}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Le tableau « un cabinet de conseil / Omega ». */
export function Comparaison() {
  return (
    <div className="ia-compare">
      <div className="ia-compare-ligne ia-compare-tete" aria-hidden="true">
        <span />
        <span>{CONSEIL.colonnes.cabinet}</span>
        <span className="ia-compare-omega">{CONSEIL.colonnes.omega}</span>
      </div>
      <dl>
        {CONSEIL.lignes.map((l) => (
          <div key={l.critere} className="ia-compare-ligne">
            <dt>{l.critere}</dt>
            <dd>
              <span className="ia-compare-qui">{CONSEIL.colonnes.cabinet}</span>
              {l.cabinet}
            </dd>
            <dd className="ia-compare-omega">
              <span className="ia-compare-qui">{CONSEIL.colonnes.omega}</span>
              {l.omega}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* Le point du jour. */
export function PointDuJour() {
  return (
    <div className="ia-point">
      <div>
        <p className="ia-liste-titre">{MATIN.fait}</p>
        <ul>
          {MATIN.faits.map((f) => (
            <li key={f}>
              <span className="ia-coche" aria-hidden="true">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="ia-liste-titre">{MATIN.propose}</p>
        <ul>
          {MATIN.propositions.map((p) => (
            <li key={p}>
              <span className="ia-signe"><Signe /></span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
