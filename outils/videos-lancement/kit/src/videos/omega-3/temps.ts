import { E, mix, p } from "../../kit/theme";
/** Toutes les heures du film, en secondes ; `im` les rend en images de base 30. Un temps de musique : 0,652 s. */
export const im = (s: number) => s * 30;
export const T = {
  titre: 0.35, rames: [2.609, 3.261, 3.913, 4.565], pluie: [5.3, 5.49, 5.66, 5.81, 5.94], mur: 5.36, constat: 6.4,
  recul: 7.76, tuile: 8.86, phrase: 8.6, envol: 9.58, /** envol + FIN de decor/feuilles.py */ couvre: 10.36, versRapproche: 12.72, rapproche: 13.05, versRedige: 15.0, redige: 15.3, versRange: 17.42, range: 17.75,
  bilan: 19.36, board: 20.24, clic: 23.72, accord: 23.95, valide: 26.75,
  sortie: 27.6, matin: 28.35, /** la caméra bascule vers le carnet : 102 images de decor/carnet.py */ descente: 29.75, flou: 32.404, fin: 35.904,
} as const;
export const DUREE_3 = Math.round(im(T.fin));
/** t0 → t1 en secondes, sur l'image f. */
export const q = (f: number, a: number, b: number, ease = E.arrivee) => p(f, im(a), im(b - a), ease);
export const lin = (x: number) => x;
export { mix };
