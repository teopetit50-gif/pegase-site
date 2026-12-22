import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, E, mix, p } from "../../kit/theme";

/** Tous les plans de cette vidéo se règlent en secondes absolues, comme le découpage. */
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
/** progression 0→1 entre deux instants (secondes) */
export const q = (t: number, a: number, b: number, e: (x: number) => number = E.arrivee) => p(t, a, b - a, e);
export const lin = (x: number) => x;
/** valeur par clés [instant, valeur], courbe douce entre chaque */
export const cles = (t: number, k: [number, number][], e: (x: number) => number = E.doux) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], q(t, k[i - 1][0], k[i][0], e));
  return k[k.length - 1][1];
};
/** courbe lisse (Catmull-Rom) pour les grandeurs mesurées en continu */
export const courbe = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  const n = k.length - 1; if (t >= k[n][0]) return k[n][1];
  const i = k.findIndex((_, j) => t < k[j + 1][0]), P = (j: number) => k[Math.min(n, Math.max(0, j))][1], u = (t - k[i][0]) / (k[i + 1][0] - k[i][0]);
  const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
  return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
};
export const entre = (t: number, a: number, b: number) => t >= a && t < b;

/** Flou de mouvement orienté : sx, sy en px. En dessous d'un demi-pixel, aucun filtre. */
export const Flou: React.FC<{ sx: number; sy: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ sx, sy, style, children }) => {
  const id = "f" + useId().replace(/[^a-zA-Z0-9]/g, ""), on = sx > 0.5 || sy > 0.5;
  return (<div style={{ ...style, filter: on ? `url(#${id})` : undefined }}>
    {on ? <svg width="0" height="0" style={{ position: "absolute" }}><filter id={id} x="-60%" y="-60%" width="220%" height="220%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`} /></filter></svg> : null}
    {children}
  </div>);
};

export type Pose = { x: number; y: number; s?: number; sx?: number; sy?: number; rx?: number; ry?: number; rz?: number; o?: number; flou?: number };
/** Un objet qui suit une trajectoire pose(t) : centre (x, y), et le flou de mouvement vient tout seul de sa vitesse. */
export const Mobile: React.FC<{ pose: (t: number) => Pose; w: number; h: number; k?: number; persp?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ pose, w, h, k = 0.34, persp, style, children }) => {
  const t = useT(), g = pose(t), a = pose(t - 1 / 120), b = pose(t + 1 / 120);
  const o = g.o ?? 1; if (o <= 0.002) return null;
  const ds = (b.s ?? 1) - (a.s ?? 1), bx = Math.abs(b.x - a.x) * k + Math.abs(ds) * w * 0.18 * k + (g.flou ?? 0), by = Math.abs(b.y - a.y) * k + Math.abs(ds) * h * 0.18 * k + (g.flou ?? 0);
  const r3 = g.rx || g.ry ? `perspective(${persp ?? 1600}px) rotateX(${g.rx ?? 0}deg) rotateY(${g.ry ?? 0}deg) ` : "";
  return (<Flou sx={bx < 0.7 ? 0 : bx} sy={by < 0.7 ? 0 : by} style={{ position: "absolute", left: g.x - w / 2, top: g.y - h / 2, width: w, height: h, opacity: o, transform: `${r3}rotate(${g.rz ?? 0}deg) scale(${(g.s ?? 1) * (g.sx ?? 1)},${(g.s ?? 1) * (g.sy ?? 1)})`, ...style }}>{children}</Flou>);
};

export const lisse = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

/** secondes → images en base 30, pour les pièces du kit */
export const im = (s: number) => s * 30;
export type Vue = { x: number; y: number; s: number };
/** Caméra par clés [instant, x, y, zoom, courbe] : le zoom s'interpole en proportion. */
export type CleVue = [number, number, number, number, ((x: number) => number)?];
export const vueA = (t: number, k: CleVue[]): Vue => {
  if (t <= k[0][0]) return { x: k[0][1], y: k[0][2], s: k[0][3] };
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i], u = q(t, a[0], b[0], b[4] ?? E.doux); return { x: mix(a[1], b[1], u), y: mix(a[2], b[2], u), s: Math.exp(mix(Math.log(a[3]), Math.log(b[3]), u)) }; }
  const d = k[k.length - 1]; return { x: d[1], y: d[2], s: d[3] };
};
/** Trajectoire sans à-coup : la vitesse ne casse jamais aux clés (Hermite, tangentes finies, sans dépassement). */
export const fluide = (t: number, k: [number, number][]) => {
  const n = k.length - 1; if (t <= k[0][0]) return k[0][1]; if (t >= k[n][0]) return k[n][1];
  let i = 0; while (t >= k[i + 1][0]) i++;
  const d = (j: number) => (k[j + 1][1] - k[j][1]) / (k[j + 1][0] - k[j][0]), m = (j: number) => { if (j === 0 || j === n) return 0; const a = d(j - 1), b = d(j); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * k[i + 1][1] + (u3 - u2) * h * m(i + 1);
};

/** Le curseur de cette vidéo. Le clic laisse un disque pâle LÀ OÙ il a eu lieu ; le curseur, lui, repart. Clés et clics en secondes. */
export const Souris: React.FC<{ cles: [number, number, number][]; clics?: number[]; a: number; main?: boolean; taille?: number }> = ({ cles: k, clics = [], a, main, taille = 54 }) => {
  const t = useT(), lieu = (s: number) => { if (s <= k[0][0]) return { x: k[0][1], y: k[0][2] }; for (let i = 1; i < k.length; i++) if (s < k[i][0]) { const u = q(s, k[i - 1][0], k[i][0], E.milieu); return { x: mix(k[i - 1][1], k[i][1], u), y: mix(k[i - 1][2], k[i][2], u) }; } const d = k[k.length - 1]; return { x: d[1], y: d[2] }; };
  const o = q(t, k[0][0], k[0][0] + 0.22) * (1 - q(t, a, a + 0.18, E.doux)), g = lieu(t), appui = clics.reduce((m, c) => Math.max(m, q(t, c - 0.09, c, E.jet) - q(t, c + 0.05, c + 0.2, E.jet)), 0);
  if (o <= 0) return null;
  return (<>
    {clics.map((c) => { const u = q(t, c, c + 0.5), l = lieu(c), r = mix(14, 74, u); return t > c && u < 1 ? <div key={c} style={{ position: "absolute", left: l.x - r, top: l.y - r, width: 2 * r, height: 2 * r, borderRadius: 999, background: alpha("#dc1230", 0.2 * (1 - q(t, c + 0.08, c + 0.5, E.doux))) }} /> : null; })}
    <svg viewBox="0 0 24 24" style={{ position: "absolute", left: g.x - 4, top: g.y - 3, width: taille, height: taille, opacity: o, transform: `scale(${1 - 0.16 * appui})`, transformOrigin: "15% 12%", filter: "drop-shadow(0 5px 7px rgba(0,0,0,.26))" }}>
      {main ? <path d="M8.2 21.4c-1.6-1.9-3.5-4.8-4.5-6.6-.7-1.3.9-2.6 2.1-1.6l1.9 1.7V4.6c0-2.1 3-2.1 3 0v5.3c.2-1.4 2.7-1.4 2.8.2.4-1.2 2.6-1 2.7.6.6-1 2.6-.7 2.6 1v4.1c0 2.3-.8 4-1.7 5.6z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" /> : <path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />}
    </svg>
  </>);
};
