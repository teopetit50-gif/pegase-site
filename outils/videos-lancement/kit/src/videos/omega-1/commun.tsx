import React, { useEffect, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, E, GEIST, melange, mix, policesPretes, useCharte } from "../../kit/theme";

/* Tout ce fichier compte en SECONDES depuis le début de la vidéo : les repères relevés sur la référence se recopient tels quels. */
export const useT = () => { const f = useCurrentFrame(); return f / useVideoConfig().fps; };
const borne = (x: number) => Math.min(1, Math.max(0, x));
/** Progression 0→1 entre deux instants. */
export const pr = (t: number, a: number, b: number, ease: (x: number) => number = E.arrivee) => ease(borne((t - a) / (b - a)));
export const lin = (x: number) => x;
/** Trajectoire relevée : [[instant, v1, v2…], …], reliée par une courbe lisse qui ne dépasse jamais les points (PCHIP). */
export const suit = (t: number, k: number[][]): number[] => {
  if (t <= k[0][0]) return k[0].slice(1);
  const z = k[k.length - 1]; if (t >= z[0]) return z.slice(1);
  const i = k.findIndex((c, n) => t >= c[0] && t < k[n + 1][0]), h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h;
  return k[i].slice(1).map((_, c) => {
    const y = (n: number) => k[n][c + 1], pente = (n: number) => (y(n + 1) - y(n)) / (k[n + 1][0] - k[n][0]);
    const tg = (n: number) => { if (n === 0 || n === k.length - 1) return 0; const a = pente(n - 1), b = pente(n); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
    const u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * y(i) + (u3 - 2 * u2 + u) * h * tg(i) + (-2 * u3 + 3 * u2) * y(i + 1) + (u3 - u2) * h * tg(i + 1);
  });
};
/** Vitesse (px par image à 30 i/s) d'une trajectoire : sert au flou de mouvement. */
export const vitesse = (t: number, k: number[][]) => { const a = suit(t - 1 / 60, k), b = suit(t + 1 / 60, k); return a.map((v, i) => b[i] - v); };

/** N'affiche ses enfants que sur une plage. */
export const Entre: React.FC<{ de: number; a: number; children: React.ReactNode }> = ({ de, a, children }) => { const t = useT(); return t >= de && t < a ? <>{children}</> : null; };

/* ---------- Flou de mouvement orienté ---------- */
const PAS = 0.75, NB = 48;
export const Filtres: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}><defs>{Array.from({ length: NB }, (_, i) => (i + 1) * PAS).map((s, i) => (<React.Fragment key={i}>
    <filter id={`fv${i + 1}`} x="-20%" y="-150%" width="140%" height="400%"><feGaussianBlur stdDeviation={`0 ${s}`} /></filter>
    <filter id={`fh${i + 1}`} x="-150%" y="-20%" width="400%" height="140%"><feGaussianBlur stdDeviation={`${s} 0`} /></filter></React.Fragment>))}</defs></svg>
);
export const flouV = (px: number) => { const n = Math.min(NB, Math.round(Math.abs(px) / PAS)); return n > 0 ? `url(#fv${n})` : undefined; };
export const flou = (px: number) => (px > 0.3 ? `blur(${px.toFixed(2)}px)` : undefined);

