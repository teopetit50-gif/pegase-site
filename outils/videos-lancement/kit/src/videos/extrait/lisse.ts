/**
 * COURBES SANS À-COUPS. On donne des positions relevées sur la référence, [image, valeur] ; on calcule la trajectoire la plus douce
 * qui les suit : moindres carrés + pénalité sur la dérivée troisième, à 60 images par seconde (pas d'une demi-image).
 *  - départ et arrivée : si le mouvement ralentit vers le bord, il s'y pose à vitesse nulle ; s'il accélère vers le bord, c'est une coupe,
 *    il y arrive lancé, sans coup de frein ;
 *  - deux positions égales qui se suivent (2 images ou plus) : un vrai repos, au pixel près.
 */
export type Cles = [number, number][];
const RAIDEUR = 0.06, BORD = 8;
const MEMOIRE = new Map<string, { t0: number; v: Float64Array }>();

const resout = (K: Cles) => {
  const d = K.length - 1, p = (i: number) => Math.abs((K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]));
  const repos0 = d < 2 || p(0) < p(1), repos1 = d < 2 || p(d - 1) <= p(d - 2);
  const a = Math.floor(K[0][0] * 2), b = Math.ceil(K[d][0] * 2), t0 = a - (repos0 ? BORD : 0), N = b + (repos1 ? BORD : 0) - t0 + 1;
  const fixe: (number | null)[] = Array(N).fill(null);
  if (repos0) for (let i = 0; i <= BORD; i++) fixe[i] = K[0][1];
  if (repos1) for (let i = N - 1 - BORD; i < N; i++) fixe[i] = K[d][1];
  for (let i = 0; i < d; i++) if (K[i][1] === K[i + 1][1] && K[i + 1][0] - K[i][0] >= 2) for (let j = Math.ceil(K[i][0] * 2); j <= Math.floor(K[i + 1][0] * 2); j++) fixe[j - t0] = K[i][1];
  /* système à bande : 7 diagonales */
  const M = Array.from({ length: N }, () => new Float64Array(4)), r = new Float64Array(N), D = [-1, 3, -3, 1];
  for (let i = 0; i + 3 < N; i++) for (let j = 0; j < 4; j++) for (let k = 0; k <= j; k++) M[i + j][j - k] += RAIDEUR * D[j] * D[k];
  for (const [t, v] of K) { const x = t * 2 - t0, i = Math.min(N - 1, Math.floor(x)), f = x - i; if (f < 1e-6) { M[i][0] += 1; r[i] += v; } else { M[i][0] += (1 - f) ** 2; M[i + 1][0] += f * f; M[i + 1][1] += f * (1 - f); r[i] += (1 - f) * v; r[i + 1] += f * v; } }
  fixe.forEach((v, i) => { if (v === null) return;
    for (let k = 1; k < 4; k++) { if (i - k >= 0) { if (fixe[i - k] === null) r[i - k] -= M[i][k] * v; M[i][k] = 0; } if (i + k < N) { if (fixe[i + k] === null) r[i + k] -= M[i + k][k] * v; M[i + k][k] = 0; } }
    M[i][0] = 1; r[i] = v; });
  /* Cholesky à bande */
  for (let i = 0; i < N; i++) for (let k = Math.min(3, i); k >= 0; k--) { let s = M[i][k]; for (let q = k + 1; q <= Math.min(3, i); q++) s -= M[i][q] * M[i - k][q - k]; M[i][k] = k === 0 ? Math.sqrt(s) : s / M[i - k][0]; }
  const y = new Float64Array(N); for (let i = 0; i < N; i++) { let s = r[i]; for (let k = 1; k <= Math.min(3, i); k++) s -= M[i][k] * y[i - k]; y[i] = s / M[i][0]; }
  for (let i = N - 1; i >= 0; i--) { let s = y[i]; for (let k = 1; k < 4 && i + k < N; k++) s -= M[i + k][k] * y[i + k]; y[i] = s / M[i][0]; }
  fixe.forEach((v, i) => { if (v !== null) y[i] = v; });
  return { t0, v: y };
};

export const piste = (n: number, K: Cles): number => {
  if (n <= K[0][0]) return K[0][1]; if (n >= K[K.length - 1][0]) return K[K.length - 1][1];
  const c = K.join(";"); let m = MEMOIRE.get(c); if (!m) MEMOIRE.set(c, (m = resout(K)));
  const x = n * 2 - m.t0, i = Math.floor(x), f = x - i; return f < 1e-9 ? m.v[i] : m.v[i] * (1 - f) + m.v[i + 1] * f;
};
