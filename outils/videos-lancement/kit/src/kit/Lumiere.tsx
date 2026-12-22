import { Calculator, CalendarDays, ChevronDown, CirclePlus, FolderOpen, GripVertical, Landmark, LayoutDashboard, LucideIcon, Package, ReceiptText, Search, Settings, ShoppingCart, Users, Warehouse } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { Mots, Morceau } from "./Mots";
import { monte } from "./Mouvement";
import { E, GEIST, INTER, p, useF } from "./theme";

/**
 * LE STYLE DES VIDÉOS DE TEO, relevé au pixel sur Commas (validée le 22/12). Presque blanc, lumière bleue, paysage net,
 * un logiciel plein de vraies lignes, et à chaque plan une seule chose qui sort : la ligne, la phrase, le bouton.
 */
export const L = { fond: "#fafcfc", encre: "#1d2125", gris: "#70777f", clair: "#a4abb3", filet: "#e8edf1", bleu: "#4a86ea", pale: "#9cc6f7", ciel: "#a2cef8", vert: "#3f7d12" };
export const base: React.CSSProperties = { fontFamily: INTER, color: L.encre, letterSpacing: "-0.018em", whiteSpace: "nowrap" };
/** L'ombre des références : large, froide, presque rien au bord. */
export const RELIEF = "0 2px 5px rgba(46,72,104,.05), 0 14px 34px rgba(46,72,104,.08)";
const PORTE = "0 30px 80px rgba(58,92,140,.16), 26px 26px 60px rgba(58,92,140,.13), 0 2px 6px rgba(46,72,104,.04)";
export const BLEU = "linear-gradient(180deg,#8cc0f6 0%,#5f9cf0 26%,#4a86ea 72%,#3672e2 100%)";

/** Le titre. Geist 600, serré, un mot en bleu. */
export const Phrase: React.FC<{ m: Morceau[]; y?: number; x?: number; taille?: number; couleur?: string; graisse?: number }> = ({ m, y = 160, x, taille = 80, couleur = L.encre, graisse = 600 }) => (
  <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, display: "flex", justifyContent: x === undefined ? "center" : "flex-start" }}><Mots de={0} taille={taille} police={GEIST} graisse={graisse} couleur={couleur} morceaux={m} aligne={x === undefined ? "center" : "left"} interligne={1.13} /></div>
);

/** La lumière : de grands voiles bleus qui tournent lentement autour d'un centre blanc, avec des rais. */
export const Lumiere: React.FC<{ force?: number; de?: number; children?: React.ReactNode }> = ({ force = 1, de = 0, children }) => {
  const f = useF() - de, t = f / 60, v = (x: number, y: number, l: number, h: number, c: string, o: number, r = 0) => <div style={{ position: "absolute", left: x - l / 2, top: y - h / 2, width: l, height: h, borderRadius: "50%", background: c, opacity: o * force, transform: `rotate(${r + 5 * Math.sin(t)}deg)`, filter: "blur(82px)" }} />;
  return (<AbsoluteFill style={{ background: L.fond, overflow: "hidden" }}>
    {v(300, 220, 460, 900, "#8fb0ee", 0.62, 28)}{v(1440, 60, 980, 420, "#7fa3e8", 0.78, 18)}{v(1760, 560, 380, 940, "#a9c2f3", 0.7, -14)}{v(420, 940, 620, 420, "#c2d5f8", 0.75)}{v(960, 330, 860, 620, "#ffffff", 1)}
    <AbsoluteFill style={{ opacity: 0.55 * force, mixBlendMode: "soft-light", background: "repeating-linear-gradient(118deg, rgba(255,255,255,0) 0 74px, rgba(255,255,255,.95) 118px, rgba(255,255,255,0) 164px 240px)", filter: "blur(9px)", maskImage: "radial-gradient(70% 80% at 74% 12%, #000, transparent 74%)" }} />
    {children}
  </AbsoluteFill>);
};

