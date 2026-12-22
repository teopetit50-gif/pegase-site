import React, { useId } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ArrowRight, Check, LucideIcon, X } from "lucide-react";
import { MORCEAUX } from "../../kit/morceaux";
import { GEIST, MONO } from "../../kit/theme";
import { ARCHI, GROS, MENU, Metier } from "./metiers";

/** Les pièces du film 5 : la matière orange, le symbole, la case, les petites fenêtres, le champ et le logiciel. */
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
export type Onglet = { x: number; y: number; w: number; t?: string; i?: LucideIcon; r?: number; flou?: number; ton?: keyof typeof TEINTES; o?: number; h?: number };
/** Un onglet de zapier 2,9 s : 73 de haut, une pastille blanche, un titre, une croix. */
export const Onglet: React.FC<Onglet> = ({ x, y, w, t, i: I, r = 0, flou = 0, ton = "vif", o = 1, h = 73 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: h * 0.17, background: TEINTES[ton], transform: `rotate(${r}deg)`, filter: flou ? `blur(${flou}px)` : undefined, opacity: o, display: "flex", alignItems: "center", gap: 16, padding: `0 ${h * 0.3}px`, ...txt, letterSpacing: "-0.02em", fontSize: h * 0.33, fontWeight: 560, color: "#fff", boxShadow: "0 18px 34px rgba(253,93,0,.24)" }}>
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
export const CHOIX = ["Commerce de gros et quincaillerie", "BTP", "Architectes", "Votre métier n’est pas dans la liste ?", "Omega se règle pour toute entreprise."];
/** Le champ de zapier (5,8 s puis 7,9 s, la caméra dessus). Repère : la phrase et le champ commencent à x = 342, le champ à y = 421. */
export const Champ: React.FC<{ s: number; x: number; y: number; saisie: string; bouton?: number; curseur?: boolean; flou?: number }> = ({ s, x, y, saisie, bouton = 0, curseur, flou = 0 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1500, height: 1080, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})`, ...txt, color: "#fff" }}>
    <div style={{ position: "absolute", left: 344, top: 272, display: "flex", alignItems: "center", gap: 8, fontSize: 19, fontWeight: 520 }}><Symbole taille={20} couleur="#fff" />Omega</div>
    <div style={{ position: "absolute", left: 340, top: 326, fontSize: 62, fontWeight: 520, letterSpacing: "-0.04em" }}>Choisissez votre métier.</div>
    <div style={{ position: "absolute", left: 1040, top: 342, width: 100, height: 40, boxSizing: "border-box", borderRadius: 8, border: "1.5px solid rgba(255,255,255,.62)", display: "grid", placeItems: "center", fontSize: 19, letterSpacing: "-0.02em" }}>Métiers</div>
    <div style={{ position: "absolute", left: 342, top: 421, width: 800, height: 122, borderRadius: 24, background: "linear-gradient(96deg,#fff8f1,#ffe9dc 55%,#fff1ea)", boxShadow: "0 0 0 2px #fd6a1c, 0 20px 44px rgba(150,30,0,.30)", display: "flex", alignItems: "center", padding: "0 32px 0 30px", boxSizing: "border-box", color: C.encre, fontSize: 34, letterSpacing: "-0.03em" }}>
      <span style={{ width: 48, height: 48, borderRadius: 12, background: C.orange, display: "grid", placeItems: "center", marginRight: 22, flex: "none" }}><Symbole taille={30} couleur="#fff" /></span>
      <span style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 7 }}>{saisie}{curseur ? <span style={{ width: 20, height: 4.5, background: C.orange, marginBottom: 5 }} /> : null}</span>
      <span style={{ position: "relative", width: 48, height: 48, display: "grid", placeItems: "center" }}><span style={{ position: "absolute", inset: -8, borderRadius: 40, background: "#fff", boxShadow: "0 6px 14px rgba(150,40,0,.18)", transform: `scale(${bouton})` }} /><ArrowRight size={30} strokeWidth={2} style={{ position: "relative" }} /></span>
    </div>
    {CHOIX.map((t, i) => <div key={t} style={{ position: "absolute", left: 416, top: 592 + i * 52, fontSize: 28, fontWeight: 520, letterSpacing: "-0.025em", opacity: [1, 0.92, 0.72, 0.5, 0.3][i], filter: `blur(${[0, 0.4, 1.4, 2.6, 4][i] + flou}px)` }}>{t}</div>)}
  </div>
);
/** La flèche de zapier : noire, bord blanc. */
export const Fleche: React.FC<{ x: number; y: number; taille: number; r?: number }> = ({ x, y, taille, r = 0 }) => <svg viewBox="0 0 24 24" width={taille} height={taille} style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)`, transformOrigin: "20% 10%", filter: "drop-shadow(0 8px 10px rgba(80,20,0,.28))" }}><path d="M5 2.2 L5 19.4 L9.3 15.6 L12.1 21.9 L15.6 20.4 L12.8 14.3 L18.5 13.9 Z" fill={C.encre} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>;

