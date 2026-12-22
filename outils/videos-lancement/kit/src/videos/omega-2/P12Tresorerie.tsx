import React from "react";
import { E, melange, mix } from "../../kit/theme";
import { lin, q, useT } from "./outils";
import { Contenu, nb, T } from "./Carte";

/** 23,9 → 25,9 s. « La trésorerie suit. » : l'anneau des mouvements du relevé, celui de Lemaire sort du lot. */
const L: [string, number, string][] = [["Roux Conseil", 3860.4, "#3a7fd5"], ["Loyer du dépôt", -2300, "#e0633a"], ["Bertin & Cie", 1240, "#2dc07f"], ["Sté Électra", -1032.48, "#e8b020"], ["Lemaire SAS", 684, "#d9304a"], ["Carburant", -86.4, "#a3a3a3"]];
const TOT = L.reduce((s, l) => s + Math.abs(l[1]), 0), XC = 470, YC = 585, R = 121, r = 83;
const arc = (a: number, b: number) => { const P = (g: number, x: number) => `${XC + Math.sin(g) * x} ${YC - Math.cos(g) * x}`, big = b - a > Math.PI ? 1 : 0; return `M${P(a, R)} A${R} ${R} 0 ${big} 1 ${P(b, R)} L${P(b, r)} A${r} ${r} 0 ${big} 0 ${P(a, r)}Z`; };
export const P12Tresorerie: React.FC = () => {
  const t = useT(), tr = q(t, 23.94, 24.34, E.doux) * Math.PI * 2, h = q(t, 24.5, 24.7, E.doux), so = q(t, 24.5, 24.78); let g = 0;
  return (<Contenu de={23.88} a={25.86} x0={300} y0={302} w0={886}>
    <T x={351} y={363} s={41} g={600}>Relevé du matin</T>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}><circle cx={XC} cy={YC} r={(R + r) / 2} fill="none" stroke="#efeff2" strokeWidth={R - r} />{L.map(([n, v, c], i) => { const part = Math.max(0.03, Math.abs(v) / TOT) * 0.985, a = g, b = Math.min(g + part * Math.PI * 2, tr); g += part * Math.PI * 2; if (b <= a + 0.004) return null; const m = (a + g) / 2, d = i === 4 ? so * 15 : 0; return <path key={n} d={arc(a, b)} fill={i === 4 ? c : melange(c, "#ffffff", 0.16 * h)} stroke="#fff" strokeWidth="3.4" transform={`translate(${Math.sin(m) * d} ${-Math.cos(m) * d})`} />; })}</svg>
    <T x={XC} y={573} s={33} d="c" g={600}>{nb(54210 * q(t, 23.95, 24.36, (x) => 1 - (1 - x) ** 2.4))} €</T><T x={XC} y={607} s={24} d="c" c="#5c5c63">en banque</T>
    <div style={{ position: "absolute", left: 610, top: 642, width: 537, height: 48, borderRadius: 14, background: `rgba(247,202,212,${0.78 * h})` }} />
    {L.map(([n, v, c], i) => { const e = q(t, 23.98 + i * 0.06, 24.2 + i * 0.06), y = 442 + i * 56, f = i === 4; return <React.Fragment key={n}><div style={{ position: "absolute", left: 619, top: y - 10, width: 22, height: 20, borderRadius: 11, background: c, opacity: e * (f ? 1 : mix(1, 0.86, h)) }} /><T x={mix(672, 657, e)} y={y} s={30} g={f && h > 0.5 ? 500 : 430} c={melange("#3d3d44", f ? "#3a1a22" : "#66666e", h)} o={e}>{n}</T><T x={1134} y={y} s={29} d="d" g={600} c={f ? melange("#17171a", "#c8102f", h) : melange("#17171a", "#44444b", h)} o={e}>{v > 0 ? "+" : "−"} {nb(v, 2)} €</T></React.Fragment>; })}
  </Contenu>);
};
void lin;
