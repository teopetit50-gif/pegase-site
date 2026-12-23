import React from "react";
import { borne, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";

/**
 * « DEMANDEZ. », deuxième version : la question, « Oui, je crois. » le jeudi, « Oui. » le lundi. Texte : decoupages/7-texte.md.
 * Une seule horloge, `t`, en images à 30 i/s depuis le début du film (useI la donne).
 * La vidéo suivie est très posée : une chose à la fois, beaucoup de vide. Les phrases se posent sur place, sans zoom, et rien ne bouge ensuite.
 */
export const J = { question: 0, lettres: 117, jeudi: 172, quelquun: 220, crois: 380, meme: 464, encore: 518, oui: 566, calcul: 640, ouvre: 730, loyers: 766, salaires: 864, reserve: 972, lundi: 1060, arrete: 1116, logo: 1176, appel: 1272, fin: 1366 };
export const ORANGE = "#ee7433", NOIR = "#111214";

/** Une phrase qui se pose mot à mot, reste immobile, puis s'efface sur place. `mots` : le mot, son instant, sa couleur. */
export const Phrase: React.FC<{ de: number; a: number; y?: number; t?: number; mots: [React.ReactNode, number, string?][]; c?: string; style?: React.CSSProperties }> = ({ de, a, y = 360, t: c = 64, mots, c: teinte = NOIR, style }) => {
  const t = useI(); if (t < de - 1 || t >= a) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.2, fontSize: c, ...TITRE, color: teinte, opacity: 1 - borne((t - a + 5) / 4), ...style }}>{mots.map(([m, d, k], i) => <M key={i} de={d} dy={c * 0.24} style={k ? { color: k } : undefined}>{m}</M>)}</div>;
};
/** Le jour et l'heure : toujours au même endroit, toujours petits. */
export const YH = 258;
export const Heure: React.FC<{ o?: number; children: React.ReactNode }> = ({ o = 1, children }) => o <= 0 ? null : <T x={640} y={YH} t={25} c={GRIS} a="c" g={450} e={-0.02} style={{ opacity: o }}>{children}</T>;

const L1 = "Peut-on payer les charges de novembre", L2 = "sans toucher à la réserve ?";
export const LETTRES = L1.length + L2.length;
/** La question d'Alice, telle qu'elle est écrite sur l'accueil. `n` : combien de lettres sont tapées. Les autres tiennent leur place, rien ne se décale. */
export const Question: React.FC<{ n: number; barre?: boolean; o?: number }> = ({ n, barre, o = 1 }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, opacity: o }}>{[L1, L2].map((l, k) => { const v = Math.max(0, Math.min(l.length, n - (k ? L1.length : 0))), ici = barre && (k ? n > L1.length : n <= L1.length); return (
  <div key={k} style={{ position: "absolute", left: 0, width: 1280, top: 302 + k * 78, textAlign: "center", fontSize: 63, ...TITRE, color: NOIR }}><span>{l.slice(0, v)}</span>{ici && <i style={{ position: "relative", display: "inline-block", width: 0, height: 1 }}><i style={{ position: "absolute", left: 5, bottom: -9, width: 4, height: 60, borderRadius: 2, background: ORANGE }} /></i>}<span style={{ opacity: 0 }}>{l.slice(v)}</span></div>); })}</div>;