/* ———————————— Le logiciel ———————————— */
export const LW = 1760, LH = 1012;
const carte: React.CSSProperties = { position: "absolute", left: 1200, width: 540, boxSizing: "border-box", border: `1.5px solid ${C.filet}`, borderRadius: 20, background: "#fff" };
/**
 * Omega, réglé pour un métier : menu, tableau, deux cartes. Tailles d'hercules (6,5 à 8,5 s).
 * `t(x, y)` : où en est chaque case, 0 commerce de gros, 1 architectes. Le même écran, seuls les mots roulent.
 */
export const Logiciel: React.FC<{ t?: (x: number, y: number) => number; sansMenu?: boolean; monte?: number }> = ({ t = () => 0, sansMenu, monte = 1 }) => {
  const g = GROS, a = ARCHI, R = (x: number, y: number, h: number, f: (m: Metier) => React.ReactNode, droite?: boolean, style?: React.CSSProperties) => <Roule a={f(g)} b={f(a)} t={t(x, y)} h={h} droite={droite} style={style} />;
  const ici = (x: number, y: number, w: number, c: React.ReactNode, s?: React.CSSProperties) => <div style={{ position: "absolute", left: x, top: y, width: w, ...s }}>{c}</div>;
  const etat = (n: string, vif?: boolean, taille = 20) => <span style={{ height: taille * 1.8, borderRadius: 40, padding: `0 ${taille * 0.75}px`, display: "inline-flex", alignItems: "center", fontSize: taille, fontWeight: 520, letterSpacing: "-0.02em", background: vif ? C.orange : C.cellule, color: vif ? "#fff" : C.encre }}>{n}</span>;
  return (
    <div style={{ position: "relative", width: LW, height: LH, borderRadius: 26, background: "#fff", overflow: "hidden", boxShadow: `0 0 0 1.5px ${C.filet}, 0 40px 90px rgba(60,30,20,.10)`, ...txt, letterSpacing: "-0.028em", color: C.encre, fontSize: 24 }}>
      <svg width={LW} height={LH} style={plein} stroke={C.filet} strokeWidth={1.5}><path d={`M0 84H${LW}M300 84V${LH}M300 256H1180M1180 84V${LH}` + Array.from({ length: 8 }, (_, i) => `M328 ${342 + i * 78}H1160`).join("")} /></svg>
      {ici(28, 0, 1700, <><Symbole taille={34} couleur={C.encre} /><span style={{ fontSize: 28, fontWeight: 540 }}>Omega</span></>, { height: 84, display: "flex", alignItems: "center", gap: 14 })}
      {ici(300, 16, 262, <><div style={{ ...plein, background: C.peche }} />{R(300, 16, 52, (m) => m.nom, false, { marginLeft: 26, fontSize: 25, fontWeight: 460 })}<Equerres k={0.5} /></>, { height: 52 })}
      {ici(1200, 0, 290, "omegaai.fr", { height: 84, lineHeight: "84px", textAlign: "right", fontFamily: MONO, fontSize: 20, letterSpacing: "-0.04em", color: C.gris })}
      {ici(1510, 16, 230, R(1510, 16, 52, (m) => <span style={{ width: "100%", textAlign: "center" }}>{m.valider}</span>), { height: 52, borderRadius: 12, background: C.orange, color: "#fff", fontSize: 22, fontWeight: 540 })}
      {sansMenu ? null : <>{MENU.map(([I, n], i) => <React.Fragment key={n}>{ici(28, 104 + i * 60, 260, <><I size={24} strokeWidth={1.7} color={C.gris} />{n}</>, { height: 60, display: "flex", alignItems: "center", gap: 16, fontSize: 23 })}</React.Fragment>)}
        {ici(28, 548, 260, "votre métier", { fontFamily: MONO, fontSize: 18, letterSpacing: "-0.04em", color: C.gris })}
        {g.plus.map((_, i) => <React.Fragment key={i}>{ici(12, 582 + i * 64, 276, R(12, 582 + i * 64, 58, (m) => { const [I, n] = m.plus[i]; return <span style={{ display: "flex", alignItems: "center", gap: 16, paddingLeft: 16 }}><I size={24} strokeWidth={1.7} />{n}</span>; }), { height: 58, borderRadius: 12, background: i ? "#fdeade" : C.peche, fontSize: 23, fontWeight: 460 })}</React.Fragment>)}</>}
      {ici(328, 112, 600, R(328, 112, 54, (m) => m.titre), { fontSize: 42, letterSpacing: "-0.042em", fontWeight: 460 })}{ici(328, 168, 400, R(328, 168, 32, (m) => m.filtre), { fontSize: 22, color: C.gris })}
      {[0, 1, 2, 3].map((k) => <React.Fragment key={k}>{ici([328, 600, 770, 960][k], 222, [270, 170, 120, 200][k], R(328 + k * 200, 222, 32, (m) => m.cols[k], k > 0), { fontSize: 19, color: C.gris })}</React.Fragment>)}
      {g.lignes.map((_, i) => { const y = 264 + i * 78; return (<React.Fragment key={i}>
        {ici(328, y + 9, 330, R(328, y, 34, (m) => m.lignes[i][0]), { fontWeight: 540 })}{ici(328, y + 41, 330, R(400, y, 26, (m) => m.lignes[i][1]), { fontSize: 19, color: C.gris })}
        {ici(600, y + 16, 170, R(640, y, 44, (m) => m.lignes[i][2], true))}{ici(770, y + 16, 120, R(800, y, 44, (m) => m.lignes[i][3], true), { color: C.gris })}
        {ici(940, y + 17, 220, R(960, y, 42, (m) => etat(m.lignes[i][4], m.lignes[i][5]), true))}
      </React.Fragment>); })}
      {ici(328, 906, 560, R(328, 906, 90, (m) => m.regard), { fontSize: 25 })}{ici(860, 926, 300, R(860, 906, 50, (m) => <span style={{ border: `1.5px solid ${C.filet}`, borderRadius: 12, height: 48, padding: "0 22px", display: "flex", alignItems: "center", fontSize: 22, fontWeight: 520 }}>{m.voir}</span>, true))}
      <div style={{ ...carte, top: 108, height: 376 }}>
        {ici(28, 24, 480, R(1200, 108, 30, (m) => m.a.nom), { fontSize: 22, color: C.gris })}
        {ici(28, 58, 480, R(1200, 160, 74, (m) => <span style={{ display: "flex", alignItems: "baseline", gap: 14 }}><span style={{ fontSize: 60, fontWeight: 560, letterSpacing: "-0.05em" }}>{Math.round(+m.a.chiffre * monte)}</span><span style={{ fontSize: 26 }}>{m.a.suite}</span></span>))}
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 28, right: 28, top: 148 + i * 72, height: 72, borderTop: `1.5px solid ${C.filet}` }}>
          {ici(0, 14, 70, R(1200, 260 + i * 70, 44, (m) => m.a.lignes[i][0]), { fontFamily: MONO, fontSize: 21, letterSpacing: "-0.04em" })}{ici(74, 14, 260, R(1270, 260 + i * 70, 44, (m) => m.a.lignes[i][1]), { fontSize: 23, fontWeight: 520 })}{ici(200, 14, 282, R(1500, 260 + i * 70, 44, (m) => etat(m.a.lignes[i][2], m.a.lignes[i][3], 18.5), true))}
        </div>)}
      </div>
      <div style={{ ...carte, top: 508, height: 400 }}>
        {ici(28, 24, 300, R(1200, 508, 30, (m) => m.b.nom), { fontSize: 22, color: C.gris })}{ici(228, 24, 282, R(1500, 508, 30, (m) => m.b.suite, true), { fontSize: 19, color: C.gris })}
        {[0, 1, 2, 3].map((i) => { const k = t(1200, 580 + i * 80), v = g.b.lignes[i][1] * (1 - k) + a.b.lignes[i][1] * k; return (<div key={i} style={{ position: "absolute", left: 28, right: 28, top: 72 + i * 78, height: 78 }}>
          {ici(0, 6, 300, R(1200, 580 + i * 80, 34, (m) => m.b.lignes[i][0]), { fontSize: 23, fontWeight: 520 })}{ici(200, 6, 282, R(1500, 580 + i * 80, 34, (m) => <span style={{ color: m.b.lignes[i][3] ? "#e24a00" : C.gris, fontWeight: m.b.lignes[i][3] ? 540 : 400 }}>{m.b.lignes[i][2]}</span>, true), { fontSize: 20 })}
          <div style={{ position: "absolute", left: 0, right: 0, top: 48, height: 9, borderRadius: 9, background: C.cellule }}><div style={{ width: `${v}%`, height: 9, borderRadius: 9, background: i === 1 ? C.orange : C.encre }} /></div>
        </div>); })}
      </div>
    </div>
  );
};
/** La caméra sur le logiciel. */
export const Vue: React.FC<{ s: number; x: number; y: number; children: React.ReactNode }> = ({ s, x, y, children }) => <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` }}>{children}</div>;
export const Coche: React.FC<{ taille: number; fait?: boolean; pale?: boolean }> = ({ taille, fait, pale }) => <span style={{ width: taille, height: taille, borderRadius: taille, boxSizing: "border-box", flex: "none", display: "grid", placeItems: "center", background: fait ? C.orange : "transparent", border: fait ? undefined : `2.5px solid ${pale ? "#d5d1d8" : C.orange}` }}>{fait ? <Check size={taille * 0.62} strokeWidth={3} color="#fff" /> : null}</span>;
