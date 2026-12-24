import React from "react";
import { arrive, borne, O, Rond } from "../extrait/base";

/**
 * FILM 9, « IL ATTEND. », en hauteur (1080 × 1920). Mêmes instants et mêmes trajets que la version large (videos/attend). Une seule horloge, `t`, en images à 30 i/s depuis le début du film, et une seule prise : chaque objet devient le suivant.
 *
 * L'idée : tout s'enchaîne très vite (il lit, il retrouve, il compare), puis il s'arrête net devant un bouton. Deux secondes : seule l'heure change.
 * Le guide est le rond d'Omega : il travaille de ligne en ligne, s'arrête à côté du bouton, repart quand Adam a dit oui, et devient le logo.
 *
 * La musique bat à 120 : un temps = 15 images, une mesure = 60. Elle se coupe à la 4e mesure (240) et revient à l'image 525, sur la première coche.
 */
export const F = {
  lit: 0, retrouve: 66, compare: 120, arrete: 226, coupe: 240, panne: 300, adam: 337, lire: 372, confirme: 447, reprend: 501, compta: 570, seuil: 645, dessous: 720, dessus: 780, journal: 840, vous: 930, logo: 1000, appel: 1091, fin: 1186,
};
/** Les valeurs qui se posent dans l'extrait, les lignes comparées, le clic d'Adam, les coches qui suivent. */
export const POSE = [22.5, 30, 37.5, 45], SURE = 54, EGAL = [135, 142.5, 150, 157.5, 168], RANGE = 176, CLIC = 477, COCHES = [525, 532.5, 540];
/** Les heures de l'attente : elles changent d'un coup, rien d'autre ne bouge. */
export const HEURES: [number, string][] = [[250, "9 h 12"], [270, "11 h 40"], [290, "14 h 05"]];

