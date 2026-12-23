import { LucideIcon } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { ENCRE, fonte, GRIS, O, Pastille, Souris, TRAIT } from "../../kit/Braise";
import { fonce, freine, lance, recule } from "../../kit/Elan";
import { Boite, va } from "../../kit/Passages";
import { E, GEIST, melange, useF } from "../../kit/theme";

/**
 * LES OUTILS DU FILM 1. Deux élans, mesurés sur les coupes de Spark (decoupages/1.md, « Les passages ») :
 * R, tout recule : ×0,87 en 11 images, le plan suivant arrive ×1,35 et freine ; M, tout monte : 10 % de la hauteur, le suivant arrive 17 % trop bas.
 * Les coupes sont nettes, comme dans Spark : aucun flou de caméra.
 */
export const masque = (m: string): React.CSSProperties => ({ maskImage: m, WebkitMaskImage: m });
export const PALI = "#a0a2a6";
export const lin = (t: number) => t;
/** Ce qui sort de l'écran : lent, puis de plus en plus vite. */ export const fuite = (t: number) => t ** 2.6;

/** La caméra d'un plan : comment il arrive, comment il part. `fin` : image de la coupe. */
export const Vue: React.FC<{ entre?: "R" | "M"; sort?: "R" | "M"; fin: number; z?: number; y?: number; tau?: number; zf?: number; yf?: number; children: React.ReactNode }> = ({ entre, sort, fin, z = 1.35, y = 184, tau, zf = 0.87, yf = -112, children }) => {
  const f = useF(), k = (entre === "R" ? recule(f, 0, z, tau ?? 4.5) : 1) * (sort === "R" ? fonce(f, fin, 11, zf, 3.4) : 1), h = (entre === "R" && y !== 184 ? freine(f, 0, y, tau ?? 4.5) : 0) + (entre === "M" ? freine(f, 0, y, tau ?? 4) : 0) + (sort === "M" ? lance(f, fin, 11, yf, 2.8) : 0);
  return <AbsoluteFill style={{ transform: `translate(0px,${h}px) scale(${k})` }}>{children}</AbsoluteFill>;
};

/** Un bout de phrase : du texte, une pastille, des mots orange, ou un dessin. */
export type Bout = string | { p: string } | { v: string } | { n: React.ReactNode };
/** LA PHRASE. Mot à mot : gris, un quart de lettre trop bas, posé en huit images. La place finale est réservée dès le début. `dx` : elle suit la caméra depuis le côté. `sort` : [image, x, y], elle accélère et quitte l'écran. */
export const Phr: React.FC<{ l: Bout[][]; de?: number; cad?: number; y: number; x?: number; taille?: number; blanc?: boolean; graisse?: number; ligne?: number; dx?: number; sort?: [number, number, number]; style?: React.CSSProperties }> = ({ l, de = 0, cad = 4, y, x, taille = 84, blanc, graisse = 500, ligne = 1.12, dx = 0, sort, style }) => {
  const f = useF(), q = sort ? va(f, sort[0], sort[0] + 11, fuite) : 0;
  if (q >= 1 || f < de) return null;
  const nu = blanc ? "#f7f5f3" : ENCRE, pale = blanc ? "#6a6866" : "#b6b8bb";
  let n = 0;
  const mot = (k: React.ReactNode, i: number, c?: string, boite?: boolean) => { const d = de + i * cad, t = va(f, d, d + 8, E.jet), v = va(f, d, d + 6, lin); return <span style={{ display: "inline-block", visibility: f < d ? "hidden" : undefined, color: c ? (boite ? undefined : melange(blanc ? "#5a2c10" : "#ffc7a4", c, v)) : melange(pale, nu, v), transform: boite ? `scale(${0.6 + 0.4 * t})` : `translateY(${(1 - t) * 0.24}em)`, transformOrigin: "0% 50%" }}>{k}</span>; };
  return <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, transform: `translate(${dx * Math.exp(-(f - de) / 4.5) + (sort?.[1] ?? 0) * q}px,calc(-50% + ${(sort?.[2] ?? 0) * q}px))`, display: "flex", flexDirection: "column", alignItems: x === undefined ? "center" : "flex-start", fontFamily: GEIST, fontSize: taille, fontWeight: graisse, letterSpacing: "-0.05em", lineHeight: ligne, whiteSpace: "nowrap", ...style }}>
    {l.map((r, j) => <div key={j} style={{ display: "flex", alignItems: "center", gap: ".24em" }}>{r.map((b, k) => typeof b === "object" && "p" in b ? <React.Fragment key={k}>{mot(<Pastille>{b.p}</Pastille>, n++, O, true)}</React.Fragment> : typeof b === "object" && "n" in b ? <React.Fragment key={k}>{mot(b.n, n++, O, true)}</React.Fragment>
      : <span key={k}>{(typeof b === "string" ? b : b.v).split(" ").map((w, m, t) => <React.Fragment key={m}>{mot(w, n++, typeof b === "string" ? undefined : O)}{m < t.length - 1 ? " " : ""}</React.Fragment>)}</span>)}</div>)}
  </div>;
};

