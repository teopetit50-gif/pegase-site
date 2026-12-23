import React from "react";
import { arrive, borne, Plan, useN } from "../extrait/base";

/** Le film se règle avec le numéro d'image de la référence (0 à 1560, 30 i/s). L'horloge de l'extrait a 258 images de retard. */
export const RETARD = 258;
export const useI = () => useN() + RETARD;
export const PlanI: React.FC<{ de: number; a: number; fond?: string; children: React.ReactNode }> = ({ de, a, ...r }) => <Plan de={de - RETARD} a={a - RETARD} {...r} />;

/** Un mot posé à l'image `de` de la référence. */
export const M: React.FC<{ de: number; dy?: number; duree?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ de, dy = 13, duree = 9, children, style }) => {
  const i = useI(), e = arrive(i, de, duree);
  return <span style={{ display: "inline-block", opacity: borne((i - de + 0.6) / 4.5), transform: `translateY(${(1 - e) * dy}px)`, ...style }}>{children}</span>;
};
/** Rectangle arrondi dont la taille change : tracé en vectoriel, donc sans saut d'un pixel. */
export const Forme: React.FC<{ x: number; y: number; l: number; h: number; r: number; fond: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, l, h, r, fond, style, children }) => (
  <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}<rect x={x - l / 2} y={y - h / 2} width={l} height={h} rx={Math.min(r, l / 2, h / 2)} fill={fond} /></svg>
);
/** Tout le plan s'éloigne ou s'approche autour du centre. */
export const Recul: React.FC<{ s: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ s, dx = 0, dy = 0, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "640px 360px", transform: `translate(${dx}px,${dy}px) scale(${s})` }}>{children}</div>;
/** Mélange de deux couleurs. */
export const mele = (a: string, b: string, k: number) => { const p = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * borne(k))).join(",")})`; };
