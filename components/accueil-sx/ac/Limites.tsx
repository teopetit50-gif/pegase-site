/* La carte « Vos limites » : le réglage lui-même, et ce qu'il change pour
   trois actions de la journée. Montants inventés. */
const ACTIONS: [string, string, string][] = [
  ["Relance de 240 €", "Mme Girard", "Envoyée"],
  ["Devis de 1 850 €", "Bâti Services", "Vous demande"],
  ["Écriture de TVA", "Décembre", "Votre accord"],
];

export default function Limites() {
  return (
    <div className="ac-fen ac-limites">
      <div className="ac-barre">
        <strong>Omega envoie seul jusqu&apos;à</strong>
        <b>500 €</b>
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
