import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Easing, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, CARTE, E, GEIST, melange, mix, policesPretes, useCharte } from "../../kit/theme";

/* Tout ce fichier compte en SECONDES depuis le début de la vidéo : les repères relevés sur la référence se recopient tels quels. */
export const useT = () => { const f = useCurrentFrame(); return f / useVideoConfig().fps; };
const borne = (x: number) => Math.min(1, Math.max(0, x));
/** Progression 0→1 entre deux instants. */
export const pr = (t: number, a: number, b: number, ease: (x: number) => number = E.arrivee) => ease(borne((t - a) / (b - a)));
export const lin = (x: number) => x;
/** Petit rebond : dépasse d'un rien et se pose. */
export const ressort = Easing.bezier(0.3, 1.45, 0.5, 1);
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
export const flouH = (px: number) => { const n = Math.min(NB, Math.round(Math.abs(px) / PAS)); return n > 0 ? `url(#fh${n})` : undefined; };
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
  return (<>{l.map((c, i) => {
    if (c === " ") return null;
    const e = anim(i, l.length, m.x[i] / m.w), o = e.o ?? 1; if (o <= 0.025) return null;
    return <span key={i} style={{ ...base, left: x0 + m.x[i] * taille, color: e.c ?? couleur, opacity: o, transform: e.x || e.y || (e.s ?? 1) !== 1 ? `translate(${(e.x ?? 0) * taille}px,${(e.y ?? 0) * taille}px) scale(${e.s ?? 1})` : undefined, filter: flou((e.flou ?? 0) * taille), ...style }}>{c}</span>;
  })}</>);
};
/** Les lettres montent, floues puis nettes, en vague. */
export const entre = (t: number, de: number, { cad = 0.02, d = 0.36, dy = 0.7, fl = 0.13 } = {}): Anim => (i) => { const u = pr(t, de + i * cad, de + i * cad + d); return { o: Math.min(1, u * 1.7), y: (1 - u) * dy, flou: (1 - u) * fl }; };
/** Les lettres partent vers le haut, en vague. */
export const sort = (t: number, a: number, { cad = 0.008, d = 0.2, dy = 0.75, fl = 0.16 } = {}): Anim => (i) => { const u = pr(t, a + i * cad, a + i * cad + d, E.sortie); return { o: 1 - u, y: -u * dy, flou: u * fl }; };
export const puis = (...l: Anim[]): Anim => (i, n, x) => l.map((f) => f(i, n, x)).reduce((a, b) => ({ o: (a.o ?? 1) * (b.o ?? 1), x: (a.x ?? 0) + (b.x ?? 0), y: (a.y ?? 0) + (b.y ?? 0), flou: (a.flou ?? 0) + (b.flou ?? 0), s: (a.s ?? 1) * (b.s ?? 1), c: b.c ?? a.c }));
/** Saisie au clavier : la lettre apparaît en rouge et se pose dans sa couleur. */
export const tape = (t: number, de: number, cad: number, accent: string, encre: string, pose = 0.22): Anim => (i) => { const a = de + i * cad; return { o: t < a ? 0 : Math.min(1, 0.45 + (t - a) / 0.05), c: melange(accent, encre, pr(t, a + 0.05, a + 0.05 + pose, lin)), flou: t < a + 0.05 ? 0.03 : 0 }; };

