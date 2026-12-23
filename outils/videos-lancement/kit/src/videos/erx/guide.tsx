import React from "react";
import { surScene } from "../../kit/omega";
import { useI } from "../film/pieces";
import { arrive, borne } from "./base";
import { LU_Y } from "./lecture";
import { fenetreA } from "./matin";
import { BC_Y, Guide, rang } from "./petits";
import { case_, EP } from "./pile";
import { CASES, FEN, GRANDE, PILE_C, sur } from "./places";
import { CHAMPS, CLIC, F, FAIT, LIGNES, LUES, PAS1, PAS2 } from "./temps";
import { SIGNE } from "./texte";

/* ── LE GUIDE : le signe d'Omega sort de la phrase et va de ligne en ligne, de facture en facture, d'étape en étape. Là où il est passé, c'est fait. ── */
type Pas = [de: number, a: number, x: number, y: number];
const bord = sur(GRANDE, 0, 0)[0], coin = (k: number): [number, number] => { const [x, y] = case_(k); return [x + 50, y + 71]; }, cas = (k: number) => surScene(FEN, ...CASES[k]);
const S = F.suivante, TRAJET: Pas[] = [
  [F.omega + 19, F.omega + 34, case_(0)[0] - 200 * EP, case_(0)[1] - 60], [F.lit - 1, F.lit + 18, bord, LU_Y[0]],
  ...LU_Y.slice(1).map((y, k): Pas => [CHAMPS[k + 1] - 6, CHAMPS[k + 1] - 1, bord, y]),
  [F.trouve + 12, F.trouve + 30, 640, BC_Y], ...LIGNES.map((d, k): Pas => [k ? d - 5 : d - 7, d, 640, rang(k)]),
  [S + 1, S + 20, ...coin(0)], ...LUES.slice(1).map((d, k): Pas => [LUES[k], LUES[k] + Math.min(8, (d - LUES[k]) * 0.62), ...coin(k + 1)]),
  [LUES[11] + 1, F.douze + 24, PILE_C.x + (50 * PILE_C.s) / EP, PILE_C.y + (71 * PILE_C.s) / EP], [F.parti + 2, PAS1 - 3, ...cas(0)], [PAS1, PAS2 - 3, ...cas(1)], [PAS2, PAS2 + 11, ...cas(2)],
  [CLIC + 8, CLIC + 9, ...surScene(FEN, 103, 310)], [F.suit + 14, FAIT[0] - 2, ...cas(3)], [FAIT[0], FAIT[1] - 2, ...cas(4)], [FAIT[1], FAIT[2] - 2, ...cas(5)],
];
export const Suivi: React.FC = () => {
  const t = useI(), D = F.omega + 17; if (t < D || t > FAIT[2] + 8) return null;
  let x = SIGNE.x, y = SIGNE.y; for (const [de, a, X, Y] of TRAJET) { const p = borne((t - de) / (a - de)), q = p * p * p * (10 - 15 * p + 6 * p * p); x += (X - x) * q; y += (Y - y) * q; }
  // Pendant la plongée, il reste sur son étape dans la fenêtre.
  // Sur la pile, il prend la taille de la coche : c'est elle qu'il emporte vers la fenêtre.
  const pile = borne((t - LUES[11] - 6) / 14) * (1 - borne((t - F.parti - 3) / 9)), sceau = pile * pile * (3 - 2 * pile);
  let r = 15 + 10 * (1 - arrive(t, D + 2, 12)) + 23 * sceau; if (t > F.parti + 14) r = 13; if (t > F.oui - 4) { const v = fenetreA(t); [x, y] = surScene(v, (x - FEN.x) / FEN.s, (y - FEN.y) / FEN.s); r *= v.s / FEN.s; }
  // Une étape faite : il laisse la coche et s'efface.
  if (t > CLIC + 2) r *= t < F.suit + 8 ? 1 - borne((t - CLIC - 2) / 4) : arrive(t, F.suit + 8, 7); if (t > FAIT[2]) r *= 1 - borne((t - FAIT[2]) / 5);
  return <Guide x={x} y={y} r={r} />;
};
