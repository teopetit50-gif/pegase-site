import { ArrowRight, Calculator, Calendar, ChevronDown, ChevronsUpDown, Landmark, LayoutDashboard, LucideIcon, Moon, Package, PanelLeft, ReceiptText, Settings, ShoppingCart, Sparkles, Workflow } from "lucide-react";
import React from "react";
import { SYMBOLE } from "../../kit/symbole";
import { arrive, borne, CREME, ENCRE, GRIS, O, piste, T, TRAIT } from "./base";

/** La fenêtre d'Omega, dans son propre repère de 1026 × 612. C'est la même du début à la fin. */
export const LF = 1026, HF = 612;
/** Une autre société : même écran, autres chiffres. */
export type Societe = { nom: string; valeurs: string[]; courbe: number[] };
export const Ic: React.FC<{ I: LucideIcon; x: number; y: number; t?: number; c?: string; e?: number }> = ({ I, x, y, t = 13, c = ENCRE, e = 2 }) => <I size={t} color={c} strokeWidth={e} style={{ position: "absolute", left: x - t / 2, top: y - t / 2 }} />;
export const B: React.FC<{ x: number; y: number; l: number; h: number; r?: number; f?: string; b?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, l, h, r = 7, f = "#fff", b, style, children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: r, background: f, border: b ? `1px solid ${b}` : undefined, boxSizing: "border-box", ...style }}>{children}</div>;

const MENU: [LucideIcon, string][] = [[LayoutDashboard, "Tableau de bord"], [Workflow, "Automatisations"], [ReceiptText, "Ventes"], [ShoppingCart, "Achats"], [Package, "Stock"], [Landmark, "Banque"], [Calculator, "Comptabilité"]];
export const Menu: React.FC<{ actif: number; nom?: string }> = ({ actif, nom: soc = "Votre entreprise" }) => (<>
  <B x={13} y={50} l={166} h={46} r={8} b={TRAIT} />
  <svg viewBox="40 40 432 432" width={11} height={11} style={{ position: "absolute", left: 24, top: 59.5 }}><path d={SYMBOLE} fill={O} fillRule="evenodd" /></svg>
  <T x={39} y={65.5} t={8.6} c={GRIS} e={0.035}>MON ESPACE</T><T x={24} y={81.5} t={11.6} g={600}>{soc}</T><Ic I={ChevronsUpDown} x={163} y={73} t={12} c={GRIS} />
  <T x={20} y={122} t={10} c="#55575b">Gestion</T>
  <B x={13} y={135 + actif * 28.8} l={166} h={26} r={5} f="#fdefe3" />
  {MENU.map(([I, nom], i) => <React.Fragment key={nom}><Ic I={I} x={26} y={148 + i * 28.8} t={12.5} c={i === actif ? "#ee7b3d" : ENCRE} /><T x={39} y={148 + i * 28.8} t={11.6} g={i === actif ? 500 : 450} c={i === actif ? "#ee7b3d" : "#1a1b1e"}>{nom}</T></React.Fragment>)}
  <Ic I={Settings} x={26} y={561} t={12.5} /><T x={39} y={561} t={11.6} g={450} c="#1a1b1e">Réglages</T><Ic I={Sparkles} x={26} y={590} t={12.5} /><T x={39} y={590} t={11.6} g={450} c="#1a1b1e">Assistant</T>
</>);
export const Barre: React.FC<{ titre: string; filtres?: boolean }> = ({ titre, filtres }) => (
  <div style={{ position: "absolute", left: 193, top: 38, width: 825, height: 46, background: CREME, borderBottom: `1px solid ${TRAIT}` }}><div style={{ position: "absolute", left: -193, top: -38 }}>
    <Ic I={PanelLeft} x={220} y={64} t={13} /><B x={244} y={57} l={1} h={14} r={0} f={TRAIT} /><T x={257} y={64} t={12.4} g={500}>{titre}</T>
    {filtres && <><B x={456} y={51} l={150} h={26} r={6} f="#f2f1ee" /><B x={456} y={52} l={73} h={24} r={5} f="linear-gradient(180deg,#f98a4f,#ef7434)" style={{ boxShadow: "0 1px 3px rgba(240,110,50,.35)" }} />
      <T x={492.5} y={64} t={11.6} g={500} c="#fff" a="c">Ventes</T><T x={566} y={64} t={11.6} g={450} c="#77797c" a="c">Achats</T>
      <B x={613} y={51} l={79} h={27} r={6} b={TRAIT} /><T x={621} y={64} t={11.4} g={500}>30 jours</T><Ic I={ChevronDown} x={679} y={64.5} t={11} />
      <B x={698} y={49} l={240} h={30} r={6} b={TRAIT} /><Ic I={Calendar} x={715} y={64} t={12} /><T x={735} y={64} t={11.4} g={450}>1er nov. 2026 - 30 nov. 2026</T></>}
    <Ic I={Moon} x={957} y={64} t={16} e={1.9} /><B x={976} y={52} l={24} h={24} r={12} f="#4a3fe0" style={{ overflow: "hidden" }}><span style={{ position: "absolute", left: 8, top: 5, width: 8, height: 8, borderRadius: 9, background: "#fff" }} /><span style={{ position: "absolute", left: 5, top: 14.5, width: 14, height: 12, borderRadius: 9, background: "#fff" }} /></B>
  </div></div>
);

