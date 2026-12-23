import React from "react";
import { arrive, borne, O, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";

/**
 * FILM 9, « IL ATTEND. » Une seule horloge, `t`, en images à 30 i/s depuis le début du film, et une seule prise : chaque objet devient le suivant.
 *
 * L'idée : tout s'enchaîne très vite (il lit, il retrouve, il compare), puis il s'arrête net devant un bouton. Deux secondes : seule l'heure change.
 * Le guide est le rond d'Omega : il travaille de ligne en ligne, s'arrête à côté du bouton, repart quand Adam a dit oui, et devient le logo.
 *
 * La musique bat à 120 : un temps = 15 images, une mesure = 60. Elle se coupe à la 4e mesure (240) et revient à la 9e (540), sur la première coche.
 */
export const F = {
  lit: 0, retrouve: 66, compare: 120, arrete: 226, coupe: 240, panne: 300, adam: 345, lire: 390, confirme: 462, reprend: 516, compta: 585, seuil: 660, dessous: 735, dessus: 795, journal: 855, vous: 945, logo: 1020, appel: 1112, fin: 1206,
};
/** Les valeurs qui se posent dans l'extrait, les lignes comparées, le clic d'Adam, les coches qui suivent. */
export const POSE = [22.5, 30, 37.5, 45], SURE = 54, EGAL = [135, 142.5, 150, 157.5, 168], RANGE = 176, CLIC = 492, COCHES = [540, 547.5, 555];
/** Les heures de l'attente : elles changent d'un coup, rien d'autre ne bouge. */
export const HEURES: [number, string][] = [[250, "9 h 12"], [270, "11 h 40"], [290, "14 h 05"]];

export const NOIR = "#111214", GRISE = "#8b8d91", PECHE = "#ffdcc6", FILET = "rgba(20,18,16,.1)";
/** Un mot en couleur dans la phrase : dans ce film, seulement une personne. */
export const Couleur: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: O }}>{children}</span>;

export type Mots = [React.ReactNode, number][];
export const Y_TITRE = 76, C_TITRE = 41;
/** La phrase, en haut : ses mots et leur image d'arrivée. Elle s'efface en cinq images et finit à `fin`, avant que la suivante arrive. */
export const Ligne: React.FC<{ mots: Mots; fin: number; y?: number; c?: number }> = ({ mots, fin, y = Y_TITRE, c = C_TITRE }) => {
  const t = useI(), s = borne((t - fin + 5) / 5); if (t < mots[0][1] - 1 || s >= 1) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.2, fontSize: c, ...TITRE, color: NOIR, opacity: 1 - s, transform: `translateY(${-14 * s * s}px)` }}>{mots.map(([m, d], k) => <M key={k} de={d} dy={c * 0.42}>{m}</M>)}</div>;
};
/** Le curseur d'Adam : une flèche orange et son prénom. Sa pointe est en (x, y). */
export const Adam: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${k})` }}>
    <svg viewBox="0 0 60 60" width={40} height={40} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 3px 5px rgba(60,25,5,.2))" }}><path d="M1,2.6 Q1,0.6 2.6,1.9 L41.6,37.6 Q43.6,39.7 40.7,39.9 L18.6,41.6 Q17,41.8 16,42.9 L3.4,54.9 Q1,56.8 1,53.6 Z" fill={O} stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></svg>
    <span style={{ position: "absolute", left: 25, top: 29, height: 25, padding: "0 9px", borderRadius: 7, background: O, color: "#fff", fontSize: 14, fontWeight: 550, letterSpacing: "-.01em", lineHeight: "25px", whiteSpace: "nowrap", boxShadow: "0 3px 8px rgba(60,25,5,.16)" }}>Adam</span>
  </div>
);
/** Le guide : le rond d'Omega. `ondes` = les instants où il respire. */
export const Guide: React.FC<{ x: number; y: number; r: number; ondes?: number[]; signe?: number }> = ({ x, y, r, ondes = [], signe = 1 }) => {
  const t = useI();
  return <><svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{ondes.map((d) => { const p = (t - d) / 16; return p <= 0 || p >= 1 ? null : <circle key={d} cx={x} cy={y} r={r * (1 + 0.85 * (1 - Math.pow(1 - p, 2.4)))} fill={O} opacity={0.3 * (1 - p)} />; })}</svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: 108, height: 108, transformOrigin: "0 0", transform: `translate(${x - r}px,${y - r}px) scale(${r / 54})` }}><Rond r={54} signe={`rgba(255,255,255,${signe})`} fond={O} /></div></>;
};
export type Cle5 = [number, number, number, number, number];
/** Le trajet du guide : départ, arrivée, x, y, rayon. Vitesse nulle aux deux bouts. */
export const trajet = (t: number, K: Cle5[]) => { let [, , x, y, r] = K[0]; for (const [de, a, X, Y, R] of K.slice(1)) { const p = borne((t - de) / (a - de)), q = p * p * p * (10 - 15 * p + 6 * p * p); x += (X - x) * q; y += (Y - y) * q; r += (R - r) * q; } return { x, y, r }; };
/** Un bloc de couleur derrière une valeur : il se déplie de gauche à droite. */
export const Valeur: React.FC<{ x: number; y: number; t: number; g?: number; droite?: boolean; p?: number; fond?: string; c?: string; children: React.ReactNode }> = ({ x, y, t: c, g = 550, droite, p = 0, fond = PECHE, c: encre = NOIR, children }) => (
  <span style={{ position: "absolute", left: x, top: y, transform: `translate(${droite ? "calc(-100% + 7px)" : "-7px"},-50%)`, padding: "0 7px", height: c * 1.62, lineHeight: `${c * 1.62}px`, fontSize: c, fontWeight: g, letterSpacing: "-.015em", whiteSpace: "nowrap", color: encre, fontVariantNumeric: "tabular-nums" }}>{p > 0 && <i style={{ position: "absolute", inset: 0, borderRadius: 6, background: fond, clipPath: `inset(0 ${(1 - p) * 100}% 0 0 round 6px)` }} />}<span style={{ position: "relative" }}>{children}</span></span>
);
export const leve = (t: number, de: number, duree = 6) => arrive(t, de, duree);