/** La marée : blanc en haut, bleu plein en bas, une crête douce. */
export const Maree: React.FC<{ niveau?: number; sombre?: number; nu?: boolean }> = ({ niveau = 0.52, sombre = 0, nu }) => {
  const f = useF(), y = (1 - niveau) * 100, d = 2.5 * Math.sin(f / 26);
  return (<AbsoluteFill style={{ background: nu ? undefined : L.fond, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: "0 -12%", background: "linear-gradient(180deg, rgba(146,203,249,0) 0%, #cfe8fc 10%, #9fd0fa 26%, #6fb0f5 50%, #4f93ee 78%, #3f82e8 100%)", top: `${y}%`, height: `${100 - y + 6}%`, filter: "blur(26px)" }} />
    <div style={{ position: "absolute", left: "26%", top: `${y - 15 + d}%`, width: "56%", height: "34%", borderRadius: "50%", background: L.fond, filter: "blur(58px)" }} />
    <div style={{ position: "absolute", left: "-14%", top: `${y + 2 - d}%`, width: "46%", height: "22%", borderRadius: "50%", background: "#7dbcf7", opacity: 0.5, filter: "blur(60px)" }} />
    {sombre ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,52,120,0) 50%, rgba(20,52,120,.85))", opacity: sombre }} /> : null}
  </AbsoluteFill>);
};

/** Un gros bouton plat, posé dans la page : icône ronde en relief, nom. */
export const Gelule: React.FC<{ icone: React.ReactNode; nom: string; w: number; h?: number }> = ({ icone, nom, w, h = 196 }) => (
  <div style={{ ...base, fontFamily: GEIST, width: w, height: h, borderRadius: h / 2, background: "linear-gradient(180deg,#f4f7f8,#f0f3f5)", display: "flex", alignItems: "center", gap: 40, padding: 20, boxSizing: "border-box", fontSize: 66, fontWeight: 600, letterSpacing: "-0.045em", boxShadow: "inset 0 2px 5px rgba(60,86,120,.05)" }}><span style={{ width: h - 40, height: h - 40, borderRadius: h, background: "#fff", display: "grid", placeItems: "center", boxShadow: "0 10px 26px rgba(46,72,104,.12), 0 2px 4px rgba(46,72,104,.05)" }}>{icone}</span>{nom}</div>
);

/** Le jeton : un agent. Anneau bleu, anneau clair, icône en dégradé. */
export const Jeton: React.FC<{ taille: number; icone: LucideIcon; style?: React.CSSProperties }> = ({ taille: t, icone: I, style }) => (
  <div style={{ width: t, height: t, borderRadius: t, background: "linear-gradient(180deg,#86b8f4,#5f96ec)", padding: t * 0.065, boxSizing: "border-box", flex: "none", ...style }}><div style={{ width: "100%", height: "100%", borderRadius: t, background: "linear-gradient(180deg,#dbe9fc,#c6dbf9)", padding: t * 0.055, boxSizing: "border-box" }}><div style={{ width: "100%", height: "100%", borderRadius: t, background: "linear-gradient(180deg,#ffffff,#f3f8fe)", display: "grid", placeItems: "center" }}><I size={t * 0.4} strokeWidth={2.1} color="#6fa2ee" /></div></div></div>
);

