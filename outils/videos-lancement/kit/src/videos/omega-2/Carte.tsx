import React from "react";
import { alpha, CARTE, E, INTER, mix } from "../../kit/theme";
import { cles, Flou, lin, q, useT } from "./outils";

/** La carte blanche de la démonstration : un seul objet de 19,4 à 31,8 s, qui change de forme entre deux sujets. [instant, x0, x1, y0, y1, rayon] */
type R = [number, number, number, number, number, number];
const FORMES: R[] = [
  [19.36, 1264, 1556, 454, 665, 12], [19.6, 497, 1202, 285, 791, 34], [19.72, 372, 1172, 258, 832, 38], [19.98, 333, 1159, 247, 841, 38], [21.8, 333, 1159, 247, 841, 38],
  [21.9, 372, 1194, 234, 877, 38], [22.12, 470, 1278, 207, 943, 38], [23.8, 470, 1278, 207, 943, 38], [23.91, 361, 1224, 257, 853, 38], [24.12, 300, 1186, 302, 784, 38], [25.8, 300, 1186, 302, 784, 38],
  [25.92, 566, 1200, 238, 846, 38], [26.08, 734, 1212, 204, 886, 38], [27.86, 734, 1212, 204, 886, 38], [28.04, 651, 1176, 188, 998, 32], [28.22, 651, 1176, 188, 1000, 32], [28.42, 651, 1176, 188, 1041, 32], [29.54, 651, 1176, 188, 1041, 32],
  [29.7, 668, 1212, 300, 868, 44], [29.82, 742, 1178, 479, 601, 61], [30.1, 690, 1230, 463, 617, 77], [30.8, 652, 1268, 454, 626, 86], [31.42, 648, 1272, 453, 627, 87],
];
const brut = (t: number): R => {
  if (t <= FORMES[0][0]) return FORMES[0]; const n = FORMES.length - 1; if (t >= FORMES[n][0]) return FORMES[n];
  const i = FORMES.findIndex((f) => t < f[0]), a = FORMES[i - 1], b = FORMES[i], u = (t - a[0]) / (b[0] - a[0]); return a.map((v, k) => mix(v, b[k], k === 0 ? u : u)) as R;
};
/** les clés sont suivies puis lissées : ni angle ni à-coup au passage d'une clé */
export const forme = (t: number) => { let s = [0, 0, 0, 0, 0]; const P = [1, 3, 6, 8, 6, 3, 1], S = 28; P.forEach((p, i) => { const r = brut(t + (i - 3) * 0.018); s = s.map((v, k) => v + (r[k + 1] * p) / S); }); return { x: s[0], y: s[2], w: s[1] - s[0], h: s[3] - s[2], r: s[4] }; };
export const vitesse = (t: number) => { const a = forme(t - 1 / 120), b = forme(t + 1 / 120); return { vx: Math.abs(b.x + b.w / 2 - a.x - a.w / 2) + Math.abs(b.w - a.w) * 0.3, vy: Math.abs(b.y + b.h / 2 - a.y - a.h / 2) + Math.abs(b.h - a.h) * 0.3 }; };

export const Coque: React.FC<{ x: number; y: number; w: number; h: number; r?: number; bord?: number; filet?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, r = 38, bord = 15, filet = 1, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, background: "linear-gradient(180deg,rgba(255,255,255,.90),rgba(250,251,251,.78))", boxShadow: "0 34px 80px rgba(46,58,52,.17), 0 8px 24px rgba(46,58,52,.09), inset 0 0 0 1px rgba(255,255,255,.75)", ...style }}>
    <div style={{ position: "absolute", inset: bord, borderRadius: Math.max(4, r - bord), background: "#fff", boxShadow: filet > 0 ? `0 0 0 1.4px rgba(214,218,222,${0.75 * filet})` : undefined, overflow: "hidden" }} />
    {children}
  </div>);

