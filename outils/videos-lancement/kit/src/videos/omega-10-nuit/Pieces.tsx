import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { INTER } from "../../kit/theme";

/** LES PIÈCES DU FILM 10, relevées au pixel sur la référence 3 (1920 × 1080). Son rouge devient notre bleu ; ses données, celles du site. */
export const N = { encre: "#111316", gris: "#6d7178", clair: "#a3a7ae", filet: "#e4e6ea", vif: "#2f74f5", accent: "#1b55d2", pale: "#dbe7fd", nuit: "#0b1630" };
export const titre: React.CSSProperties = { fontFamily: INTER, fontWeight: 600, letterSpacing: "-0.045em", color: N.encre, whiteSpace: "nowrap", lineHeight: 1 };
/** Vrai pendant qu'une carte change de taille : son contenu se dessine sans son propre cadre, sinon on voit deux bords. */
export const Nu = React.createContext(false);
const abs = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box" });
export { abs };

/* ───────── les fonds ───────── */
/**
 * Les couleurs du décor (FINITIONS, « Une seule couleur par film ») : on garde les pixels et les formes, on remplace les couleurs par une rampe selon la valeur.
 * La nuit, ciel et collines en bleus. Le matin, ciel bleu très pâle et collines en verts doux. Rien d'autre.
 */
