import { M, M4, rvb } from "../../kit/Verre";
import { mel } from "./outils";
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
