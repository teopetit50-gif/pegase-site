import React from "react";
import { surScene } from "../../kit/omega";
import { useI } from "../film/pieces";
import { arrive, borne } from "./base";
import { LU_Y } from "./lecture";
import { fenetreA } from "./matin";
import { coinDe, place } from "./ou";
import { Guide, JOINT, rang } from "./petits";
import { HC } from "./papier";
import { case_, EP } from "./pile";
import { CASES, FEN, GRANDE, PILE_C, sur } from "./places";
import { CHAMPS, CLIC, F, FAIT, LIGNES, LUES, PAS1, PAS2, rangee, COLS } from "./temps";
import { SIGNE } from "./texte";

/* ── LE GUIDE : le signe d'Omega sort de la phrase et va de ligne en ligne, de facture en facture, d'étape en étape. Là où il est passé, c'est fait.
      Il ne passe jamais sur un mot : il longe les papiers, il passe entre eux, il descend entre deux colonnes. ── */
/** [départ, arrivée, x, y, détour en x, détour en y] */
type Pas = [de: number, a: number, x: number, y: number, dx?: number, dy?: number];
const va = (t: number, d: [number, number], P: Pas[]): [number, number] => P.reduce<[number, number]>(([x, y], [de, a, X, Y, dx = 0, dy = 0]) => { const p = borne((t - de) / (a - de)), q = p * p * p * (10 - 15 * p + 6 * p * p), s = Math.sin(Math.PI * q); return [x + (X - x) * q + dx * s, y + (Y - y) * q + dy * s]; }, d);
const S = F.suivante, bord = GRANDE.x, OUVERTE = F.parti + 20, [CX0, CY0] = case_(0), FIN_L = sur(GRANDE, 0, HC)[1];
const LECTURE: Pas[] = [
  [F.omega + 19, F.omega + 34, CX0 - 200 * EP, CY0 - 60], [F.lit - 1, F.lit + 18, bord, LU_Y[0]],
  ...LU_Y.slice(1).map((y, k): Pas => [CHAMPS[k + 1] - 6, CHAMPS[k + 1] - 1, bord, y]),
  // Il descend le long du bord, jusqu'entre la facture et la commande, et attend là que la bonne se présente.
  [F.trouve + 3, F.trouve + 14, bord, JOINT], ...LIGNES.map((d, k): Pas => [k ? d - 5 : d - 7, d, bord, rang(k)]),
  // Puis il passe sous le total, entre les deux feuilles, et prend la facture par son coin.
  [LIGNES[3] + 6, LIGNES[3] + 9, bord, FIN_L], [LIGNES[3] + 8, S, ...coinDe(place(S - 1, 0)!)],
];
const coin = (k: number) => coinDe({ x: case_(k)[0], y: case_(k)[1], s: EP });
/** De coche en coche. D'une rangée à l'autre, il descend entre deux colonnes. Puis sous les papiers, jusqu'à la pile. */
const PILE_A = F.douze + 38, LISTE: Pas[] = [...LUES.slice(1).map((d, k): Pas => [LUES[k], LUES[k] + Math.min(8, (d - LUES[k]) * 0.62), ...coin(rangee(k + 1)), k % COLS === COLS - 1 ? 26 : 0]), [F.douze + 14, PILE_A, ...coinDe(place(PILE_A + 20, 0)!), 0, 30]];
const ETAPES: Pas[] = [[PAS1, PAS2 - 3, ...CASES[1]], [PAS2, PAS2 + 11, ...CASES[2]], [CLIC + 8, CLIC + 9, CASES[3][0], CASES[3][1] - 24], [F.suit + 14, FAIT[0] - 2, ...CASES[3]], [FAIT[0], FAIT[1] - 2, ...CASES[4]], [FAIT[1], FAIT[2] - 2, ...CASES[5]]];
export const Suivi: React.FC = () => {
  const t = useI(), D = F.omega + 17; if (t < D || t > FAIT[2] + 8) return null;
  let r = 15 + 10 * (1 - arrive(t, D + 2, 12)), p: [number, number];
  if (t < S) p = va(t, [SIGNE.x, SIGNE.y], LECTURE);
  else if (t < OUVERTE) {
    // Il tient au coin de la facture qui se range, puis à celui de la pile : là, il prend la taille de la coche, et s'efface avec elle.
    p = t > PILE_A ? coinDe(place(t, 0)!) : va(t, coinDe(place(Math.min(t, S + 21), 0)!), LISTE);
    const c = borne((t - F.douze - 22) / 14), z = borne((t - F.parti - 1) / 6); r = (15 + ((14 * 1.08 * PILE_C.s) / EP - 15) * c * c * (3 - 2 * c)) * (1 - z * z);
  } else {
    // Dans la fenêtre : il est attaché à son étape. Une étape faite, il laisse la coche et s'efface.
    const v = fenetreA(t); p = surScene(v, ...va(t, CASES[0], ETAPES)); r = 13 * arrive(t, PAS1 - 8, 7) * (v.s / FEN.s);
    // On s'approche du bouton : il s'efface avant de passer le bord du cadre.
    if (t < F.suit) r *= 1 - borne((t - F.oui + 2) / 5);
    if (t > CLIC + 2) r *= t < F.suit + 8 ? 1 - borne((t - CLIC - 2) / 4) : arrive(t, F.suit + 8, 7); if (t > FAIT[2]) r *= 1 - borne((t - FAIT[2]) / 5);
  }
  return <Guide x={p[0]} y={p[1]} r={r} />;
};
