import { Bot, Check, FileText, LucideIcon, MessageSquare, Send, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { CARTE, CHIFFRE, INTER } from "../../kit/theme";

/** LES PIÈCES DU FILM 10, relevées au pixel sur la référence 3 (1920 × 1080). Son rouge devient notre bleu ; ses données, celles du site. */
export const N = { encre: "#111316", gris: "#6d7178", clair: "#a3a7ae", filet: "#e4e6ea", vif: "#2f74f5", accent: "#1b55d2", pale: "#dbe7fd", nuit: "#0b1630" };
export const titre: React.CSSProperties = { fontFamily: INTER, fontWeight: 600, letterSpacing: "-0.045em", color: N.encre, whiteSpace: "nowrap", lineHeight: 1 };
export const carte: React.CSSProperties = { fontFamily: CARTE, color: N.encre, whiteSpace: "nowrap", lineHeight: 1.2 };
const abs = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box" });
export { abs };

/* ───────── les fonds ───────── */
/** Les collines du film : tramées et nettes, ou lisses et floues. Le sol bouge plus que le ciel. */
export const Paysage: React.FC<{ nom: "nuit" | "matin" | "jour"; trame?: boolean; flou?: number; zoom?: number; dx?: number; dy?: number; nuance?: string }> = ({ nom, trame, flou = 0, zoom = 1, dx = 0, dy = 0, nuance }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: nom === "nuit" ? "#738cab" : "#c5d8e8" }}><AbsoluteFill style={{ filter: [flou ? `blur(${flou}px)` : "", nuance ?? ""].join(" ").trim() || undefined }}>{(["ciel", "sol"] as const).map((c) => { const k = c === "sol" ? 1 : 0.45; return <Img key={c} src={staticFile(`decor/${nom}-${c}${trame ? "-trame" : ""}.webp`)} style={{ position: "absolute", inset: "-9%", width: "118%", height: "118%", objectFit: "cover", transform: `translate(${dx * k}px,${dy * k}px) scale(${1 + (zoom - 1) * k})` }} />; })}</AbsoluteFill></AbsoluteFill>
);
/** Grain très léger : casse les anneaux que laisse un grand flou pâle. */
export const Grain: React.FC<{ o?: number }> = ({ o = 0.05 }) => <svg width="1920" height="1080" style={{ position: "absolute", left: 0, top: 0, opacity: o }}><filter id="grain10"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="discrete" tableValues="1" /></feComponentTransfer></filter><rect width="1920" height="1080" filter="url(#grain10)" /></svg>;
/** Points de la trame, quand le paysage derrière est flou : la grille reste nette, comme dans la référence. */
export const Points: React.FC<{ o?: number }> = ({ o = 0.3 }) => <AbsoluteFill style={{ backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${o}) 0 1.9px, rgba(255,255,255,0) 3.1px)`, backgroundSize: "14.16px 14.16px" }} />;
/** Fond des plans d'interface : ciel presque blanc, collines du matin très floues en bas. */
export const Clairiere: React.FC = () => (<AbsoluteFill><Paysage nom="jour" flou={56} zoom={1.3} dy={225} nuance="saturate(.78)" /><AbsoluteFill style={{ background: "linear-gradient(180deg,#e9eef2 0%,rgba(234,239,243,.98) 38%,rgba(233,238,241,.62) 66%,rgba(226,231,228,.42) 100%)" }} /></AbsoluteFill>);

/* ───────── la marque ───────── */
export const Tuile: React.FC<{ t: number; style?: React.CSSProperties }> = ({ t, style }) => (
  <span style={{ width: t, height: t, borderRadius: t * 0.2, background: "linear-gradient(180deg,#4d8dfb 0%,#2f74f5 38%,#2467ea 100%)", position: "relative", flex: "none", display: "inline-block", boxShadow: `0 ${t * 0.06}px ${t * 0.22}px rgba(47,116,245,.28)`, ...style }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "17%", top: "17%", width: "66%", height: "66%" }} /></span>
);
export const Badge: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => <span style={{ fontFamily: INTER, fontWeight: 700, fontSize: t, letterSpacing: "-0.03em", color: "#fff", background: "linear-gradient(180deg,#4585f8,#2a6cf0)", borderRadius: t * 2, height: t * 1.82, padding: `0 ${t * 0.66}px`, display: "inline-flex", alignItems: "center", lineHeight: 1, boxShadow: `0 ${t * 0.12}px ${t * 0.5}px rgba(47,116,245,.35)` }}>{children}</span>;

/* ───────── les titres ───────── */
export const Titre: React.FC<{ y?: number; t?: number; children: React.ReactNode }> = ({ y = 124, t = 58, children }) => <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: y - 50, height: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: t * 0.27, fontSize: t }}>{children}</div>;
export const Mot: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: N.accent }}>{children}</span>;
export const Dans: React.FC<{ icone?: React.ReactNode; children?: React.ReactNode }> = ({ icone, children }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 15, height: 74, borderRadius: 37, background: "#fff", padding: icone ? "0 26px 0 13px" : "0 26px", fontSize: 39, fontWeight: 500, letterSpacing: "-0.03em", boxShadow: "0 8px 22px rgba(40,52,70,.12), 0 1px 3px rgba(40,52,70,.08)" }}>{icone}{children}</span>;
export const Icone: React.FC<{ i: LucideIcon; t?: number; fond?: string; c?: string }> = ({ i: I, t = 50, fond = N.vif, c = "#fff" }) => <span style={{ width: t, height: t, borderRadius: t * 0.24, background: fond, display: "inline-grid", placeItems: "center", flex: "none" }}><I size={t * 0.58} color={c} strokeWidth={2.2} /></span>;
export const Bloc: React.FC<{ t: number; c?: string }> = ({ t, c = N.encre }) => <span style={{ display: "inline-block", width: t * 0.42, height: t * 0.94, background: c, marginLeft: t * 0.09, verticalAlign: "-0.14em" }} />;

/* ───────── le geste ───────── */
export const Onde: React.FC<{ x: number; y: number; r: number; fort?: boolean }> = ({ x, y, r, fort }) => (<>{fort ? <div style={{ ...abs(x - r * 1.28, y - r * 1.28, r * 2.56, r * 2.56), borderRadius: "50%", background: "radial-gradient(circle, rgba(47,116,245,.26) 55%, rgba(47,116,245,0) 72%)" }} /> : null}<div style={{ ...abs(x - r, y - r, r * 2, r * 2), borderRadius: "50%", background: "rgba(74,134,246,.22)", border: `${Math.max(1.6, r * 0.026)}px solid rgba(38,98,226,.72)` }} /></>);
export const Fleche: React.FC<{ x: number; y: number; t?: number }> = ({ x, y, t = 50 }) => <svg viewBox="0 0 24 24" style={{ ...abs(x - t * 0.17, y - t * 0.1, t, t), overflow: "visible", filter: `drop-shadow(0 ${t * 0.08}px ${t * 0.1}px rgba(0,0,0,.28))` }}><path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg>;
/** L'étiquette qui dit quoi retenir, à droite d'une carte. y = milieu. */
export const Bulle: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ ...titre, ...abs(x, y - 34, undefined, 68), borderRadius: 21, background: "#fff", padding: "0 25px 0 19px", display: "flex", alignItems: "center", gap: 13, fontSize: 29, boxShadow: "0 14px 34px rgba(40,52,70,.14), 0 1px 3px rgba(40,52,70,.08)" }}>
    <span style={{ ...abs(-6, 24, 20, 20), background: "#fff", transform: "rotate(45deg)", borderRadius: 4 }} /><span style={{ position: "relative", width: 20, height: 20, borderRadius: 20, background: "rgba(47,116,245,.2)", display: "grid", placeItems: "center" }}><span style={{ width: 9, height: 9, borderRadius: 9, background: N.vif }} /></span><span style={{ position: "relative" }}>{children}</span>
  </div>
);

/* ───────── la carte à double bord ───────── */
export const Cadre: React.FC<{ x: number; y: number; w: number; h: number; tour?: number; bord?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, w, h, tour = 0, bord = 16, style, children }) => (
  <div style={{ ...carte, ...abs(x, y, w, h), borderRadius: 44, background: "rgba(255,255,255,.74)", boxShadow: "0 0 0 1px rgba(255,255,255,.65), 0 26px 60px rgba(44,58,72,.13), 0 3px 10px rgba(44,58,72,.06)", padding: bord, transform: tour ? `rotate(${tour}deg)` : undefined, ...style }}><div style={{ width: "100%", height: "100%", boxSizing: "border-box", borderRadius: 29, border: `2px solid ${N.filet}`, background: "#fff", position: "relative", overflow: "hidden" }}>{children}</div></div>
);

/* ───────── les données de la nuit, publiées sur omegaai.fr ───────── */
export const AGENTS: { nom: string; produit: string; n: number; icone: LucideIcon; c: string }[] = [
  { nom: "Factures fournisseurs", produit: "factures lues", n: 12, icone: FileText, c: "#2f74f5" },
  { nom: "Clients inactifs", produit: "messages rédigés", n: 8, icone: UserRoundCheck, c: "#12a594" },
  { nom: "Relances", produit: "relances écrites", n: 6, icone: Send, c: "#8b7bf0" },
  { nom: "Demandes clients", produit: "réponses rédigées", n: 3, icone: MessageSquare, c: "#7db4f8" },
];
/** Plages de travail publiées, en % de la nuit (22 h → 6 h). */
export const PLAGES: [number, number, number][] = [[3, 0, 5], [3, 61, 5], [2, 37.5, 12.5], [0, 56, 19], [1, 78, 13]];
/** Total préparé au fil de la nuit, tiré des plages ci-dessus : 2 réponses, 6 relances, 12 factures (et 1 réponse), 8 messages. */
const CUMUL: [number, number][] = [[0, 0], [5, 2], [37.5, 2], [50, 8], [56, 8], [75, 21], [78, 21], [91, 29], [100, 29]];
/** Par tranche de deux heures : 2 + 6 + 13 + 8 = 29. */
export const TRANCHES: [string, number][] = [["22 h – 0 h", 2], ["0 h – 2 h", 6], ["2 h – 4 h", 13], ["4 h – 6 h", 8]];

/** Le travail, heure par heure. Dessiné pour 796 × 566. */
export const Courbe: React.FC<{ trace?: number }> = ({ trace = 1 }) => {
  const x = (v: number) => 110 + v * 6.27, y = (v: number) => 418 - v * 7.4, pts = CUMUL.map(([a, b]) => [x(a), y(b)] as const);
  const d = pts.map(([a, b], i) => { if (!i) return `M${a},${b}`; const [c, e] = pts[i - 1], m = (a - c) * 0.5; return `C${c + m},${e} ${a - m},${b} ${a},${b}`; }).join(" ");
  return (<div style={{ ...carte, ...abs(0, 0, 796, 566) }}>
    <div style={{ ...abs(34, 20), fontSize: 43, fontWeight: 600, letterSpacing: "-0.02em" }}>Le travail de la nuit</div>
    <div style={{ ...abs(34, 96), display: "flex", alignItems: "baseline", gap: 14 }}><span style={{ fontFamily: CHIFFRE, fontSize: 52, fontWeight: 500, letterSpacing: "-0.04em" }}>29</span><span style={{ fontSize: 26, fontWeight: 600, color: "#168a55" }}>éléments prêts</span></div>
    <div style={{ ...abs(462, 104, 300, 54), borderRadius: 27, background: "#ececee", display: "flex", padding: 4, fontSize: 25, fontWeight: 500, color: N.gris }}>{["Nuit", "Semaine", "Mois"].map((t, i) => <span key={t} style={{ flex: i === 1 ? 1.25 : 1, borderRadius: 24, display: "grid", placeItems: "center", ...(i ? {} : { background: "#fff", color: N.encre, fontWeight: 600, boxShadow: "0 2px 6px rgba(20,30,50,.12)" }) }}>{t}</span>)}</div>
    {[30, 20, 10, 0].map((v) => <span key={v} style={{ ...abs(40, y(v) - 14, 50), textAlign: "right", fontSize: 23, color: N.gris }}>{v}</span>)}
    <svg width="796" height="566" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><linearGradient id="aire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f74f5" stopOpacity=".34" /><stop offset="1" stopColor="#2f74f5" stopOpacity="0" /></linearGradient><filter id="halo10" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="8" /></filter></defs>
      <path d={`M110,418 L737,418`} stroke="#dfe2e6" strokeWidth="3" /><g style={{ clipPath: `inset(-40px ${(1 - trace) * 100}% -40px 0)` }}><path d={`${d} L737,418 L110,418 Z`} fill="url(#aire)" /><path d={d} fill="none" stroke="#2f74f5" strokeWidth="9" opacity=".35" filter="url(#halo10)" /><path d={d} fill="none" stroke={N.accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g><circle cx="737" cy={y(29)} r="9" fill={N.accent} stroke="#fff" strokeWidth="4" /></svg>
    {["22 h", "0 h", "2 h", "4 h", "6 h"].map((t, i) => <span key={t} style={{ ...abs(110 + i * 156.7 - 50, 442, 100), textAlign: "center", fontSize: 23, color: N.gris }}>{t}</span>)}
    <div style={{ ...abs(0, 503, 796), display: "flex", justifyContent: "center", gap: 11, fontSize: 28, color: N.gris }}><b style={{ color: N.encre, fontWeight: 600 }}>12</b>factures lues<span style={{ margin: "0 8px" }}>·</span><b style={{ color: N.encre, fontWeight: 600 }}>8</b>messages rédigés</div>
  </div>);
};

/** Une facture dessinée en gris, comme une matière ; ce que l'agent a relevé passe en bleu. 560 × 620. */
const LIGNES: [string, string, string, string][] = [["Cartouche d’encre noire", "200", "6,20", "1 240,00"], ["Ramette A4, carton de 5", "10", "48,00", "480,00"], ["Classeur à levier", "150", "2,40", "360,00"]];
export const Papier: React.FC<{ releve?: boolean; style?: React.CSSProperties }> = ({ releve, style }) => {
  const g = "#8d939b", s = (on = releve): React.CSSProperties => (on ? { background: "#2f74f5", color: "#fff", borderRadius: 7, padding: "3px 9px", margin: "-3px -9px", boxShadow: "0 6px 16px rgba(47,116,245,.3)" } : {});
  return (<div style={{ ...carte, width: 560, height: 620, background: "linear-gradient(170deg,#ffffff 0%,#f5f6f8 60%,#e9ebee 100%)", borderRadius: 14, boxShadow: "0 22px 46px rgba(40,52,70,.16), 0 0 0 1.5px #dfe2e7", position: "relative", color: g, fontSize: 20, boxSizing: "border-box", padding: "34px 38px", ...style }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><span><span style={{ fontSize: 29, fontWeight: 600, color: "#4a4f57", ...s() }}>Papeteries Dumas</span><div style={{ marginTop: 13 }}>Fournitures de bureau</div></span><span style={{ textAlign: "right" }}><span style={{ fontSize: 25, fontWeight: 600, color: "#4a4f57" }}>FACTURE</span><div style={{ marginTop: 9 }}><span style={s(false)}>Commande BC-0119</span></div></span></div>
    <div style={{ height: 2, background: "#dcdfe4", margin: "28px 0 20px" }} />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 54px 74px 100px", rowGap: 15, fontVariantNumeric: "tabular-nums" }}>{["Désignation", "Qté", "PU HT", "Total HT"].map((t, i) => <span key={t} style={{ textAlign: i ? "right" : "left", fontWeight: 600, color: "#6a7079" }}>{t}</span>)}{LIGNES.flat().map((t, i) => <span key={i} style={{ textAlign: i % 4 ? "right" : "left" }}>{t}</span>)}</div>
    <div style={{ height: 2, background: "#dcdfe4", margin: "22px 0 18px" }} />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 130px", rowGap: 12, textAlign: "right", fontVariantNumeric: "tabular-nums" }}><span>Total HT</span><span>2 080,00 €</span><span>TVA 20 %</span><span>416,00 €</span><span style={{ fontWeight: 600, color: "#4a4f57" }}>Total TTC</span><span style={{ fontWeight: 600, color: "#4a4f57" }}>2 496,00 €</span></div>
  </div>);
};
/** Les factures, lues. Dessiné pour 776 × 708. */
export const Lecture: React.FC<{ choix?: number }> = ({ choix = 0 }) => (<div style={{ ...carte, ...abs(0, 0, 776, 708), overflow: "hidden" }}>
  <div style={{ ...abs(32, 20), fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em" }}>Factures fournisseurs</div>
  <Papier style={{ position: "absolute", left: 108, top: 100, transform: "rotate(-5deg)", opacity: 0.55 }} /><Papier style={{ position: "absolute", left: 108, top: 98, transform: "rotate(3.4deg)", opacity: 0.75 }} /><Papier releve style={{ position: "absolute", left: 108, top: 96 }} />
  <div style={{ ...abs(0, 420, 776, 290), background: "linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.9) 62%)" }} />
  <div style={{ ...abs(130, 452, 516, 232), borderRadius: 24, background: "#fff", border: `2px solid ${N.filet}`, boxShadow: "0 18px 40px rgba(40,52,70,.12)", padding: "17px 10px" }}><div style={{ fontSize: 28, fontWeight: 600, padding: "0 20px 9px" }}>Lu pendant la nuit</div>{[["Fournisseur", "Papeteries Dumas"], ["Commande", "BC-0119"], ["Total TTC", "2 496,00 €"]].map(([a, b], i) => <div key={a} style={{ height: 51, borderRadius: 13, display: "flex", alignItems: "center", gap: 15, padding: "0 20px", fontSize: 27, background: i === choix ? "linear-gradient(90deg,#dfeafe,#e9f1ff)" : undefined }}><Check size={25} color={N.vif} strokeWidth={3} /><span style={{ flex: 1 }}>{a}</span><b style={{ fontWeight: 600, color: N.accent }}>{b}</b></div>)}</div>
</div>);

/** Qui a préparé quoi. Dessiné pour 854 × 450. */
export const Partage: React.FC<{ choix?: number }> = ({ choix = 1 }) => {
  const R = 97, P = 2 * Math.PI * R; let a = 0;
  return (<div style={{ ...carte, ...abs(0, 0, 854, 450) }}>
    <div style={{ ...abs(34, 24), fontSize: 43, fontWeight: 600, letterSpacing: "-0.02em" }}>Qui a préparé quoi</div>
    <svg width="280" height="280" viewBox="-140 -140 280 280" style={{ position: "absolute", left: 14, top: 124 }}>{AGENTS.map((g, i) => { const l = g.n / 29, m = (a + l / 2) * 2 * Math.PI - Math.PI / 2, k = i === choix ? 13 : 0, s = <circle key={g.nom} r={R} fill="none" stroke={g.c} strokeWidth="38" strokeDasharray={`${l * P - 4} ${P}`} transform={`translate(${Math.cos(m) * k},${Math.sin(m) * k}) rotate(${a * 360 - 90})`} />; a += l; return s; })}</svg>
    <div style={{ ...abs(14, 124, 280, 280), display: "grid", placeContent: "center", textAlign: "center" }}><div style={{ fontSize: 45, fontWeight: 600, lineHeight: 1 }}>29</div><div style={{ fontSize: 26, color: N.gris, marginTop: 5 }}>éléments</div></div>
    {AGENTS.map((g, i) => <div key={g.nom} style={{ ...abs(306, 116 + i * 74, 520, 60), borderRadius: 30, display: "flex", alignItems: "center", gap: 18, padding: "0 18px 0 16px", fontSize: 34, background: i === choix ? "linear-gradient(90deg,#d3f0ea,#e2f6f2)" : undefined }}><span style={{ width: 22, height: 22, borderRadius: 22, background: g.c }} /><span style={{ flex: 1, color: i === choix ? N.encre : "#4b5058" }}>{g.nom}</span><b style={{ fontWeight: 600, color: i === choix ? "#0b7d70" : N.encre }}>{g.n}</b></div>)}
  </div>);
};

/** Une demande et sa réponse prête. Dessinée pour 441 × 652. */
export type Echange = { client: string; objet: string; demande: string; reponse: React.ReactNode; piece: [string, string]; ici: number };
export const Demande: React.FC<{ e: Echange; chiffres?: boolean }> = ({ e, chiffres }) => (<div style={{ ...carte, ...abs(0, 0, 441, 652), padding: "18px 20px", whiteSpace: "normal", fontSize: 21, lineHeight: 1.32 }}>
  <div style={{ fontSize: 25, fontWeight: 600 }}>Demandes clients</div>
  <div style={{ display: "flex", margin: "12px -4px 0", borderBottom: `2px solid ${N.filet}` }}>{["Demande", "Réponse", "Pièce"].map((t, i) => <span key={t} style={{ flex: 1, textAlign: "center", padding: "7px 0 10px", fontSize: 21, fontWeight: i === e.ici ? 600 : 500, color: i === e.ici ? N.encre : N.clair, borderBottom: i === e.ici ? `4px solid ${N.accent}` : undefined, marginBottom: -3 }}>{t}</span>)}</div>
  {chiffres ? <div style={{ display: "flex", gap: 10, marginTop: 12 }}>{[["3", "réponses rédigées"], ["1", "devis joint"], ["0", "envoyée"]].map(([a, b], i) => <div key={b} style={{ flex: i ? 1 : 1.25, borderRadius: 18, padding: "11px 14px 12px", border: `2px solid ${i ? "#e3e8f2" : "#5f93f6"}`, background: i ? "linear-gradient(170deg,#fbfcfe,#eff3fa)" : "linear-gradient(170deg,#eef4ff,#d6e4fe)", fontSize: 17, color: "#4b5058", lineHeight: 1.15 }}><div style={{ fontFamily: CHIFFRE, fontSize: 28, color: N.encre, fontWeight: 500 }}>{a}</div>{b}</div>)}</div> : null}
  <div style={{ display: "flex", alignItems: "center", gap: 13, marginTop: chiffres ? 12 : 26 }}><span style={{ width: 48, height: 48, borderRadius: 48, background: "linear-gradient(180deg,#eef2f8,#dfe6f0)", display: "grid", placeItems: "center", fontSize: 19, fontWeight: 600, color: "#53617a" }}>{e.client.split(" ").filter((m) => m !== "&").map((m) => m[0]).join("").slice(0, 2).toUpperCase()}</span><span><div style={{ fontWeight: 600, fontSize: 22 }}>{e.client}</div><div style={{ color: N.gris, fontSize: 19 }}>{e.objet}</div></span></div>
  <div style={{ marginTop: chiffres ? 9 : 22, background: "#f3f4f6", borderRadius: "6px 20px 20px 20px", padding: chiffres ? "10px 17px" : "17px 18px" }}>{e.demande}</div>
  <div style={{ marginTop: chiffres ? 10 : 26, borderRadius: 20, border: "2px solid #cfdefb", background: "linear-gradient(180deg,#f6f9ff,#ecf3ff)", padding: chiffres ? "10px 17px 11px" : "17px 18px 19px" }}><div style={{ display: "flex", alignItems: "center", gap: 9, color: N.accent, fontWeight: 600, fontSize: 19, marginBottom: 6 }}><Bot size={22} />Réponse prête</div>{e.reponse}</div>
  <div style={{ marginTop: chiffres ? 10 : 22, borderRadius: 16, border: `2px solid ${N.filet}`, padding: chiffres ? "9px 15px" : "14px 15px", display: "flex", alignItems: "center", gap: 12, fontSize: 20 }}><FileText size={26} color={N.vif} /><b style={{ fontWeight: 600, flex: 1 }}>{e.piece[0]}</b><span style={{ fontWeight: 500 }}>{e.piece[1]}</span></div>
  <div style={{ ...abs(20, 586, 401), display: "flex", gap: 11, fontSize: 20.5, fontWeight: 600 }}><span style={{ flex: 1, height: 48, borderRadius: 15, border: "2px solid #dde1e7", boxSizing: "border-box", display: "grid", placeItems: "center" }}>Corriger</span><span style={{ flex: 1, height: 48, borderRadius: 15, background: "linear-gradient(180deg,#4585f8,#2a6cf0)", color: "#fff", display: "grid", placeItems: "center", boxShadow: "0 8px 18px rgba(47,116,245,.28)" }}>Valider</span></div>
</div>);
export const ECHANGES: Echange[] = [
  { client: "Roux Conseil", objet: "Copie de facture", ici: 1, demande: "Bonjour, pouvez-vous nous renvoyer la facture F-2053 ?", reponse: "Bonjour, voici votre facture F-2053 de 1\u00a0920,00\u00a0€. Bonne journée.", piece: ["Facture F-2053", "1 920,00 €"] },
  { client: "Bertin & Cie", objet: "Demande de devis", ici: 1, demande: "Bonjour, avez-vous 24 cartouches d’encre noire ?", reponse: "Bonjour, voici notre devis D-0314. Il est valable 30 jours.", piece: ["Devis D-0314", "1 384,32 €"] },
  { client: "Lemaire SAS", objet: "Suivi de livraison", ici: 1, demande: "Bonjour, notre livraison est-elle complète ?", reponse: "Bonjour, oui : vos 38 articles sont sur le bon de livraison BL-0871.", piece: ["Livraison BL-0871", "38 articles"] },
];
