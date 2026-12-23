import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";
import { E, melange, mix, p, useF } from "../../kit/theme";
import { BLEU, RELIEF } from "./Cartes";
import { abs, N, Nu, titre, Tuile } from "./Pieces";

/**
 * LES PASSAGES DU FILM 10, mesurés image par image sur la référence 3 (60 i/s) et sur tables, ramp, northline (30 i/s). Tout est en base 30.
 * La référence n'a qu'une coupe franche. Son geste, partout ailleurs : la même carte change de taille pendant que son contenu se relaie,
 * le titre s'efface de gauche à droite et le suivant se découvre dans le même sens. Le détail, plan par plan : decoupages/10.md.
 */
export const lin = (t: number) => t;
/** Un zoom continu : presque rien, très vite, puis il freine trois fois plus longtemps. Aucun instant arrêté, donc aucune coupe à cacher. */
export const elan = E.recul;
export const serie = (d: number[]) => d.map((_, i) => d.slice(0, i).reduce((a, b) => a + b, 0));

/** Sort sur place : s'écarte, se floute, pâlit. 4 images (référence, 2,50 à 2,63 s). */
export const Part: React.FC<{ a: number; d?: number; s?: number; children: React.ReactNode }> = ({ a, d = 4.5, s = 1.07, children }) => { const q = p(useF(), a, d, lin); return q >= 1 ? null : <AbsoluteFill style={q > 0 ? { opacity: 1 - q, filter: `blur(${12 * q}px)`, transform: `scale(${mix(1, s, q)})` } : undefined}>{children}</AbsoluteFill>; };
/** Arrive net : flou puis au point, sur place. */
export const Vient: React.FC<{ de: number; d?: number; flou?: number; children: React.ReactNode }> = ({ de, d = 5, flou = 14, children }) => { const q = p(useF(), de, d, E.jet); return q <= 0 ? null : <AbsoluteFill style={q < 1 ? { opacity: Math.min(1, q * 1.5), filter: `blur(${flou * (1 - q)}px)` } : undefined}>{children}</AbsoluteFill>; };

/** Le titre au-dessus d'une carte : découvert de gauche à droite en 6 images, effacé dans le même sens en 5 (référence, 15,30 et 21,75 s). */
export const Balaye: React.FC<{ de: number; a?: number; children: React.ReactNode }> = ({ de, a = 1e9, children }) => {
  const f = useF(); if (f < de || f >= a + 5) return null;
  const v = f < a ? mix(20, 96, p(f, de, 6, lin)) : mix(20, 96, p(f, a, 5, lin)), m = f >= a ? `linear-gradient(90deg,transparent ${v - 11}%,#000 ${v}%)` : v < 96 ? `linear-gradient(90deg,#000 ${v - 11}%,transparent ${v}%)` : undefined;
  return <AbsoluteFill data-titre style={{ maskImage: m, WebkitMaskImage: m }}>{children}</AbsoluteFill>;
};

/**
 * La phrase sur un paysage : un mot toutes les `cad` images, flou puis net, d'abord dans la teinte, puis dans sa couleur ; un bloc de saisie suit le dernier mot.
 * La mise en page est celle de l'image fixe : rien ne se recale. Une ligne = des morceaux ; une chaîne se découpe en mots, le reste compte pour un mot.
 */