const COURBE = [16, 22, 9, 14, 4, 4, 4, 17, 5, 4, 4, 4, 33, 9, 13, 5, 19, 5, 6, 5, 4, 52, 9, 26, 17, 5, 30, 6, 4, 4, 4, 4, 86, 10, 4, 4, 4, 29, 19, 20, 26, 48, 35, 34, 38, 66, 47, 46, 45, 34, 44, 45, 45, 45, 45, 45, 62, 82, 60, 57, 57, 57, 48, 58, 60, 86, 71, 77, 75, 80, 84, 76, 98, 77, 77, 78, 98, 84, 97, 98, 97, 92, 102, 103];
export const trace = (v: number[], l: number, h: number, m = 110) => { const P = v.map((y, i) => [(i / (v.length - 1)) * l, h * (1 - y / m)]); return P.reduce((d, [x, y], i) => { if (!i) return `M${x.toFixed(2)},${y.toFixed(2)}`; const [a, b] = P[i - 1], k = (x - a) * 0.46; return `${d}C${(a + k).toFixed(2)},${b.toFixed(2)} ${(x - k).toFixed(2)},${y.toFixed(2)} ${x.toFixed(2)},${y.toFixed(2)}`; }, ""); };
const TRACE = trace(COURBE, 740, 162);
export const nb = (v: number) => Math.round(v).toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

/** Les chiffres du mois : cinq cases claires, celle que montre la courbe est entourée. Chacune se pose à son tour. */
const CASES: [number, number, string][] = [[218, 186, "Ventes du mois"], [413, 128, "Factures"], [550, 140, "Factures reçues"], [699, 130, "Articles livrés"], [838, 157, "En banque"]];
const Chiffres: React.FC<{ m: number; valeurs?: string[] }> = ({ m, valeurs }) => {
  const k = piste(m, [[62, 0], [63, 0.36], [64, 0.52], [65, 0.63], [66, 0.71], [67, 0.775], [68, 0.83], [69, 0.87], [70, 0.905], [72, 0.956], [75, 0.988], [79, 1]]);
  const V = valeurs ?? [`${nb(118600 + 9800 * k)} €`, nb(28 + 14 * k), nb(4 + 5 * k), nb(38 * k), `${nb(51300 + 2910 * k)} €`];
  return <>{CASES.map(([x, l, nom], i) => { const p = piste(m - i * 0.7, [[62, 1], [63, 0.72], [64, 0.53], [66, 0.31], [68, 0.18], [71, 0.08], [75, 0.02], [79, 0]]); return (
    <B key={nom} x={x} y={173} l={l} h={102} r={12} f={i ? "#fff" : "#fff8f3"} b={i ? "#e6e9e8" : undefined} style={{ transform: `translateY(${p * 20}px) scale(${1 + p * 0.03})`, boxShadow: `${i ? "" : `inset 0 0 0 1.6px ${O}, `}0 1px 2px rgba(20,30,30,.04), 0 ${4 + p * 14}px ${10 + p * 22}px -8px rgba(20,30,30,${(0.07 + p * 0.05).toFixed(3)})` }}>
      <T x={i ? 17 : 18} y={i ? 31 : 32} t={12.6} g={450} c="#5d6064">{nom}</T><T x={i ? 16 : 17} y={i ? 67 : 68} t={29} g={500} e={-0.042}>{V[i]}</T></B>); })}</>;
};
const Ventes: React.FC<{ p: number; courbe?: number[] }> = ({ p, courbe }) => (
  <B x={218} y={296} l={777} h={272} r={12} b="#e5e9e8">
    <T x={20} y={26} t={12.6} g={600}>Ventes par jour</T><T x={20} y={44} t={11.2} c={GRIS}>Novembre 2026, hors taxes</T>
    <T x={680} y={32} t={11.6} g={500} a="c">Ventes</T><T x={741} y={32} t={11.6} c={GRIS} a="c" g={450}>Achats</T><B x={653} y={49} l={107} h={1} r={0} f="#e9ebea" /><B x={653} y={48.5} l={53} h={2} r={0} f="#ef7434" />
    <svg width={740} height={170} style={{ position: "absolute", left: 20, top: 68, overflow: "visible" }}><path d={courbe ? trace(courbe, 740, 162) : TRACE} fill="none" stroke="#f39457" strokeWidth={1.9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0 ? 1 : 0} /></svg>
    {Array.from({ length: 15 }, (_, i) => <T key={i} x={20 + (i / 14.5) * 740} y={244} t={9.6} c="#6f7174">{i * 2 + 1} nov.</T>)}
  </B>
);

