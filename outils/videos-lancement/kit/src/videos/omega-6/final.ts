import { Feuille, M, M4, rvb, Scene } from "../../kit/Verre";
import { mel, ombre, PAPIER, soleil } from "./outils";
/** Les 31 feuilles du mois : k = 0, elles sont en pile ; k = 1, elles se sont ouvertes en escalier tournant. */
export type Esc = { rayon: number; pas: number; monte: number; debut: number; l: number; h: number; e: number };
export const ESC: Esc = { rayon: 900, pas: 7, monte: 50, debut: -62, l: 760, h: 250, e: 16 };
export const N = 31;
/** couleur de la marche i : du ciel, en bas, à l'orange, en haut */
const TON = ["#b6dbff", "#dfe6ff", "#ffdfe8", "#ffcab0", "#ff9f66", "#ff7430", "#fc5a18"].map(rvb);
export const ton = (i: number): [number, number, number] => { const x = (i / (N - 1)) * (TON.length - 1), j = Math.min(TON.length - 2, Math.floor(x)); return [0, 1, 2].map((c) => mel(TON[j][c], TON[j + 1][c], x - j)) as [number, number, number]; };
export const marche = (i: number, k: number, E: Esc = ESC, l0 = 1190, h0 = 960, y0 = 0, serre = 5): { m: M4; l: number; h: number } => {
  const a = E.debut + i * E.pas, th = (a * Math.PI) / 180, x = Math.sin(th) * E.rayon, z = Math.cos(th) * E.rayon;
  return { m: M.x(M.t(x * k, y0 + mel(i * serre, i * E.monte, k), z * k), M.ry((a + 90) * k), M.rx(-90)), l: mel(l0, E.l, k), h: mel(h0, E.h, k) };
};
export const escalier = (k: (i: number) => number, E: Esc = ESC, jusque = N): Feuille[] => Array.from({ length: jusque }, (_, i) => { const q = marche(i, k(i), E); return { ...q, r: 14, e: E.e, art: 12 + (i % 1), artA: 0.0, teinte: ton(i), teinteA: 0.85, voile: 0.06, corps: 0.6, givre: 10, lisere: 1, ombre: ombre(0.3, 0.8) }; });
export const essais: Scene[] = ([
  [ESC, { x: 0, y: 620, dist: 3300, site: 14, lacet: 0 }],
  [{ rayon: 620, pas: 11, monte: 58, debut: -120, l: 620, h: 260, e: 18 }, { x: 0, y: 800, dist: 3600, site: 20, lacet: 20 }],
  [{ rayon: 1500, pas: 4.6, monte: 46, debut: -80, l: 900, h: 260, e: 16 }, { x: -200, y: 620, dist: 3600, site: 22, lacet: -30 }],
  [{ rayon: 480, pas: 14, monte: 66, debut: 0, l: 640, h: 270, e: 18 }, { x: 0, y: 960, dist: 4000, site: 26, lacet: 0 }],
] as [Esc, Scene["cam"]][]).map(([E, cam]) => ({ cam: { focale: 2100, ...cam }, fond: { papier: PAPIER, ciel: [2, 0.75, 0.5], lum: 0.5 }, soleil: soleil(0), feuilles: escalier(() => 1, E) }));
