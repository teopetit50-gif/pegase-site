import boites from "../../../public/ecrans/erx-v/boites.json";
import { Boite } from "../../kit/omega";
import { Vue } from "../travail/base";
import { LP, HP } from "./papier";

/* ── LES PLACES, EN HAUTEUR : 720 × 1280, agrandi 1,5 fois. Où se posent la facture ouverte, la commande, la pile et la fenêtre. Tout se cale dessus, rien ne se règle deux fois. ── */
export const LA = 720, BAS = 1280, MX = 360;
/** Les fenêtres de la page d'accueil, en 416 de large (outils/vertical/ecrans-telephone.cjs : factureV). */
export const B = boites as Record<string, Boite>;
/** Le haut de tout ce qui se pose sous la phrase : le même écart dans tout le film. */
export const HAUT = 286;
export type Rect = { x: number; y: number; l: number; h: number };
export const rectDe = (p: number, a: Rect, b: Rect): Rect => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, l: a.l + (b.l - a.l) * p, h: a.h + (b.h - a.h) * p });
/** La facture ouverte en haut, ce qu'on en tire ou ce qu'on lui compare dessous. Une feuille couchée, de 400 unités de large, agrandie 1,56 fois. */
export type Feuille = Rect & { s: number };
export const LL = 400, GRANDE: Feuille = { x: 48, y: HAUT, l: 624, h: 356, s: 1.56 }, BASSE: Feuille = { ...GRANDE, y: HAUT + 356 + 32 };
/** Un point de la feuille, sur la scène. */
export const sur = (c: { x: number; y: number; s: number }, px: number, py: number): [number, number] => [c.x + px * c.s, c.y + py * c.s];
/** La fenêtre entière, et le cadre qu'elle occupe. */
export const WF = 416, HF_ = B["facture-0"].h, FEN: Vue = { s: 1.5, x: 48, y: HAUT }, CADRE: Rect = { x: 48, y: HAUT, l: WF * 1.5, h: HF_ * 1.5 };
/** La carte « Extrait de la facture », sous la liste : fermée dans la fenêtre, ouverte quand on s'en approche. Son bouton descend avec elle. */
export const CARTE = B.carte, OUVERTE_H = B["carte-ouverte"].h, BT = B["carte-bouton-0"], BT_BAS = B["carte-bouton-ouverte"].y;
/** De près : la carte seule, sur toute la largeur. Pour la suite, la fenêtre entière revient. */
const SP = 624 / CARTE.l;
export const PRES: Vue = { s: SP, x: 48 - CARTE.x * SP, y: HAUT - CARTE.y * SP };
/** Le logiciel gris qui range. Le coin où il dit combien il en reste, de près : ce coin-là ne bouge pas. À cette échelle, trois colonnes entières : aucun nom coupé. */
export const TIROIR: Rect = { x: 48, y: HAUT, l: 624, h: 728 }, BARRE = 44, SC1 = 1.362, COIN: Vue = { s: SC1, x: (TIROIR.x + TIROIR.l) * (1 - SC1), y: TIROIR.y * (1 - SC1) };
/** Ce qu'on voit des papiers qui tombent dedans : rien au-dessus de sa barre. */
export const FENTE = `inset(${TIROIR.y + BARRE}px ${LA + 1 - TIROIR.x - TIROIR.l}px ${BAS + 1 - TIROIR.y - TIROIR.h}px ${TIROIR.x + 1}px)`;
/** Les douze en pile, puis à la place de la carte dans la fenêtre : la pile se replie vers le bas, sans changer de côté. */
const SC = 1.3, CX = FEN.x + CARTE.x * FEN.s, CY = FEN.y + CARTE.y * FEN.s;
export const PILE_C = { x: MX, y: HAUT + (HP * SC) / 2, s: SC, h: HP * SC, versX: CX + (CARTE.l * FEN.s) / 2, versY: CY + (CARTE.h * FEN.s) / 2, versS: (CARTE.l * FEN.s) / LP, versH: CARTE.h * FEN.s };
/** Le centre des cases de la fenêtre, étape par étape. */
export const CASES = [1, 2, 3, 4, 5, 6].map((k): [number, number] => [B[`case-${k}`].x + 10, B[`case-${k}`].y + 10]);
