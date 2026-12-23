import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { arrive, borne, Cles, Depart } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Cle } from "../film/produit";
import { M, PlanI, Recul, RETARD, useI } from "../film/pieces";
import { piste } from "../film/suit";

/**
 * « LE LOGICIEL QUI FAIT LE TRAVAIL ». Une seule horloge, `t`, en images à 30 i/s depuis le début du film (useI la donne).
 * RÈGLE DU REPOS : un écran arrive, se pose, et ne bouge plus d'un pixel jusqu'à son départ. Seul bouge ce que le logiciel fait.
 */
export const F = {
  payez: 0, faites: 58, retapez: 121, societes: 205, trois: 291, lui: 409, voici: 468, devis: 549, rien: 823, matin: 879, groupe: 1052, sien: 1213, votre: 1259, logo: 1309, appel: 1403, fin: 1473,
};
/** L'instant réel, même à l'intérieur d'un plan dont on a étiré l'horloge. */
export const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return (f / fps) * 30; };
/** Rejoue un plan déjà réglé avec une autre horloge : `i` = l'image de ce plan à l'instant `t`. */
export const Horloge: React.FC<{ i: (t: number) => number; children: React.ReactNode }> = ({ i, children }) => { const t = useT(); return <Depart.Provider value={i(t) - t - RETARD}>{children}</Depart.Provider>; };

const ENTRE: Cles = [[0, 1], [1, 0.74], [2, 0.55], [3, 0.425], [4, 0.325], [5, 0.255], [6, 0.2], [7, 0.158], [8, 0.125], [10, 0.078], [12, 0.047], [15, 0.018], [18, 0.004], [20, 0], [26, 0]];
const MONTE: Cles = [[-4, 0], [0, 0], [3, -0.5], [4, -1.3], [5, -2.3], [6, -3.5], [7, -4.9], [8, -6.8], [9, -9.3], [10, -12.2], [11, -16.1], [12, -21.2], [13, -28.2], [14, -37.8], [15, -52.7], [16, -77.4], [17, -116]];
const VIENT: Cles = [[0, 205], [1, 154], [2, 115.6], [3, 88.6], [4, 69.5], [5, 55.5], [6, 45], [7, 36.8], [8, 30.3], [9, 25], [10, 20.5], [12, 13.7], [14, 8.8], [16, 5], [18, 2.2], [20, 0.6], [22, 0], [28, 0]];
const FUIT: Cles = [[-4, 1], [0, 1], [2, 0.997], [4, 0.99], [6, 0.976], [7, 0.963], [8, 0.942], [9, 0.908], [10, 0.86]];
const GLISSE: Cles = [[-4, 0], [0, 0], [2, 0.014], [4, 0.037], [5, 0.055], [6, 0.08], [7, 0.118], [8, 0.176], [9, 0.29], [10, 0.486], [11, 0.615], [12, 0.717], [13, 0.796], [14, 0.857], [15, 0.903], [16, 0.938], [17, 0.963], [18, 0.98], [19, 0.991], [20, 0.997], [21, 1], [26, 1]];
/** Un plan qui s'approche : 1 au départ, 0 une fois posé (20 images). */
export const entre = (t: number, de: number) => piste(t - de, ENTRE);
/** Départ vers le haut, en accélérant : finit à l'image `fin`. */
export const monte = (t: number, fin: number) => piste(t - fin + 17, MONTE);
/** Arrivée par le bas : 205 px au départ, 0 une fois posé (22 images). */
export const vient = (t: number, de: number) => piste(t - de, VIENT);
/** Départ en reculant : finit à l'image `fin`. */
export const fuit = (t: number, fin: number) => piste(t - fin + 10, FUIT);
/** Passage d'un repos à un autre : 0 puis 1, le cœur du trajet en cinq images. */
export const glisse = (t: number, de: number) => piste(t - de, GLISSE);

export type Vue = { s: number; x: number; y: number };
/** La caméra va d'une vue à l'autre autour d'un point fixe. */
export const voyage = (p: number, a: Vue, b: Vue): Vue => { const s = a.s * Math.pow(b.s / a.s, p), q = Math.abs(b.s - a.s) < 1e-6 ? p : (s - a.s) / (b.s - a.s); return { s, x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q }; };

/** Une phrase seule au centre : elle s'approche, se pose, ne bouge plus, puis part. */
export const Dit: React.FC<{ de: number; a: number; mots: [string, number][]; cle: string; q: number; t?: number; noir?: boolean; part?: "monte" | "recule"; vientBas?: boolean }> = ({ de, a, mots, cle, q, t: c = 66, noir, part = "monte", vientBas }) => {
  const t = useI(), s = (vientBas ? 1 : 1 + 0.42 * entre(t, de)) * (part === "recule" ? fuit(t, a) : 1), y = (part === "monte" ? monte(t, a) : 0) + (vientBas ? vient(t, de) * 0.6 : 0);
  return <PlanI de={de} a={a} fond={noir ? "#000" : "#fff"}><Recul s={s} dy={y}><div style={{ position: "absolute", left: 0, width: 1280, top: 360 - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.27, fontSize: c, ...TITRE, fontWeight: noir ? 600 : 500, color: noir ? "#f1f2f3" : "#111214" }}>
    <span style={{ display: "flex", gap: c * 0.2 }}>{mots.map(([m, d]) => <M key={m} de={d} dy={c * 0.42}>{m}</M>)}</span>{cle && <Cle de={q} t={c}>{cle}</Cle>}</div></Recul></PlanI>;
};
/** Une phrase qui remplace la précédente, sur deux lignes : la première noire, la seconde orange. */
export const Deux: React.FC<{ de: number; a: number; x: number; y: number; t: number; un: string; deux: string; retard?: number }> = ({ de, a, x, y, t: c, un, deux, retard = 4 }) => {
  const t = useI(); if (t < de - 1 || t > a + 6) return null; const s = borne((t - a) / 5), o = 1 - s;
  return <div style={{ position: "absolute", left: x, top: y, fontSize: c, ...TITRE, lineHeight: 1.12, color: "#111214", opacity: o, transform: `translateY(${-c * 0.42 * s * s}px)` }}><div style={{ display: "flex", gap: ".2em" }}>{un.split(" ").map((m, k) => <M key={k} de={de + k * 1.6} dy={c * 0.4}>{m}</M>)}</div><div style={{ display: "flex", gap: ".2em", color: "#ef7f42" }}>{deux.split(" ").map((m, k) => <M key={k} de={de + retard + k * 1.8} dy={c * 0.4}>{m}</M>)}</div></div>;
};
/** Le curseur : il va d'un repos à l'autre, à vitesse nulle aux deux bouts. */
export const main = (t: number, K: [number, number, number, number][]) => { let x = K[0][2], y = K[0][3]; for (let k = 1; k < K.length; k++) { const [de, a, X, Y] = K[k], p = borne((t - de) / (a - de)), q = p * p * p * (10 - 15 * p + 6 * p * p); x += (X - x) * q; y += (Y - y) * q; } return { x, y }; };
/** Un clic : le bouton s'enfonce puis revient. */
export const clic = (t: number, de: number) => arrive(t, de, 2) - arrive(t, de + 2.6, 4);