export const NOIR = "#111214", GRISE = "#8b8d91", PECHE = "#ffdcc6", FILET = "rgba(20,18,16,.1)";
/** Le curseur d'Adam : une flèche orange et son prénom. Sa pointe est en (x, y). */
export const Adam: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${k})` }}>
    <svg viewBox="0 0 60 60" width={40} height={40} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 3px 5px rgba(60,25,5,.2))" }}><path d="M1,2.6 Q1,0.6 2.6,1.9 L41.6,37.6 Q43.6,39.7 40.7,39.9 L18.6,41.6 Q17,41.8 16,42.9 L3.4,54.9 Q1,56.8 1,53.6 Z" fill={O} stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></svg>
    <span style={{ position: "absolute", left: 25, top: 29, height: 25, padding: "0 9px", borderRadius: 7, background: O, color: "#fff", fontSize: 14, fontWeight: 550, letterSpacing: "-.01em", lineHeight: "25px", whiteSpace: "nowrap", boxShadow: "0 3px 8px rgba(60,25,5,.16)" }}>Adam</span>
  </div>
);
/** Le guide : le rond d'Omega. Il se déplace, travaille, s'arrête. À l'arrêt, il ne bouge pas. */
export const Guide: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <div style={{ position: "absolute", left: 0, top: 0, width: 108, height: 108, transformOrigin: "0 0", transform: `translate(${x - r}px,${y - r}px) scale(${r / 54})` }}><Rond r={54} signe="#fff" fond={O} /></div>;
/** La scène en hauteur : 720 × 1280, agrandie 1,5 fois. Marges de 48. Rien d'important au-dessus de 147, au-dessous de 1013, ni à droite de 640 entre 640 et 1013. */
export const LA = 720, HA = 1280, MX = LA / 2, MARGE = 48, LARGEUR = LA - 2 * MARGE, HAUT_OBJET = 286;
/** Rien de ce qui s'approche ne passe sous la phrase : le haut de la page reste vide. Le fond presque nul garde les textes posés au même point de calcul d'une image à l'autre. */
export const SousPhrase: React.FC<{ o?: number; libre?: boolean; children: React.ReactNode }> = ({ o = 1, libre, children }) => <div style={{ position: "absolute", left: -140, top: 0, width: LA + 280, height: HA, overflow: "hidden", background: "rgba(255,255,255,.004)", opacity: o, maskImage: libre ? undefined : "linear-gradient(transparent 262px,#000 276px)" }}><div style={{ position: "absolute", left: 140, top: 0, width: LA, height: HA }}>{children}</div></div>;
/** Un calque à soi, de la taille de la scène : ce qui est posé dedans garde le même point de calcul d'une image à l'autre, quoi qu'il se passe autour. */
export const Calque: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, willChange: "transform" }}>{children}</div>;
export type Point = [number, number];
export type Cle5 = [number, number, number, number, number, Point[]?];
/** Un chemin par des points, coins arrondis. q va de 0 à 1 et compte la distance parcourue. */
export const chemin = (P: Point[], q: number): Point => {
  const L: Point[] = [P[0]], d = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]), vers = (a: Point, b: Point, r: number): Point => { const l = d(a, b) || 1; return [a[0] + ((b[0] - a[0]) * r) / l, a[1] + ((b[1] - a[1]) * r) / l]; };
  for (let k = 1; k < P.length - 1; k++) { const c = P[k], r = Math.min(30, d(P[k - 1], c) / 2, d(c, P[k + 1]) / 2), a = vers(c, P[k - 1], r), b = vers(c, P[k + 1], r); for (let i = 0; i <= 8; i++) { const u = i / 8, v = 1 - u; L.push([v * v * a[0] + 2 * u * v * c[0] + u * u * b[0], v * v * a[1] + 2 * u * v * c[1] + u * u * b[1]]); } }
  L.push(P[P.length - 1]); let reste = q * L.slice(1).reduce((s, p, i) => s + d(L[i], p), 0);
  for (let i = 1; i < L.length; i++) { const l = d(L[i - 1], L[i]); if (reste <= l) return vers(L[i - 1], L[i], reste); reste -= l; }
  return L[L.length - 1];
};
/** Le trajet du guide : départ, arrivée, x, y, rayon, et les points par où il passe. Il longe les bords : jamais sur un mot ni sur un montant. Vitesse nulle aux deux bouts. */
export const trajet = (t: number, K: Cle5[]) => { let [, , x, y, r] = K[0]; for (const [de, a, X, Y, R, par] of K.slice(1)) { const p = borne((t - de) / (a - de)), q = p * p * p * (10 - 15 * p + 6 * p * p); if (q <= 0) break; if (par && q < 1) [x, y] = chemin([[x, y], ...par, [X, Y]], q); else { x += (X - x) * q; y += (Y - y) * q; } r += (R - r) * q; } return { x, y, r }; };
/** Un bloc de couleur derrière une valeur : il se déplie de gauche à droite. */
export const Valeur: React.FC<{ x: number; y: number; t: number; g?: number; droite?: boolean; p?: number; fond?: string; c?: string; children: React.ReactNode }> = ({ x, y, t: c, g = 550, droite, p = 0, fond = PECHE, c: encre = NOIR, children }) => (
  <span style={{ position: "absolute", left: x, top: y, transform: `translate(${droite ? "calc(-100% + 7px)" : "-7px"},-50%)`, padding: "0 7px", height: c * 1.62, lineHeight: `${c * 1.62}px`, fontSize: c, fontWeight: g, letterSpacing: "-.015em", whiteSpace: "nowrap", color: encre, fontVariantNumeric: "tabular-nums" }}>{p > 0 && <i style={{ position: "absolute", inset: 0, borderRadius: 6, background: fond, clipPath: `inset(0 ${(1 - p) * 100}% 0 0 round 6px)` }} />}<span style={{ position: "relative" }}>{children}</span></span>
);
export const leve = (t: number, de: number, duree = 6) => arrive(t, de, duree);