export type Morceau = string | { mot: string; c: string } | React.ReactElement;
const texteDe = (m: Morceau) => (typeof m === "string" ? m : "mot" in m ? m.mot : null);
export const Dites: React.FC<{ lignes: Morceau[][]; de: number; cad?: number; y: number; t: number; pas?: number; c: string; teinte?: string; bloc?: boolean; blocReste?: boolean; ombre?: string; style?: React.CSSProperties }> = ({ lignes, de, cad = 4.5, y, t, pas = 1.12, c, teinte = N.vif, bloc = true, blocReste, ombre, style }) => {
  const f = useF(), total = lignes.flat().reduce<number>((n, m) => n + (texteDe(m)?.split(" ").length ?? 1), 0), vu = Math.min(total, Math.floor((f - de - 1.2) / cad) + 1), fini = f >= de + total * cad;
  let n = 0;
  const curseur = <span style={{ position: "absolute", left: "calc(100% + .09em)", top: "0.07em", width: "0.42em", height: "0.94em", background: c }} />;
  const un = (m: React.ReactNode, k: string, fin = c) => { const i = n++, d = de + i * cad, q = p(f, d, 4, lin), v = p(f, d + 3, 6, lin); return <span key={k} style={{ position: "relative", display: "inline-block", opacity: f < d ? 0 : 1 }}><span style={{ display: "inline-block", opacity: q, filter: q < 1 ? `blur(${7 * (1 - q)}px)` : undefined, color: typeof m === "string" ? melange(teinte, fin, v) : undefined }}>{m}</span>{bloc && i === vu - 1 && !(blocReste && fini) && f < de + total * cad + 10 ? curseur : null}</span>; };
  return (<div style={{ ...titre, position: "absolute", left: 0, right: 0, top: y, fontSize: t, textAlign: "center", ...style }}>{lignes.map((l, j) => <div key={j} style={{ height: t * pas, display: "flex", alignItems: "center", justifyContent: "center", textShadow: ombre }}>
    {l.map((m, k) => { const s = texteDe(m); return s === null ? un(m as React.ReactElement, `${j}-${k}`) : <span key={k} style={{ whiteSpace: "pre" }}>{s.split(" ").map((w, i) => <React.Fragment key={i}>{i ? " " : ""}{un(w, `${j}-${k}-${i}`, typeof m === "string" ? c : (m as { c: string }).c)}</React.Fragment>)}</span>; })}
    {blocReste && j === lignes.length - 1 ? <span style={{ width: "0.42em", height: "0.94em", marginLeft: "0.09em", background: c, opacity: fini && (f - de - total * cad) % 16 < 10 ? 1 : 0 }} /> : null}</div>)}</div>);
};

/** `o` : son ombre au repos. */
export type Cadre = { x: number; y: number; w: number; h: number; r: number; bleu?: boolean; o?: string };
/**
 * LA MÊME CARTE CHANGE DE TAILLE. `t` : avancement déjà courbé. L'ancien contenu part pendant que la carte bouge ; le nouveau commence avant qu'il ait fini, et il est là quand
 * elle freine (référence, 19,43 à 19,73 s ; REGLES.md, § 4.3). Un seul cadre à l'écran : les contenus se dessinent sans le leur (`Nu`).
 * `ca`, `cb` : le contenu de A ou de B reste entier, au centre ; sinon il est accroché en haut et la carte se déroule.
 */
export const Relais: React.FC<{ a: Cadre; b: Cadre; t: number; A?: React.ReactNode; B?: React.ReactNode; ca?: boolean; cb?: boolean }> = ({ a, b, t, A, B, ca, cb }) => {
  if (t <= 0) return <>{A}</>; if (t >= 1) return <>{B}</>;
  const m = (k: "x" | "y" | "w" | "h" | "r") => mix(a[k], b[k], t), w = m("w"), h = m("h"), r = m("r"), bl = mix(a.bleu ? 1 : 0, b.bleu ? 1 : 0, t), oA = Math.max(0, 1 - (t / 0.66) ** 1.7), oB = Math.min(1, Math.max(0, (t - 0.22) / 0.5)) ** 0.8;
  const dans = (c: Cadre, o: number, X: React.ReactNode, milieu?: boolean) => { if (o <= 0 || !X) return null; const s = milieu ? Math.min(w / c.w, h / c.h) : w / c.w;
    return <div style={{ ...abs((w - c.w * s) / 2, milieu ? (h - c.h * s) / 2 : 0, c.w, c.h), overflow: "hidden", transformOrigin: "0 0", transform: `scale(${s})`, opacity: o, filter: o < 1 ? `blur(${10 * (1 - o)}px)` : undefined }}><div style={{ position: "absolute", left: -c.x, top: -c.y, width: 1920, height: 1080 }}>{X}</div></div>; };
  return <Nu.Provider value={true}><div style={{ ...abs(m("x"), m("y"), w, h) }}>{[[a, 1 - t], [b, t]].map(([c, o], i) => <AbsoluteFill key={i} style={{ borderRadius: r, boxShadow: (c as Cadre).o ?? RELIEF, opacity: o as number }} />)}
    <AbsoluteFill style={{ borderRadius: r, overflow: "hidden", background: "#fff" }}>{bl > 0 ? <AbsoluteFill style={{ background: BLEU, opacity: bl }} /> : null}{dans(a, oA, A, ca)}{dans(b, oB, B, cb)}</AbsoluteFill></div></Nu.Provider>;
};

