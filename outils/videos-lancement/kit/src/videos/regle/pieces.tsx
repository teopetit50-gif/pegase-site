import React, { useId } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ArrowRight, LucideIcon, X } from "lucide-react";
import { MORCEAUX } from "../../kit/morceaux";
import { GEIST } from "../../kit/theme";

/** Les pièces du film 5 : la matière orange, le symbole, la case, les petites fenêtres, le champ et les cartes. */
export const C = { noir: "#000", blanc: "#fcf9fd", encre: "#0b0a0c", gris: "#6e6b73", filet: "#e4e1e6", cellule: "#f0eef1", orange: "#fd5d00", moyen: "#fbb48e", peche: "#f8cab3", creme: "#fdeee4" };
export const txt: React.CSSProperties = { fontFamily: GEIST, fontWeight: 380, letterSpacing: "-0.034em", whiteSpace: "nowrap", lineHeight: 1.1 };
export const plein: React.CSSProperties = { position: "absolute", inset: 0 };
export const milieu: React.CSSProperties = { ...plein, display: "flex", alignItems: "center", justifyContent: "center" };

export const Grain: React.FC<{ force?: number }> = ({ force = 0.34 }) => <div style={{ ...plein, opacity: force, backgroundImage: `url(${staticFile("decor/grain.png")})`, backgroundSize: "430px 430px", pointerEvents: "none" }} />;
/** LA MATIÈRE. D'après zapier, 5 à 11 s : des nappes qui se plient, un grain fin. `nuit` : la même, la nuit, réduite à un pli de lumière. */
export const Matiere: React.FC<{ nuit?: boolean; zoom?: number; dx?: number; dy?: number; miroir?: boolean; force?: number; grain?: number }> = ({ nuit, zoom = 1.04, dx = 0, dy = 0, miroir, force = 1, grain }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: nuit ? C.noir : undefined }}><Img src={staticFile(`decor/${nuit ? "braise" : "matiere"}.webp`)} style={{ width: "100%", height: "100%", opacity: force, transform: `translate(${dx}px,${dy}px) scale(${miroir ? -zoom : zoom},${zoom})` }} /><Grain force={grain ?? (nuit ? 0.2 : 0.42)} /></AbsoluteFill>
);

export const Symbole: React.FC<{ taille: number; couleur: string; trait?: number; style?: React.CSSProperties }> = ({ taille, couleur, trait, style }) => (
  <svg width={taille} height={taille} viewBox="28 28 456 456" style={{ overflow: "visible", flex: "none", ...style }}>{MORCEAUX.map((d, i) => <path key={i} d={d} fill={trait ? "none" : couleur} stroke={trait ? couleur : undefined} strokeWidth={trait ? (trait * 456) / taille : undefined} strokeLinejoin="round" />)}</svg>
);
/** Le symbole découpé dans la matière. */
export const SymboleMatiere: React.FC<{ x: number; y: number; taille: number; zoom?: number; dx?: number; dy?: number }> = ({ x, y, taille, zoom, dx, dy }) => {
  const id = `s${useId().replace(/[^a-z0-9]/gi, "")}`, k = taille / 456;
  return (<><svg width={0} height={0} style={{ position: "absolute" }}><clipPath id={id} clipPathUnits="userSpaceOnUse">{MORCEAUX.map((d, i) => <path key={i} d={d} transform={`translate(${x - taille / 2} ${y - taille / 2}) scale(${k}) translate(-28 -28)`} />)}</clipPath></svg><AbsoluteFill style={{ clipPath: `url(#${id})` }}><Matiere zoom={zoom} dx={dx} dy={dy} /></AbsoluteFill></>);
};