/** Une lumière orange très douce sous une phrase seule. `x` : d'où elle vient, en %. */
export const Lueur: React.FC<{ x?: number; force?: number }> = ({ x = 50, force = 1 }) => <div style={{ position: "absolute", inset: "-14%", filter: "blur(60px)", opacity: force, background: `radial-gradient(46% 40% at ${x}% 96%,rgba(255,122,43,.62) 0%,rgba(255,150,84,.4) 36%,rgba(255,196,156,.2) 66%,transparent 100%),radial-gradient(70% 34% at ${100 - x}% 100%,rgba(255,176,124,.42),transparent)` }} />;

/** LA CARTE, à une géométrie donnée : c'est elle qui change de forme d'un plan à l'autre. Une seule par image, texte de 32 px au moins. */
export const Carte: React.FC<{ g: Boite; style?: React.CSSProperties; children?: React.ReactNode }> = ({ g, style, children }) => <div style={{ ...fonte, position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, width: g.l, height: g.h, boxSizing: "border-box", border: `2px solid ${TRAIT}`, borderRadius: g.r, background: "#fff", overflow: "hidden", boxShadow: "0 36px 90px rgba(120,60,20,.1)", letterSpacing: "-0.035em", ...style }}>{children}</div>;
/** Une couche de la carte, qui défile dedans : l'ancienne sort, la nouvelle la suit sans trou. */
export const Couche: React.FC<{ y?: number; l?: number; p?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ y = 0, l, p = "0", style, children }) => <div style={{ position: "absolute", left: 0, right: l === undefined ? 0 : undefined, width: l, top: 0, transform: `translateY(${y}px)`, padding: p, boxSizing: "border-box", ...style }}>{children}</div>;
/** Une ligne (21st.dev 29394) : un nom, une précision, une valeur. `vif`, de 0 à 1 : du gris au noir. Une seule est noire. */
export const Rangee: React.FC<{ i?: LucideIcon; nom: string; sous?: string; v?: React.ReactNode; vif?: number; h: number; filet?: boolean; t?: number; style?: React.CSSProperties }> = ({ i: I, nom, sous, v, vif = 0, h, filet, t = 46, style }) => <div style={{ display: "flex", alignItems: "center", gap: 36, height: h, boxSizing: "border-box", borderTop: filet ? `2px solid ${TRAIT}` : undefined, color: melange(PALI, ENCRE, vif), fontSize: t, fontWeight: 400 + 200 * vif, ...style }}>{I ? <I size={54} strokeWidth={1.6} /> : null}<div><div>{nom}</div>{sous ? <div style={{ fontSize: 36, fontWeight: 400, color: melange(PALI, GRIS, vif), marginTop: 2 }}>{sous}</div> : null}</div><span style={{ marginLeft: "auto" }}>{v}</span></div>;
export const Caret: React.FC<{ h?: number }> = ({ h = 52 }) => { const f = useF(); return <span style={{ display: "inline-block", width: 5, height: h, borderRadius: 3, background: O, marginLeft: 8, verticalAlign: "-0.2em", opacity: f % 30 < 19 ? 1 : 0 }} />; };
/** Quelque chose se remplace sur place : l'ancien monte et se floute, le nouveau arrive d'en dessous et se met au point. */
export const Change: React.FC<{ de: number; d?: number; avant: React.ReactNode; apres: React.ReactNode; h?: number; style?: React.CSSProperties }> = ({ de, d = 8, avant, apres, h = 0.5, style }) => { const f = useF(), a = va(f, de, de + d * 0.6, E.chute), b = va(f, de + d * 0.5, de + d * 1.4, E.jet); return <span style={{ display: "inline-grid", justifyItems: "start", ...style }}>{a < 1 ? <span style={{ gridArea: "1/1", transform: `translateY(${-a * h}em)`, opacity: 1 - a, filter: a ? `blur(${a * 9}px)` : undefined }}>{avant}</span> : null}<span style={{ gridArea: "1/1", transform: `translateY(${(1 - b) * h}em)`, opacity: Math.min(1, b * 1.3), filter: b < 0.98 ? `blur(${(1 - b) * 9}px)` : undefined, visibility: b ? undefined : "hidden" }}>{apres}</span></span>; };
/** Ce qui s'en va sans quitter l'écran : il se floute et s'écarte. */
export const flotte = (q: number, y = -40): React.CSSProperties => ({ opacity: 1 - q, filter: q > 0.02 ? `blur(${q * 14}px)` : undefined, transform: `translateY(${y * q}px)`, visibility: q >= 1 ? "hidden" : undefined });
export const naitre = (q: number, y = 44): React.CSSProperties => ({ opacity: Math.min(1, q * 1.4), filter: q < 0.98 ? `blur(${(1 - q) * 12}px)` : undefined, transform: `translateY(${y * (1 - q)}px)`, visibility: q <= 0 ? "hidden" : undefined });

