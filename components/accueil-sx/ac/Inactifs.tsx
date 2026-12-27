import { Vous } from "./Bloc";

/* Le sixième écran des agents : les clients qui ne commandent plus.
   Même fenêtre que les cinq autres (gen/SxPlateforme.tsx). */
const CLIENTS: [string, string, string, string][] = [
  ["ML", "Menuiserie Laurent", "Tous les 15 jours", "62 jours"],
  ["AR", "Atelier Rosier", "Chaque mois", "3 mois"],
  ["BS", "Bâti Services", "Chaque semaine", "40 jours"],
  ["JB", "Joseph Bâtiment", "Chaque mois", "71 jours"],
  ["PR", "Plomberie Ramos", "Tous les 10 jours", "33 jours"],
  ["DT", "Duval Toiture", "Chaque mois", "3 mois"],
];

export default function Inactifs() {
  return (
    <div className="platform-glass">
      <div className="platform-app ac-inactifs">
        <div className="platform-panel-header">
          <strong>Clients à faire revenir</strong>
          <span>6 cette semaine</span>
        </div>
        <div className="ac-deux">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Son rythme</th>
                <th>Sans commande</th>
              </tr>
            </thead>
            <tbody>
              {CLIENTS.map(([sigle, nom, rythme, depuis], i) => (
                <tr key={sigle} className={i === 0 ? "la" : undefined}>
                  <td>
                    <em>{sigle}</em>
                    {nom}
                  </td>
                  <td>{rythme}</td>
                  <td>{depuis}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="ac-message">
            <dl>
              <div>
                <dt>Dernière commande</dt>
                <dd>26 octobre, 1 240 €</dd>
              </div>
              <div>
                <dt>D&apos;habitude</dt>
                <dd>Vis inox, 12 boîtes</dd>
              </div>
            </dl>
            <span>Message préparé par Omega</span>
            <p>Bonjour Laurent,</p>
            <p>Cela fait deux mois que vous n&apos;avez pas pris de vis inox chez nous. Je vous prépare la même commande que d&apos;habitude pour jeudi ?</p>
            <p>Maya</p>
            <div>
              <b className="ac-noir">Envoyer</b>
              <b className="ac-blanc">Modifier</b>
              <Vous>Maya</Vous>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
