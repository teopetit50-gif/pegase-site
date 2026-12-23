import React from "react";
import { SYMBOLE } from "../../kit/symbole";
import { BOITES } from "../../kit/omega";
import { TITRE } from "../extrait/Extrait";
import { arrive, borne } from "../extrait/base";
import { useI } from "../film/pieces";
import { glisse } from "../travail/base";

/**
 * FILM 2, « GARDEZ VOTRE LOGICIEL. », version 3. Une seule horloge, `t`, en images à 30 i/s depuis le début.
 * La phrase est en haut, toujours à la même place ; l'objet est dessous, et il travaille. Un objet devient le suivant : la page ne se vide pas.
 * Un guide relie les plans, l'onglet d'Omega. Posé, le logiciel et la phrase ne bougent plus : c'est leur contenu qui change.
 */
export const F = { ans: 0, coeur: 66, remplace: 132, gardez: 186, cote: 250, arrive: 298, recopie: 364, lit: 448, compare: 529, attend: 607, confirme: 667, dedans: 739, personne: 841, demain: 901, quatorze: 979, quinze: 1033, logo: 1082, appel: 1172, fin: 1250 };

/** Le logiciel d'Alice, en points. */
export const L0 = 700, H0 = 440;
export type V = { x: number; y: number; s: number };
/** Une place dans un cadre : `l` et `h`, ce qu'on voit du logiciel, en points. Un gros plan garde le cadre et grossit ce qu'il y a dedans. */
export type VC = V & { l: number; h: number };
/** Tout le film est vu d'un peu plus loin (Teo, le 23/12 : « un peu trop zoomé ») : la scène entière, réduite autour du centre. */
export const LOIN = 0.76;
/** Les places du logiciel : seul et entier, gros plan du menu (une fois et demie plus près, coupé entre deux colonnes et entre deux lignes), miniature, à côté d'Omega, gros plan de la ligne (jusqu'au bas du tableau). */
export const PLEIN: VC = { x: 171, y: 112, s: 1.34, l: L0, h: H0 }, MENU: VC = { x: 640 - (433 * 1.985) / 2, y: 112, s: 1.985, l: 433, h: 297 }, MINI: VC = { x: 290, y: 187, s: 1, l: L0, h: H0 }, COTE: VC = { x: 52, y: 146, s: 1, l: L0, h: H0 }, LIGNE: VC = { x: 94, y: 112, s: 1.56, l: L0, h: 352 };
/** Les places de la fenêtre d'Omega (840 × 510,5) : resserrée à côté du logiciel (la même hauteur : on lui retire son milieu blanc), puis entière sous la facture, entière et seule, et de tout près sur l'accord. */
export const OA: V = { x: 780, y: 146, s: 1.05 }, COLONNE = { l: 425, h: 420 }, OB: V = { x: 272, y: 112, s: 1.14 }, OC: V = { x: 144.5, y: 112, s: 1.18 };
/** Un regard dans la fenêtre d'Omega : le cadre (x, y), ce qu'on y voit (l × h points, à partir de la hauteur `c`). */
export type Regard = VC & { c: number };
export const ENTIERE: Regard = { ...OC, l: 840, h: 510.5, c: 0 }, PRES: Regard = { x: 640 - (519 * 1.77) / 2, y: 112, s: 1.77, l: 519, h: 340.3, c: 100 };
export const B = (n: string) => BOITES["saisie-" + n];

/** Un trajet : la première place, puis [départ, place, vitesse]. Le cœur du mouvement tombe 10 images après le départ, divisées par la vitesse. */
export const suit = <T extends Record<string, number>>(t: number, v0: T, K: [number, T, number?][]): T => {
  let v = v0; for (const [d, w, k = 1.5] of K) { if (t < d) break; const p = Math.min(1, glisse((t - d) * k, 0)); v = p >= 1 ? w : (Object.fromEntries(Object.keys(w).map((c) => [c, "slh".includes(c) ? v[c] * Math.pow(w[c] / v[c], p) : v[c] + (w[c] - v[c]) * p])) as T); } return v;
};
/** De 0 à 1, sans dépasser, vite puis doucement. */
export const va = (t: number, de: number, d: number) => arrive(t, de, d);
/** De 0 à 1, doux aux deux bouts. */
export const doux = (t: number, de: number, a: number) => { const p = borne((t - de) / (a - de)); return p * p * (3 - 2 * p); };
export const pose = ({ x, y, s }: V): React.CSSProperties => ({ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` });

/** La phrase. Chaque mot monte derrière un bord, d'un trait, sans fondu ; elle repart par le haut, entière, avant que la suivante arrive. */
export const N = "#111214", OR = "#ef7f42";
export const Dit: React.FC<{ de: number; a: number; mots: [string, number, 1?][]; t?: number; y?: number }> = ({ de, a, mots, t: c = 40, y = 66 }) => {
  const t = useI(); if (t < de || t >= a) return null; const s = borne((t - a + 4) / 4);
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: c, ...TITRE, letterSpacing: "-.045em" }}>
    {mots.map(([m, d, o], k) => <span key={k} style={{ display: "inline-block", overflow: "hidden", padding: ".14em .06em .2em", margin: "0 .07em" }}><span style={{ display: "inline-block", color: o ? OR : N, transform: `translateY(${((1 - arrive(t, de + d, 8)) * 1.35 - s * s * 1.35) * c}px)` }}>{m}</span></span>)}</div>;
};

/** Le guide : le petit carré d'Omega. `arc` : l'arc qui tourne pendant l'attente, en tours. */
export const Guide: React.FC<{ x: number; y: number; k?: number; arc?: number; o?: number }> = ({ x, y, k = 1, arc, o = 1 }) => k <= 0 || o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: 44, height: 44, transformOrigin: "50% 50%", transform: `translate(${x - 22}px,${y - 22}px) scale(${k})`, opacity: o, borderRadius: 12, background: "#fff", boxShadow: "0 0 0 1px rgba(40,34,28,.12), 0 5px 14px rgba(48,38,28,.18)", display: "grid", placeItems: "center" }}>
  <svg viewBox="40 40 432 432" width={26} height={26}><path d={SYMBOLE} fill="#f37433" fillRule="evenodd" /></svg>
  {arc !== undefined && <svg width={64} height={64} viewBox="-32 -32 64 64" style={{ position: "absolute", left: -10, top: -10, transform: `rotate(${arc * 360}deg)` }}><circle r={29} fill="none" stroke="rgba(243,116,51,.18)" strokeWidth={3} /><path d="M0-29A29 29 0 0 1 29 0" fill="none" stroke="#f37433" strokeWidth={3} strokeLinecap="round" /></svg>}</div>;