/* ---------- Décor ---------- */
/** Paysage : net 0, doux 1, fond de démonstration 2. Les deux flous sont des images déjà calculées (decor/flous.py). */
export const Decor: React.FC<{ nom: "film" | "matin"; flou?: number; trame?: number; dy?: number; dx?: number; zoom?: number; dyCiel?: number; origine?: string }> = ({ nom, flou: f = 0, trame = 0, dy = 0, dx = 0, zoom = 1, dyCiel, origine = "50% 50%" }) => {
  const st = (k: number, y = dy * k): React.CSSProperties => ({ position: "absolute", inset: "-9%", width: "118%", height: "118%", objectFit: "cover", transformOrigin: origine, transform: `translate(${dx * k}px,${y}px) scale(${1 + (zoom - 1) * (k === 1 ? 1 : 0.6)})` });
  const src = (s: string) => staticFile(`decor/${nom === "matin" && s.startsWith("ciel") ? "calme" : nom}-${s}.webp`), f1 = borne(f), f2 = borne(f - 1);
  return (<AbsoluteFill style={{ overflow: "hidden" }}>
    {f1 < 1 ? <>
      {trame < 1 ? <><Img src={src("ciel")} style={st(0.45, dyCiel ?? dy * 0.45)} /><Img src={src("sol")} style={st(1)} /></> : null}
      {trame > 0 ? <AbsoluteFill style={{ opacity: trame }}><Img src={src("ciel-trame")} style={st(0.45, dyCiel ?? dy * 0.45)} /><Img src={src("sol-trame")} style={st(1)} /></AbsoluteFill> : null}
    </> : null}
    {f1 > 0 && f2 < 1 ? <Img src={src("flou1")} style={{ ...st(1), opacity: f1 }} /> : null}
    {f2 > 0 ? <Img src={src("flou2")} style={{ ...st(1), opacity: f2 }} /> : null}
  </AbsoluteFill>);
};
export const Feuille: React.FC<{ o?: number }> = ({ o = 1 }) => (o > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,#f5f4f0,#f4f3ef 60%,#f3f2ee)", opacity: o }} /> : null);

/* ---------- Objets ---------- */
/** Pilule blanche dans un titre. */
export const ombrePilule = "0 6px 18px rgba(20,30,40,.16), 0 1px 3px rgba(20,30,40,.10)";
export const ombrePapier = "0 14px 40px rgba(60,54,44,.16), 0 3px 10px rgba(60,54,44,.08)";
/** Carte blanche dans son liseré de verre, comme toutes les cartes de démonstration. x,y,w,h = bord extérieur du liseré. */
export const Carte: React.FC<{ x: number; y: number; w: number; h: number; lis?: number; r?: number; verre?: number; /** opacité du blanc de la carte */ fond?: number; o?: number; flou?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, lis = 19, r = 20, verre = 1, fond = 1, o = 1, flou: fl = 0, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: o, filter: flou(fl), ...style }}>
    {verre > 0 ? <div style={{ position: "absolute", inset: 0, borderRadius: r + lis * 0.62, background: "rgba(255,255,255,.42)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.5), 0 20px 60px rgba(20,35,40,.10)", opacity: verre }} /> : null}
    <div style={{ position: "absolute", left: lis, top: lis, right: lis, bottom: lis, borderRadius: r, background: fond < 1 ? `rgba(255,255,255,${fond})` : "#fff", overflow: "hidden", boxShadow: `0 3px 12px rgba(20,35,40,${0.1 * fond})`, fontFamily: CARTE, color: "#1b1b1f" }}>{children}</div>
  </div>
);
/** Bulle d'explication : une forme vide d'abord, puis le titre, puis la seconde ligne. */
export const Bulle: React.FC<{ de: number; a?: number; x: number; y: number; w: number; h: number; titre: React.ReactNode; texte?: string[]; taille?: number; fleche?: number; /** petite pointe à gauche */ pointe?: boolean; dx?: number; dy?: number }> = ({ de, a = 1e9, x, y, w, h, titre, texte = [], taille = 27, fleche = 36, pointe = true, dx = 0, dy = 0 }) => {
  const t = useT(), c = useCharte(); if (t < de || t > a + 0.4) return null;
  const u = pr(t, de, de + 0.32), s = pr(t, a, a + 0.22, E.sortie), v = pr(t, de + 0.06, de + 0.24, lin), tt = pr(t, de + 0.14, de + 0.42), ligne = (k: number) => pr(t, de + 0.24 + k * 0.07, de + 0.54 + k * 0.07);
  return (<div style={{ position: "absolute", left: x + dx, top: y + dy, width: w, height: h, opacity: Math.min(1, u * 2) * (1 - s), transform: `translateX(${(1 - u) * 26}px) scale(${mix(0.94, 1, u)})`, transformOrigin: `0 ${fleche}px`, filter: flou((1 - u) * 5 + s * 9) }}>
    {pointe ? <svg width="14" height="26" style={{ position: "absolute", left: -10, top: fleche - 13, opacity: v }}><path d="M14 2 L3 12 Q1.500 13 3 14 L14 24 Z" fill="#fff" /></svg> : null}
    <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: `rgba(255,255,255,${mix(0.5, 1, v)})`, boxShadow: "0 14px 40px rgba(20,35,40,.16), 0 2px 6px rgba(20,35,40,.07)" }} />
    <div style={{ position: "absolute", left: 25, top: fleche - 6, width: 12, height: 12, borderRadius: 9, background: c.accent, boxShadow: `0 0 0 ${3.5 + 2 * Math.sin(t * 7)}px ${alpha(c.accent, 0.18)}`, opacity: v }} />
    <div style={{ position: "absolute", left: 49, top: fleche - taille * 0.7, fontFamily: GEIST, fontWeight: 500, fontSize: taille, lineHeight: `${taille * 1.4}px`, letterSpacing: "-0.035em", color: "#101012", whiteSpace: "nowrap", opacity: tt, transform: `translateY(${(1 - tt) * 9}px)`, filter: flou((1 - tt) * 4) }}>{titre}</div>
    {texte.map((l, k) => <div key={k} style={{ position: "absolute", left: 49, top: fleche + taille * 0.66 + k * taille * 0.98, fontFamily: GEIST, fontWeight: 400, fontSize: taille * 0.74, lineHeight: `${taille}px`, letterSpacing: "-0.02em", color: "#77777d", whiteSpace: "nowrap", opacity: ligne(k), transform: `translateY(${(1 - ligne(k)) * 8}px)` }}>{l}</div>)}
  </div>);
};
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