/** LA MARÉE BLANCHE : elle entre par la droite, large et sans bord, et recouvre tout en 13 images (référence, 9,27 à 9,73 s). */
export const Maree: React.FC<{ a: number; d?: number; c?: string }> = ({ a, d = 13, c = "252,252,254" }) => { const f = useF(); if (f < a) return null; const x = mix(136, -46, p(f, a, d, (t) => t ** 1.5)); return <AbsoluteFill style={{ background: `linear-gradient(97deg,rgba(${c},0) ${x - 6}%,rgba(${c},.55) ${x + 12}%,rgba(${c},.93) ${x + 28}%,rgb(${c}) ${x + 44}%)` }} />; };

/* ───────── DE LA NUIT AU MATIN (plans 13 et 14) ───────── */
/**
 * Référence 3, 12,02 à 13,95 s. La tuile tombe en 37 images (hauteur = u^1,45) et s'arrête net, sans rebond. À l'impact, trois ellipses de points
 * partent d'elle : demi-largeur 180 + 150 t − 4 t², hauteur 0,23 fois la largeur, une toutes les 2,2 images. Le paysage s'éclaire de la 4e à la 17e image.
 * Chez elle tout le paysage s'éclaire à la fois. Chez nous le jour suit les points : bleu nuit et vert mélangés à moitié donneraient un gris.
 */
