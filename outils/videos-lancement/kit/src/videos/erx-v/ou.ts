import { glisse, monte, vient } from "../travail/base";
import { borne } from "./base";
import { case_, COIN_L, EP, Ou } from "./pile";
import { BARRE, GRANDE, PILE_C, TIROIR } from "./places";
import { HP, LP } from "./papier";
import { COLS, F, PILE, rangee, TOMBE } from "./temps";

/** Un store descend, une fenêtre s'éteint : 0 puis 1 en six images. */
export const store = (t: number, de: number) => { const p = borne((t - de) / 6); return p * p * (3 - 2 * p); };
/** Un papier tombe de derrière la barre du tiroir jusqu'à sa rangée : plus elle est basse, plus il vient de loin. */
export const chute = (y: number) => (y + 90 - TIROIR.y - BARRE) / 205;
/** OÙ EST CHAQUE FACTURE, à chaque instant. Rangée, ouverte, écartée, revenue, empilée, repliée dans la fenêtre. */
export const place = (t: number, k: number): Ou | null => {
  const [x, y0] = case_(k), S = F.suivante, col = k % COLS; if (t < TOMBE[k] || t > F.parti + 22) return null;
  if (t < F.lit - 8) return { x, y: y0 - chute(y0) * vient(t, TOMBE[k]), s: EP };
  const p = glisse(t, PILE[rangee(k)]), g = glisse(t, F.parti), H0 = HP * EP;
  // Vers la pile, puis la pile se replie vers le bas, à la place de la carte, pendant que la fenêtre s'ouvre derrière elle. La feuille du dessus blanchit, et la carte s'écrit dessus.
  const dans = (q: Ou): Ou => { if (p <= 0) return q; const s = q.s * Math.pow(PILE_C.s / q.s, p) * Math.pow(PILE_C.versS / PILE_C.s, g); return { x: q.x + (PILE_C.x - q.x) * p + (PILE_C.versX - PILE_C.x) * g, y: q.y + (PILE_C.y - q.y) * p + (PILE_C.versY - PILE_C.y) * g, s, h: g > 0 ? PILE_C.h + (PILE_C.versH - PILE_C.h) * g : undefined, a: k ? (((k * 7) % 5) - 2) * 1.5 * p * (1 - g) : 0, o: g < (k ? 0.9 : 0.999) ? 1 : 0, vide: k ? (g > 0 ? 1 : 0) : borne((g - 0.25) / 0.25), carte: k ? 0 : borne((g - 0.5) / 0.3), ombre: (k ? 1 - 0.9 * p : 1) * (1 - g) }; };
  // Les onze autres descendent et reviennent sans quitter leur grille : une colonne après l'autre, les trois rangées ensemble.
  if (k) return t < S ? { x, y: y0 - 8.6 * monte(t, F.lit + 10 + col * 1.3), s: EP } : dans({ x, y: y0 + 4.9 * vient(t, S + 8 + col * 1.3), s: EP });
  // La première s'ouvre sur toute la largeur : debout dans la liste, couchée une fois ouverte.
  const q = glisse(t, F.lit) - glisse(t, S), X = GRANDE.x + GRANDE.l / 2, Y = GRANDE.y + GRANDE.h / 2;
  return dans(q <= 0 ? { x, y: y0, s: EP } : { x: x + (X - x) * q, y: y0 + (Y - y0) * q, s: EP + (GRANDE.l / LP - EP) * q, h: H0 + (GRANDE.h - H0) * q, q });
};
/** Son coin du bas à droite : là où se pose la coche. Ouverte, il est tout au bord, sous le total : la marque ne cache aucun chiffre. */
export const coinDe = (o: Ou): [number, number] => { const q = o.q ?? 0, X = COIN_L[0] / (LP * EP), Y = COIN_L[1] / (HP * EP); return [o.x + (X + (0.468 - X) * q) * LP * o.s, o.y + (Y + (0.5 - Y) * q) * (o.h ?? HP * o.s)]; };
