import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, E, INTER, melange, mix, p } from "../../kit/theme";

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

/** Un mot tapé : il arrive flou et fantôme devant le bloc curseur, prend le rouge, puis la couleur du texte. */
export type Mot = { t: string; de: number } | { el: React.ReactNode; de: number };
type FrappeProps = { lignes: Mot[][]; taille: number; couleur?: string; chaud?: string; police?: string; graisse?: number; chasse?: number; interligne?: number; aligne?: "left" | "center"; bloc?: string; finBloc?: number; pas?: number; polices?: (string | undefined)[]; decale?: number[]; style?: React.CSSProperties };
export const Frappe: React.FC<FrappeProps> = ({ lignes, taille, couleur = "#ffffff", chaud = "#e2202f", police = INTER, graisse = 600, chasse = -0.045, interligne = 1.27, aligne = "center", bloc, finBloc = 1e9, pas = 0.016, polices = [], decale = [], style }) => {
  const t = useT(), B = bloc ?? couleur;
  const mots = lignes.flat(), premier = mots[0].de; if (t < premier - 0.12) return null;
  // la dernière lettre posée porte le bloc curseur
  let der = -1, derL = 0; mots.forEach((m, i) => { if (t >= m.de) { der = i; derL = "t" in m ? Math.min(m.t.length - 1, Math.floor((t - m.de) / pas)) : 0; } });
  const dm = der >= 0 ? mots[der] : null, fini = dm ? t - dm.de - ("t" in dm ? dm.t.length * pas : 0) : 0, clig = fini > 0.32 && Math.floor((fini - 0.32) / 0.26) % 2 === 1 ? 0.0 : fini > 0.2 ? 0.92 : 1, voirBloc = t < finBloc;
  let n = -1;
  return (<div style={{ fontFamily: police, fontSize: taille, fontWeight: graisse, letterSpacing: `${chasse}em`, lineHeight: interligne, textAlign: aligne, whiteSpace: "pre", ...style }}>
    {lignes.map((l, i) => (<div key={i} style={polices[i] ? { fontFamily: polices[i], fontWeight: 400, fontSize: "0.94em", letterSpacing: "-.05em", marginTop: decale[i] } : undefined}>
      {l.map((m, j) => { n++; const moi = n === der && voirBloc, esp = j < l.length - 1 ? " " : "";
        const Bl = <span style={{ position: "absolute", left: "100%", top: "50%", width: taille * 0.5, height: taille * 1.06, marginTop: -taille * 0.51, marginLeft: taille * 0.08, background: B, opacity: clig }} />;
        if ("el" in m) return <span key={j} style={{ position: "relative", display: "inline-block", verticalAlign: "middle" }}>{m.el}{moi ? Bl : null}<span>{esp}</span></span>;
        return (<span key={j} style={{ position: "relative", display: "inline-block" }}>{[...m.t].map((ch, k) => {
          const d = m.de + k * pas, v = q(t, d, d + 0.07, lin), c = q(t, d + 0.05, d + 0.42, E.doux), fant = 0.34 * q(t, m.de - 0.1, m.de - 0.02, lin) * (1 - v), fl = (1 - q(t, d, d + 0.16)) * taille * 0.09;
          return <span key={k} style={{ position: "relative", display: "inline-block" }}><span style={{ display: "inline-block", opacity: Math.max(v, fant), color: melange(chaud, couleur, c), filter: fl > 0.5 ? `blur(${fl}px)` : undefined }}>{ch}</span>{moi && k === derL ? Bl : null}</span>; })}<span>{esp}</span></span>);
      })}
    </div>))}
  </div>);
};

/** Titre des écrans : chaque lettre passe du flou au net, sur place, en vague. */
export const Titre: React.FC<{ morceaux: (string | { t: string; c?: string } | { el: React.ReactNode })[]; de: number; a?: number; taille?: number; couleur?: string; y?: number; pas?: number; x?: number; largeur?: number; style?: React.CSSProperties }> = ({ morceaux, de, a, taille = 64, couleur = C.encre, y = 122, x = 960, pas = 0.0075, style }) => {
  const t = useT(); let n = 0; if (t < de || (a !== undefined && t > a + 0.62)) return null;
  const part = (k: number) => a === undefined ? 0 : q(t, a + k * 0.005, a + k * 0.005 + 0.14, E.doux);
  return (<div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", fontFamily: INTER, fontWeight: 600, fontSize: taille, letterSpacing: "-.045em", lineHeight: 1.2, whiteSpace: "pre", color: couleur, ...style }}>
    {morceaux.map((m, i) => {
      if (typeof m !== "string" && "el" in m) { const d = de + n * pas, z = part(n); n += 4; const v = q(t, d, d + 0.3) * (1 - z), fl = (1 - v) * 14; return <span key={i} style={{ display: "inline-flex", opacity: Math.min(1, v * 1.4), transform: `scale(${mix(0.84, 1, v)})`, filter: fl > 0.5 ? `blur(${fl}px)` : undefined }}>{m.el}</span>; }
      const s = typeof m === "string" ? m : m.t, c = typeof m === "string" ? couleur : m.c ?? couleur;
      return <span key={i}>{[...s].map((ch, k) => { const d = de + n * pas, z = part(n); n++; const v = q(t, d, d + 0.2, E.doux) * (1 - z), fl = (1 - v) * 12; return <span key={k} style={{ display: "inline-block", color: c, opacity: v, transform: `translateY(${(1 - v) * (z > 0 ? -7 : 6)}px)`, filter: fl > 0.5 ? `blur(${fl}px)` : undefined }}>{ch}</span>; })}</span>;
    })}
  </div>);
};
export const lisse = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
