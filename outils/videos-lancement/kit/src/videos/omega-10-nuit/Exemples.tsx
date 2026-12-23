import { Sparkle, Upload } from "lucide-react";
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { alpha, IMPRIME, INTER, melange, mix, MONO } from "../../kit/theme";
import { Registre } from "./Cartes";
import { abs, Clairiere, Grain, N, Nu, Paysage, titre } from "./Pieces";

/**
 * LES PLANS PRIS AUX EXEMPLES (EXEMPLES.md) : tables, ramp, northline. Places, largeurs, tailles, rayons et filets relevés sur eux,
 * ramenés à 1920 de large ; couleurs de notre film ; mots et données d'Omega. D'un logiciel entier, on ne garde que la lumière et le mouvement :
 * une seule chose à lire par plan (FINITIONS, première section).
 */
const ui: React.CSSProperties = { fontFamily: INTER, letterSpacing: "-0.02em", color: N.encre, whiteSpace: "nowrap", lineHeight: 1.2, fontWeight: 500 };

/* ───────── tables : la grande lumière bleue ───────── */
export const Lumiere: React.FC = () => (<AbsoluteFill style={{ background: "#3f7be8", overflow: "hidden" }}><svg width="1920" height="1080" style={{ position: "absolute" }}>
  <defs>
    {[1, 9, 14, 46, 90, 150].map((s) => <filter key={s} id={`f${s}`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={s} /></filter>)}
    <linearGradient id="lame" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6fa4fb" /><stop offset=".5" stopColor="#b5d1ff" /><stop offset="1" stopColor="#7fb0fd" /></linearGradient>
    <linearGradient id="coin" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#8fbaff" /><stop offset="1" stopColor="#d6e6ff" /></linearGradient>
    <clipPath id="droite"><path d="M1592,-20 C1420,190 1290,420 1190,690 C1130,850 1085,970 1040,1100 L1960,1100 L1960,-20 Z" /></clipPath>
  </defs>
  <rect width="1920" height="1080" fill="#4a86ee" />
  <ellipse cx="260" cy="110" rx="560" ry="250" fill="#9cc4ff" filter="url(#f90)" /><ellipse cx="930" cy="-40" rx="420" ry="210" fill="#76a9fa" filter="url(#f90)" />
  <ellipse cx="860" cy="520" rx="560" ry="230" fill="#2258c9" filter="url(#f150)" /><ellipse cx="1040" cy="380" rx="330" ry="260" fill="#2a63d6" filter="url(#f90)" opacity=".8" />
  <ellipse cx="560" cy="1060" rx="520" ry="190" fill="#86b5fd" filter="url(#f90)" /><ellipse cx="60" cy="600" rx="240" ry="240" fill="#6ea2f8" filter="url(#f90)" />
  <path d="M-10,470 L300,1100 L-10,1100 Z" fill="url(#coin)" /><path d="M-10,470 L300,1100" stroke="#fff" strokeWidth="5" opacity=".75" /><path d="M-10,470 L300,1100" stroke="#fff" strokeWidth="16" opacity=".35" filter="url(#f14)" />
  <g transform="translate(400 0)"><g clipPath="url(#droite)"><rect x="1000" width="960" height="1100" fill="#5f97f5" /><path d="M1960,-60 C1700,90 1480,420 1330,1140 L1960,1140 Z" fill="#ffffff" filter="url(#f46)" /><ellipse cx="1730" cy="520" rx="150" ry="300" fill="#b9c6dc" filter="url(#f90)" opacity=".85" /><ellipse cx="1600" cy="60" rx="150" ry="150" fill="#7eaefb" filter="url(#f90)" opacity=".7" /></g>
  <path d="M1540,-20 C1376,190 1246,420 1146,690 C1086,850 1041,970 996,1100" fill="none" stroke="#2a5fd0" strokeWidth="64" opacity=".55" filter="url(#f46)" />
  <g clipPath="url(#droite)"><path d="M1600,-20 C1430,190 1302,420 1202,690 C1142,850 1097,970 1052,1100 L1100,1100 C1146,970 1190,856 1246,716 C1346,460 1476,226 1654,-20 Z" fill="url(#lame)" filter="url(#f9)" /></g>
  <path d="M1592,-20 C1420,190 1290,420 1190,690 C1130,850 1085,970 1040,1100" fill="none" stroke="#fff" strokeWidth="14" opacity=".45" filter="url(#f14)" /><path d="M1592,-20 C1420,190 1290,420 1190,690 C1130,850 1085,970 1040,1100" fill="none" stroke="#eaf2ff" strokeWidth="6.500" opacity=".86" filter="url(#f1)" /></g>
</svg><Grain o={0.05} /></AbsoluteFill>);
/** Une phrase, un mot dans le bloc. Le mot change quatre fois. */
export const MOTS = ["facture", "commande", "demande", "réponse"];
export const Bleu: React.FC<{ mot?: number }> = ({ mot = 0 }) => (<><Lumiere /><div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 490, height: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 72, fontWeight: 500, letterSpacing: "-0.028em", color: "#fff" }}>Vous traitez chaque<span style={{ height: 76, display: "flex", alignItems: "center", padding: "0 8px 4px", background: "rgba(232,240,255,.9)", color: "#0d1220" }}>{MOTS[mot]}</span>à la main.</div></>);

