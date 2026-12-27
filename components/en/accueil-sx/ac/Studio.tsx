/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Studio.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties, ReactNode } from "react";
import { Reduit } from "@/components/ui/Reduit";
import Peinture from "@/components/charte/Peinture";
import { ARRETS_1, ARRETS_3, ARRET_PANNE, DEPOT, PANNE, T1, T1_REPRIS, T3, T3_REPRIS } from "@/components/studio/cartes";
import Bloc, { Lien } from "@/components/accueil-sx/ac/Bloc";
import Tete from "@/components/accueil-sx/ac/Tete";

/* ══════════════════════════════════════════════════════════════════════
   Omega Studio sur l'accueil (27/12/2026) : deux des demandes de /studio,
   avec les mêmes mots, les mêmes chiffres et la même carte. La demande
   s'écrit, puis l'écran apparaît zone par zone.
   ══════════════════════════════════════════════════════════════════════ */

/** la marge de chaque plat, avant et après la hausse du thon */
const PLATS: [string, number, number][] = [
  ["Tuna tartare", 69, 60],
  ["Seared tuna", 68, 60],
  ["Sea bream ceviche", 70, 70],
  ["Chicken colombo", 74, 74],
  ["Pork ribs", 67, 67],
  ["Chocolate fondant", 81, 81],
];

export const DEMANDES = [
  { nom: "Restaurant", dit: "Tuna just went up. Show me the dishes that fall below a 65% margin." },
  { nom: "Trucking company", dit: "A truck breaks down at 9 am. Redo all the routes and let the customers know." },
];

function Carte() {
  return (
    <div className="ac-carte">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/studio/jarry.webp" alt="" width={1320} height={1200} loading="lazy" decoding="async" />
        <svg viewBox="0 0 440 400">
          <path className="mort" pathLength={1} d={PANNE} />
          <path className="t1" pathLength={1} d={T1} />
          <path className="t3" pathLength={1} d={T3} />
          <path className="t1 neuf" pathLength={1} d={T1_REPRIS} />
          <path className="t3 neuf" pathLength={1} d={T3_REPRIS} />
          {ARRETS_1.map((p, i) => (
            <circle key={i} className="arret" style={{ "--d": 1.5 + i * 0.2 } as CSSProperties} cx={p[0]} cy={p[1]} r="5.5" />
          ))}
          {ARRETS_3.map((p, i) => (
            <circle key={i} className="arret c3" style={{ "--d": 1.6 + i * 0.2 } as CSSProperties} cx={p[0]} cy={p[1]} r="5.5" />
          ))}
          <rect x={DEPOT[0] - 8} y={DEPOT[1] - 8} width="16" height="16" rx="4" fill="#121212" stroke="#fff" strokeWidth="2" />
          <path className="arretee" d={`M${ARRET_PANNE[0] - 6} ${ARRET_PANNE[1] - 6}l12 12m0-12l-12 12`} />
        </svg>
        <span style={{ left: "38.2%", top: "28.6%" }}>Warehouse</span>
        <span className="panne" style={{ left: "73%", top: "66.5%" }}>
           Truck 2 </span>
      </div>
      <small>© OpenStreetMap</small>
    </div>
  );
}

function Rangs({ lignes }: { lignes: [string, string, string][] }) {
  return (
    <ul className="ac-rangs">
      {lignes.map(([nom, note, valeur]) => (
        <li key={nom}>
          <b>{nom}</b>
          <small>{note}</small>
          <em>{valeur}</em>
        </li>
      ))}
    </ul>
  );
}

function Ecran({ titre, sousTitre, bilan, visuel, liste, la }: { titre: string; sousTitre: string; bilan: string; visuel: ReactNode; liste: ReactNode; la: boolean }) {
  return (
    <div className={`ac-ecran${la ? " la" : ""}`} data-ac-vue>
      <header>
        <h3>{titre}</h3>
        <p>{sousTitre}</p>
      </header>
      <div className="z">{visuel}</div>
      <div className="z">{liste}</div>
      <footer>
        <p>{bilan}</p>
        <span className="ac-noir">Yes, build it</span>
      </footer>
    </div>
  );
}

export default function Studio() {
  return (
    <Bloc id="studio" nom="studio">
      <Tete
        pastille="Omega Studio"
        titre="Say what's missing."
        suite="Omega Studio builds it."
        chapo="You write it in your own words, the screen appears. You like it, you say yes."
      />
      <div className="ac-atelier">
        <Peinture x={62} y={70} zoom={1.15} pale />
        <div className="ac-demandes" role="group" aria-label="Two examples" data-ac-onglets="studio">
          {DEMANDES.map((d, i) => (
            <button key={d.nom} type="button" aria-pressed={i === 0}>
              <small>{d.nom}</small>
              <span>“{d.dit}”</span>
            </button>
          ))}
        </div>
        <Reduit ecran={1000} marges={24} tablette>
          <div className="ac-fen ac-atelier-fen" aria-hidden="true">
            <div className="ac-barre">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-pegase.png" alt="" width={16} height={16} />
              <strong>Omega Studio</strong>
            </div>
            <div className="ac-ecrans" data-ac-vues="studio" data-ac-scene="studio">
              <Ecran
                la
                titre="Your menu since Tuesday"
                sousTitre="The margin on each dish, before and after the tuna increase"
                bilan="Two prices to approve, the new menu is ready to print."
                visuel={
                  <div className="ac-marges">
                    <u>
                      <span>65%</span>
                    </u>
                    {PLATS.map(([nom, avant, apres], i) => (
                      <div key={nom} style={{ "--a": `${avant}%`, "--b": `${apres}%`, "--i": i } as CSSProperties}>
                        <span>{nom}</span>
                        <p>
                          <i className={avant === apres ? undefined : "tombe"} />
                        </p>
                        <b>{apres}%</b>
                      </div>
                    ))}
                  </div>
                }
                liste={
                  <>
                    <h4>The two dishes to review</h4>
                    <Rangs
                      lignes={[
                        ["Tuna tartare", "€17.00 today", "€19.50"],
                        ["Seared tuna", "€22.00 today", "€25.00"],
                      ]}
                    />
                    <p className="petit">Prices excl. VAT, to get back to a 65% margin.</p>
                  </>
                }
              />
              <Ecran
                la={false}
                titre="Truck 2 broke down at 9:04 am"
                sousTitre="Routes redone for the rest of the day"
                bilan="7 deliveries reassigned, last return at 4:35 pm."
                visuel={<Carte />}
                liste={
                  <>
                    <h4>Customers have been told</h4>
                    <Rangs
                      lignes={[
                        ["Garage du Lac", "Truck 1", "11:20 am"],
                        ["Hôtel des Palmes", "Truck 1", "11:50 am"],
                        ["Sainte-Anne Bakery", "Truck 3", "12:15 pm"],
                        ["Harbor Clinic", "Truck 1, closed at noon", "1:40 pm"],
                      ]}
                    />
                    <p className="petit">And three more deliveries.</p>
                  </>
                }
              />
            </div>
          </div>
        </Reduit>
      </div>
      <div className="ac-pied-lien">
        <Lien href="/en/studio">Try Omega Studio</Lien>
      </div>
    </Bloc>
  );
}
