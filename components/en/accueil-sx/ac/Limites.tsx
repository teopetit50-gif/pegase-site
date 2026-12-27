/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Limites.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* La carte « Vos limites » : le réglage lui-même, et ce qu'il change pour
   trois actions de la journée. Montants inventés. */
const ACTIONS: [string, string, string][] = [
  ["€240 follow-up", "Ms. Girard", "Sent"],
  ["€1,850 quote", "Bâti Services", "Asks you"],
  ["VAT entry", "December", "Your approval"],
];

export default function Limites() {
  return (
    <div className="ac-fen ac-limites">
      <div className="ac-barre">
        <strong>Omega sends on its own up to</strong>
        <b>€500</b>
      </div>
      <div className="ac-reglette">
        <i />
        <u />
      </div>
      <ul>
        {ACTIONS.map(([quoi, qui, suite], i) => (
          <li key={quoi} className={i === 0 ? "seul" : undefined}>
            <span>
              <strong>{quoi}</strong>
              <small>{qui}</small>
            </span>
            <em>{suite}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
