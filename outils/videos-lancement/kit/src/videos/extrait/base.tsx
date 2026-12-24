import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SYMBOLE } from "../../kit/symbole";
import { GEIST, MONO } from "../../kit/theme";
export { piste } from "./lisse";
export type { Cles } from "./lisse";

/**
 * EXTRAIT CALQUÉ SUR SPARK (8,6 s à 21,2 s). Repère de dessin : 1280 × 720, celui de la référence, agrandi 1,5 fois.
 * Une seule horloge : `n`, le numéro d'image de la référence à 30 i/s, continu. Aucun flou de mouvement :
 * la référence n'en a pas, chaque image y est nette. La douceur vient des trajectoires (lisse.ts) et du calage des lettres (CALE).
 */
export const DEBUT = -8;
export const FIN = 396;
export const O = "#f77332", ENCRE = "#0d0e10", GRIS = "#7f8184", TRAIT = "#e9ebea", CREME = "#fffdf8";
/** Image de départ de l'horloge : l'extrait commence à -8, le film entier à -258. */
export const Depart = createContext(DEBUT);
export const useN = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return (f / fps) * 30 + useContext(Depart); };
/** Rotation invisible (0,02°) : sans elle, le navigateur cale chaque ligne de texte sur un pixel entier et les mouvements lents avancent par sauts. À rendre en --scale=2, puis réduire. */
const CALE = "rotate(0.02deg)";

export const borne = (x: number) => Math.min(1, Math.max(0, x));
/** Arrivée : départ vif, fin longue. */
export const arrive = (n: number, de: number, duree: number) => 1 - Math.pow(1 - borne((n - de) / duree), 3.2);

/** Un film tout en clair (Teo, 23/12 : « j'aime pas les fonds noirs, garde blanc ») : les plans noirs de l'exemple passent sur blanc, et leurs lumières brunes deviennent pêche. */
export const Clair = React.createContext(false);
export const useClair = () => React.useContext(Clair);
/** Recul de tout un film (REGLES § 0, « Pas trop près ») : 0.78 = chaque plan rétréci autour du centre de l'image, sans être coupé. 1 : rien ne change. */
export const Loin = createContext(1);
export const Plan: React.FC<{ de: number; a: number; fond?: string; children: React.ReactNode }> = ({ de, a, fond: f = "#fff", children }) => {
  const n = useN(), z = useContext(Loin), clair = useClair(), fond = clair && (f === "#000" || f === "#fff") ? undefined : f; if (n < de || n >= a) return null;
  return <AbsoluteFill style={{ background: fond, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `${z === 1 ? "" : `translate(${960 * (1 - z)}px,${540 * (1 - z)}px) `}scale(${1.5 * z}) ${CALE}`, transformOrigin: "0 0", fontFamily: GEIST, color: ENCRE, textRendering: "geometricPrecision" }}>{children}</div></AbsoluteFill>;
};

/** Texte placé par son bord (ou son centre) et son milieu vertical. `m` : police à chasse fixe (montants des tableaux, numéros de pièce). */
export const T: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; a?: "g" | "c" | "d"; e?: number; m?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, t, g = 400, c = ENCRE, a = "g", e = 0, m, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : a === "c" ? "-50%" : "-100%"},calc(-50% + ${(t * 0.07).toFixed(2)}px))`, fontSize: t, fontWeight: g, color: c, letterSpacing: `${e}em`, whiteSpace: "nowrap", lineHeight: 1.25, fontFamily: m ? MONO : undefined, ...style }}>{children}</div>
);

/** Un mot qui arrive par le bas de sa ligne, puis ne bouge plus. */
export const Mot: React.FC<{ de: number; dy?: number; duree?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ de, dy = 13, duree = 9, children, style }) => {
  const n = useN(), e = arrive(n, de, duree);
  return <span style={{ display: "inline-block", opacity: borne((n - de + 0.6) / 4.5), transform: `translateY(${(1 - e) * dy}px)`, ...style }}>{children}</span>;
};
/** Lettres frappées une à une. */
export const Frappe: React.FC<{ texte: string; de: number; pas: number; style?: React.CSSProperties }> = ({ texte, de, pas, style }) => {
  const n = useN();
  return <span style={{ display: "inline-block", whiteSpace: "nowrap", ...style }}>{[...texte].map((l, i) => { const e = arrive(n, de + i * pas, 6); return <span key={i} style={{ display: "inline-block", opacity: borne((n - de - i * pas + 0.6) / 1.3), transform: `translateX(${(1 - e) * 9}px)` }}>{l}</span>; })}</span>;
};

/** Le signe d'Omega dans son rond. */
export const Rond: React.FC<{ r: number; signe: string; fond?: string; style?: React.CSSProperties }> = ({ r, signe, fond = "#f37433", style }) => (
  <span style={{ width: 2 * r, height: 2 * r, borderRadius: "50%", background: fond, display: "grid", placeItems: "center", flex: "none", ...style }}>
    <svg viewBox="40 40 432 432" width={r * 1.16} height={r * 1.16} style={{ display: "block", overflow: "visible" }}><path d={SYMBOLE} fill={signe} fillRule="evenodd" /></svg></span>
);
/** Le curseur : sa pointe est en (x, y). */
export const Curseur: React.FC<{ x: number; y: number; a?: number; k?: number }> = ({ x, y, a = 0, k = 1 }) => (
  <svg viewBox="0 0 60 60" width={80} height={80} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transformOrigin: "0 0", transform: `translate(${x}px,${y}px) rotate(${a}deg) scale(${k})`, filter: "drop-shadow(0 5px 7px rgba(10,20,25,.22))" }}><path d="M1,2.6 Q1,0.6 2.6,1.9 L41.6,37.6 Q43.6,39.7 40.7,39.9 L18.6,41.6 Q17,41.8 16,42.9 L3.4,54.9 Q1,56.8 1,53.6 Z" fill="#1d2023" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg>
);
