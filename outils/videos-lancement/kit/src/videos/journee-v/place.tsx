import React from "react";
import boites from "../../../public/ecrans/journee-v/boites.json";
import { Cadre } from "../recit/feuille";

/**
 * « RACONTEZ-NOUS VOTRE JOURNÉE. » EN HAUTEUR (REGLES § 10) : LES PLACES. La scène fait 720 × 1280, agrandie 1,5 fois.
 * Les instants et les trajets viennent de la version large (`journee/passages.tsx`) : ici, seules la place et la taille changent.
 * Le film se lit de haut en bas : la plainte et ses tableurs, l'heure d'écoute, la liste, la fenêtre. Chaque plan est à l'échelle 1.
 */
export const LA = 720, HA = 1280;
/** Marge de gauche, largeur du contenu. À droite de 640, entre 640 et 1013 de haut, Instagram pose ses boutons : aucun mot n'y va. */
export const X = 48, LC = 624;
/** Les corps : une phrase seule avec sa plaque, une phrase au-dessus d'un grand objet. */
export const GRAND = 72, PHRASE = 54;

/** Les vues : le coin en haut à gauche de l'écran sur la feuille, et l'échelle. */
const ici = (x: number, y: number, s = 1): Cadre => ({ x, y, s });
export const DIRE = ici(0, 0), HEURE = ici(0, 1040), RECAP = ici(2000, 0), ENTIERE = ici(2330, 1150), TOUT = ici(X - X / 0.42, 160 - 150 / 0.42, 0.42);

/* ── Dire ── */
export const VOCAL = { x: X, y: 160, h: 60 }, PLAQUE = { x: X, y: 232, c: 58, px: 36, py: 27, ligne: 64.96, l: 624, h: 249 };
export const TABLEURS = { y: 506, h: 236, pas: 260 };
/** La phrase sous la plaque ; puis plus bas, quand les trois morceaux prennent la place. */
export const SOUS = 526, BRIQUES = { y: 512, pas: 80, h: 69 }, BAS = 780;

/* ── L'heure d'écoute (sur la feuille) ── */
export const OREILLE = { x: X, y: HEURE.y + 356, l: LC, tete: 108, rang: 86, h: 108 + 2 * 86 + 14, n: 56, pas: 10.1, x0: 29, hb: 70 };
export const MOTS = { x: X, y: OREILLE.y + OREILLE.h + 16, l: 304, h: 72, dx: 320, dy: 86 };

/* ── La liste ── */
export const LISTE = { x: RECAP.x + X, y: 300, l: LC, tete: 62, pas: 45, h: 62 + 14 * 45 + 12 };
export const ligneY = (n: number) => LISTE.y + LISTE.tete + (n - 1) * LISTE.pas;
/** Refermée sur la ligne 9 : le panneau n'a plus que 416 de large, et l'heure passe dessous, en grand. */
export const FERMEE = { l: 416, plus: 56 };
/** Vue de près : le panneau refermé remplit la largeur, la plaque est posée au-dessus. */
export const PLAQUE9 = 36, LIGNE: Cadre = ici(LISTE.x - X / 1.5, ligneY(9) - 104 - 408 / 1.5, 1.5);

/* ── La fenêtre : la version téléphone de la page d'accueil ── */
export type Boite = { x: number; y: number; l: number; h: number };
export const ECRANS = boites as Record<string, Boite>;
export type Place = { x: number; y: number; s: number };
const W = ECRANS["journee-menu"], LG = ECRANS["journee-ligne"];
export const FENETRE: Place = { x: ENTIERE.x + (LA - W.l * 1.42) / 2, y: ENTIERE.y + 168, s: 1.42 };
/** Le cadre de « Tableau du matin », sur la feuille. */
export const cadreLigne = (p: Place): Boite => ({ x: p.x + (LG.x - 2) * p.s, y: p.y + (LG.y - 1) * p.s, l: (LG.l + 4) * p.s, h: (LG.h + 2) * p.s });

/* ── Le tableau du matin (à l'écran) ── */
export const CARTE = { x: X, y: 340, l: LC, tete: 88, case: 206, h: 88 + 2 * 206 };

/* ── La dernière vue : tout le chemin, de la plainte au logiciel. Donnée à l'écran, posée sur la feuille. ── */
export const pose2 = (x: number, y: number, s = 1): Place => ({ x: TOUT.x + x / TOUT.s, y: TOUT.y + y / TOUT.s, s: s / TOUT.s });
/** La fenêtre de la dernière vue est moins haute : son menu s'arrête sous « Tableau du matin ». */
export const COURTE = 462;
export const FIN = { oreille: pose2(375, 150, 0.474), ligne: pose2(375, 322, 0.714), phrase: pose2(X, 446, 52), fenetre: pose2((LA - W.l) / 2, 538, 1) };
export const Plein: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, ...style }}>{children}</div>;