const RAMPES = {
  nuit: ["0.03 0.09 0.20 0.42 0.76 1", "0.12 0.23 0.39 0.61 0.87 1", "0.31 0.50 0.76 0.94 1 1"],
  ciel: ["0.30 0.42 0.55 0.67 0.79 0.98", "0.50 0.61 0.71 0.80 0.885 0.99", "0.80 0.87 0.93 0.97 0.99 1"],
  pres: ["0.17 0.27 0.42 0.59 0.76 0.94", "0.36 0.48 0.63 0.765 0.875 0.97", "0.28 0.37 0.49 0.62 0.755 0.92"],
} as const;
const Rampe: React.FC<{ nom: keyof typeof RAMPES }> = ({ nom }) => <filter id={`rampe-${nom}`} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="matrix" values=".3 .59 .11 0 0 .3 .59 .11 0 0 .3 .59 .11 0 0 0 0 0 1 0" /><feComponentTransfer><feFuncR type="table" tableValues={RAMPES[nom][0]} /><feFuncG type="table" tableValues={RAMPES[nom][1]} /><feFuncB type="table" tableValues={RAMPES[nom][2]} /></feComponentTransfer></filter>;
/** Les collines du film : tramées et nettes, ou lisses et floues. Le sol bouge plus que le ciel. */
export const Paysage: React.FC<{ nom: "nuit" | "matin" | "jour"; trame?: boolean; flou?: number; zoom?: number; dx?: number; dy?: number; nuance?: string }> = ({ nom, trame, flou = 0, zoom = 1, dx = 0, dy = 0, nuance }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: nom === "nuit" ? "#4a7bd6" : "#c4dbf8" }}><svg width="0" height="0" style={{ position: "absolute" }}><Rampe nom="nuit" /><Rampe nom="ciel" /><Rampe nom="pres" /></svg><AbsoluteFill style={{ filter: [flou ? `blur(${flou}px)` : "", nuance ?? ""].join(" ").trim() || undefined }}>{(["ciel", "sol"] as const).map((c) => { const k = c === "sol" ? 1 : 0.45; return <Img key={c} src={staticFile(`decor/${nom}-${c}${trame ? "-trame" : ""}.webp`)} style={{ position: "absolute", inset: "-9%", width: "118%", height: "118%", objectFit: "cover", transform: `translate(${dx * k}px,${dy * k}px) scale(${1 + (zoom - 1) * k})`, filter: `url(#rampe-${nom === "nuit" ? "nuit" : c === "ciel" ? "ciel" : "pres"})` }} />; })}</AbsoluteFill></AbsoluteFill>
);
/** Grain très léger : casse les anneaux que laisse un grand flou pâle. */
export const Grain: React.FC<{ o?: number }> = ({ o = 0.05 }) => <svg width="1920" height="1080" style={{ position: "absolute", left: 0, top: 0, opacity: o }}><filter id="grain10"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="discrete" tableValues="1" /></feComponentTransfer></filter><rect width="1920" height="1080" filter="url(#grain10)" /></svg>;
/** Points de la trame, quand le paysage derrière est flou : la grille reste nette, comme dans la référence. */
export const Points: React.FC<{ o?: number }> = ({ o = 0.3 }) => <AbsoluteFill style={{ backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${o}) 0 1.9px, rgba(255,255,255,0) 3.1px)`, backgroundSize: "14.16px 14.16px" }} />;
/** Fond des plans d'interface : ciel presque blanc, collines du matin très floues en bas, en verts doux. */
export const HAUT = "#f1f5fc";
export const Clairiere: React.FC<{ dx?: number }> = ({ dx = 0 }) => (<AbsoluteFill><Paysage nom="jour" flou={56} zoom={1.3} dx={dx} dy={225} /><AbsoluteFill style={{ background: `linear-gradient(180deg,${HAUT} 0%,rgba(241,245,252,.98) 36%,rgba(241,246,252,.58) 66%,rgba(240,246,248,.34) 100%)` }} /></AbsoluteFill>);

/* ───────── la marque ───────── */
export const Tuile: React.FC<{ t: number; style?: React.CSSProperties }> = ({ t, style }) => (
  <span style={{ width: t, height: t, borderRadius: t * 0.2, background: "linear-gradient(180deg,#4d8dfb 0%,#2f74f5 38%,#2467ea 100%)", position: "relative", flex: "none", display: "inline-block", boxShadow: `0 ${t * 0.06}px ${t * 0.22}px rgba(47,116,245,.28)`, ...style }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "17%", top: "17%", width: "66%", height: "66%" }} /></span>
);
export const Badge: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => <span style={{ fontFamily: INTER, fontWeight: 700, fontSize: t, letterSpacing: "-0.03em", color: "#fff", background: "linear-gradient(180deg,#4585f8,#2a6cf0)", borderRadius: t * 2, height: t * 1.82, padding: `0 ${t * 0.66}px`, display: "inline-flex", alignItems: "center", lineHeight: 1, boxShadow: `0 ${t * 0.12}px ${t * 0.5}px rgba(47,116,245,.35)` }}>{children}</span>;

/* ───────── les titres ───────── */
export const Titre: React.FC<{ y?: number; t?: number; children: React.ReactNode }> = ({ y = 124, t = 58, children }) => <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: y - 50, height: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: t * 0.27, fontSize: t }}>{children}</div>;
export const Mot: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: N.accent }}>{children}</span>;
export const Dans: React.FC<{ icone?: React.ReactNode; children?: React.ReactNode }> = ({ icone, children }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 15, height: 74, borderRadius: 37, background: "#fff", padding: icone ? "0 26px 0 13px" : "0 26px", fontSize: 39, fontWeight: 500, letterSpacing: "-0.03em", boxShadow: "0 8px 22px rgba(40,52,70,.12), 0 1px 3px rgba(40,52,70,.08)" }}>{icone}{children}</span>;
export const Bloc: React.FC<{ t: number; c?: string }> = ({ t, c = N.encre }) => <span style={{ display: "inline-block", width: t * 0.42, height: t * 0.94, background: c, marginLeft: t * 0.09, verticalAlign: "-0.14em" }} />;

/* ───────── le geste ───────── */
export const Onde: React.FC<{ x: number; y: number; r: number; fort?: boolean }> = ({ x, y, r, fort }) => (<>{fort ? <div style={{ ...abs(x - r * 1.28, y - r * 1.28, r * 2.56, r * 2.56), borderRadius: "50%", background: "radial-gradient(circle, rgba(47,116,245,.26) 55%, rgba(47,116,245,0) 72%)" }} /> : null}<div style={{ ...abs(x - r, y - r, r * 2, r * 2), borderRadius: "50%", background: "rgba(74,134,246,.22)", border: `${Math.max(1.6, r * 0.026)}px solid rgba(38,98,226,.72)` }} /></>);
export const Fleche: React.FC<{ x: number; y: number; t?: number }> = ({ x, y, t = 50 }) => <svg viewBox="0 0 24 24" style={{ ...abs(x - t * 0.17, y - t * 0.1, t, t), overflow: "visible", filter: `drop-shadow(0 ${t * 0.08}px ${t * 0.1}px rgba(0,0,0,.28))` }}><path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg>;
