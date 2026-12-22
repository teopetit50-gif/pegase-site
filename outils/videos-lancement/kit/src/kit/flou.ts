import { ecran, M, Scene } from "./Verre";
/**
 * Combien d'instants moyenner pour que le flou de mouvement soit continu : on suit les coins de chaque feuille à l'écran pendant l'obturateur,
 * et deux instants voisins ne s'écartent jamais de plus de quelques points. Au-delà, l'œil voit des copies du texte au lieu d'un flou.
 */
const COINS = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5], [0, 0]];
const course = (a: Scene, b: Scene): number => {
  let n = 0;
  a.feuilles.forEach((p, i) => {
    const q = b.feuilles[i]; if ((p.opac ?? 1) < 0.04 && (q.opac ?? 1) < 0.04) return;
    const pas = p.contenu && (p.contenuA ?? 1) > 0.04 ? 3 : 9;
    for (const [u, v] of COINS) {
      const s = ecran(a.cam, M.p(p.m, u * p.l, v * p.h, 0)), t = ecran(b.cam, M.p(q.m, u * q.l, v * q.h, 0));
      if (s.k < 0 || t.k < 0 || (s.x < -300 && t.x < -300) || (s.x > 2220 && t.x > 2220) || (s.y < -300 && t.y < -300) || (s.y > 1380 && t.y > 1380)) continue;
      n = Math.max(n, Math.hypot(t.x - s.x, t.y - s.y) / pas);
    }
  });
  return n;
};
/** `pas` : durée de l'obturateur, en images base 30. Une feuille qui apparaît change la liste : on mesure alors la vitesse sur un intervalle plus court. */
const besoin = (scene: (f: number) => Scene, f: number, pas: number): number => {
  for (const [d0, d1] of [[-0.5, 0.5], [0, 0.5], [-0.5, 0], [0.1, 0.2], [-0.2, -0.1]]) {
    const a = scene(f + d0 * pas), b = scene(f + d1 * pas); if (a.feuilles.length === b.feuilles.length) return course(a, b) / (d1 - d0);
  }
  return 12;
};
export const sousImages = (scene: (f: number) => Scene, f: number, pas: number, max = 40): number => {
  const n = besoin(scene, f, pas);
  // au seuil, on suit les images voisines : jamais une image nette isolée entre deux images floutées, ni l'inverse
  if (n < 0.35 && ![-2, -1, 1, 2].some((d) => besoin(scene, f + d * pas, pas) >= 0.35)) return 1;
  return Math.min(max, Math.max(6, Math.ceil(n)));
};
/**
 * Le pas entre deux instants est de l'ordre de l'épaisseur des lettres : sans précaution, on verrait des copies du texte.
 * Chaque texte est adouci de ce pas, feuille par feuille ; à l'arrêt et en mouvement lent, rien ne change.
 */
export const adoucir = (S: Scene[]) => S.forEach((s, i) => {
  const v = [S[i + 1], S[i - 1]].find((x) => x && x.feuilles.length === s.feuilles.length); if (!v) return;
  s.feuilles.forEach((p, j) => {
    if (!p.contenu) return; const q = v.feuilles[j]; let d = 0;
    for (const [a, b] of COINS) { const x = ecran(s.cam, M.p(p.m, a * p.l, b * p.h, 0)), y = ecran(v.cam, M.p(q.m, a * q.l, b * q.h, 0)); if (x.k > 0 && y.k > 0) d = Math.max(d, Math.hypot(x.x - y.x, x.y - y.y)); }
    p.doux = Math.max(-0.35, Math.log2(Math.max(0.1, Math.min(d, 24))) - 0.1);
  });
});