/** Les deux équerres d'acme aux coins d'une case. */
export const Equerres: React.FC<{ k?: number; couleur?: string }> = ({ k = 1, couleur = C.encre }) => (<svg width="100%" height="100%" style={{ ...plein, overflow: "visible" }} fill="none" stroke={couleur} strokeWidth={3.4}><svg x="100%" y={0} overflow="visible"><path d="M-27 21 H-15 V33" transform={`scale(${k})`} /></svg><svg x={0} y="100%" overflow="visible"><path d="M16 -32 V-18 H29" transform={`scale(${k})`} /></svg></svg>);
export const Grille: React.FC<{ pas: number; x?: number; y?: number; couleur?: string }> = ({ pas, x = 0, y = 0, couleur = C.filet }) => <div style={{ ...plein, backgroundImage: `linear-gradient(90deg, ${couleur} 2px, transparent 2px), linear-gradient(${couleur} 2px, transparent 2px)`, backgroundSize: `${pas}px ${pas}px`, backgroundPosition: `${x - 1}px ${y - 1}px` }} />;

/** LES MOTS ROULENT DANS LEUR CASE. `t` : 0 l'ancien, 1 le nouveau ; entre les deux, flou dans le sens de la course seulement. */
export const Roule: React.FC<{ a: React.ReactNode; b: React.ReactNode; t: number; h: number; droite?: boolean; flou?: number; style?: React.CSSProperties }> = ({ a, b, t, h, droite, flou = 0.06, style }) => {
  const id = `r${useId().replace(/[^a-z0-9]/gi, "")}`, v = Math.sin(Math.PI * t) * h * flou, l: React.CSSProperties = { position: "absolute", left: 0, right: 0, top: 0, height: h, display: "flex", alignItems: "center", justifyContent: droite ? "flex-end" : "flex-start" };
  if (t <= 0 || t >= 1 || a === b) return <div style={{ position: "relative", height: h, ...style }}><div style={l}>{t < 1 ? a : b}</div></div>;
  return (<div style={{ position: "relative", height: h, overflow: "hidden", ...style }}><svg width={0} height={0} style={{ position: "absolute" }}><filter id={id} x="0" y="-20%" width="100%" height="140%"><feGaussianBlur stdDeviation={`0 ${v}`} /></filter></svg>
    <div style={{ ...l, transform: `translateY(${-t * h}px)`, filter: `url(#${id})` }}>{a}</div><div style={{ ...l, transform: `translateY(${(1 - t) * h}px)`, filter: `url(#${id})` }}>{b}</div></div>);
};

/* ———————————— Le trop-plein ———————————— */
export const TEINTES = { vif: "linear-gradient(96deg,#fd6a12,#fb4a10)", clair: "linear-gradient(96deg,#fe9a4e,#fc6a2a)", rouge: "linear-gradient(96deg,#e5330a,#fb5a1c)", pale: "linear-gradient(96deg,#fbb48e,#fd8c58)" };
export type Onglet = { x: number; y: number; w: number; t?: string; i?: LucideIcon; r?: number; flou?: number; ton?: keyof typeof TEINTES; o?: number; h?: number; corps?: number };
/** Un onglet de zapier 2,9 s : 73 de haut, une pastille blanche, un titre, une croix. */
export const Onglet: React.FC<Onglet> = ({ x, y, w, t, i: I, r = 0, flou = 0, ton = "vif", o = 1, h = 73, corps }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: h * 0.17, background: TEINTES[ton], transform: `rotate(${r}deg)`, filter: flou ? `blur(${flou}px)` : undefined, opacity: o, display: "flex", alignItems: "center", gap: 16, padding: `0 ${h * 0.3}px`, ...txt, letterSpacing: "-0.02em", fontSize: corps ?? h * 0.33, fontWeight: 560, color: "#fff", boxShadow: "0 18px 34px rgba(253,93,0,.24)" }}>
    {t ? <><span style={{ width: h * 0.46, height: h * 0.46, borderRadius: h, background: "#fff", display: "grid", placeItems: "center", flex: "none" }}>{I ? <I size={h * 0.27} strokeWidth={2.2} color={C.orange} /> : null}</span><span style={{ flex: 1 }}>{t}</span><X size={h * 0.24} strokeWidth={2.2} style={{ opacity: 0.8 }} /></> : null}
  </div>
);
export const Fiche: React.FC<{ x: number; y: number; w: number; h: number; r?: number; flou?: number; o?: number; children: React.ReactNode }> = ({ x, y, w, h, r = 0, flou = 0, o = 1, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: 24, background: "linear-gradient(180deg,#fff,#f6f2f6)", transform: `rotate(${r}deg)`, filter: flou ? `blur(${flou}px)` : undefined, opacity: o, ...txt, letterSpacing: "-0.02em", color: C.encre, boxShadow: "0 30px 60px rgba(0,0,0,.5)", overflow: "hidden" }}>{children}</div>
);
/** Une touche, un seul signe. */
export const ToucheNoire: React.FC<{ x: number; y: number; taille: number; r?: number; flou?: number; icone: LucideIcon; o?: number }> = ({ x, y, taille, r = 0, flou = 0, icone: I, o = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: taille, height: taille, borderRadius: taille * 0.2, background: "linear-gradient(180deg,#2c292e,#171518)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.16), 0 24px 40px rgba(0,0,0,.6)", transform: `rotate(${r}deg)`, filter: flou ? `blur(${flou}px)` : undefined, opacity: o, display: "grid", placeItems: "center" }}><I size={taille * 0.4} strokeWidth={1.7} color="#f2eef3" /></div>
);

