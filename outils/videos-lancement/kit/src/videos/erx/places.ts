import { BOITES } from "../../kit/omega";
import { Vue } from "../travail/base";
import { LP, HP } from "./papier";

/* ── LES PLACES : où se posent la facture ouverte, la commande, la pile et la fenêtre. Tout se cale dessus, rien ne se règle deux fois. ── */
/** La facture ouverte à gauche, ce qu'on en tire ou ce qu'on lui compare à droite. */
export const GRANDE = { x: 340, y: 426, s: 1.02 }, DROITE = { x: 940, y: 426, s: 1.02 };
/** Un point du papier, sur la scène. */
export const sur = (c: { x: number; y: number; s: number }, px: number, py: number): [number, number] => [c.x + (px - LP / 2) * c.s, c.y + (py - HP / 2) * c.s];
/** La carte « Extrait de la facture » : 300 × 332 dans la fenêtre, à (520, 90). */
export const CARTE = { x: 520, y: 90, l: 300, h: 332 }, CARTE_V = { x: 640, y: 150.5, s: 551 / 332 };
/** La fenêtre entière, posée jusqu'au bord du bas. Et la vue du bouton, de tout près. */
export const FEN: Vue = { s: 1.2, x: 136, y: 128 };
const bt = BOITES["facture-bouton"];
export const BOUTON = { x: bt.x + bt.l / 2, y: bt.y + bt.h / 2, l: bt.l, h: bt.h, gx: bt.x, gy: bt.y };
export const PRES: Vue = { s: 4.7, x: 640 - BOUTON.x * 4.7, y: 446 - BOUTON.y * 4.7 };
/** Les trois dernières étapes, de près : le bas de la fenêtre au bord du bas. */
export const BAS: Vue = { s: 1.9, x: 74, y: 706 - 510.5 * 1.9 };
/** Le coin du logiciel gris où il dit combien il en reste. */
export const COIN: Vue = { s: 2.1, x: 1236 - 1176 * 2.1, y: 150 - 204 * 2.1 };
/** Les douze en pile, puis à la place de la carte dans la fenêtre. */
export const PILE_C = { x: 640, y: 432, s: 0.74, versX: FEN.x + (CARTE.x + CARTE.l / 2) * FEN.s, versY: FEN.y + (CARTE.y + CARTE.h / 2) * FEN.s, versS: (CARTE.h * FEN.s) / HP };
/** Le centre des cases de la fenêtre, étape par étape. */
export const CASES: [number, number][] = [[43, 83.5], [43, 134.5], [60, 185.5], [43, 368], [43, 419], [43, 470]];
