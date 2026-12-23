import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { GEIST, MONO } from "../../kit/theme";
import { voyage, Vue } from "../travail/base";

/**
 * « RACONTEZ-NOUS VOTRE JOURNÉE. » Mise en scène d'après acme : une seule grande feuille quadrillée, et la caméra va d'un endroit à l'autre.
 * DEUX VOIX : ce que la personne DIT est sur une plaque pêche, entre guillemets ; ce que dit LE FILM est sur du blanc.
 * RÈGLE DU REPOS : la caméra va d'un repos à l'autre, puis plus rien ne bouge. Les mots s'allument sur place, sans glisser.
 * Une seule horloge : `t`, en images à 30 i/s depuis le début du film.
 */
export const F = { stock: 0, ventes: 66, croyez: 126, ecrivez: 180, heure: 246, ecrit: 336, onze: 450, vingt: 540, treize: 634, regle: 714, construit: 786, reste: 928, savez: 1022, raconte: 1094, devenu: 1174, nom: 1268, appel: 1360, fin: 1470 };
export const C = { encre: "#111214", gris: "#77726e", pale: "#b9b3ae", filet: "#e4dfdb", grille: "#f0edea", orange: "#f77332", peche: "#fbd8c5", clair: "#fef1e9" };
export const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return (f / fps) * 30; };
export const borne = (x: number) => Math.min(1, Math.max(0, x));
/** De 0 à 1, à vitesse nulle aux deux bouts ; exactement 0 avant, exactement 1 après. */
export const va = (t: number, de: number, duree: number) => { const p = borne((t - de) / duree); return p * p * p * (10 - 15 * p + 6 * p * p); };
/** Un changement d'état : deux images. */
export const net = (t: number, de: number) => borne((t - de) / 1.4);
export const melange = (a: string, b: string, k: number) => { const q = borne(k), c = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(c(a, i) + (c(b, i) - c(a, i)) * q)).join(",")})`; };
export const TITRE: React.CSSProperties = { fontFamily: GEIST, fontWeight: 480, letterSpacing: "-.045em", lineHeight: 1.12, whiteSpace: "nowrap", color: C.encre };
export { MONO };

/* ── La caméra ── */
/** Un cadrage : le coin en haut à gauche de l'écran, en coordonnées de la feuille, et l'échelle. */
export type Cadre = { x: number; y: number; s: number };
const vue = (c: Cadre): Vue => ({ s: c.s, x: -c.x * c.s, y: -c.y * c.s });
/** `K` : départ, durée, cadrage d'arrivée. Durée 0 : une coupe. */
export const camera = (t: number, debut: Cadre, K: [number, number, Cadre][]): Vue => { let v = vue(debut); for (const [de, duree, c] of K) { if (t < de) break; v = duree ? voyage(va(t, de, duree), v, vue(c)) : vue(c); } return v; };

/** La grille de la feuille : un pixel à l'écran, quelle que soit l'échelle. */
export const Grille: React.FC<{ v: Vue; pas?: number }> = ({ v, pas = 80 }) => {
  const x0 = Math.floor(-v.x / v.s / pas), y0 = Math.floor(-v.y / v.s / pas), nx = Math.ceil(1280 / v.s / pas) + 1, ny = Math.ceil(720 / v.s / pas) + 1;
  return <>{Array.from({ length: nx }, (_, k) => <i key={"x" + (x0 + k)} style={{ position: "absolute", left: 0, top: 0, width: 1, height: 720, background: C.grille, transform: `translateX(${(x0 + k) * pas * v.s + v.x}px)` }} />)}{Array.from({ length: ny }, (_, k) => <i key={"y" + (y0 + k)} style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 1, background: C.grille, transform: `translateY(${(y0 + k) * pas * v.s + v.y}px)` }} />)}</>;
};

/* ── Les mots et les plaques ── */
/** Des mots qui s'allument un à un, sur place ; chacun cache la grille sous lui. `\n` : à la ligne. `pas` : l'image de chaque mot, ou l'écart entre deux. */
const Mots: React.FC<{ texte: string; de: number; pas: number | number[] }> = ({ texte, de, pas }) => { const t = useT(); let n = -1; return <>{texte.split("\n").map((l, k) => <div key={k}>{l.split(" ").map((m, j) => { n++; const d = t - de - (Array.isArray(pas) ? pas[n] ?? 0 : n * pas), q = borne(d / 6); return <span key={j} style={{ display: "inline-block", whiteSpace: "pre", padding: ".08em .22em .12em 0", margin: `-.08em 0 -.12em ${j ? 0 : "-.22em"}`, paddingLeft: j ? 0 : ".22em", background: d >= 0 ? "#fff" : undefined }}><span style={{ opacity: borne(q * 2.2), color: melange("#c9c4bf", C.encre, (q - 0.25) / 0.75) }}>{m}</span></span>; })}</div>)}</>; };
/** Une phrase pendant qu'on la dit (l'exemple « appel » de recherche/exemples-blancs.md) : elle est là en pâle, le mot en cours est surligné, les mots dits passent au noir. `fin` : quand la voix s'arrête. */
const Paroles: React.FC<{ texte: string; de: number; pas: number[]; fin: number }> = ({ texte, de, pas, fin }) => { const t = useT() - de; return <>{texte.split(" ").map((m, j) => { const dit = t >= pas[j], o = dit && t < (pas[j + 1] ?? fin) ? 1 : 0; return <span key={j}>{j ? " " : ""}<span style={{ position: "relative" }}><i style={{ position: "absolute", inset: "-.02em -.11em -.08em", background: C.orange, opacity: o }} /><span style={{ position: "relative", color: o ? "#fff" : dit ? C.encre : "#e3ae93" }}>{m}</span></span></span>; })}</>; };
/** Les deux coins d'acme : en haut à droite, en bas à gauche. */
const Coins: React.FC<{ c?: string; o?: number; m?: number; l?: number }> = ({ c = C.encre, o = 1, m = 8, l = 9 }) => <><i style={{ position: "absolute", right: m, top: m, width: l, height: l, borderTop: `1.6px solid ${c}`, borderRight: `1.6px solid ${c}`, opacity: o }} /><i style={{ position: "absolute", left: m, bottom: m, width: l, height: l, borderBottom: `1.6px solid ${c}`, borderLeft: `1.6px solid ${c}`, opacity: o }} /></>;
/** Ce que la personne dit : une plaque pêche. Sans `pas`, elle arrive d'un coup, orange puis pêche. */
export const Dite: React.FC<{ x: number; y: number; t: number; texte: string; de: number; a?: number; pas?: number[]; dure?: number; ox?: string; coins?: number }> = ({ x, y, t: c, texte, de, a = 1e9, pas, dure = 50, ox = "0", coins = 8 }) => {
  const t = useT(); if (t < de || t >= a) return null; const o = pas ? va(t, de - 1, 8) : 1;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${ox})`, padding: `${c * 0.52}px ${c * 0.62}px ${c * 0.56}px`, background: pas ? C.peche : melange(C.orange, C.peche, (t - de) / 7), clipPath: `inset(0 ${(1 - o) * 100}% 0 0)`, fontSize: c, ...TITRE }}>{pas ? <Paroles texte={texte} de={de + 4} pas={pas} fin={dure} /> : texte}<Coins m={coins} l={coins * 1.15} o={pas ? 1 : borne((t - de - 7) / 3)} /></div>;
};
/** Ce que dit le film : sur du blanc. */
export const Dit: React.FC<{ x: number; y: number; t: number; texte: string; de: number; a?: number; pas?: number | number[] }> = ({ x, y, t: c, texte, de, a = 1e9, pas = 3 }) => {
  const t = useT(); if (t < de || t > a + 5) return null;
  return <div style={{ position: "absolute", left: x, top: y, fontSize: c, ...TITRE, opacity: 1 - borne((t - a) / 4) }}><Mots texte={texte} de={de + 1} pas={pas} /></div>;
};

/** Le trait fin qui relie. `d` : son chemin sur la feuille ; il se trace de `de` à `de + duree`. */
export const Trait: React.FC<{ d: string; de: number; duree: number; s: number }> = ({ d, de, duree, s }) => { const t = useT(), q = va(t, de, duree); return q <= 0 ? null : <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={d} fill="none" stroke={C.encre} strokeWidth={1.6 * Math.max(1, 0.62 / s)} pathLength={1} strokeDasharray={`${q} 2`} /></svg>; };
