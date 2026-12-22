import React from "react";
import { E, mix } from "../../kit/theme";
import { cles, courbe, lin, q, useT } from "./outils";

/** Un seul curseur pour toute la démonstration (16 → 29,5 s) : positions relevées dans la référence, il grossit avec le zoom. */
const K: [number, number, number, ((x: number) => number)?][] = [
  [15.94, 1326, 1130], [16.44, 1440, 462, E.doux], [16.579, 1444, 455, lin], [16.58, 1150, 812, lin], [16.84, 1096, 690, E.doux], [17.02, 1094, 684], [17.22, 1210, 604, lin], [17.62, 1412, 386, lin], [18.2, 1504, 284, E.doux], [18.64, 1504, 280], [19.05, 1384, 580, E.recul], [19.4, 1390, 592], [19.7, 1351, 596],
  [20.12, 792, 786, E.recul], [20.42, 601, 784, E.doux], [20.95, 603, 786], [21.22, 1088, 523, E.recul], [21.62, 1092, 530], [21.94, 860, 440, E.recul], [22.24, 803, 432, E.doux], [22.5, 803, 432], [22.9, 804, 462, E.doux], [23.5, 806, 502, E.doux],
  [23.9, 795, 541, E.doux], [24.3, 808, 655, E.recul], [24.62, 806, 653], [25.4, 816, 705, E.doux], [25.82, 828, 726, E.doux], [26.12, 850, 786, E.doux], [26.42, 872, 824, E.doux], [26.7, 872, 824], [27.4, 888, 790, E.doux], [27.8, 1069, 350, E.recul], [28.04, 1107, 283, E.doux], [28.5, 1110, 284], [29.0, 1152, 316, E.doux], [29.45, 1194, 366, E.doux],
];
const CLICS = [16.86, 20.5, 21.24, 22.4, 24.5, 26.5, 28.2];
export const Souris: React.FC = () => {
  const t = useT(); if (t < 15.94 || t > 29.5) return null;
  const i = Math.max(1, K.findIndex(([a]) => t < a) === -1 ? K.length - 1 : K.findIndex(([a]) => t < a)), [a, x0, y0] = K[i - 1], [b, x1, y1, e] = K[i], u = q(t, a, b, e ?? E.doux);
  const o = 1 - q(t, 29.28, 29.46, lin), taille = cles(t, [[16.579, 66], [16.58, 138], [17.2, 138], [17.6, 112], [17.95, 80], [18.5, 66]], lin), appui = CLICS.reduce((m, c) => Math.max(m, t < c ? q(t, c - 0.1, c, lin) : 1 - q(t, c, c + 0.2)), 0);
  void courbe;
  return (<svg viewBox="0 0 24 24" style={{ position: "absolute", left: mix(x0, x1, u) - taille * 0.16, top: mix(y0, y1, u) - taille * 0.1, width: taille, height: taille, opacity: o, transform: `scale(${1 - 0.16 * appui})`, transformOrigin: "16% 10%", filter: `drop-shadow(0 ${taille * 0.07}px ${taille * 0.1}px rgba(0,0,0,.28))` }}><path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#111" stroke="#fff" strokeWidth="0.75" strokeLinejoin="round" /></svg>);
};