/** Vignettes des pièces : de vraies petites pages, dessinées ici. */
const Page: React.FC<{ s: number }> = ({ s }) => { const F = ["linear-gradient(140deg,#f6b48a,#d9622e)", "linear-gradient(150deg,#2b3340,#0f141b)", "linear-gradient(140deg,#fbd9bf,#ee8a55)", "linear-gradient(150deg,#50443b,#1d1611)", "linear-gradient(140deg,#f3e6da,#d8b698)"]; return (
  <div style={{ position: "absolute", left: 52, top: -17, width: 52, height: 34, borderRadius: 6, overflow: "hidden", background: F[s] }}><div style={{ position: "absolute", left: 13, top: 6, width: 26, height: 36, borderRadius: 2.5, background: "#fff", boxShadow: "0 2px 7px rgba(20,10,0,.28)", transform: `rotate(${[-7, 5, -4, 8, -6][s]}deg)` }}>
    <i style={{ position: "absolute", left: 3.5, top: 4, width: 7, height: 3, borderRadius: 1, background: O }} />{[10, 13.5, 17, 20.5, 24].map((y, i) => <i key={y} style={{ position: "absolute", left: 3.5, top: y, width: [19, 15, 18, 12, 16][(i + s) % 5], height: 1.4, borderRadius: 1, background: "#d9d6d2" }} />)}</div></div>); };
const PIECES: [string, string, string, number][] = [
  ["Livraison BL-0871 · Lemaire SAS", "38 articles", "Stock · Livrée", 1],
  ["Commande BC-0119 · Papeteries Dumas", "2\u00a0496,00 €", "Achats · Envoyée", 0.62],
  ["Facture F-2053 · Roux Conseil", "1\u00a0920,00 €", "Ventes · Envoyée", 0.62],
  ["Devis D-0314 · Bertin & Cie", "1\u00a0384,32 €", "Ventes · Brouillon", 0.24],
];
const Pieces: React.FC<{ p: number }> = ({ p }) => (
  <B x={218} y={584} l={777} h={364} r={12} b="#e5e9e8">
    <T x={20} y={26} t={12.8} g={600}>Dernières pièces</T><T x={20} y={46} t={11.2} c={GRIS}>Ventes, achats et stock sur le même écran.</T>
    {PIECES.map(([nom, montant, sous, k], i) => <div key={nom} style={{ position: "absolute", left: 0, top: 94 + i * 60 }}>
      <T x={22} y={0} t={11.2} c={GRIS}>{i + 1}</T><Page s={i} /><T x={118} y={-9} t={12} g={500}>{nom}</T><T x={756} y={-9} t={12} g={600} a="d">{montant}</T>
      <B x={118} y={7.5} l={500} h={4} r={2} f="#f4f3f1" /><B x={118} y={7} l={500 * k * p} h={5} r={2.5} f="#f0814a" /><T x={756} y={10} t={10.4} c={GRIS} a="d">{sous}</T></div>)}
    <T x={20} y={334} t={11.8} g={500} c="#ec7b3e">Voir toutes les pièces</T><Ic I={ArrowRight} x={145} y={334.5} t={11} c="#ec7b3e" />
  </B>
);
const Petite: React.FC<{ x: number; l: number; f: string; b: string; c: string; s: string; t: string; d: string }> = ({ x, l, f, b, c, s, t, d }) => <B x={x} y={964} l={l} h={118} r={12} f={f} b={b}><T x={19} y={27} t={11.4} c={c} g={450}>{s}</T><T x={19} y={50} t={14.6} g={600} e={-0.02}>{t}</T><T x={19} y={74} t={11.4} c="#77797c">{d}</T></B>;