/* ---------- Texte posé lettre par lettre, avec le vrai crénage ---------- */
export const AttendPolices: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ok, set] = useState(false), [h] = useState(() => delayRender("polices"));
  useEffect(() => { policesPretes.then(() => { set(true); continueRender(h); }); }, [h]);
  return ok ? <>{children}</> : null;
};
export type Style = { police?: string; graisse?: number; chasse?: number };
const cache = new Map<string, { x: number[]; w: number }>(); let ctx: CanvasRenderingContext2D | null = null;
export const mesure = (txt: string, { police = GEIST, graisse = 600, chasse = -0.045 }: Style = {}) => {
  const cle = `${police}|${graisse}|${chasse}|${txt}`, deja = cache.get(cle); if (deja) return deja;
  ctx ??= document.createElement("canvas").getContext("2d")!; ctx.font = `${graisse} 1000px ${police}`; (ctx as unknown as { letterSpacing: string }).letterSpacing = `${chasse * 1000}px`; ctx.fontKerning = "normal";
  const l = [...txt], x = l.map((c, i) => (ctx!.measureText(l.slice(0, i + 1).join("")).width - ctx!.measureText(c).width) / 1000), m = { x, w: ctx.measureText(txt).width / 1000 - chasse };
  cache.set(cle, m); return m;
};
/** État d'une lettre, en cadratins pour les déplacements. */
export type Etat = { o?: number; x?: number; y?: number; flou?: number; s?: number; c?: string };
export type Anim = (i: number, n: number, x: number) => Etat;
export const Phrase: React.FC<{ txt: string; x: number; y: number; taille: number; couleur?: string; anim?: Anim; ancre?: "g" | "c" | "d"; ombre?: string; style?: React.CSSProperties } & Style> = ({ txt, x, y, taille, couleur = "#fff", anim, ancre = "g", ombre, police = GEIST, graisse = 600, chasse = -0.045, style }) => {
  const m = mesure(txt, { police, graisse, chasse }), x0 = ancre === "g" ? x : ancre === "c" ? x - (m.w * taille) / 2 : x - m.w * taille, l = [...txt];
  const base: React.CSSProperties = { position: "absolute", top: y - taille * 0.7, height: taille * 1.4, lineHeight: `${taille * 1.4}px`, fontFamily: police, fontWeight: graisse, fontSize: taille, whiteSpace: "pre", textShadow: ombre, fontVariantLigatures: "none" };
  if (!anim) return <div style={{ ...base, left: x0, color: couleur, letterSpacing: `${chasse}em`, ...style }}>{txt}</div>;
  // l'ombre est peinte sous toutes les lettres : sinon chaque lettre grise sa voisine
  return (<>{(ombre ? [true, false] : [false]).map((dessous) => l.map((c, i) => {
    if (c === " ") return null;
    const e = anim(i, l.length, m.x[i] / m.w), o = e.o ?? 1; if (o <= 0.025) return null;
    return <span key={`${dessous}${i}`} style={{ ...base, textShadow: dessous ? ombre : undefined, left: x0 + m.x[i] * taille, color: dessous ? "transparent" : e.c ?? couleur, opacity: o, transform: e.x || e.y || (e.s ?? 1) !== 1 ? `translate(${(e.x ?? 0) * taille}px,${(e.y ?? 0) * taille}px) scale(${e.s ?? 1})` : undefined, filter: flou((e.flou ?? 0) * taille), ...style }}>{c}</span>;
  }))}</>);
};
/** Les lettres montent, floues puis nettes, en vague. */
export const entre = (t: number, de: number, { cad = 0.02, d = 0.36, dy = 0.7, fl = 0.13 } = {}): Anim => (i) => { const u = pr(t, de + i * cad, de + i * cad + d); return { o: Math.min(1, u * 1.7), y: (1 - u) * dy, flou: (1 - u) * fl }; };
/** Les lettres partent vers le haut, en vague. */
export const sort = (t: number, a: number, { cad = 0.008, d = 0.2, dy = 0.75, fl = 0.16 } = {}): Anim => (i) => { const u = pr(t, a + i * cad, a + i * cad + d, E.sortie); return { o: 1 - u, y: -u * dy, flou: u * fl }; };
export const puis = (...l: Anim[]): Anim => (i, n, x) => l.map((f) => f(i, n, x)).reduce((a, b) => ({ o: (a.o ?? 1) * (b.o ?? 1), x: (a.x ?? 0) + (b.x ?? 0), y: (a.y ?? 0) + (b.y ?? 0), flou: (a.flou ?? 0) + (b.flou ?? 0), s: (a.s ?? 1) * (b.s ?? 1), c: b.c ?? a.c }));


