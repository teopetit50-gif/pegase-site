import React from "react";
import { SYMBOLE } from "../../kit/symbole";
import boites from "../../../public/ecrans/garder-v/boites.json";
import { TITRE } from "../extrait/Extrait";
import { arrive, borne } from "../extrait/base";
import { useI } from "../film/pieces";
import { glisse } from "../travail/base";

/**
 * FILM 2 EN HAUTEUR (1080 × 1920). Même histoire, mêmes phrases, mêmes instants que `garder/` ; seules la place et la taille des choses changent.
 * La scène fait 720 × 1280, agrandie 1,5 fois. La phrase est à y = 224, l'objet va de 286 à 1036, les marges sont de 48.
 */
export const F = { ans: 0, coeur: 66, remplace: 132, gardez: 186, cote: 250, arrive: 298, recopie: 364, lit: 448, compare: 529, attend: 607, confirme: 667, dedans: 739, personne: 841, demain: 901, quatorze: 979, quinze: 1033, logo: 1082, appel: 1172, fin: 1250 };

/** La scène, et son milieu. */
export const LA = 720, HA = 1280, MX = LA / 2;
/** Le logiciel d'Alice, en points : redessiné en hauteur, six colonnes au lieu de sept. */
export const L0 = 400, H0 = 460;
export type V = { x: number; y: number; s: number };
/** Une place dans un cadre : `l` et `h`, ce qu'on voit du logiciel, en points. Un gros plan garde le cadre et grossit ce qu'il y a dedans. */
export type VC = V & { l: number; h: number };
const X0 = 48, Y0 = 286, S = 624 / L0;
/** Les places du logiciel : seul et entier ; gros plan du menu (coupé entre deux colonnes et entre deux lignes) ; plus petit ; en haut, Omega dessous (coupé après la quatrième ligne) ; gros plan de la ligne, jusqu'au bas du tableau. */
export const PLEIN: VC = { x: X0, y: Y0, s: S, l: L0, h: H0 }, MENU: VC = { x: X0, y: Y0, s: 624 / 276, l: 276, h: 297 }, MINI: VC = { x: 100, y: 330, s: 1.3, l: L0, h: H0 }, COTE: VC = { x: X0, y: Y0, s: S, l: L0, h: 195 }, LIGNE: VC = { x: X0, y: Y0, s: S, l: L0, h: 352 };
/** Les places de la fenêtre d'Omega (452 points de large) : sous le logiciel, sous la facture, puis seule. */
export const SO = 624 / 452, OA: V = { x: X0, y: 612, s: SO }, COLONNE = { l: 452, h: 254 }, OB: V = { x: X0, y: 590, s: SO }, OC: V = { x: X0, y: Y0, s: SO };
/** Un regard dans la fenêtre d'Omega : le cadre (x, y), ce qu'on y voit (l × h points, à partir de la hauteur `c`). */
export type Regard = VC & { c: number };
export const ENTIERE: Regard = { ...OC, l: 452, h: 504.5, c: 0 }, PRES: Regard = { x: X0, y: Y0, s: 624 / 346, l: 346, h: 335.5, c: 101 };
export type Boite = { x: number; y: number; l: number; h: number };
export const B = (n: string) => (boites as Record<string, Boite>)[n];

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
export const Dit: React.FC<{ de: number; a: number; mots: [string, number, 1?][]; t?: number; y?: number }> = ({ de, a, mots, t: c = 44, y = 224 }) => {
  const t = useI(); if (t < de || t >= a) return null; const s = borne((t - a + 4) / 4);
  return <div style={{ position: "absolute", left: 0, width: LA, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: c, ...TITRE, letterSpacing: "-.045em" }}>
    {mots.map(([m, d, o], k) => <span key={k} style={{ display: "inline-block", overflow: "hidden", padding: ".14em .06em .2em", margin: "0 .07em" }}><span style={{ display: "inline-block", color: o ? OR : N, transform: `translateY(${((1 - arrive(t, de + d, 8)) * 1.35 - s * s * 1.35) * c}px)` }}>{m}</span></span>)}</div>;
};

/** Le guide : le petit carré d'Omega. `arc` : l'arc qui tourne pendant l'attente, en tours. */
export const Guide: React.FC<{ x: number; y: number; k?: number; arc?: number; o?: number }> = ({ x, y, k = 1, arc, o = 1 }) => k <= 0 || o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: 44, height: 44, transformOrigin: "50% 50%", transform: `translate(${x - 22}px,${y - 22}px) scale(${k})`, opacity: o, borderRadius: 12, background: "#fff", boxShadow: "0 0 0 1px rgba(40,34,28,.12), 0 5px 14px rgba(48,38,28,.18)", display: "grid", placeItems: "center" }}>
  <svg viewBox="40 40 432 432" width={26} height={26}><path d={SYMBOLE} fill="#f37433" fillRule="evenodd" /></svg>
  {arc !== undefined && <svg width={64} height={64} viewBox="-32 -32 64 64" style={{ position: "absolute", left: -10, top: -10, transform: `rotate(${arc * 360}deg)` }}><circle r={29} fill="none" stroke="rgba(243,116,51,.18)" strokeWidth={3} /><path d="M0-29A29 29 0 0 1 29 0" fill="none" stroke="#f37433" strokeWidth={3} strokeLinecap="round" /></svg>}</div>;
