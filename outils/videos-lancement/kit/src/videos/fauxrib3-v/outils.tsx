import React from "react";
import { Ombre as Douce } from "../../kit/ombre";
import { arrive, borne, ENCRE, O, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { mele, useI } from "../film/pieces";
import { entre2, NOIR, saute } from "../fauxrib/base";

/**
 * LES OUTILS DU FILM 6 EN HAUTEUR (1080 × 1920). Règle : la page ne se vide jamais. Une carte change de taille, de place et de contenu ;
 * ce qui est posé tient, ce qu'il y a dedans travaille. Une seule horloge, `t`, en images à 30 i/s, la même que la version large.
 */
/** La scène : 720 × 1280, agrandie 1,5 fois. Marges de 48 ; l'objet va de 286 à 1036 ; rien d'important sous 1013 (REGLES.md, § 10). */
export const LA = 720, HA = 1280, MX = LA / 2, X0 = 48, Y0 = 286, LO = 624;

/* ── La carte ── */
export type Boite = { x: number; y: number; l: number; h: number; r: number };
/** Une suite de tailles : à l'image `t`, la carte part vers `b` et y arrive en `d` images. */
export type Pas = { t: number; d?: number; b: Boite };
export const taille = (t: number, P: Pas[]): Boite => { let b = P[0].b; for (const p of P.slice(1)) { if (t <= p.t) break; const q = saute(t, p.t, p.d ?? 14); b = { x: entre2(b.x, p.b.x, q), y: entre2(b.y, p.b.y, q), l: entre2(b.l, p.b.l, q), h: entre2(b.h, p.b.h, q), r: entre2(b.r, p.b.r, q) }; } return b; };
/** Le fond et le filet sont tracés en vectoriel : aucun saut d'un pixel quand la taille change. Le contenu, en coordonnées de la scène, est coupé au bord. */
export const Carte: React.FC<{ b: Boite; fond?: string; o?: number; ombre?: number; filet?: number; children?: React.ReactNode }> = ({ b, fond = "#ffffff", o = 1, ombre = 1, filet = 0.11, children }) => { if (o <= 0) return null; const p = Math.min(1, b.h / 420); return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, opacity: o }}>
    {ombre > 0 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${b.x}px,${b.y}px)` }}><Douce l={b.l} h={b.h} dy={8 + 26 * p} flou={22 + 54 * p} retrait={6 + 24 * p} c="58,44,30" o={(0.16 + 0.1 * p) * ombre} /></div>}
    <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={b.x} y={b.y} width={Math.max(0, b.l)} height={Math.max(0, b.h)} rx={b.r} fill={fond} stroke={`rgba(40,30,20,${filet})`} strokeWidth={1} /></svg>
    <div style={{ position: "absolute", left: 0, top: -HA, width: LA, height: 3 * HA, clipPath: `inset(${b.y + HA}px ${LA - b.x - b.l}px ${2 * HA - b.y - b.h}px ${b.x}px round ${b.r}px)` }}><div style={{ position: "absolute", left: 0, top: HA, width: LA, height: HA }}>{children}</div></div>
  </div>); };
/** Un contenu accroché au coin de la carte, à l'échelle k. */
export const Dans: React.FC<{ b: { x: number; y: number }; k?: number; children: React.ReactNode }> = ({ b, k = 1, children }) => <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${b.x}px,${b.y}px) scale(${k})` }}>{children}</div>;
/** Un contenu qui s'en va : quatre images, vers le haut. */
export const Sort: React.FC<{ a: number; dy?: number; children: React.ReactNode }> = ({ a, dy = -16, children }) => { const t = useI(), s = borne((t - a) / 4); return s >= 1 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - s, transform: `translateY(${dy * s * s}px)` }}>{children}</div>; };
/** Une ligne qui arrive à l'image `de`, par le bas (ou de côté), et ne bouge plus. */
export const Li: React.FC<{ de: number; dy?: number; dx?: number; children: React.ReactNode }> = ({ de, dy = 16, dx = 0, children }) => { const t = useI(), e = arrive(t, de, 8); return t < de - 0.6 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: borne((t - de + 0.6) / 3.5), transform: `translate(${(1 - e) * dx}px,${(1 - e) * dy}px)` }}>{children}</div>; };

