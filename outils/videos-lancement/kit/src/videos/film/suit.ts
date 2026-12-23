import { Cles, piste as lisse } from "../extrait/lisse";

const MEMOIRE = new Map<string, Cles>();
/** Remplit chaque long intervalle, image par image, par une courbe qui ne dépasse jamais ses deux points (Fritsch–Carlson). */
export const dense = (K: Cles): Cles => {
  const c = K.join(";"), m = MEMOIRE.get(c); if (m || K.length < 3) return m ?? K;
  const n = K.length, h: number[] = [], p: number[] = [], d: number[] = [];
  for (let i = 0; i < n - 1; i++) { h[i] = K[i + 1][0] - K[i][0]; p[i] = (K[i + 1][1] - K[i][1]) / h[i]; }
  d[0] = p[0]; d[n - 1] = p[n - 2];
  for (let i = 1; i < n - 1; i++) { if (p[i - 1] * p[i] <= 0) { d[i] = 0; continue; } const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; d[i] = (a + b) / (a / p[i - 1] + b / p[i]); }
  const R: Cles = [K[0]];
  for (let i = 0; i < n - 1; i++) { const pas = Math.floor(h[i] / 1.001); if (p[i] !== 0) for (let q = 1; q <= pas; q++) { const s = q / (pas + 1), s2 = s * s, s3 = s2 * s; R.push([K[i][0] + s * h[i], K[i][1] * (2 * s3 - 3 * s2 + 1) + h[i] * d[i] * (s3 - 2 * s2 + s) + K[i + 1][1] * (3 * s2 - 2 * s3) + h[i] * d[i + 1] * (s3 - s2)]); } R.push(K[i + 1]); }
  MEMOIRE.set(c, R); return R;
};
/** La courbe du film : mêmes points, même douceur, aucun dépassement. */
export const piste = (n: number, K: Cles): number => lisse(n, dense(K));
