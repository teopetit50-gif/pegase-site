import { BOITES } from "../../kit/omega";
import { Vue } from "../travail/base";
import { LP, HP } from "./papier";

/* ── LES PLACES : où se posent la facture ouverte, la commande, la pile et la fenêtre. Tout se cale dessus, rien ne se règle deux fois. ── */
/** Le haut de tout ce qui se pose sous la phrase : le même écart dans tout le film. */
export const HAUT = 144;
export type Rect = { x: number; y: number; l: number; h: number };
export const rectDe = (p: number, a: Rect, b: Rect): Rect => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, l: a.l + (b.l - a.l) * p, h: a.h + (b.h - a.h) * p });
/** La facture ouverte à gauche, ce qu'on en tire ou ce qu'on lui compare à droite. */
export const GRANDE = { x: 340, y: HAUT + (HP / 2) * 1.02, s: 1.02 }, DROITE = { ...GRANDE, x: 940 };
/** Un point du papier, sur la scène. */
export const sur = (c: { x: number; y: number; s: number }, px: number, py: number): [number, number] => [c.x + (px - LP / 2) * c.s, c.y + (py - HP / 2) * c.s];
/** La carte « Extrait de la facture » : 300 × 332 dans la fenêtre, à (520, 90). */
export const CARTE = { x: 520, y: 90, l: 300, h: 332 }, CARTE_V = { x: 640, y: HAUT, s: 551 / 332 };
/** La fenêtre entière, et le cadre qu'elle occupe. */
export const FEN: Vue = { s: 1.16, x: 640 - 420 * 1.16, y: HAUT }, CADRE: Rect = { x: FEN.x, y: FEN.y, l: 840 * FEN.s, h: 510.5 * FEN.s };
const bt = BOITES["facture-bouton"];
export const BOUTON = { x: bt.x + bt.l / 2, y: bt.y + bt.h / 2, l: bt.l, h: bt.h, gx: bt.x, gy: bt.y };
/** Le bouton, de près : la carte seule, une fois et demie plus grande. Pour la suite, la fenêtre entière revient. */
export const PRES: Vue = { s: FEN.s * 1.5, x: 640 - (CARTE.x + CARTE.l / 2) * FEN.s * 1.5, y: HAUT - (CARTE.y + 2.3) * FEN.s * 1.5 };
/** Le logiciel gris qui range. Le coin où il dit combien il en reste, de près : ce coin-là ne bouge pas. */
export const TIROIR: Rect = { x: 104, y: HAUT, l: 1072, h: 492 }, COIN: Vue = { s: 1.5, x: (TIROIR.x + TIROIR.l) * (1 - 1.5), y: TIROIR.y * (1 - 1.5) };
/** Ce qu'on voit des papiers qui tombent dedans : rien au-dessus de sa barre. */
export const FENTE = `inset(${TIROIR.y + 36}px ${1281 - TIROIR.x - TIROIR.l}px ${721 - TIROIR.y - TIROIR.h}px ${TIROIR.x + 1}px)`;
/** Les douze en pile, puis à la place de la carte dans la fenêtre. */
export const PILE_C = { x: 640, y: HAUT + (HP / 2) * 0.86, s: 0.86, versX: FEN.x + (CARTE.x + CARTE.l / 2) * FEN.s, versY: FEN.y + (CARTE.y + CARTE.h / 2) * FEN.s, versS: (CARTE.h * FEN.s) / HP };
/** Le centre des cases de la fenêtre, étape par étape. */
export const CASES: [number, number][] = [[43, 83.5], [43, 134.5], [60, 185.5], [43, 368], [43, 419], [43, 470]];