/** La lune du film, dessinée comme leur signe : un trait plein, en couleur. */
const croissant = (r: number) => { const a = (12500 - r * r) / 100, h = Math.sqrt(10000 - a * a), n = (v: number) => v.toFixed(1); return `M${n(0.8 * a - 0.6 * h)} ${n(-0.6 * a - 0.8 * h)} A100 100 0 1 0 ${n(0.8 * a + 0.6 * h)} ${n(-0.6 * a + 0.8 * h)} A${r} ${r} 0 1 1 ${n(0.8 * a - 0.6 * h)} ${n(-0.6 * a - 0.8 * h)}Z`; };
export const Lune: React.FC<{ t: number }> = ({ t }) => <svg width={t} height={t} viewBox="-108 -108 216 216" style={{ flex: "none", overflow: "visible" }}><path d={croissant(80)} fill={N.vif} stroke={N.vif} strokeWidth="13" strokeLinejoin="round" /></svg>;
export const Blanc: React.FC<{ reste?: boolean }> = ({ reste }) => (<AbsoluteFill style={{ background: "#f7f8fa" }}><div style={{ ...abs(300, 180, 1320, 700), background: "radial-gradient(50% 50% at 50% 46%, rgba(205,219,243,.72) 0%, rgba(218,230,250,.55) 38%, rgba(230,238,252,.3) 68%, rgba(247,248,250,0) 100%)" }} /><Grain o={0.04} />
  <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 480, height: 121, display: "flex", alignItems: "center", justifyContent: "center", gap: 29, fontSize: 84, fontWeight: 450, letterSpacing: "-0.035em" }}><span style={{ height: 99, display: "flex", alignItems: "center", padding: "0 10px 4px 8px", background: reste ? "linear-gradient(90deg,#bdd4fd 0%,#cfe0fe 40%,#e7effe 100%)" : "linear-gradient(90deg,#d5e4fe 0%,#a9c7fc 26%,#c3d8fd 52%,#dce8fe 78%,#eaf1ff 100%)" }}>{reste ? "Fait la nuit" : "Et si c’était fait la nuit ?"}</span><Lune t={80} /></div></AbsoluteFill>);