/** Élément qui arrive plus grand que sa place et s'y range. */
export const Range: React.FC<{ cx: number; cy: number; s: number; dy?: number; vu: number; children: React.ReactNode }> = ({ cx, cy, s, dy = 0, vu, children }) => vu > 0 ? <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transformOrigin: `${cx}px ${cy}px`, opacity: vu, transform: `translateY(${dy}px) scale(${s})` }}>{children}</div> : null;

export const Cadre: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, borderRadius: 20, background: "#fff", boxShadow: `0 0 0 1px ${TRAIT}, 0 24px 60px -30px rgba(30,40,45,.10)` }}>
    {[20, 37, 54].map((x) => <i key={x} style={{ position: "absolute", left: x - 5.3, top: 14.7, width: 10.6, height: 10.6, borderRadius: 9, background: "#e4e5e4" }} />)}
    <i style={{ position: "absolute", left: 0, top: 37, width: LF, height: 1, background: TRAIT }} /><i style={{ position: "absolute", left: 192, top: 38, width: 1, height: HF - 39, background: TRAIT }} />{children}</div>
);

/** Le tableau de bord. `m` : image de sa première apparition dans la référence (62 = première image). */
export const Bord: React.FC<{ m: number; trait: number; defile?: boolean; soc?: Societe }> = ({ m, trait: p, defile, soc }) => {
  const y = defile ? piste(m, [[91, 0], [93, 5], [95, 16], [96, 27], [97, 42], [98, 60], [99, 84], [100, 113], [101, 142], [102, 184], [103, 244], [104, 303], [105, 346], [106, 376], [107, 398], [108, 415], [109, 429], [110, 441], [111, 450], [112, 458], [114, 470], [116, 479], [119, 485], [123, 487]]) : 0;
  return (
    <Cadre><Menu actif={0} nom={soc?.nom} />
      <i style={{ position: "absolute", left: 193, top: 38, width: 825, height: HF - 46, background: CREME }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, clipPath: m > 80 ? "inset(84px -400px 1px -400px)" : undefined }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transform: y ? `translateY(${-y}px)` : undefined }}>
          <T x={218} y={118} t={28.5} g={700} e={-0.028}>Tableau de bord</T><T x={218} y={145} t={11.6} c={GRIS}>{soc ? "L’activité de la société, à jour maintenant" : "L’activité de vos 2 dépôts, à jour maintenant"}</T>
          <Chiffres m={m} valeurs={soc?.valeurs} />
          <Range vu={borne((m - 67) / 2)} cx={606} cy={432} s={piste(m, [[67, 1.05], [69, 1.036], [71, 1.022], [74, 1.009], [78, 1.002], [83, 1]])} dy={piste(m, [[67, 62], [68, 45], [69, 33], [70, 24], [72, 13], [75, 5], [79, 1], [83, 0]])}><Ventes p={p} courbe={soc?.courbe} /></Range>
          {defile && <>
            <Range vu={borne((m - 102) / 2)} cx={606} cy={766} s={piste(m, [[102, 1.12], [103, 1.1], [105, 1.066], [107, 1.042], [110, 1.02], [114, 1.006], [120, 1]])}><Pieces p={arrive(m, 103, 16)} /></Range>
            <Range vu={borne((m - 108) / 2)} cx={407} cy={1023} s={piste(m, [[108, 1.07], [110, 1.05], [113, 1.025], [117, 1.008], [123, 1]])} dy={piste(m, [[108.5, 60], [110, 44], [112, 26], [115, 13], [119, 3], [122, 0]])}><Petite x={218} l={380} f="#fff9f1" b="#f3dfc5" c="#c2793a" s="Stock à surveiller" t="Cartouche d’encre noire" d="12 en stock, 24 demandés." /></Range>
            <Range vu={borne((m - 113.5) / 2)} cx={807} cy={1023} s={piste(m, [[113.5, 1.07], [115, 1.053], [118, 1.026], [121, 1.009], [125.5, 1]])} dy={piste(m, [[114, 60], [115.5, 42], [118, 20], [120, 9], [123, 2], [125.5, 0]])}><Petite x={614} l={381} f="#fef7f2" b="#f6dfd1" c="#d0683a" s="Arrivée prévue" t="Commande BC-0119" d="Elle arrive au dépôt le jeudi 26 novembre." /></Range></>}
        </div>
      </div>
      <Barre titre={soc?.nom ?? "Votre entreprise"} filtres />
    </Cadre>);
};