/* ———————————— Le champ ———————————— */
export const CHOIX = ["Commerce de gros et quincaillerie", "BTP", "Architectes"];
/** Le champ de zapier (5,8 s puis 7,9 s, la caméra dessus). Repère : la phrase et le champ commencent à x = 342, le champ à y = 421. */
export const Champ: React.FC<{ s: number; x: number; y: number; saisie: string; bouton?: number; curseur?: boolean; flou?: number; titre?: React.ReactNode; choix?: number[] }> = ({ s, x, y, saisie, bouton = 0, curseur, flou = 0, titre = "Choisissez votre métier.", choix = [1, 1, 1] }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1500, height: 1080, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})`, ...txt, color: "#fff" }}>
    <div style={{ position: "absolute", left: 344, top: 272, display: "flex", alignItems: "center", gap: 8, fontSize: 19, fontWeight: 520 }}><Symbole taille={20} couleur="#fff" />Omega</div>
    <div style={{ position: "absolute", left: 340, top: 326, fontSize: 62, fontWeight: 520, letterSpacing: "-0.04em" }}>{titre}</div>
    <div style={{ position: "absolute", left: 1040, top: 342, width: 100, height: 40, boxSizing: "border-box", borderRadius: 8, border: "1.5px solid rgba(255,255,255,.62)", display: "grid", placeItems: "center", fontSize: 19, letterSpacing: "-0.02em" }}>Métiers</div>
    <div style={{ position: "absolute", left: 342, top: 421, width: 800, height: 122, borderRadius: 24, background: "linear-gradient(96deg,#fff8f1,#ffe9dc 55%,#fff1ea)", boxShadow: "0 0 0 2px #fd6a1c, 0 20px 44px rgba(150,30,0,.30)", display: "flex", alignItems: "center", padding: "0 32px 0 30px", boxSizing: "border-box", color: C.encre, fontSize: 34, letterSpacing: "-0.03em" }}>
      <Symbole taille={42} couleur={C.orange} style={{ marginRight: 22 }} />
      <span style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 7 }}>{saisie}{curseur ? <span style={{ width: 20, height: 4.5, background: C.orange, marginBottom: 5 }} /> : null}</span>
      <span style={{ position: "relative", width: 48, height: 48, display: "grid", placeItems: "center" }}><span style={{ position: "absolute", inset: -8, borderRadius: 40, background: "#fff", boxShadow: "0 6px 14px rgba(150,40,0,.18)", transform: `scale(${bouton})` }} /><ArrowRight size={30} strokeWidth={2} style={{ position: "relative" }} /></span>
    </div>
    {CHOIX.map((t, i) => <div key={t} style={{ position: "absolute", left: 416, top: 592 + i * 52, fontSize: 28, fontWeight: 520, letterSpacing: "-0.025em", opacity: [1, 0.66, 0.36][i] * choix[i], transform: `translateY(${(1 - choix[i]) * 22}px)`, filter: `blur(${[0, 1.4, 3][i] + flou + (1 - choix[i]) * 6}px)` }}>{t}</div>)}
  </div>
);
/** La flèche de zapier : noire, bord blanc. */
export const Fleche: React.FC<{ x: number; y: number; taille: number; r?: number }> = ({ x, y, taille, r = 0 }) => <svg viewBox="0 0 24 24" width={taille} height={taille} style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)`, transformOrigin: "20% 10%", filter: "drop-shadow(0 8px 10px rgba(80,20,0,.28))" }}><path d="M5 2.2 L5 19.4 L9.3 15.6 L12.1 21.9 L15.6 20.4 L12.8 14.3 L18.5 13.9 Z" fill={C.encre} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>;