/** La souris et son trajet. `pas` : [départ, arrivée, x, y]. `clics` : images où elle appuie. */
export const Fleche: React.FC<{ x: number; y: number; pas: [number, number, number, number][]; clics?: number[]; t?: number }> = ({ x, y, pas, clics = [], t = 92 }) => { const f = useF(); let X = x, Y = y; for (const [a, b, u, v] of pas) { const q = va(f, a, b, E.recul), r = va(f, a, b, E.milieu); X += (u - X) * q; Y += (v - Y) * r; } const ap = appui(f, clics); return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${X}px,${Y}px) scale(${1 - 0.15 * ap})`, transformOrigin: "7px 4px" }}><Souris x={0} y={0} t={t} /></div>; };
export const appui = (f: number, clics: number[]) => clics.reduce((s, c) => Math.max(s, va(f, c - 2, c, E.jet) * (1 - va(f, c + 1, c + 6, E.jet))), 0);
/** Le bouton : un seul par image. */
export const Agir: React.FC<{ clics?: number[]; children?: React.ReactNode; style?: React.CSSProperties }> = ({ clics = [], children, style }) => { const f = useF(), a = appui(f, clics); return <span style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 140, borderRadius: 30, background: `linear-gradient(180deg,#ff8437,${O} 60%,#f8722a)`, color: "#fff", fontSize: 50, fontWeight: 600, letterSpacing: "-0.035em", transform: a ? `scale(${1 - 0.025 * a})` : undefined, filter: a ? `brightness(${1 - 0.1 * a})` : undefined, ...style }}>{children}</span>; };

/** LA CARTE NAÎT PLEINE DE LUMIÈRE (Spark 6,1 s et 6,9 s) : l'orange la remplit, puis se retire dans le même sens et découvre l'image. `angle` : sens du balayage. */
export const Feu: React.FC<{ de: number; duree?: number; angle: number; children: React.ReactNode }> = ({ de, duree = 14, angle, children }) => {
  const f = useF(), t = (f - de) / duree;
  if (t <= 0) return null;
  if (t >= 1) return <>{children}</>;
  const av = -25 + 185 * va(t, 0, 0.42, E.jet), ar = -70 + 215 * va(t, 0.18, 1, E.doux);
  return <><div style={{ position: "absolute", inset: 0, ...masque(`linear-gradient(${angle}deg,#000 ${ar - 30}%,transparent ${ar + 45}%)`) }}>{children}</div>
    <div style={{ position: "absolute", inset: 0, ...masque(`linear-gradient(${angle}deg,transparent ${ar - 30}%,rgba(0,0,0,.9) ${ar + 30}%,#000 ${Math.max(ar + 31, av - 40)}%,transparent ${Math.max(ar + 32, av)}%)`) }}><div style={{ position: "absolute", inset: 0, background: `radial-gradient(80% 60% at ${20 + 70 * t}% ${90 - 80 * t}%,#7a3206,transparent 80%),radial-gradient(70% 50% at ${90 - 60 * t}% ${30 + 30 * t}%,#ffc09a,transparent 80%),linear-gradient(${angle}deg,#ffb48a ${ar - 10}%,${O} ${ar + 40}%,#f06a1e)` }} /></div></>;
};
