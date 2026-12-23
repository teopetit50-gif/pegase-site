import { glisse, monte, vient } from "../travail/base";
import { borne } from "./base";
import { case_, EP, Ou } from "./pile";
import { GRANDE, PILE_C } from "./places";
import { F, PILE, rangee, TOMBE } from "./temps";

/** Un store descend, une fenêtre s'éteint : 0 puis 1 en six images. */
export const store = (t: number, de: number) => { const p = borne((t - de) / 6); return p * p * (3 - 2 * p); };
/** OÙ EST CHAQUE FACTURE, à chaque instant. Rangée, ouverte, écartée, revenue, empilée. */
export const place = (t: number, k: number): Ou | null => {
  const [x, y0] = case_(k), S = F.suivante, col = k % 6; if (t < TOMBE[k] || t > F.parti + 16) return null;
  if (t < F.lit - 8) return { x, y: y0 - 1.75 * vient(t, TOMBE[k]), s: EP };
  const p = glisse(t, PILE[rangee(k)]), g = glisse(t, F.parti), dans = (q: Ou): Ou => p <= 0 ? q : { x: q.x + (PILE_C.x - q.x) * p + (PILE_C.versX - PILE_C.x) * g, y: q.y + (PILE_C.y - q.y) * p + (PILE_C.versY - PILE_C.y) * g, s: q.s * Math.pow(PILE_C.s / q.s, p) * Math.pow(PILE_C.versS / PILE_C.s, g), a: k ? (((k * 7) % 5) - 2) * 1.7 * p * (1 - g) : 0, o: 1 - borne((t - F.parti - 10) / 4), ombre: k ? 1 - 0.9 * p : 1 };
  // Les onze autres descendent et reviennent sans quitter leur grille : une colonne après l'autre, les deux rangées ensemble.
  if (k) return t < S ? { x, y: y0 - 6.7 * monte(t, F.lit + 10 + col * 0.9), s: EP } : dans({ x, y: y0 + 3.7 * vient(t, S + 8 + col * 0.9), s: EP });
  const q = glisse(t, F.lit) - glisse(t, S); return dans({ x: x + (GRANDE.x - x) * q, y: y0 + (GRANDE.y - y0) * q, s: EP * Math.pow(GRANDE.s / EP, q) });
};
/** Son coin du bas à droite : là où se pose la coche. */
export const coinDe = (o: Ou): [number, number] => [o.x + (50 * o.s) / EP, o.y + (71 * o.s) / EP];
