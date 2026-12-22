import { Scene } from "../../kit/Verre";
import { av, doux, mel, PAPIER, soleil } from "./outils";
import { Easing } from "remotion";
/** Plan 1 : le bureau, le matin. Le soleil gagne le calendrier, puis on entre dans la case du 1. */
export const PLONGE = 102, PAPIER_A = 124, FIN_B = 148;
/** centre de la case du 1, un peu à côté du chiffre : on passe devant lui, on finit sur le papier */
const CASE = { x: 0.6352, y: 0.6135 };
const zoomer = Easing.bezier(0.72, 0, 0.32, 1);
export const bureau = (f: number): Scene => {
  const k = av(f, PLONGE, PAPIER_A, zoomer), lent = f / PLONGE, z = Math.exp(mel(Math.log(1.0 + 0.055 * lent), Math.log(46), k) + Math.max(0, f - PAPIER_A) * 0.004), z0 = 1 + 0.055 * lent;
  // le point visé glisse du centre de la photo à la case, au rythme du zoom : la case ne quitte jamais sa trajectoire
  const u = (1 - z0 / z) / (1 - z0 / 46), large = { x: 0.5 + 0.012 * lent, y: 0.5 + 0.01 * lent };
  const px = 0.5 / z, x = Math.min(1 - px, Math.max(px, mel(large.x, CASE.x, k > 0 ? u : 0))), y = Math.min(1 - px, Math.max(px, mel(large.y, CASE.y, k > 0 ? u : 0)));
  const blanc = av(f, PAPIER_A - 4, PAPIER_A + 14, doux);
  return { cam: { x: 0, y: 0, dist: 2230, focale: 2150 }, fond: { papier: PAPIER, lum: 0.8, photo: { z, x, y, jour: Math.min(11.99, Math.max(0, mel(1, 9.5, av(f, 0, PLONGE + 10, doux)))), a: 1 - av(f, PAPIER_A, FIN_B - 4, doux), blanc: blanc * 0.75, flou: 0 } }, soleil: soleil(f - FIN_B), feuilles: [] };
};