export const PAS = 14.16, X0 = 11.28, Y0 = 7.12;
export const chute = (u: number) => Math.max(0, Math.min(1, u)) ** 1.45;
export const onde = (t: number) => (t <= 0 ? 0 : 180 + 150 * t - 4 * t * t);
export const Ondes: React.FC<{ t: number; cx?: number; cy?: number; c?: string }> = ({ t, cx = 960, cy = 540, c = "#cfe0ff" }) => {
  const d = useMemo(() => { const o: React.ReactNode[] = []; if (t <= 0 || t > 16) return o; const R = [0, 2.2, 4.4].map((k) => onde(t - k));
    for (let j = 0; j < 77; j++) for (let i = 0; i < 136; i++) { const x = X0 + i * PAS, y = Y0 + j * PAS; let v = 0; R.forEach((r, k) => { if (!r) return; const e = Math.hypot((x - cx) / r, (y - cy) / (0.23 * r)); if (e < 1 && e > 0.5) v = Math.max(v, ((e - 0.5) / 0.5) ** 1.6 * Math.min(1, Math.abs(x - cx) / (0.5 * r)) * (1 - 0.22 * k)); }); if (v > 0.06) o.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={5.9 * Math.sqrt(v)} opacity={0.35 + 0.6 * v} />); }
    return o; }, [t, cx, cy]);
  return d.length ? <svg width="1920" height="1080" style={{ position: "absolute" }}><g fill={c}>{d}</g></svg> : null;
};
/** Le contour du jour : une ellipse pleine, bordée de points qui grossissent jusqu'à se toucher. `r` : demi-largeur ; elle s'ouvre vers le haut et le bas en avançant. */
export const contourJour = (r: number, cx = 960, cy = 540) => {
  if (r <= 0) return "M0,0"; const h = mix(0.24, 0.62, Math.min(1, r / 1500)) * r, b = Math.min(0.9, 300 / r), a = (x: number, y: number, rx: number, ry: number) => `M${(x - rx).toFixed(1)},${y.toFixed(1)}a${rx.toFixed(1)},${ry.toFixed(1)} 0 1 0 ${(2 * rx).toFixed(1)},0a${rx.toFixed(1)},${ry.toFixed(1)} 0 1 0 ${(-2 * rx).toFixed(1)},0Z`;
  let d = a(cx, cy, r * (1 - b), h * (1 - b));
  for (let j = 0; j < 77; j++) for (let i = 0; i < 136; i++) { const x = X0 + i * PAS, y = Y0 + j * PAS, e = Math.hypot((x - cx) / r, (y - cy) / h); if (e < 1 && e > 1 - b - 0.02) { const v = Math.min(1, (1 - e) / b); if (v > 0.04) d += a(x, y, PAS * 0.74 * Math.sqrt(v), PAS * 0.74 * Math.sqrt(v)); } }
  return d;
};
/** Demi-largeur du jour à l'image `t` après l'impact : rien avant la 3e, tout l'écran à la 17e. */
export const jour = (t: number) => Math.max(0, 118 * (t - 3));
export const PLEIN = 1660;
export const LeJour: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => { const r = jour(t), d = useMemo(() => (r > 0 && r < PLEIN ? contourJour(r) : ""), [r]); return r <= 0 ? null : r >= PLEIN ? <>{children}</> : <><svg width="0" height="0" style={{ position: "absolute" }}><clipPath id="jour10" clipPathUnits="userSpaceOnUse"><path d={d} clipRule="nonzero" /></clipPath></svg><AbsoluteFill style={{ clipPath: "url(#jour10)" }}>{children}</AbsoluteFill></>; };
/** La tuile en volume : face, tranche, reflet, halo. (x, y) : son centre. */
export const TuileVol: React.FC<{ x: number; y: number; t: number; r?: number; rx?: number; ry?: number; rz?: number; halo?: number; volume?: number; face?: React.ReactNode }> = ({ x, y, t, r = 0.22, rx = 0, ry = 0, rz = 0, halo = 1, volume = 1, face }) => (<><div style={{ ...abs(x - t * 0.75, y - t * 0.75, t * 1.5, t * 1.5), borderRadius: "50%", background: `rgba(64,130,255,${0.55 * halo})`, filter: `blur(${t * 0.26}px)` }} />
  <div style={{ position: "absolute", left: x - t / 2, top: y - t / 2, transform: `perspective(${t * 4}px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${rz}deg)` }}><div style={{ width: t, height: t, borderRadius: t * r, background: "#1744ad", opacity: volume, transform: `translate(${-ry * 0.55 * volume}px,${rx * 0.64 * volume}px)` }} /><Tuile t={t} style={{ position: "absolute", left: 0, top: 0, borderRadius: t * r, boxShadow: `inset 0 ${t * 0.022}px ${t * 0.03}px rgba(255,255,255,${0.55 * volume}), inset 0 ${-t * 0.035}px ${t * 0.06}px rgba(12,46,140,${0.45 * volume}), 0 0 ${t * 0.26}px rgba(70,136,255,${0.6 * halo})` }} />
    <div style={{ ...abs(0, 0, t, t * 0.51), borderRadius: `${t * r}px ${t * r}px ${t * 0.52}px ${t * 0.52}px / ${t * r}px ${t * r}px ${t * 0.175}px ${t * 0.175}px`, background: "linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.03))", opacity: volume }} />{face ? <div style={{ ...abs(0, 0, t, t), borderRadius: t * r, overflow: "hidden", display: "grid", placeItems: "center" }}>{face}</div> : null}</div></>);