/** L'équipe sous l'eau : des jetons en essaims, nets sur les bords, effacés derrière la phrase. */
export const Essaim: React.FC<{ icones: LucideIcon[]; de?: number; fond?: number }> = ({ icones, de = -999, fond = 1 }) => {
  const f = useF(), out: React.ReactNode[] = [], pas = 92;
  const naitre = (r: number) => { const t = p(f, de + r / 62, 9, E.jet); return t <= 0 ? { opacity: 0 } : t < 1 ? { transform: `scale(${0.6 + 0.4 * t},${0.08 + 0.92 * t})` } : {}; }, amas = [[250, 830, 300, 330], [80, 90, 300, 210], [1220, 110, 560, 270], [1760, 330, 250, 240], [960, 900, 230, 250], [1740, 960, 260, 210], [560, 60, 240, 120]];
  if (icones.length) for (let j = 0; j < 14; j++) for (let i = 0; i < 24; i++) {
    const x = i * pas + (j % 2) * pas * 0.5 - 60 + 9 * (random(`a${i}-${j}`) - 0.5), y = j * pas * 0.86 - 30 + 6 * Math.sin(f / 17 + i * 0.6 + j), d = Math.min(...amas.map(([cx, cy, rx, ry]) => Math.hypot((x - cx) / rx, (y - cy) / ry)));
    if (d > 0.93 + 0.2 * random(`b${i}-${j}`) || (Math.abs(y - 540) < 104 && Math.abs(x - 960) < 640)) continue;
    const centre = Math.min(1, 1.25 * Math.exp(-(((x - 960) / 680) ** 4) - ((y - 545) / 128) ** 2)), o = Math.min(1, 1.35 - 0.55 * d) * (1 - 0.9 * centre) * (0.72 + 0.28 * Math.min(1, y / 420 + Math.abs(x - 960) / 1400));
    out.push(<Jeton key={`${i}-${j}`} taille={80} icone={icones[Math.floor(random(`c${i}-${j}`) * icones.length)]} style={{ position: "absolute", left: x - 40, top: y - 40, opacity: o, filter: centre > 0.45 ? "blur(1.5px)" : undefined, ...(de > -999 ? naitre(Math.hypot(x - 960, (y - 540) * 1.3)) : {}) }} />);
  }
  return (<AbsoluteFill><AbsoluteFill style={{ opacity: fond, background: "linear-gradient(180deg,#aecbe0 0%,#86b9e2 16%,#6aa3ee 40%,#3f78da 62%,#2a5cb8 82%,#1d4891 100%)", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "repeating-linear-gradient(64deg, rgba(255,255,255,0) 0 120px, rgba(255,255,255,.34) 190px, rgba(255,255,255,0) 270px 420px)", filter: "blur(22px)", maskImage: "linear-gradient(180deg,#000,transparent 78%)" }} /></AbsoluteFill>{out}
  </AbsoluteFill>);
};

/** Verre dépoli sur paysage. */
export const Depoli: React.FC<{ x: number; y: number; w: number; h: number; r?: number; clair?: boolean; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, w, h, r = 34, clair, style, children }) => (
  <div style={{ ...base, position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: r, background: clair ? "linear-gradient(180deg,rgba(214,234,244,.72),rgba(206,226,234,.5))" : "linear-gradient(160deg,rgba(255,255,255,.3),rgba(255,255,255,.14))", border: "2px solid rgba(255,255,255,.42)", backdropFilter: "blur(22px) saturate(1.2)", boxShadow: "0 24px 60px rgba(14,40,24,.2)", color: clair ? L.encre : "#fff", ...style }}>{children}</div>
);

/** Petite étiquette d'état : verte, bleue, grise, rouge. */
export const Statut: React.FC<{ ton?: "vert" | "bleu" | "gris" | "rouge" | "ambre"; icone?: LucideIcon; taille?: number; children: React.ReactNode }> = ({ ton = "gris", icone: I, taille = 21, children }) => {
  const [c, f, b] = { vert: ["#3f7d12", "#eefadd", "#c6eb94"], bleu: ["#3a6fc4", "#edf4fe", "#c3daf8"], gris: ["#5d656d", "#f4f6f8", "#dfe5ea"], rouge: ["#c4283c", "#fdeef0", "#f5c3ca"], ambre: ["#a3690a", "#fdf5e2", "#f0d9a0"] }[ton];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: taille * 0.36, height: taille * 1.72, padding: `0 ${taille * 0.6}px`, borderRadius: taille * 0.5, color: c, background: f, border: `1.5px solid ${b}`, fontSize: taille, fontWeight: 500, boxSizing: "border-box" }}>{I ? <I size={taille * 1.02} strokeWidth={2.2} /> : null}{children}</span>;
};
export const Touche: React.FC<{ icone?: LucideIcon; bleu?: boolean; taille?: number; children: React.ReactNode }> = ({ icone: I, bleu, taille = 23, children }) => (
  <span style={{ ...base, display: "inline-flex", alignItems: "center", gap: taille * 0.42, height: taille * 2.35, padding: `0 ${taille * 0.95}px`, borderRadius: taille * 0.62, fontSize: taille, fontWeight: 500, color: bleu ? "#fff" : L.encre, background: bleu ? "linear-gradient(180deg,#8ab6ee,#5f93e2)" : "#fff", boxShadow: bleu ? "0 8px 20px rgba(74,134,234,.3), inset 0 2px 2px rgba(255,255,255,.4), inset 0 -2px 3px rgba(30,70,160,.2)" : "0 1px 3px rgba(46,72,104,.1), 0 8px 18px rgba(46,72,104,.09), inset 0 0 0 1.5px #f0f3f6" }}>{I ? <I size={taille * 1.12} strokeWidth={2} /> : null}{children}</span>
);

