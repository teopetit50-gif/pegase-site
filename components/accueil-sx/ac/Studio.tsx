import type { CSSProperties, ReactNode } from "react";
import { Reduit } from "@/components/ui/Reduit";
import Peinture from "@/components/charte/Peinture";
import { ARRETS_1, ARRETS_3, ARRET_PANNE, DEPOT, PANNE, T1, T1_REPRIS, T3, T3_REPRIS } from "@/components/studio/cartes";
import Bloc, { Lien } from "./Bloc";
import Tete from "./Tete";

/* ══════════════════════════════════════════════════════════════════════
   Omega Studio sur l'accueil (27/12/2026) : deux des demandes de /studio,
   avec les mêmes mots, les mêmes chiffres et la même carte. La demande
   s'écrit, puis l'écran apparaît zone par zone.
   ══════════════════════════════════════════════════════════════════════ */

/** la marge de chaque plat, avant et après la hausse du thon */
const PLATS: [string, number, number][] = [
  ["Tartare de thon", 69, 60],
  ["Thon mi-cuit", 68, 60],
  ["Ceviche de daurade", 70, 70],
  ["Colombo de poulet", 74, 74],
  ["Travers de porc", 67, 67],
  ["Moelleux chocolat", 81, 81],
];

export const DEMANDES = [
  { nom: "Restaurant", dit: "Le thon vient d'augmenter. Montre-moi les plats qui passent sous 65 % de marge." },
  { nom: "Transporteur", dit: "Un camion tombe en panne à 9 h. Refais toutes les tournées et préviens les clients." },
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
        <span style={{ left: "38.2%", top: "28.6%" }}>Dépôt</span>
        <span className="panne" style={{ left: "73%", top: "66.5%" }}>
          Camion 2
        </span>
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
        <span className="ac-noir">Oui, construis-le</span>
      </footer>
    </div>
  );
}

export default function Studio() {
  return (
    <Bloc id="studio" nom="studio">
      <Tete
        pastille="Omega Studio"
        titre="Dites ce qui vous manque."
        suite="Omega Studio le construit."
        chapo="Vous l'écrivez avec vos mots, l'écran apparaît. Il vous plaît, vous dites oui."
      />
      <div className="ac-atelier">
        <Peinture x={62} y={70} zoom={1.15} pale />
        <div className="ac-demandes" role="group" aria-label="Deux exemples" data-ac-onglets="studio">
          {DEMANDES.map((d, i) => (
            <button key={d.nom} type="button" aria-pressed={i === 0}>
              <small>{d.nom}</small>
              <span>« {d.dit} »</span>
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
                titre="Votre carte depuis mardi"
                sousTitre="La marge de chaque plat, avant et après la hausse du thon"
                bilan="Deux prix à valider, la nouvelle carte est prête à imprimer."
                visuel={
                  <div className="ac-marges">
                    <u>
                      <span>65 %</span>
                    </u>
                    {PLATS.map(([nom, avant, apres], i) => (
                      <div key={nom} style={{ "--a": `${avant}%`, "--b": `${apres}%`, "--i": i } as CSSProperties}>
                        <span>{nom}</span>
                        <p>
                          <i className={avant === apres ? undefined : "tombe"} />
                        </p>
                        <b>{apres} %</b>
                      </div>
                    ))}
                  </div>
                }
                liste={
                  <>
                    <h4>Les deux plats à revoir</h4>
                    <Rangs
                      lignes={[
                        ["Tartare de thon", "17,00 € aujourd'hui", "19,50 €"],
                        ["Thon mi-cuit", "22,00 € aujourd'hui", "25,00 €"],
                      ]}
                    />
                    <p className="petit">Prix hors taxes, pour retrouver 65 % de marge.</p>
                  </>
                }
              />
              <Ecran
                la={false}
                titre="Camion 2 en panne à 9 h 04"
                sousTitre="Les tournées refaites pour le reste de la journée"
                bilan="7 livraisons reprises, dernier retour à 16 h 35."
                visuel={<Carte />}
                liste={
                  <>
                    <h4>Les clients sont prévenus</h4>
                    <Rangs
                      lignes={[
                        ["Garage du Lac", "Camion 1", "11 h 20"],
                        ["Hôtel des Palmes", "Camion 1", "11 h 50"],
                        ["Boulangerie Sainte-Anne", "Camion 3", "12 h 15"],
                        ["Clinique du Port", "Camion 1, fermée le midi", "13 h 40"],
                      ]}
                    />
                    <p className="petit">Et trois autres livraisons.</p>
                  </>
                }
              />
            </div>
          </div>
        </Reduit>
      </div>
      <div className="ac-pied-lien">
        <Lien href="/studio">Essayer Omega Studio</Lien>
      </div>
    </Bloc>
  );
}
