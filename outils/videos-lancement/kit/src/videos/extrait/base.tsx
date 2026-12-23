import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SYMBOLE } from "../../kit/symbole";
import { GEIST } from "../../kit/theme";

/**
 * EXTRAIT CALQUÉ SUR SPARK (8,6 s à 21,2 s). Repère de dessin : 1280 × 720, celui de la référence, agrandi 1,5 fois.
 * Une seule horloge : `n`, le numéro d'image de la référence à 30 i/s, continu (le flou de mouvement se fait en sous-images).
 */
export const DEBUT = -8;
export const FIN = 396;
export const O = "#f77332", ENCRE = "#0d0e10", GRIS = "#7f8184", TRAIT = "#e9ebea", CREME = "#fffdf8";
/** Flou de mouvement : on rend une liste d'instants (outils/flou.py la calcule), moyennés ensuite image par image. */
export const Instants = createContext<number[] | null>(null);
export const useN = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(), l = useContext(Instants); return (l ? l[f] / 2 : (f / fps) * 30) + DEBUT; };

export type Cles = [number, number][];
/** Courbe lisse et sans dépassement par des positions relevées (Hermite monotone). Constante hors des bornes : une fois posé, plus rien ne bouge. */
export const piste = (n: number, K: Cles): number => {
  if (n <= K[0][0]) return K[0][1];
  const d = K.length - 1; if (n >= K[d][0]) return K[d][1];
  let i = 0; while (n > K[i + 1][0]) i++;
  const pente = (k: number) => (K[k + 1][1] - K[k][1]) / (K[k + 1][0] - K[k][0]);
  const m = (k: number) => { if (k === 0) return pente(0); if (k === d) return 0; const a = pente(k - 1), b = pente(k); if (a * b <= 0) return 0; const h0 = K[k][0] - K[k - 1][0], h1 = K[k + 1][0] - K[k][0], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / a + w2 / b); };
  const h = K[i + 1][0] - K[i][0], t = (n - K[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * K[i][1] + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * K[i + 1][1] + (t3 - t2) * h * m(i + 1);
};
export const borne = (x: number) => Math.min(1, Math.max(0, x));
/** Arrivée : départ vif, fin longue. */
export const arrive = (n: number, de: number, duree: number) => 1 - Math.pow(1 - borne((n - de) / duree), 3.2);

export const Plan: React.FC<{ de: number; a: number; fond?: string; children: React.ReactNode }> = ({ de, a, fond = "#fff", children }) => {
  const n = useN(); if (n < de || n >= a) return null;
  return <AbsoluteFill style={{ background: fond, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: GEIST, color: ENCRE, textRendering: "geometricPrecision" }}>{children}</div></AbsoluteFill>;
};

/** Texte placé par son bord (ou son centre) et son milieu vertical. */
export const T: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; a?: "g" | "c" | "d"; e?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, t, g = 400, c = ENCRE, a = "g", e = -0.012, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : a === "c" ? "-50%" : "-100%"},calc(-50% + ${(t * 0.07).toFixed(2)}px))`, fontSize: t, fontWeight: g, color: c, letterSpacing: `${e}em`, whiteSpace: "nowrap", lineHeight: 1.25, fontVariantNumeric: "tabular-nums", ...style }}>{children}</div>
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
    <svg viewBox="40 40 432 432" width={r * 1.16} height={r * 1.16} style={{ display: "block" }}><path d={SYMBOLE} fill={signe} fillRule="evenodd" /></svg></span>
);