/* ───────── ramp : le fond, la zone de dépôt, la feuille ───────── */
/** Leur grand curseur : une pointe sans tige, cernée de blanc. */
const Pointe: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <svg viewBox="0 0 40 46" width={t} height={t * 1.15} style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: "drop-shadow(0 7px 9px rgba(12,20,40,.32))" }}><path d="M4 3 L35 23.500 Q37 26 33.500 26.800 L21.500 29 L15.500 40.500 Q13.200 43 12 39.500 L2 5.200 Q1.800 2.400 4 3 Z" fill="#101216" stroke="#fff" strokeWidth="8" strokeLinejoin="round" paintOrder="stroke" /></svg>;
export const Brume: React.FC = () => (<><Paysage nom="nuit" flou={150} zoom={1.5} dy={120} nuance="brightness(.95)" />
  <AbsoluteFill style={{ background: "radial-gradient(60% 80% at 34% 16%, rgba(160,186,222,.42), rgba(160,186,222,0) 72%), linear-gradient(98deg,rgba(66,92,138,.5) 0%,rgba(92,120,166,.42) 46%,rgba(26,42,76,.82) 100%), linear-gradient(180deg,rgba(24,38,70,0) 60%,rgba(24,38,70,.4) 100%)" }} />
  <svg width="1920" height="1080" style={{ position: "absolute" }}>{Array.from({ length: 64 * 22 }, (_, k) => { const i = k % 64, j = (k / 64) | 0, x = 20 + i * 30, y = 440 + j * 30, bas = j / 21, v = random(`p${k}`); return v < 0.07 + bas * 0.46 ? <circle key={k} cx={x} cy={y} r="2.300" fill="#fff" opacity={(0.16 + 0.5 * random(`o${k}`)) * (0.35 + bas * 0.65)} /> : null; })}</svg><Grain o={0.05} /></>);
const Signes = ({ tirets = 1 }: { tirets?: number }) => (<><svg width="680" height="622" style={{ position: "absolute", opacity: tirets }}><rect x="1" y="1" width="678" height="620" rx="8" fill="none" stroke="#33415c" strokeWidth="2" strokeDasharray="7 5.500" /></svg><Upload size={62} strokeWidth={2.1} color="#5a657a" style={{ position: "absolute", left: 309, top: 250 }} /><div style={{ position: "absolute", left: 0, right: 0, top: 334, textAlign: "center", fontSize: 37, letterSpacing: "-0.03em", fontWeight: 450, color: "#5a657a" }}>Déposez vos factures</div></>);
/** Les mots de la zone pendant que la barre se ramasse : ils sont là avant qu'elle freine. (cx, cy) : le centre de la forme. */
export const ZoneMots: React.FC<{ cx: number; cy: number; o: number }> = ({ cx, cy, o }) => <div style={{ ...ui, ...abs(cx - 340, cy - 311, 680, 622), opacity: o, filter: o < 1 ? `blur(${9 * (1 - o)}px)` : undefined }}><Signes tirets={0} /></div>;
/** `z` : taille de la zone ; `bleu` : un fichier la survole ; `o` : son bord en tirets ; `fx`, `fy`, `fs` : le fichier et sa pointe. `nu` : sans le fond. */
export const Depot: React.FC<{ nu?: boolean; z?: number; bleu?: number; o?: number; fx?: number; fy?: number; fs?: number }> = ({ nu, z = 1, bleu = 1, o = 1, fx = 0, fy = 0, fs = 1 }) => (<>{nu ? null : <Brume />}
  <div style={{ ...ui, ...abs(620, 231, 680, 622), transform: `scale(${z})`, background: `rgba(${[mix(206, 186, bleu), mix(216, 206, bleu), mix(232, 243, bleu)].map(Math.round).join(",")},${mix(0.7, 0.86, bleu)})`, borderRadius: 9 }}><Signes tirets={o} /></div>
  {fs > 0 ? <div style={{ ...abs(1146 + fx, 588 + fy, 144, 178), background: "linear-gradient(180deg,#fff,#f3f5f9)", borderRadius: 15, transform: fs === 1 ? "rotate(-7deg)" : `translate(${(1 - fs) * 32}px,${(1 - fs) * 54}px) rotate(-7deg) scale(${fs})`, boxShadow: "0 18px 34px rgba(20,32,58,.28), 0 2px 5px rgba(20,32,58,.16)" }}>{[88, 104, 72].map((w, i) => <span key={w} style={{ ...abs(20, 17 + i * 12, w, 5), borderRadius: 3, background: "#d5dae3" }} />)}<div style={{ ...ui, ...abs(20, 60, 104, 98), borderRadius: 9, background: "linear-gradient(180deg,#4585f8,#2263e6)", color: "#fff", display: "grid", placeItems: "center", fontSize: 38, fontWeight: 700 }}>PDF</div></div> : null}
  <Pointe x={1240 + fx} y={722 + fy} t={74} /></>);