/* ---------- Le titre des plans de démonstration : la pilule reste, les mots changent autour d'elle ---------- */
export type Etape = { de: number; avant?: string; apres?: string; w: number; contenu: React.ReactNode; /** même contenu que l'étape d'avant : il ne bouge pas */ garde?: boolean; /** la ligne entière glisse d'un bloc, au lieu de lettre par lettre */ ligne?: boolean; /** bloc dessiné à la main, à gauche de la pilule */ bloc?: { w: number; rendu: (x0: number, de: number) => React.ReactNode } };
/** Titres des plans de démonstration : plus gras et plus serrés que les phrases sur le ciel. */ const GT = { graisse: 650, chasse: -0.053 };
export const TitrePilule: React.FC<{ etapes: Etape[]; fin?: number; y?: number; taille?: number; h?: number; cx?: number; couleur?: string; couper?: (x: number) => string; marge?: number }> = ({ etapes, fin = 1e9, y = 125, taille = 59, h = 76, cx = 960, couleur = "#fff", couper, marge = 0.24 }) => {
  const t = useT(), g = marge * taille;
  const geo = etapes.map((e) => { const wa = e.bloc ? e.bloc.w : e.avant ? mesure(e.avant, GT).w * taille : 0, wb = e.apres ? mesure(e.apres, GT).w * taille : 0, tot = wa + (wa ? g : 0) + e.w + (wb ? g : 0) + wb, x0 = cx - tot / 2; return { xa: x0, xp: x0 + (wa ? wa + g : 0), xb: x0 + tot - wb }; });
  const px = suit(t, etapes.flatMap((e, i) => (i ? [[e.de, geo[i - 1].xp, etapes[i - 1].w], [e.de + (e.ligne ? 0.24 : 0.34), geo[i].xp, e.w]] : [[e.de, geo[0].xp, e.w]])));
  const n0 = pr(t, etapes[0].de + 0.06, etapes[0].de + 0.4), s = pr(t, fin, fin + 0.2, E.sortie), ombre = couleur === "#fff" ? "0 3px 16px rgba(20,40,55,.22)" : undefined;
  return (<>
    {etapes.map((e, i) => { const suiv = etapes[i + 1]?.de ?? fin; if (t < e.de || t > suiv + 0.5) return null; const s1 = etapes[i + 1]?.ligne, bout = s1 ? { cad: 0, d: 0.15, dy: 0.62, fl: 0.06 } : { cad: 0.004, d: 0.15 }, debut = e.ligne ? { cad: 0, d: 0.22, dy: 0.5, fl: 0.05 } : { cad: 0.012, d: 0.3 }, retard = e.ligne ? 0.13 : 0.14, an = puis(entre(t, i ? e.de + retard : e.de, debut), sort(t, suiv - (s1 ? 0.01 : 0.03), bout)), nb = e.avant ? e.avant.length + 3 : 2, col = (x0: number, txt: string): Anim => (k, n, x) => ({ ...an(k, n, x), c: couper ? couper(x0 + mesure(txt, GT).x[k] * taille) : undefined });
      const an2: Anim = puis(entre(t, (i ? e.de + retard : e.de) + (e.ligne ? 0.05 : nb * 0.011), debut), sort(t, suiv - (s1 ? 0.03 : 0), bout));
      return (<React.Fragment key={i}>{e.bloc ? e.bloc.rendu(geo[i].xa, e.de) : null}{e.avant ? <Phrase txt={e.avant} x={geo[i].xa} y={y} taille={taille} {...GT} couleur={couleur} ombre={ombre} anim={col(geo[i].xa, e.avant)} /> : null}
        {e.apres ? <Phrase txt={e.apres} x={geo[i].xb} y={y} taille={taille} {...GT} couleur={couleur} ombre={ombre} anim={an2} /> : null}</React.Fragment>); })}
    {n0 > 0 && s < 1 ? <div style={{ position: "absolute", left: px[0], top: y - h / 2 - 1, width: px[1], height: h, borderRadius: h / 2, background: "#fff", boxShadow: ombrePilule, overflow: "hidden", opacity: Math.min(1, n0 * 1.8) * (1 - s), transform: `translateY(${(1 - n0) * 30}px) scale(${mix(0.7, 1, n0)})`, filter: flou((1 - n0) * 8 + s * 8) }}>
      {etapes.map((e, i) => { const s1 = etapes[i + 1], suiv = s1?.de ?? 1e9, u = e.garde ? 1 : pr(t, e.de + (e.ligne ? 0.1 : i ? 0.12 : 0.1), e.de + (e.ligne ? 0.34 : i ? 0.46 : 0.42)), v = s1?.garde ? (t >= suiv ? 1 : 0) : pr(t, suiv - (s1?.ligne ? 0.06 : 0.02), suiv + (s1?.ligne ? 0.1 : 0.16), E.sortie); if (t < e.de || v >= 1) return null;
        return <div key={i} style={{ position: "absolute", left: 0, top: 0, width: e.w, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.17, fontFamily: GEIST, fontWeight: 600, fontSize: taille * 0.68, letterSpacing: "-0.04em", color: "#101012", whiteSpace: "nowrap", transform: `translateY(${(1 - u) * h * 0.8 - v * h * 0.8}px)`, opacity: Math.min(1, u * 1.5) * (1 - v), filter: flou((1 - u) * 6 + v * 6) }}>{e.contenu}</div>; })}
    </div> : null}
  </>);
};
/** Reflet qui traverse un objet (à placer dans un parent en overflow hidden). */
export const Reflet: React.FC<{ de: number; d?: number; force?: number }> = ({ de, d = 0.5, force = 0.7 }) => { const u = pr(useT(), de, de + d, E.doux); return u > 0 && u < 1 ? <div style={{ position: "absolute", top: "-50%", bottom: "-50%", width: "26%", left: `${mix(-34, 116, u)}%`, transform: "rotate(16deg)", background: `linear-gradient(90deg,transparent,rgba(255,255,255,${force}),transparent)`, filter: "blur(5px)" }} /> : null; };
/** Contenu qui arrive en cascade : le k-ième bloc monte, flou puis net. */
export const Cascade: React.FC<{ de: number; k?: number; pas?: number; d?: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ de, k = 0, pas = 0.05, d = 0.4, dy = 16, children, style }) => { const u = pr(useT(), de + k * pas, de + k * pas + d); return <div style={{ opacity: Math.min(1, u * 1.4), transform: u < 1 ? `translateY(${(1 - u) * dy}px)` : undefined, filter: flou((1 - u) * 5), ...style }}>{children}</div>; };
export { alpha, borne, E, melange, mix };
