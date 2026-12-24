import { Easing } from "remotion";
import { borne, Cles } from "../extrait/base";

/** « IL EN MANQUE UN », version 6. Le départ de chaque plan, en images à 30 i/s ; 120 à la minute, un temps = 15 images. Découpage : decoupages/4-v6-decoupage.md. */
export const F = { mur: 0, manque: 135, vu: 180, liste: 255, pas: 330, personne: 375, omega: 420, rythme: 450, rien: 540, fiche: 600, dit: 648, oui: 720, ecrit: 758, valide: 850, plie: 878, retour: 893, logo: 1020, fin: 1155 };
/** Le mur : l'instant où chaque mois commence. */
export const MOIS: [string, number][] = [["Août", -40], ["Septembre", 40], ["Octobre", 70], ["Novembre", 100]];
/** Le cadre gris vérifie une carte toutes les six images, et trouve. */
export const VERIF = 143, SAUT = 60 / 7, TROUVE = VERIF + 7 * SAUT + 4;
/** La liste : les cartes se réduisent ensemble, puis partent une à une (VOL, dans cartes.tsx), puis chaque ligne se coche. */
export const PART = F.liste + 3, COCHE = F.liste + 42;
/** Le tableau : le symbole arrive sur un mois, la colonne se coche. */
export const COL = (k: number) => F.rythme + 17 + k * 10;
/** Les trois grands ronds : le symbole entre dans chacun. */
export const SAUTE = [F.rien + 6, F.rien + 21, F.rien + 36];
/** La fiche. */
export const ALLUME = F.fiche + 14, PHRASE = F.dit + 10, CHOIX = PHRASE + 38, CLIC = F.oui + 24, SORT = CLIC + 8, ECRIT = SORT + 14, ENVOI = ECRIT + 42, VALIDE = F.valide + 22;
/** Le retour : le symbole passe de carte en carte. */
export const PASSE = F.retour + 30, PAS = 9.4, SERRE = F.logo - 20;

/** Un trajet : part vite, finit doucement, s'arrête net. */
const B = Easing.bezier(0.3, 0, 0.06, 1), D = Easing.bezier(0.5, 0, 0.9, 0.5);
export const va = (t: number, de: number, d = 14) => B(borne((t - de) / d));
/** Un départ : lent puis vite. */
export const part = (t: number, de: number, d = 8) => D(borne((t - de) / d));
export const lie = (a: number, b: number, p: number) => a + (b - a) * p;
export type Rect = { x: number; y: number; l: number; h: number; r: number };
export const mele4 = (a: Rect, b: Rect, p: number): Rect => ({ x: lie(a.x, b.x, p), y: lie(a.y, b.y, p), l: lie(a.l, b.l, p), h: lie(a.h, b.h, p), r: lie(a.r, b.r, p) });
/** Une suite de places : [départ, durée, place]. */
export const suite = (t: number, de: Rect, L: [number, number, Rect][]): Rect => L.reduce((q, [d, n, r]) => { const p = va(t, d, n); return p > 0 ? mele4(q, r, p) : q; }, de);
export type { Cles };

/** Le recul de toute la scène, phrases comprises : la taille commune des dix films (REGLES.md, « Pas trop près »). Posé avec `zoom`, pas avec `scale` : sous `scale`, les phrases deviennent floues dès qu'un curseur passe. Le coin tombe sur des pixels entiers, pour la même raison. */
export const RECUL = 1, COIN = { x: 0, y: 0 };
/** La scène en hauteur : 720 × 1280, agrandie 1,5 fois. Rien d'important sous 147 ni au-delà de 1040 (zones d'Instagram). */
export const LA = 720, HA = 1280, MX = LA / 2;
/** La scène ainsi réduite descend plus bas que 720 : la feuille de la fenêtre a cette hauteur. */
export const BAS = HA;
/** Les places de la page : le cadre où tout se passe, sous la phrase. */
export const PAGE: Rect = { x: 48, y: 286, l: 624, h: 734, r: 26 };
export const LC = 302, HC = 174, CARTE = (k: number): Rect => ({ x: 48 + (k % 2) * 322, y: 286 + Math.floor(k / 2) * 192, l: LC, h: HC, r: 20 });