/* ———————————— Les cartes ———————————— */
/** Une carte, une chose à lire. Mesures de 21st.dev à l'échelle K. Largeur 320, lignes de 12 sur 16, rond de 16, filets : 28339. */
export const K = 3.5, LC = 320 * K, HL = 44 * K;
const G = { noir: C.encre, gris: "#8b8790", clair: "#b9b5be" };
export const Carte: React.FC<{ x: number; y: number; w?: number; flou?: number; o?: number; children: React.ReactNode }> = ({ x, y, w = LC, flou = 0, o = 1, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, borderRadius: 12 * K, background: "#fff", boxShadow: "0 0 0 1.5px rgba(80,30,10,.07), 0 6px 16px rgba(120,50,20,.05), 0 70px 120px -30px rgba(170,60,10,.24)", ...txt, letterSpacing: "-0.034em", color: G.noir, fontSize: 14 * K, filter: flou ? `blur(${flou}px)` : undefined, opacity: o }}>{children}</div>
);
/** LA CASE : la ligne choisie, dans la matière, qui dépasse de la carte de chaque côté. Elle porte le métier d'un plan à l'autre. */
export const Case: React.FC<{ h?: number; sort?: number; dx?: number; children: React.ReactNode }> = ({ h = HL, sort = 46, dx = 0, children }) => (
  <div style={{ position: "relative", height: h, margin: `0 ${-sort}px`, borderRadius: 26, boxShadow: "0 34px 60px -14px rgba(214,62,0,.42)" }}><div style={{ ...plein, borderRadius: 26, overflow: "hidden" }}><Matiere zoom={1.9} dx={-150 + dx} dy={-20} grain={0.3} /></div>
    <div style={{ ...plein, padding: `0 ${16 * K + sort}px`, display: "flex", alignItems: "center", gap: 12 * K, color: "#fff", fontWeight: 520 }}>{children}</div></div>
);
export const Rond: React.FC<{ choisi?: boolean }> = ({ choisi }) => <span style={{ width: 16 * K, height: 16 * K, flex: "none", borderRadius: 60, boxSizing: "border-box", border: choisi ? undefined : `3px solid ${C.filet}`, background: choisi ? "#fff" : undefined, display: "grid", placeItems: "center" }}>{choisi ? <span style={{ width: 7 * K, height: 7 * K, borderRadius: 30, background: C.orange }} /> : null}</span>;
/** L'interrupteur d'un réglage, d'après 21st.dev 29793 (relevé sur l'aperçu : 36 sur 21, bouton de 16,5). `t` : 0 éteint, 1 allumé. */
export const Inter: React.FC<{ t: number; pale?: boolean }> = ({ t, pale }) => <span style={{ position: "relative", width: 36 * K, height: 21 * K, flex: "none", borderRadius: 60, background: "#e9e6eb", overflow: "hidden" }}><span style={{ ...plein, background: pale ? "#c4c0c9" : G.noir, opacity: Math.min(1, t * 1.25) }} /><span style={{ position: "absolute", top: 2.25 * K, left: (2.25 + t * 15) * K, width: 16.5 * K, height: 16.5 * K, borderRadius: 60, background: "#fff", boxShadow: "0 3px 8px rgba(0,0,0,.16)" }} /></span>;
export const LigneCarte: React.FC<{ filet?: boolean; ton?: keyof typeof G; children: React.ReactNode }> = ({ filet, ton = "gris", children }) => <div style={{ height: HL, margin: `0 ${16 * K}px`, boxSizing: "border-box", borderTop: filet ? `2px solid ${C.cellule}` : undefined, display: "flex", alignItems: "center", gap: 12 * K, color: G[ton], fontWeight: ton === "noir" ? 500 : 420 }}>{children}</div>;
/** Une ligne pointée, un point : 26 sur 12 font 312. D'après la grille de points de 21st.dev 44867 (relevé sur l'aperçu), points agrandis et découpés dans la matière. */
export const Points: React.FC<{ cols: number; rangs: number; pas: number; r: number }> = ({ cols, rangs, pas, r }) => { const m = `radial-gradient(circle at 50% 50%, #000 ${r}px, transparent ${r + 1}px)`; return <div style={{ position: "relative", width: cols * pas, height: rangs * pas, WebkitMaskImage: m, maskImage: m, WebkitMaskSize: `${pas}px ${pas}px`, maskSize: `${pas}px ${pas}px` }}><Matiere zoom={1.25} dx={-60} grain={0.2} /></div>; };
/** Les hauteurs des barres de l'onde : calculées, sans hasard. */
export const barres = (h: number, n: number, e: number) => Array.from({ length: n }, (_, i) => { const v = Math.abs(Math.sin(i * 0.31 + 0.6)) * 0.62 + Math.abs(Math.sin(i * 1.93)) * 0.38, c = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.112 + 0.55)); return Math.max(e, h * v * c); });
/** L'onde d'une dictée, d'après 21st.dev 45626 (relevé sur l'aperçu : barres rondes, jouées puis grises). `pousse` : la hauteur de chaque barre pendant qu'elle naît. */
export const Onde: React.FC<{ w: number; h: number; n: number; joue: number; pousse?: (i: number) => number }> = ({ w, h, n, joue, pousse = () => 1 }) => {
  const id = `o${useId().replace(/[^a-z0-9]/gi, "")}`, pas = w / n, e = pas * 0.52, B = barres(h, n, e).map((b, i) => Math.max(e, b * pousse(i)));
  const barre = (i: number, c?: string) => <rect key={i} x={i * pas + (pas - e) / 2} y={(h - B[i]) / 2} width={e} height={B[i]} rx={e / 2} fill={c} />, k = Math.round(n * joue);
  return <div style={{ position: "relative", width: w, height: h }}><svg width={w} height={h} style={plein}><clipPath id={id} clipPathUnits="userSpaceOnUse">{B.slice(0, k).map((_, i) => barre(i))}</clipPath>{B.map((_, i) => i >= k ? barre(i, "#dfdbe2") : null)}</svg><div style={{ ...plein, clipPath: `url(#${id})` }}><Matiere zoom={1.25} dx={-60} grain={0.2} /></div></div>;
};
/** Le jour : presque blanc, la grille d'acme, et la même lumière orange, très loin, qui entre par deux coins. */
export const Jour: React.FC<{ dx?: number; dy?: number; gx?: number; gy?: number; pas?: number }> = ({ dx = 0, dy = 0, gx = 0, gy = 0, pas = 160 }) => (<><AbsoluteFill style={{ background: "#fdfafb" }} /><Grille pas={pas} x={dx + gx} y={dy + gy - 19} couleur="#f3edef" />
  <div style={{ position: "absolute", left: 980 + dx, top: 330 + dy, width: 1700, height: 1300, background: "radial-gradient(closest-side,rgba(253,110,30,.50),rgba(253,140,80,.30) 38%,rgba(253,180,140,.12) 68%,transparent)" }} /><div style={{ position: "absolute", left: -800 + dx, top: -760 + dy, width: 1600, height: 1200, background: "radial-gradient(closest-side,rgba(253,130,60,.40),rgba(253,170,120,.20) 45%,transparent)" }} /><Grain force={0.07} /></>);
export const Vue: React.FC<{ s: number; x: number; y: number; children: React.ReactNode }> = ({ s, x, y, children }) => <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` }}>{children}</div>;
