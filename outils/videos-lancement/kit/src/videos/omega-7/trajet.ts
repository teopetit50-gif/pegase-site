/**
 * TRAJETS DU FILM 7. Nos relevés sont espacés (jusqu'à 4 s entre deux) : la courbe du kit (extrait/lisse.ts), faite pour des relevés serrés,
 * y dépasserait entre deux mesures (111 px sur la hauteur du champ, vers 9 s). Ici : une courbe qui ne dépasse jamais (Hermite monotone),
 * puis une moyenne sur 0,1 s qui arrondit départs et arrivées. Une moyenne ne peut pas créer de rebond.
 */
export type Cles = [number, number][];
const hermite = (n: number, K: Cles): number => {
  const d = K.length - 1; if (n <= K[0][0]) return K[0][1]; if (n >= K[d][0]) return K[d][1];
  let i = 0; while (n > K[i + 1][0]) i++;
  const pente = (k: number) => (K[k + 1][1] - K[k][1]) / (K[k + 1][0] - K[k][0]);
  const m = (k: number) => { if (k === 0 || k === d) return 0; const a = pente(k - 1), b = pente(k); if (a * b <= 0) return 0; const h0 = K[k][0] - K[k - 1][0], h1 = K[k + 1][0] - K[k][0], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / a + w2 / b); };
  const h = K[i + 1][0] - K[i][0], t = (n - K[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * K[i][1] + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * K[i + 1][1] + (t3 - t2) * h * m(i + 1);
};
const PAS = [-3, -2, -1, 0, 1, 2, 3], POIDS = [1, 3, 5, 6, 5, 3, 1], SOMME = 24;
/** `s` et les clés sont en secondes de l'exemple. */
export const piste = (s: number, K: Cles) => PAS.reduce((a, o, i) => a + POIDS[i] * hermite(s + o / 60, K), 0) / SOMME;