/* ── Ce qui s'écrit ── */
/** Un texte tapé : la place de toute la ligne est réservée, rien ne se décale. La barre ne se voit que pendant la frappe. */
export const Frappe: React.FC<{ de: number; v?: number; children: string; barre?: boolean }> = ({ de, v = 1.4, children, barre = true }) => { const t = useI(), n = Math.max(0, Math.floor((t - de) * v)), fini = n > children.length + 3; return <span style={{ whiteSpace: "pre" }}>{children.slice(0, n)}{barre && t >= de && !fini && <i style={{ display: "inline-block", width: 0, height: "1em", verticalAlign: "-.14em", boxShadow: `1.6px 0 0 0.8px ${O}` }} />}<span style={{ opacity: 0 }}>{children.slice(n)}</span></span>; };
/** Une colonne de chiffres qui roule de `a` à `b` (b peut dépasser 9 : un tour de plus). */
const Colonne: React.FC<{ v: number }> = ({ v }) => { const n = Math.floor(v + 1e-6), f = v - n; return <span style={{ display: "inline-block", position: "relative", height: "1.16em", overflow: "hidden", verticalAlign: "bottom", lineHeight: "1.16em" }}><span style={{ display: "inline-block", transform: `translateY(${-f * 100}%)` }}>{((n % 10) + 10) % 10}</span>{f > 1e-4 && <span style={{ position: "absolute", left: 0, top: "100%", transform: `translateY(${-f * 100}%)` }}>{(n + 1) % 10}</span>}</span>; };
/** Un nombre qui défile jusqu'à sa valeur, chaque chiffre un peu après le précédent. */
export const Defile: React.FC<{ de: number; d?: number; children: string }> = ({ de, d = 15, children }) => { const t = useI(); let k = -1; return <span style={{ fontVariantNumeric: "tabular-nums", display: "inline-block", lineHeight: "1.16em", whiteSpace: "pre" }}>{children.split("").map((c, i) => { if (!/\d/.test(c)) return <span key={i}>{c}</span>; k++; const p = arrive(t, de + k * 1.2, d); return <Colonne key={i} v={(10 + Number(c)) * p} />; })}</span>; };
/** Quatre chiffres qui en deviennent quatre autres, l'un après l'autre. */
export const Bascule: React.FC<{ a: string; b: string; de: number; pas?: number; d?: number }> = ({ a, b, de, pas = 2, d = 9 }) => { const t = useI(); return <span style={{ fontVariantNumeric: "tabular-nums", display: "inline-block", lineHeight: "1.16em" }}>{a.split("").map((c, i) => { const x = Number(c), y = Number(b[i]); return <Colonne key={i} v={x + (y > x ? y - x : y + 10 - x) * arrive(t, de + i * pas, d)} />; })}</span>; };

/* ── La phrase du haut ── */
export type Bout = [React.ReactNode, number];
/** 44 px (66 à l'écran). Une ligne à y = 224 ; deux lignes à 174 et 231, coupées avant le mot numéro `coupe`. Les mots montent derrière un bord net, un à un ; ils repartent par le haut, un à un. */
export const Phrase: React.FC<{ de: number; a: number; mots: Bout[]; coupe?: number }> = ({ de, a, mots, coupe }) => { const t = useI(); if (t < de - 1 || t > a + 1) return null; const n = mots.length, L = coupe ? [mots.slice(0, coupe), mots.slice(coupe)] : [mots]; return <>{L.map((M, j) =>
  <div key={j} style={{ position: "absolute", left: 0, top: (L.length > 1 ? [174, 231][j] : 224) - 28, width: LA, height: 56, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", gap: 8.8, fontSize: 44, ...TITRE, color: NOIR, whiteSpace: "nowrap" }}>
    {M.map(([m, d], i) => { const k = i + (j ? coupe! : 0), e = arrive(t, de + d, 8), s = borne((t - a + 5.5 - (k / n) * 2) / 3.5); return <span key={k} style={{ display: "inline-flex", alignItems: "center", opacity: borne((t - de - d + 0.5) / 2.5) * (1 - s), transform: `translateY(${(1 - e) * 46 - 36 * s * s}px)` }}>{m}</span>; })}
  </div>)}</>; };

/* ── Les signes ── */
/** Une pastille ronde qui tombe entre deux choses : =, ≠ ou une coche. */
export const Pastille: React.FC<{ x: number; y: number; de: number; a?: number; r?: number; signe: "egal" | "diff" | "coche"; c?: string; fond?: string }> = ({ x, y, de, a = 1e6, r = 22, signe, c = "#fff", fond = NOIR }) => { const t = useI(), e = arrive(t, de, 7), s = borne((t - a) / 3); return t < de - 0.4 || s >= 1 ? null : <svg width={2 * r} height={2 * r} viewBox="-22 -22 44 44" style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible", opacity: borne((t - de + 0.4) / 2) * (1 - s), transform: `scale(${1.35 - 0.35 * e})` }}>
  <circle r={22} fill={fond} />{signe === "coche" ? <path d="M-8.5 .5L-2.6 6.4L9 -5.6" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - borne((t - de - 0.5) / 4)} /> : <path d={signe === "egal" ? "M-8.5 -4H8.5M-8.5 4.4H8.5" : "M-8.5 -4H8.5M-8.5 4.4H8.5M5 -10.5L-5 10.8"} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />}</svg>; };
/** La flèche du curseur, sa pointe en (x, y). */
export const Fleche: React.FC<{ x: number; y: number; k?: number; o?: number }> = ({ x, y, k = 1, o = 1 }) => o <= 0 ? null : <svg width={34} height={40} viewBox="0 0 34 40" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${k})` }}><path d="M0 0L0 27.5L7.2 21.2L11.8 32L17 29.8L12.4 19.3L21.8 18.8Z" fill="#111214" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" /></svg>;
/** Une onde qui part d'un point. */
export const Onde: React.FC<{ x: number; y: number; de: number; r0: number; r1: number; d?: number; c?: string }> = ({ x, y, de, r0, r1, d = 14, c = O }) => { const t = useI(), p = (t - de) / d; return p <= 0 || p >= 1 ? null : <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}><circle r={r0 + (r1 - r0) * (1 - (1 - p) ** 2)} fill="none" stroke={c} strokeWidth={2.4 * (1 - p) + 0.4} opacity={1 - p} /></svg>; };
export { arrive, borne, ENCRE, entre2, mele, NOIR, O, saute, T, TITRE, useI };