/* ── L'écran des automatisations : les services se relient à Omega ── */
export const NOEUDS: [LucideIcon | null, string, number, number][] = [[ReceiptText, "Ventes", 331, 176], [ShoppingCart, "Achats", 331, 261], [Package, "Stock", 331, 346], [Landmark, "Banque", 331, 431], [null, "Omega", 499, 303], [Calculator, "Comptabilité", 647, 303], [LayoutDashboard, "Tableau de bord", 794, 303]];
const lien = (x1: number, y1: number, x2: number, y2: number) => { const k = Math.max(14, Math.abs(x2 - x1) * 0.48); return `M${x1},${y1}C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`; };
export const Liens: React.FC<{ tire: [number, number] | null; relie: number }> = ({ tire, relie }) => (
  <Cadre><Menu actif={1} />
    <i style={{ position: "absolute", left: 193, top: 84, width: 832, height: HF - 86, backgroundImage: "radial-gradient(circle,#dde1e0 1.05px,transparent 1.5px)", backgroundSize: "20px 20px" }} />
    <Barre titre="Votre entreprise" />
    <svg width={LF} height={HF} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[1, 2, 3].map((i) => <path key={i} d={lien(364, NOEUDS[i][3], 466, 303)} fill="none" stroke="#23262a" strokeWidth={0.75} />)}
      {tire && <path d={lien(364, 176, tire[0], tire[1])} fill="none" stroke={relie > 0 ? O : "#23262a"} strokeWidth={0.75 + 0.45 * relie} />}
      <path d="M532,303H614M680,303H761" stroke="#23262a" strokeWidth={0.75} />
    </svg>
    {NOEUDS.map(([I, nom, x, y]) => <React.Fragment key={nom}>
      <B x={x - 28} y={y - 28} l={56} h={56} r={14} b="#e8eae9" style={{ boxShadow: "0 1px 2px rgba(20,30,30,.05), 0 6px 14px -6px rgba(20,30,30,.10)" }} />
      {I ? <Ic I={I} x={x} y={y} t={24} e={1.9} c="#15171a" /> : <svg viewBox="40 40 432 432" width={28} height={28} style={{ position: "absolute", left: x - 14, top: y - 14 }}><path d={SYMBOLE} fill={O} fillRule="evenodd" /></svg>}
      <T x={x} y={y + 40} t={9.4} g={500} c="#5e6165" a="c">{nom}</T></React.Fragment>)}
    {[...[0, 1, 2, 3].map((i) => [364, NOEUDS[i][3]]), [466, 303], [532, 303], [614, 303], [680, 303], [761, 303]].map(([x, y], i) => <i key={i} style={{ position: "absolute", left: x - 3.2, top: y - 3.2, width: 6.4, height: 6.4, borderRadius: 9, background: "#fff", border: `1px solid ${relie > 0 && (i === 0 || i === 4) ? O : "#23262a"}`, boxSizing: "border-box" }} />)}
  </Cadre>
);

/* ── Une carte de module, avec sa chaîne ── */
export const Module: React.FC<{ I: LucideIcon; nom: string; montant: string; note: string; v: number[]; chaine: string[]; id: string }> = ({ I, nom, montant, note, v, chaine, id }) => { const d = trace(v, 526, 62, 104); return (
  <B x={0} y={0} l={580} h={288} r={15} b="#eceeed">
    <B x={27} y={27} l={31} h={31} r={8} f="#fdefe5" /><Ic I={I} x={42.5} y={42.5} t={17} c="#ec7334" /><T x={70} y={42} t={17.4} g={600}>{nom}</T>
    <span style={{ position: "absolute", right: 27, top: 31, height: 23, padding: "0 9px", borderRadius: 12, background: "#f5f4f2", color: "#75777a", fontSize: 13.2, lineHeight: "23px" }}>{note}</span>
    <T x={26} y={85} t={35} g={300} e={-0.04}>{montant}</T>
    <svg width={526} height={62} style={{ position: "absolute", left: 27, top: 149, overflow: "visible" }}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f77332" stopOpacity=".2" /><stop offset="1" stopColor="#f77332" stopOpacity="0" /></linearGradient></defs><path d={`${d}L526,62L0,62Z`} fill={`url(#${id})`} /><path d={d} fill="none" stroke="#f0814a" strokeWidth={2} strokeLinejoin="round" /></svg>
    <div style={{ position: "absolute", left: 27, right: 27, top: 226, height: 36, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 15.6, letterSpacing: "-.01em" }}>{chaine.map((c, i) => <React.Fragment key={c}>{i > 0 && <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}><ArrowRight size={13} color="#8b8d90" /><span style={{ fontSize: 10.8, lineHeight: "16px", padding: "0 7px", borderRadius: 9, background: "#f5f4f2", color: "#6d6f72" }}>auto</span></span>}<span style={{ fontWeight: 600 }}>{c}</span></React.Fragment>)}</div>
  </B>); };
