import { loadFont } from "@remotion/fonts";
import React, { createContext, useContext } from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SYMBOLE } from "../../kit/symbole";
import { borne } from "../extrait/base";
import { piste } from "./trajet";

/**
 * FILM 7, « Demandez. », calqué plan par plan sur la vidéo `perplexity` (0 à 32,3 s, puis 76,5 à 93,0 s).
 * Repère de dessin : 1280 × 720, celui de l'exemple, agrandi 1,5 fois. Une seule horloge : `s`, la seconde de l'exemple.
 * Les positions sont celles relevées au pixel (decoupages/7.md).
 */
loadFont({ family: "Host Grotesk", url: staticFile("polices/HostGrotesk.woff2"), weight: "300 800" });
/* le tiret de Host Grotesk est presque un tiret long : on prend celui d'Inter pour les numéros (BL-0871) */
loadFont({ family: "Tiret", url: staticFile("polices/Inter.woff2"), weight: "300 800", unicodeRange: "U+2D" });
loadFont({ family: "Newsreader", url: staticFile("polices/Newsreader.woff2"), weight: "200 800" });
export const UI = "'Tiret', 'Host Grotesk', sans-serif", TEXTE = "'Newsreader', serif";

/** Un noir, deux gris, une teinte (bleu canard) et ses clairs. */
export const FOND = "#f9f7f3", ENCRE = "#26251e", NOIR = "#0b0b09", GRIS = "#7d7975", PALE = "#c9c6c1", FILET = "#dedbd6", SARCELLE = "#13343b", VIF = "#2fb0a8", CLAIR = "#dcefec";
/** La fenêtre d'Omega (extrait/logiciel.tsx), en clair : son filet, son gris de fond, son crème un peu moins jaune (il est posé sur un fond crème). Ses touches orange passent en bleu canard, la teinte du film. */
export const TRAIT = "#e9ebea", BORD = "#e5e9e8", CREME = "#fcfbf8", GRISE = "#f2f1ee", CANARD = "#17837d", CANARD2 = "#0f5f5a";

/** Morceaux du film : [seconde de l'exemple au début, à la fin, durée chez nous]. On ne resserre que la frappe (notre texte est plus court) et des moments sans mouvement : tableau posé, page vide après lui, logo posé, dernier plan. Total : 48,0 s. */
export const MORCEAUX: [number, number, number][] = [[0, 7.4, 7.4], [7.4, 11, 1.4], [11, 21.95, 10.95], [21.95, 22.85, 0.6], [22.85, 23.9, 1.05], [23.9, 24.5, 0.2], [24.5, 32.4, 7.9], [76.2, 91.4, 15.2], [91.4, 92.7, 1], [92.7, 93, 0.3], [93, 95.4, 2]];
export const DUREE = MORCEAUX.reduce((a, m) => a + m[2], 0);
export const versExemple = (t: number) => { let r = t; for (const [a, b, d] of MORCEAUX) { if (r < d) return a + (r / d) * (b - a); r -= d; } return MORCEAUX[MORCEAUX.length - 1][1]; };
const Fige = createContext<number | null>(null);
/** `planche` : une image par instant demandé, en secondes de l'exemple. */
export const Horloge: React.FC<{ planche?: number[]; children: React.ReactNode }> = ({ planche, children }) => { const f = useCurrentFrame(); return <Fige.Provider value={planche?.length ? planche[Math.min(f, planche.length - 1)] : null}>{children}</Fige.Provider>; };
export const useS = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(), p = useContext(Fige); return p ?? versExemple(f / fps); };

export { borne, piste };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Arrivée : départ vif, fin longue. */
export const arrive = (s: number, de: number, duree: number) => 1 - Math.pow(1 - borne((s - de) / duree), 3.2);
export const fondu = (s: number, de: number, duree: number) => borne((s - de) / duree);

export const Scene: React.FC<{ de: number; a: number; children: React.ReactNode }> = ({ de, a, children }) => {
  const s = useS(); if (s < de || s >= a) return null;
  return <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: UI, color: ENCRE, textRendering: "geometricPrecision", fontKerning: "normal" }}>{children}</div></AbsoluteFill>;
};