/* ───────── le logiciel ───────── */
export type Chiffre = { nom: string; valeur: string; sous: string; ton?: string };
export const CHIFFRES: Chiffre[] = [{ nom: "Ventes du mois", valeur: "128 400 €", sous: "42 factures", ton: "#2f8f5b" }, { nom: "À encaisser", valeur: "39 293,12 €", sous: "14 factures" }, { nom: "À payer", valeur: "14 870,40 €", sous: "9 factures" }, { nom: "En banque", valeur: "54 210,36 €", sous: "aujourd’hui", ton: "#2f8f5b" }];
/** Ventes et achats de juin à novembre, en % de 150 000 € (tableau de bord publié sur le site) ; entre deux mois, une ondulation de dessin. */
const serie = (m: number[], g: string) => m.flatMap((v, i) => [0, 1, 2, 3].map((k) => { const s = m[Math.min(i + 1, 5)]; return i === 5 && k > 1 ? null : v + ((s - v) * k) / 4 + (k ? 11 * (random(g + i + k) - 0.5) : 0); })).filter((x): x is number => x !== null);
export const Activite: React.FC<{ w: number; k?: number; h?: number; trace?: number; choix?: number; compte?: number }> = ({ w, k = 1, h = 330, trace = 1, choix = 0, compte = 1 }) => {
  const gx = 92 * k, W = w - gx, V = serie([64, 69, 47, 75, 81, 86], "v"), A = serie([39, 42, 27, 46, 49, 51], "a"), ligne = (s: number[]) => s.map((v, i) => `${(i / (s.length - 1)) * W},${h * k * (1 - v / 100)}`).join(" ");
  return (<div style={{ ...base, width: w }}>
    <div style={{ fontSize: 27 * k, fontWeight: 600, marginBottom: 22 * k }}>Activité</div>
    <div style={{ display: "flex", gap: 12 * k, marginBottom: 30 * k }}>{CHIFFRES.map((c, i) => <div key={c.nom} style={{ border: `2px solid ${i === choix ? "#5f8ad0" : L.filet}`, background: i === choix ? "linear-gradient(180deg,#f7fbff,#eaf3fe)" : "#fff", borderRadius: 18 * k, padding: `${15 * k}px ${22 * k}px ${16 * k}px` }}><div style={{ fontSize: 20 * k, fontWeight: 500 }}>{c.nom}</div><div style={{ fontSize: 28 * k, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 6 * k, fontVariantNumeric: "tabular-nums" }}>{monte(c.valeur, compte)}<span style={{ fontSize: 17 * k, fontWeight: 500, letterSpacing: "-0.01em", color: c.ton ?? L.gris, marginLeft: 12 * k }}>{c.sous}</span></div></div>)}</div>
    <div style={{ position: "relative", height: h * k, fontSize: 19 * k, fontWeight: 500 }}>
      {["150 k€", "100 k€", "50 k€", "0"].map((t, i) => <React.Fragment key={t}><span style={{ position: "absolute", left: 0, width: gx - 22 * k, textAlign: "right", top: (h * k * i) / 3 - 12 * k }}>{t}</span><span style={{ position: "absolute", left: gx, right: 0, top: (h * k * i) / 3, borderTop: i === 3 ? "2px solid #d3d9df" : "2px dashed #edf1f4" }} /></React.Fragment>)}
      <svg width={W} height={h * k} style={{ position: "absolute", left: gx, top: 0, overflow: "visible", clipPath: `inset(-20px ${(1 - trace) * 100}% -20px 0)` }} fill="none" strokeLinejoin="round" strokeLinecap="round"><polyline points={ligne(A)} stroke="#a7a2e2" strokeWidth={2.6 * k} strokeDasharray={`${8 * k} ${7 * k}`} /><polyline points={ligne(V)} stroke="#7fb0ef" strokeWidth={3 * k} /></svg>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", margin: `${20 * k}px 0 ${24 * k}px ${gx}px`, fontSize: 18 * k, fontWeight: 500 }}>{["Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov."].map((m) => <span key={m}>{m}</span>)}</div>
    <div style={{ display: "flex", justifyContent: "center", gap: 14 * k }}>{[["Ventes", "#4a7fc4", "#e4effb", "#c4daf5"], ["Achats", "#7a4fc0", "#f1e8fb", "#dcc8f4"]].map(([n, c, f, b]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 9 * k, height: 34 * k, borderRadius: 20 * k, padding: `0 ${16 * k}px`, fontSize: 18 * k, fontWeight: 600, color: c, background: f, border: `1.5px solid ${b}` }}><span style={{ width: 10 * k, height: 10 * k, borderRadius: 9, background: c }} />{n}</span>)}</div>
  </div>);
};

