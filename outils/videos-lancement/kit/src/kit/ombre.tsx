import React from "react";

/**
 * L'ombre douce d'une feuille ou d'une fenêtre, sans flou.
 *
 * Au rendu `--scale=2`, une ombre CSS très floue (`0 40px 80px …`) sort découpée en blocs : des marches droites se voient sous la fenêtre.
 * Ici, elle est calculée : le profil d'un rectangle flou est le produit d'un profil horizontal et d'un profil vertical, donc deux dégradés croisés.
 * Mêmes réglages qu'en CSS : `dy`, `flou`, `retrait` (positif = plus étroite), `c` = « r,v,b », `o` = opacité. Se place avant la feuille, dans la même boîte.
 */
const phi = (x: number) => { const z = Math.abs(x) / Math.SQRT2, u = 1 / (1 + 0.3275911 * z), e = 1 - (((((1.061405429 * u - 1.453152027) * u + 1.421413741) * u - 0.284496736) * u + 0.254829592) * u) * Math.exp(-z * z); return 0.5 * (1 + (x < 0 ? -e : e)); };
const profil = (angle: number, c: string, o: number, w: number, sg: number) => {
  const m = 3 * sg, p: number[] = []; for (let k = 0; k <= 24; k++) p.push(-m + (k / 24) * Math.min(2 * m, m + w / 2));
  const f = (x: number) => phi(x / sg) - phi((x - w) / sg), z = phi(-3), un = (x: number) => `rgba(${c},${(o * Math.max(0, f(x) - (z * Math.max(0, 1 - (x + m) / m)))).toFixed(5)}) ${(x + m).toFixed(2)}px`;
  return `linear-gradient(${angle}deg,${[...p.map(un), ...p.slice(0, -1).reverse().map((x) => un(w - x))].join(",")})`;
};
export const Ombre: React.FC<{ l: number; h: number; dy: number; flou: number; retrait: number; c: string; o: number }> = ({ l, h, dy, flou, retrait: r, c, o }) => {
  const sg = flou / 2, m = 3 * sg, w = l - 2 * r, H = h - 2 * r, y = profil(180, "0,0,0", 1, H, sg);
  return o <= 0 || w <= 0 || H <= 0 ? null : <i style={{ position: "absolute", left: r - m, top: r + dy - m, width: w + 2 * m, height: H + 2 * m, background: profil(90, c, o, w, sg), maskImage: y, WebkitMaskImage: y }} />;
};