/* rotation invisible : elle évite que les lettres se calent sur le pixel et avancent par sauts. Sur le texte seul : sur un filet, elle fait une marche. */
/** Texte posé sur sa ligne de base : `y` est la ligne de base relevée, `x` le bord gauche, le centre ou le bord droit. */
export const T: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; a?: "g" | "c" | "d"; e?: number; serif?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, t, g = 400, c = ENCRE, a = "g", e = 0, serif, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : a === "c" ? "-50%" : "-100%"},calc(-50% - ${(t * (serif ? 0.235 : 0.348)).toFixed(2)}px)) rotate(0.02deg)`, fontFamily: serif ? TEXTE : UI, fontSize: t, fontWeight: g, color: c, letterSpacing: `${e}em`, whiteSpace: "nowrap", lineHeight: 1.3, fontVariantNumeric: "lining-nums", ...style }}>{children}</div>
);
export const Boite: React.FC<{ x: number; y: number; l: number; h: number; r?: number; f?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, l, h, r = 0, f, style, children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: r, background: f, ...style }}>{children}</div>;
/** Encre qui passe d'une couleur à l'autre à travers les lettres : `p` de 0 à 1. */
export const balayage = (p: number, avant: string, apres: string, tete = apres, large = 26): React.CSSProperties => { const q = mix(-large, 100 + large, p); return { backgroundImage: `linear-gradient(100deg, ${apres} ${q - large}%, ${tete} ${q}%, ${avant} ${q + large}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }; };

/** Bande claire qui traverse des lettres foncées, centrée à `q` %. */
export const lueur = (q: number, fonce: string, clair: string): React.CSSProperties => ({ backgroundImage: `linear-gradient(100deg, ${fonce} ${q - 30}%, ${clair} ${q - 5}%, ${clair} ${q + 5}%, ${fonce} ${q + 28}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" });

/** Le curseur de l'exemple : pointe en (x, y), 90 px de large à `k` = 1. */
export const Curseur: React.FC<{ x: number; y: number; k?: number; appui?: number }> = ({ x, y, k = 1, appui = 0 }) => (
  <svg width={130} height={140} viewBox="-12 -12 130 140" style={{ position: "absolute", left: x - 12, top: y - 12, transform: `scale(${k * (1 - 0.1 * appui)})`, transformOrigin: "12px 12px", overflow: "visible", filter: "drop-shadow(0 5px 7px rgba(30,95,105,.28)) drop-shadow(0 0 2px rgba(120,215,220,.55))" }}>
    <path d="M4.7 1.3 L79 45.5 C83.5 48.3 82.3 53.4 77.3 54 C49 58.2 31.5 71.5 18.8 94.2 C16.2 98.8 10.6 97.6 10 92.2 L0.4 4.2 C0 1.2 2.3 -0.1 4.7 1.3 Z" fill="#fff" stroke="#1b464b" strokeWidth={6.2} strokeLinejoin="round" /></svg>
);
/** Le signe de « Demander » : une bulle et deux lignes, au trait de l'exemple. `l` : largeur. */
export const Bulle: React.FC<{ l: number; c?: string; trait?: number; style?: React.CSSProperties }> = ({ l, c = ENCRE, trait = 8, style }) => (
  <svg viewBox="0 0 100 84" width={l} height={l * 0.84} style={{ display: "block", overflow: "visible", ...style }}><g fill="none" stroke={c} strokeWidth={trait} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4 H78 A14 14 0 0 1 92 18 V48 A14 14 0 0 1 78 62 H44 L25 78 V62 H22 A14 14 0 0 1 8 48 V18 A14 14 0 0 1 22 4 Z" /><path d="M30 25 H70 M30 41 H54" /></g></svg>
);
export const Loupe: React.FC<{ l: number; c?: string; trait?: number }> = ({ l, c = ENCRE, trait = 8 }) => <svg viewBox="0 0 84 84" width={l} height={l} style={{ display: "block", overflow: "visible" }}><g fill="none" stroke={c} strokeWidth={trait} strokeLinecap="round"><circle cx={35} cy={35} r={29} /><path d="M56.5 56.5 L78 78" /></g></svg>;
export const Symbole: React.FC<{ l: number; c?: string; style?: React.CSSProperties }> = ({ l, c = ENCRE, style }) => <svg viewBox="40 40 432 432" width={l} height={l} style={{ display: "block", ...style }}><path d={SYMBOLE} fill={c} fillRule="evenodd" /></svg>;
/** Le haut de la fenêtre : trois points et un filet. `h` : hauteur de la bande, `k` : grosseur des points. */
export const Bande: React.FC<{ l: number; h: number; k?: number }> = ({ l, h, k = 1 }) => <><Boite x={0} y={0} l={l} h={h} f="#fff" style={{ boxShadow: `inset 0 -1px 0 ${TRAIT}` }} />{[20, 37, 54].map((x) => <Boite key={x} x={(x - 5.3) * k} y={h / 2 - 5.3 * k} l={10.6 * k} h={10.6 * k} r={9} f="#e4e5e4" />)}</>;