const LIGNES = [["Cartouche d’encre noire", "1 240,00 €"], ["Ramette A4, carton de 5", "480,00 €"], ["Classeur à levier", "360,00 €"]];
/** La feuille s'ouvre ; tout est pâle, sauf la ligne lue. Une étiquette s'y accroche. */
/** `lu` : le surlignage a parcouru la ligne ; `note` : l'étiquette est accrochée. */
export const Feuille: React.FC<{ nu?: boolean; lu?: number; note?: number }> = ({ nu, lu = 1, note = 1 }) => (<>{nu ? null : <Brume />}
  <div style={{ ...abs(381, 152, 1172, 1000), fontFamily: "'Baskervville', serif", fontFeatureSettings: '"lnum","tnum"', background: "#fff", boxShadow: "0 30px 80px rgba(16,28,56,.34)", color: "#b3b8c0", fontSize: 38, whiteSpace: "nowrap" }}>
    <div style={{ textAlign: "center", fontFamily: IMPRIME, fontWeight: 800, fontVariationSettings: '"opsz" 6', fontSize: 48, marginTop: 92, letterSpacing: "0.03em", color: "#767d88" }}>PAPETERIES DUMAS</div><div style={{ textAlign: "center", marginTop: 14, fontSize: 34 }}>Facture</div>
    <div style={{ margin: "66px 100px 0" }}>{LIGNES.map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "17px 0 19px", borderBottom: "2px solid #eceef2" }}><span>{a}</span><span>{b}</span></div>)}</div>
    <div style={{ margin: "46px 72px 0", padding: "20px 28px 24px", background: `linear-gradient(#cfe0fe,#cfe0fe) 0 0/${lu * 100}% 100% no-repeat`, color: melange("#b3b8c0", "#0f1a33", lu * 1.4), display: "flex", justifyContent: "space-between", fontSize: 50, fontWeight: 700 }}><span>Total à régler</span><span>2 496,00 €</span></div>
    <div style={{ margin: "54px 100px 0", fontSize: 34, lineHeight: 1.6, color: "#d3d7dd" }}>Règlement à trente jours, par virement.<br />Marchandise livrée au dépôt nord.</div></div>
  <div style={{ ...ui, ...abs(1446, 800, undefined, 92), opacity: Math.min(1, note * 2), transformOrigin: "0 50%", transform: `translateX(${-26 * (1 - note)}px) scale(${0.8 + 0.2 * note})`, background: "#fff", borderRadius: 18, boxShadow: "0 14px 34px rgba(24,38,70,.22), 0 1px 5px rgba(24,38,70,.14)", display: "flex", alignItems: "center", gap: 20, padding: "0 32px 0 27px", fontSize: 40, fontWeight: 600 }}><Sparkle size={34} color={N.vif} fill={N.vif} strokeWidth={1.5} />Montant lu</div></>);