/** Un contenu écrit en coordonnées d'écran pour la forme posée (x0,y0,w0) ; il suit la carte pendant le changement. */
export const Contenu: React.FC<{ de: number; a: number; x0: number; y0: number; w0: number; children: React.ReactNode; bord?: number }> = ({ de, a, x0, y0, w0, children, bord = 12 }) => {
  const t = useT(), o = q(t, de, de + 0.13, lin) * (1 - q(t, a, a + 0.12, lin)); if (o <= 0) return null;
  const f = forme(t), v = vitesse(t), s = f.w / w0;
  return (<div style={{ position: "absolute", left: f.x + bord, top: f.y + bord, width: f.w - 2 * bord, height: f.h - 2 * bord, overflow: "hidden", borderRadius: f.r - bord, opacity: o }}>
    <Flou sx={Math.min(16, v.vx * 0.46)} sy={Math.min(12, v.vy * 0.4)} style={{ position: "absolute", left: -bord, top: -bord, width: w0, height: 1000 }}><div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: `scale(${s < 1 ? s : mix(1, s, 0.5)})` }}><div style={{ position: "absolute", left: -x0, top: -y0, width: 1920, height: 1080, fontFamily: CARTE, color: "#17171a", letterSpacing: "-.005em" }}>{children}</div></div></Flou>
  </div>);
};
export const T: React.FC<{ x: number; y: number; s: number; c?: string; g?: number; f?: string; d?: "g" | "d" | "c"; o?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, s, c = "#17171a", g = 500, f = CARTE, d = "g", o = 1, style, children }) => <div style={{ position: "absolute", left: x, top: y, transform: `translate(${d === "g" ? 0 : d === "d" ? -100 : -50}%,-50%)`, fontFamily: f, fontSize: s, fontWeight: g, color: c, whiteSpace: "pre", lineHeight: 1.1, opacity: o, ...style }}>{children}</div>;
/** nombre à la française */
export const nb = (n: number, dec = 0) => { const [e, d] = Math.abs(n).toFixed(dec).split("."); return e.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); };

/** Bulle à droite de la carte : elle se pose floue, le texte se précise en vague, le nombre arrive en volant. */
export const Bulle2: React.FC<{ x: number; y: number; w: number; de: number; a: number; mots: { t: string; rouge?: boolean | [number, number] }[]; vol?: { t: string; x: number; y: number; de: number } }> = ({ x, y, w, de, a, mots, vol }) => {
  const t = useT(), e = q(t, de, de + 0.34), s = q(t, a, a + 0.24, E.doux); if (t < de || s >= 1) return null;
  const arr = vol ? vol.de + 0.32 : 0; let n = 0;
  return (<>
    <div style={{ position: "absolute", left: x, top: y - 34, width: w, height: 68, opacity: Math.min(1, e * 1.15) * (1 - s), transform: `translateX(${(1 - e) * 34}px)`, filter: e < 0.94 || s > 0.02 ? `blur(${(1 - e) * 9 + s * 12}px)` : undefined, borderRadius: 19, background: "#fff", boxShadow: "0 18px 44px rgba(34,46,42,.15), 0 3px 9px rgba(34,46,42,.07)" }}>
      <div style={{ position: "absolute", left: -7, top: 25, width: 18, height: 18, background: "#fff", transform: "rotate(45deg)", borderRadius: 4 }} />
      <div style={{ position: "absolute", left: 25, top: 29, width: 10, height: 10, borderRadius: 9, background: "#e0122f", boxShadow: `0 0 0 ${4 + 2.4 * Math.sin(t * 7)}px ${alpha("#e0122f", 0.16)}` }} />
      <div style={{ position: "absolute", left: 47, top: 0, lineHeight: "67px", fontFamily: INTER, fontWeight: 600, fontSize: 28, letterSpacing: "-.045em", color: "#141417", whiteSpace: "pre" }}>{mots.map((m, i) => {
        const r = Array.isArray(m.rouge) ? q(t, m.rouge[0], m.rouge[0] + 0.14, lin) * (1 - q(t, m.rouge[1], m.rouge[1] + 0.16, lin)) : m.rouge ? 1 : 0, cache = vol && i === 0;
        return <span key={i} style={{ color: `rgb(${mix(20, 200, r)},${mix(20, 16, r)},${mix(23, 52, r)})`, opacity: cache ? (t >= arr ? 1 : 0) : 1 }}>{[...m.t].map((ch, k) => { const d = de + 0.02 + n++ * 0.007, v = cache ? 1 : q(t, d, d + 0.2, E.doux); return <span key={k} style={{ display: "inline-block", opacity: v, filter: v < 0.95 ? `blur(${(1 - v) * 9}px)` : undefined }}>{ch}</span>; })}</span>; })}</div>
    </div>
    {vol && t >= vol.de && t < arr ? (() => { const u = q(t, vol.de, arr, E.recul), du = q(t + 1 / 60, vol.de, arr, E.recul) - q(t - 1 / 60, vol.de, arr, E.recul), X = mix(vol.x, x + 47, u), Yv = mix(vol.y, y, u) + Math.sin(Math.PI * u) * 46; return <Flou sx={Math.min(3.6, du * 16)} sy={0} style={{ position: "absolute", left: X, top: Yv - 20, fontFamily: INTER, fontWeight: 600, fontSize: 28, lineHeight: "40px", letterSpacing: "-.045em", color: "#cc1235", whiteSpace: "pre", opacity: q(t, vol.de, vol.de + 0.07, lin) }}>{vol.t}</Flou>; })() : null}
  </>);
};
void cles;
