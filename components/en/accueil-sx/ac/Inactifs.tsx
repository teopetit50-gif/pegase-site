/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Inactifs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { Vous } from "@/components/accueil-sx/ac/Bloc";

/* Le sixième écran des agents : les clients qui ne commandent plus.
   Même fenêtre que les cinq autres (gen/SxPlateforme.tsx). */
const CLIENTS: [string, string, string, string][] = [
  ["ML", "Laurent Carpentry", "Every 15 days", "62 days"],
  ["AR", "Atelier Rosier", "Every month", "3 months"],
  ["BS", "Bâti Services", "Every week", "40 days"],
  ["JB", "Joseph Building", "Every month", "71 days"],
  ["PR", "Ramos Plumbing", "Every 10 days", "33 days"],
  ["DT", "Duval Roofing", "Every month", "3 months"],
];

export default function Inactifs() {
  return (
    <div className="platform-glass">
      <div className="platform-app ac-inactifs">
        <div className="platform-panel-header">
          <strong>Customers to win back</strong>
          <span>6 this week</span>
        </div>
        <div className="ac-deux">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Usual pace</th>
                <th>Since last order</th>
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
                <dt>Last order</dt>
                <dd>October 26, €1,240</dd>
              </div>
              <div>
                <dt>Usually</dt>
                <dd>Stainless screws, 12 boxes</dd>
              </div>
            </dl>
            <span>Message prepared by Omega</span>
            <p>Hello Laurent,</p>
            <p>It&apos;s been two months since you last ordered stainless screws from us. Shall I get your usual order ready for Thursday?</p>
            <p>Maya</p>
            <div>
              <b className="ac-noir">Send</b>
              <b className="ac-blanc">Edit</b>
              <Vous>Maya</Vous>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