/* ---------- Objets ---------- */
/** Curseur noir bordé de blanc. `cles` : [[instant, x, y], …] = pointe du curseur. */
export const Pointeur: React.FC<{ cles: number[][]; de?: number; a?: number; clics?: number[]; taille?: number; tailles?: number[][]; /** cercle rose qui reste posé sous la pointe, de … à … */ tenus?: number[][]; anneau?: string; rAnneau?: number }> = ({ cles, de = cles[0][0], a = 1e9, clics = [], tenus = [], taille: taille0 = 50, tailles, anneau, rAnneau = 46 }) => {
  const t = useT(), taille = tailles ? suit(t, tailles)[0] : taille0, c = useCharte().clic, [x, y] = suit(t, cles), v = vitesse(t, cles), o = pr(t, de, de + 0.12, lin) * (1 - pr(t, a, a + 0.15, lin)), col = anneau ?? c; if (o <= 0) return null;
  const appui = [...clics, ...tenus.map((k) => k[0])].reduce((m, k) => Math.max(m, t < k ? pr(t, k - 0.1, k, lin) : 1 - pr(t, k, k + 0.22)), 0), vit = Math.hypot(v[0], v[1]);
  return (<>
    {tenus.map(([k, q]) => { const u = pr(t, k, k + 0.3), w = pr(t, q - 0.14, q, lin), b = 0.5 + 0.5 * Math.sin((t - k) * 6.5); return u > 0 && w < 1 ? <div key={k} style={{ position: "absolute", left: x - rAnneau, top: y - rAnneau, width: 2 * rAnneau, height: 2 * rAnneau, borderRadius: 999, transform: `scale(${mix(0.35, 1.05 + 0.05 * b, u)})`, background: alpha(col, 0.1), border: `2px solid ${alpha(col, 0.55)}`, boxShadow: `0 0 0 ${9 + 4 * b}px ${alpha(col, 0.1)}`, opacity: Math.min(1, u * 1.5) * (1 - w), boxSizing: "border-box" }} /> : null; })}
    {clics.map((k) => { const u = pr(t, k, k + 0.42); return u > 0 && u < 1 ? <div key={k} style={{ position: "absolute", left: x - rAnneau, top: y - rAnneau, width: 2 * rAnneau, height: 2 * rAnneau, borderRadius: 999, transform: `scale(${mix(0.35, 1.1, u)})`, background: anneau ? "rgba(255,255,255,.12)" : alpha(col, 0.13), border: `2px solid ${anneau ?? alpha(col, 0.75)}`, boxShadow: anneau ? undefined : `0 0 0 14px ${alpha(col, 0.06)}`, opacity: 1 - u * u }} /> : null; })}
    <svg viewBox="0 0 24 24" style={{ position: "absolute", left: x - taille * 0.18, top: y - taille * 0.12, width: taille, height: taille, opacity: o, overflow: "visible", transform: `scale(${1 - 0.14 * appui})`, transformOrigin: "18% 12%", filter: `${vit > 9 ? `blur(${Math.min(5, vit * 0.09)}px) ` : ""}drop-shadow(0 4px 5px rgba(0,0,0,.25))` }}>
      <path d="M4.300 2.700 L4.300 18.900 L8 15.400 L10.700 21.300 L13.900 19.900 L11.300 14.100 L16.600 13.700 Z" fill="#0b0b0c" stroke="#fff" strokeWidth="1.45" strokeLinejoin="round" /></svg></>);
};
/** Chiffres à rouleaux : la valeur monte, chaque chiffre roule, le flou suit la vitesse. Largeur calée sur la police. */
export const Roule: React.FC<{ v: (t: number) => number; n: number; taille: number; couleur?: string; rapide?: string; pas?: number; zeros?: boolean } & Style> = ({ v, n, taille, couleur = "#101012", rapide, pas, zeros, police = GEIST, graisse = 600 }) => {
  const t = useT(), a = Math.max(0, v(t)), b = Math.max(0, v(t - 1 / 30)), H = taille * 1.16, W = taille * (pas ?? mesure("0", { police, graisse, chasse: 0 }).w), pos = (x: number, k: number) => { const u = x / 10 ** k, e = Math.floor(u + 1e-6), fr = u - e, s = k === 0 ? 0.55 : 1 - 0.5 / 10 ** Math.min(k, 1); return e + (fr > s ? ((fr - s) / (1 - s)) ** 2 * (3 - (2 * (fr - s)) / (1 - s)) : 0); };
  const lead = zeros ? n : Math.max(1, String(Math.floor(a + 1e-6)).length);
  return (<span style={{ display: "inline-flex", fontFamily: police, fontWeight: graisse, fontSize: taille, lineHeight: `${H}px`, height: H, letterSpacing: 0, fontVariantNumeric: "tabular-nums" }}>{Array.from({ length: n }, (_, j) => n - 1 - j).map((k) => {
    if (k >= lead) return null; const y = pos(a, k), dv = Math.abs((a - b) / 10 ** k), chaud = borne(dv * 1.6);
    return (<span key={k} style={{ position: "relative", width: W, height: H, overflow: "hidden", color: rapide ? melange(couleur, rapide, chaud) : couleur, maskImage: "linear-gradient(180deg,transparent 2%,#000 16%,#000 84%,transparent 98%)" }}>
      <span style={{ position: "absolute", left: 0, width: "100%", top: 0, transform: `translateY(${-(y % 10) * H}px)`, filter: flouV(Math.min(taille * 0.16, dv * taille * 0.22)) }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <span key={i} style={{ display: "block", height: H, textAlign: "center" }}>{d}</span>)}</span></span>);
  })}</span>);
};

export { alpha, borne, E, melange, mix };