/* ───────── ramp : le tableau, puis la ligne en plein cadre ───────── */
export const Tableau: React.FC<{ z?: number; x?: number; y?: number }> = ({ z = 1, x = 0, y = 0 }) => (<><Clairiere /><div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${x}px,${y}px) scale(${z})`, transformOrigin: "0 0" }}><Registre /></div></>);

/* ───────── northline : la carte arrive vide, puis se remplit ───────── */
/** Un croissant en relief : le trait blanc dessus, la tranche bleue dessous. */
export const Relief: React.FC<{ t: number }> = ({ t }) => (<svg width={t} height={t} viewBox="-130 -130 260 275" style={{ overflow: "visible", filter: "drop-shadow(0 26px 26px rgba(24,54,120,.32))" }}><defs><linearGradient id="dessus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dfeafd" /></linearGradient><linearGradient id="tranche" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a62c8" /><stop offset=".45" stopColor="#6fa0f2" /><stop offset="1" stopColor="#2453ad" /></linearGradient></defs>
  <g fill="none" strokeLinejoin="round"><path d={croissant(74)} transform="translate(0,27)" stroke="#173a80" strokeWidth="33" />{Array.from({ length: 54 }, (_, k) => <path key={k} d={croissant(74)} transform={`translate(0,${(26.5 - k / 2).toFixed(1)})`} stroke="url(#tranche)" strokeWidth="31" />)}<path d={croissant(74)} stroke="#1d468f" strokeWidth="32.500" /><path d={croissant(74)} stroke="url(#dessus)" strokeWidth="30" /></g></svg>);
/** `plein` : il est 4 h, trois agents sur quatre ont fini (12 factures et 9 messages = 21 sur 29). En mouvement : `e` de 0 (22 h) à 1 (4 h), `s` la taille, `lune` l'arrivée du croissant, `ciel` le fond. */
export const Ciel: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg,#8fb9fd 0%,#b7d1fe 46%,#dbe7fe 80%,#eaf1ff 100%)" }}><AbsoluteFill style={{ background: "radial-gradient(circle at 20px 20px, rgba(36,84,190,.24) 0 2px, transparent 2.700px) 0 0/40px 40px" }} /><Grain o={0.03} /></AbsoluteFill>;
export const Atelier: React.FC<{ plein?: boolean; e?: number; s?: number; lune?: number; nu?: boolean }> = ({ plein, e = plein ? 1 : 0, s = plein ? 1 : 0.8, lune = plein ? 1 : 0, nu }) => { const sans = React.useContext(Nu), n = Math.round(21 * e), v = Math.min(1, e * 4); return (<AbsoluteFill>{nu ? null : <Ciel />}
  <div style={{ position: "absolute", inset: 0, transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: "50% 50%" }}>
    <div style={{ ...ui, ...abs(560, 200, 800, 680), borderRadius: 52, background: sans ? undefined : `rgba(255,255,255,${mix(0.82, 1, v)})`, boxShadow: sans ? undefined : v === 1 ? `0 0 0 3px #4f86f3, 0 44px 90px rgba(30,64,140,.26)` : `0 0 0 ${2 + v}px ${v ? alpha("#4f86f3", v) : "rgba(255,255,255,.9)"}, 0 ${30 + 14 * v}px ${70 + 20 * v}px rgba(30,64,140,${mix(0.14, 0.26, v)})`, padding: "62px 66px" }}>
      <div style={{ fontFamily: MONO, fontSize: 34, letterSpacing: "0.04em", color: melange("#9aa6bb", "#5e646d", v) }}>{[22, 23, 0, 1, 2, 3, 4][Math.floor(e * 6 + 0.3)]} h 00</div>
      <div style={{ fontSize: 236, fontWeight: 650, letterSpacing: "-0.06em", lineHeight: 1, margin: "44px 0 22px -8px", color: melange("#c3cedf", N.encre, v) }}>{n}</div><div style={{ fontSize: 46, color: melange("#a9b5c8", N.gris, v) }}>{n > 1 ? "éléments préparés" : "élément préparé"}</div>
      <div style={{ ...abs(66, 588, 668, 14), borderRadius: 9, background: "#e6ebf3" }}><div style={{ width: `${72.4 * e}%`, height: 14, borderRadius: 9, background: "linear-gradient(90deg,#3f7ff6,#1f58d8)" }} /></div></div>
    {lune > 0 ? <div style={{ position: "absolute", left: 1188, top: 250, opacity: Math.min(1, lune * 2), transform: `translateY(${46 * (1 - lune)}px) scale(${0.62 + 0.38 * lune}) rotate(${-24 * (1 - lune)}deg)` }}><Relief t={350} /></div> : null}</div></AbsoluteFill>); };