const MENU: [LucideIcon, string][] = [[LayoutDashboard, "Tableau de bord"], [ReceiptText, "Ventes"], [ShoppingCart, "Achats"], [Package, "Stock"], [Landmark, "Banque"], [Calculator, "Comptabilité"], [FolderOpen, "Documents"], [Settings, "Réglages"]];
/** Le logiciel dans sa fenêtre de verre. Le bord clair laisse passer le paysage. */
export const FenetreOmega: React.FC<{ x: number; y: number; w: number; h: number; ici?: number; titre: string; puces: [string, string][]; suite?: React.ReactNode; panneau?: (n: React.ReactNode) => React.ReactNode; children: React.ReactNode }> = ({ x, y, w, h, ici = 0, titre, puces, suite, panneau = (n) => n, children }) => (
  <div style={{ position: "absolute", left: x - 18, top: y - 18, width: w + 36, height: h + 36, boxSizing: "border-box", padding: 16, borderRadius: 74, border: "2px solid rgba(255,255,255,.75)", background: "rgba(255,255,255,.26)", backdropFilter: "blur(14px)", boxShadow: "0 40px 90px rgba(20,60,110,.2)" }}>
    <div style={{ ...base, width: w, height: h, borderRadius: 58, overflow: "hidden", background: L.fond, position: "relative" }}>
      <div style={{ position: "absolute", left: 22, top: 26, width: 66, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        <span style={{ width: 66, height: 66, borderRadius: 18, background: "#fff", boxShadow: RELIEF, display: "grid", placeItems: "center" }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: 42, height: 42 }} /></span>
        <span style={{ width: 44, height: 44, borderRadius: 40, background: BLEU, display: "grid", placeItems: "center", marginTop: -6, boxShadow: "0 8px 16px rgba(74,134,234,.35)" }}><CirclePlus size={24} color="#fff" strokeWidth={2.2} /></span>
        {[LayoutDashboard, ReceiptText, Landmark, Users, CalendarDays, FolderOpen].map((I, i) => <span key={i} style={{ width: 54, height: 40, display: "grid", placeItems: "center" }}><I size={26} strokeWidth={2} /></span>)}
      </div>
      <div style={{ position: "absolute", left: 114, top: 26, width: 326, height: 62, borderRadius: 18, background: "#fff", boxShadow: RELIEF, display: "flex", alignItems: "center", gap: 14, padding: "0 20px 0 12px", boxSizing: "border-box", fontSize: 25, fontWeight: 500 }}><span style={{ width: 38, height: 38, borderRadius: 10, background: "#101214", display: "grid", placeItems: "center" }}><Warehouse size={22} color="#fff" /></span>Dépôt nord<ChevronDown size={24} style={{ marginLeft: "auto" }} /></div>
      <div style={{ position: "absolute", left: 114, top: 108, width: 326, height: suite ? 690 : h, borderRadius: 26, background: "linear-gradient(180deg,#fff,#fbfdfe)", boxShadow: RELIEF, padding: "26px 16px", boxSizing: "border-box" }}><div style={{ fontSize: 29, fontWeight: 600, padding: "0 16px 14px", letterSpacing: "-0.03em" }}>Gestion</div>{MENU.map(([I, n], i) => <div key={n} style={{ height: 61, borderRadius: 16, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", fontSize: 24, fontWeight: 500, background: i === ici ? "#fff" : undefined, boxShadow: i === ici ? RELIEF : undefined }}><I size={25} strokeWidth={2} />{n}</div>)}</div>
      {suite ? <div style={{ position: "absolute", left: 114, top: 1006, width: 326, borderRadius: 26, background: "#fff", boxShadow: RELIEF, padding: "26px 28px 12px", boxSizing: "border-box" }}><div style={{ fontSize: 27, fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 10 }}>À faire</div>{[["2 commandes à recevoir", "Achats"], ["1 article à commander", "Stock"], ["3 lignes à rapprocher", "Banque"], ["29 éléments des agents", "À valider"]].map(([a, b], i) => <div key={a} style={{ padding: "15px 0", borderTop: i ? `2px solid ${L.filet}` : undefined, fontSize: 21, fontWeight: 500 }}>{a}<div style={{ fontSize: 18, color: i === 3 ? "#3f6fb8" : L.gris, marginTop: 5 }}>{b}</div></div>)}</div> : null}
      <div style={{ position: "absolute", left: 1150, top: 26, width: 700, height: 62, borderRadius: 31, background: "#fff", boxShadow: "0 8px 24px rgba(46,72,104,.05)", display: "flex", alignItems: "center", gap: 16, padding: "0 24px", boxSizing: "border-box", fontSize: 24, color: L.clair }}><Search size={27} color={L.encre} strokeWidth={2.1} />Rechercher un client, une pièce…</div>
      <div style={{ position: "absolute", left: 496, top: 142, right: 60 }}>
        <div style={{ fontFamily: GEIST, fontSize: 46, fontWeight: 600, letterSpacing: "-0.035em" }}>{titre}</div>
        <div style={{ display: "flex", gap: 16, margin: "26px 0 30px" }}>{puces.map(([a, b], i) => <span key={a} style={{ display: "flex", alignItems: "center", gap: 10, height: 46, borderRadius: 23, padding: "0 22px", background: "linear-gradient(180deg,#f8fbff,#edf4fd)", border: "1.5px solid #cfdff3", fontSize: 22, fontWeight: 500 }}>{i === 0 ? <CalendarDays size={23} /> : null}{a} : <span style={{ color: "#3f6fb8" }}>{b}</span></span>)}</div>
        {panneau(<div style={{ border: `2px solid ${L.filet}`, borderRadius: 26, padding: "28px 26px", background: "#fff", width: 1330 }}>{children}</div>)}{suite}
      </div>
    </div>
  </div>
);
/** La brume bleue qui monte et porte la phrase blanche. */
export const Brume: React.FC<{ de?: number }> = ({ de = 0.5 }) => <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(162,206,248,0) ${de * 100}%, rgba(170,210,249,.86) ${de * 100 + 23}%, #a2cef8 ${de * 100 + 36}%)` }} />;

export type Colonne = { nom: string; w: number; droite?: boolean };
/** Le grand tableau. `sortie` : la ligne qui se décolle et dépasse de la feuille. */
export const Tableau: React.FC<{ x: number; y: number; w: number; titre: string; outils: React.ReactNode; haut?: React.ReactNode; cols: Colonne[]; lignes: React.ReactNode[][]; sortie?: number; vert?: boolean; t?: number; hl?: number; h?: number; place?: [number, number]; ligne?: (i: number) => React.CSSProperties; avance?: number; style?: React.CSSProperties }> = ({ x, y, w, titre, outils, haut, cols, lignes, sortie, vert, t = 1, hl = 78, h = 1200, place, ligne, avance = 1, style }) => {
  const rang = (l: React.ReactNode[], i: number, blanc?: boolean) => l.map((c, k) => <span key={k} style={{ width: cols[k].w, flex: "none", display: "flex", alignItems: "center", gap: 16, justifyContent: cols[k].droite ? "flex-end" : "flex-start", paddingRight: cols[k].droite ? 54 : 0, boxSizing: "border-box", color: blanc && k !== l.length - 1 ? "#fff" : undefined, fontWeight: k === 0 ? 600 : 500 }}>{c}</span>);
  return (
    <div style={{ ...base, position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 44, background: "linear-gradient(180deg,#fdfefe,#fafcfd)", boxShadow: PORTE, fontSize: 26, ...style }}>
      <div style={{ position: "absolute", left: 56, right: 40, top: 40, display: "flex", alignItems: "center", gap: 18 }}><span style={{ fontFamily: GEIST, fontSize: 42, fontWeight: 600, letterSpacing: "-0.035em", marginRight: "auto" }}>{titre}</span>{outils}</div>
      <div style={{ position: "absolute", left: 40, right: 24, top: 124 }}>{haut}
        <div style={{ border: `2px solid ${L.filet}`, borderRadius: 24 }}>
          <div style={{ display: "flex", height: 70, alignItems: "center", padding: "0 26px", background: "#f8fafb", borderRadius: "22px 22px 0 0", fontWeight: 500, fontSize: 25 }}>{cols.map((c) => <span key={c.nom} style={{ width: c.w, flex: "none", display: "flex", alignItems: "center", gap: 18, justifyContent: c.droite ? "flex-end" : "flex-start", paddingRight: c.droite ? 14 : 0, boxSizing: "border-box" }}>{c.nom}<GripVertical size={22} color="#b7bec5" /></span>)}</div>
          {lignes.map((l, i) => i === sortie ? (
            <div key={i} style={{ height: hl, position: "relative" }}>{avance < 1 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 26px" }}>{rang(l, i)}</div> : null}<div style={{ ...(avance < 1 ? { clipPath: `inset(-20px ${100 * (1 - avance)}% -20px 0)` } : {}), position: "absolute", left: -78 * t, right: -92 * t, top: -5 * t, bottom: -5 * t, borderRadius: vert ? 0 : 16, display: "flex", alignItems: "center", padding: `0 ${26 + 78 * t}px`, background: vert ? "linear-gradient(90deg,#3c850f 0%,#3f8a10 62%,#7cc63c 86%,#bff08f 100%)" : BLEU, boxShadow: vert ? "0 14px 34px rgba(74,140,30,.22)" : "0 22px 46px rgba(58,116,226,.36), inset 0 3px 3px rgba(255,255,255,.38), inset 0 -4px 5px rgba(24,66,170,.28)", color: "#fff" }}>{rang(l, i, true)}</div></div>
          ) : <React.Fragment key={i}>{place && place[0] === i ? <div style={{ height: hl * place[1] }} /> : null}<div style={{ height: hl, display: "flex", alignItems: "center", padding: "0 26px", borderTop: `2px solid ${L.filet}`, ...ligne?.(i) }}>{rang(l, i)}</div></React.Fragment>)}
        </div>
      </div>
    </div>
  );
};

/** Le gros bouton bleu et ses ondes. */
export const GrosBouton: React.FC<{ w: number; h: number; onde?: number; appui?: number; children: React.ReactNode }> = ({ w, h, onde = 0, appui = 0, children }) => {
  const f = useF(), s = p(f, onde, 40, E.arrivee);
  return (<div style={{ position: "relative", width: w, height: h, transform: `scale(${1 - 0.05 * appui})` }}>{[150, 74].map((d, i) => <div key={d} style={{ position: "absolute", inset: -d * s, borderRadius: h, background: `rgba(172,208,249,${i ? 0.5 : 0.28})`, boxShadow: "inset 0 0 0 2px rgba(255,255,255,.35)" }} />)}
    <div style={{ position: "absolute", inset: 0, borderRadius: h, background: BLEU, display: "grid", placeItems: "center", color: "#fff", fontFamily: GEIST, fontWeight: 600, fontSize: h * 0.34, letterSpacing: "-0.045em", boxShadow: "0 30px 60px rgba(58,116,226,.35), inset 0 4px 6px rgba(255,255,255,.35), inset 0 -5px 8px rgba(24,66,170,.25)" }}>{children}</div></div>);
};
