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

const MENU: [LucideIcon, string][] = [[LayoutDashboard, "Tableau de bord"], [Workflow, "Automatisations"], [ReceiptText, "Ventes"], [Package, "Stock"], [ShoppingCart, "Achats"], [Landmark, "Banque"], [Calculator, "Comptabilité"]];
/** `actif` peut tomber entre deux lignes : le surlignage glisse de l’une à l’autre et la couleur le suit. */
const pres = (i: number, actif: number) => { const p = Math.max(0, Math.min(1, 1.5 - 2 * Math.abs(i - actif))); return p > 0.995 ? "#ea8448" : p < 0.005 ? "#17181b" : `color-mix(in srgb,#ea8448 ${(p * 100).toFixed(1)}%,#17181b)`; };
export const Menu: React.FC<{ actif: number; nom?: string }> = ({ actif, nom: soc = "Votre entreprise" }) => (<>
  <B x={13} y={50} l={166} h={46} r={8} b={TRAIT} />
  <svg viewBox="40 40 432 432" width={11.5} height={11.5} style={{ position: "absolute", left: 23.5, top: 60 }}><path d={SYMBOLE} fill={O} fillRule="evenodd" /></svg>
  <T x={39} y={66} t={9} c={GRIS}>MON ESPACE</T><T x={23.5} y={82.6} t={11.4} g={600}>{soc}</T><Ic I={ChevronsUpDown} x={162.5} y={73.5} t={12} c={GRIS} />
  <T x={20} y={122.6} t={10.1} c="#5c5e62">Gestion</T>
  <B x={13} y={135 + actif * 28.8} l={166} h={26} r={5} f="#fdefe3" />
  {MENU.map(([I, nom], i) => <React.Fragment key={nom}><Ic I={I} x={26} y={148 + i * 28.8} t={13} e={1.9} c={pres(i, actif)} /><T x={39} y={148 + i * 28.8} t={11.15} g={500} c={pres(i, actif)}>{nom}</T></React.Fragment>)}
  <Ic I={Settings} x={26} y={561} t={13} e={1.9} /><T x={39} y={561} t={11.15} g={500} c="#17181b">Réglages</T><Ic I={Sparkles} x={26} y={590} t={13} e={1.9} /><T x={39} y={590} t={11.15} g={500} c="#17181b">Assistant</T>
</>);
/** Le bouton plein : orange uni, sans dégradé ni ombre portée. */
export const BOUTON = "#f6864a", CREME2 = "#fffaf0";
export const Barre: React.FC<{ titre: string; filtres?: boolean }> = ({ titre, filtres = true }) => (
  <div style={{ position: "absolute", left: 193, top: 38, width: 825, height: 46, background: CREME, borderBottom: `1px solid ${TRAIT}` }}><div style={{ position: "absolute", left: -193, top: -38 }}>
    <Ic I={PanelLeft} x={219.5} y={64} t={13.5} /><B x={244} y={57} l={1} h={14} r={0} f={TRAIT} /><T x={257.5} y={64} t={12.2} g={500}>{titre}</T>
    {filtres && <><B x={456} y={50.5} l={150} h={27} r={7} f="#f4f3f0" /><B x={456} y={52} l={73.5} h={24} r={5.5} f={BOUTON} style={{ boxShadow: "0 1px 2px rgba(240,110,50,.28)" }} />
      <T x={492.7} y={64} t={11.25} g={500} c={CREME2} a="c">Ventes</T><T x={567} y={64} t={11.25} g={500} c="#8b8c8e" a="c">Achats</T>
      <B x={613} y={51} l={79.5} h={26.5} r={6.5} f="#fffefb" b={TRAIT} /><T x={622} y={64} t={11.35} g={500}>30 jours</T><Ic I={ChevronDown} x={677.5} y={64.5} t={12} />
      <B x={699} y={49} l={240} h={30} r={6.5} f="#fffefb" b={TRAIT} /><Ic I={Calendar} x={715.5} y={64} t={13} /><T x={735} y={64} t={11.25} g={500}>1er nov. 2026 - 30 nov. 2026</T></>}
    <Ic I={Moon} x={958.5} y={64} t={19} e={1.75} /><B x={977.5} y={53} l={22} h={22} r={11} f="linear-gradient(200deg,#6a3cf0,#4338e6 60%,#3a3ae4)" style={{ overflow: "hidden" }}><span style={{ position: "absolute", left: 6, top: 4.6, width: 10, height: 10, borderRadius: 9, background: "#fff" }} /><span style={{ position: "absolute", left: 3.2, top: 16.4, width: 15.6, height: 12, borderRadius: 9, background: "#fff" }} /></B>
  </div></div>
);

const COURBE = [16, 22, 9, 14, 4, 4, 4, 17, 5, 4, 4, 4, 33, 9, 13, 5, 19, 5, 6, 5, 4, 52, 9, 26, 17, 5, 30, 6, 4, 4, 4, 4, 86, 10, 4, 4, 4, 29, 19, 20, 26, 48, 35, 34, 38, 66, 47, 46, 45, 34, 44, 45, 45, 45, 45, 45, 62, 82, 60, 57, 57, 57, 48, 58, 60, 86, 71, 77, 75, 80, 84, 76, 98, 77, 77, 78, 98, 84, 97, 98, 97, 92, 102, 103];
export const trace = (v: number[], l: number, h: number, m = 110) => { const P = v.map((y, i) => [(i / (v.length - 1)) * l, h * (1 - y / m)]); return P.reduce((d, [x, y], i) => { if (!i) return `M${x.toFixed(2)},${y.toFixed(2)}`; const [a, b] = P[i - 1], k = (x - a) * 0.46; return `${d}C${(a + k).toFixed(2)},${b.toFixed(2)} ${(x - k).toFixed(2)},${y.toFixed(2)} ${x.toFixed(2)},${y.toFixed(2)}`; }, ""); };
const TRACE = trace(COURBE, 740, 162);
export const nb = (v: number) => Math.round(v).toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

/** Les chiffres du mois : un grand nombre maigre, son nom dessous. Chaque case se pose à son tour. */
export const Case: React.FC<{ x: number; l: number; v: string; nom: string; p?: number }> = ({ x, l, v, nom, p = 0 }) => (
  <B x={x} y={173} l={l} h={108} r={12} b="#e6e8e7" style={{ transform: p ? `translateY(${p * 20}px) scale(${1 + p * 0.03})` : undefined, boxShadow: `0 1px 2px rgba(20,30,30,.03), 0 ${4 + p * 14}px ${10 + p * 22}px -9px rgba(20,30,30,${(0.06 + p * 0.05).toFixed(3)})` }}>
    <T x={l / 2} y={49} t={34} g={300} e={-0.045} a="c">{v}</T><T x={l / 2} y={82} t={11.4} c="#5d6064" a="c">{nom}</T></B>);
const CASES: [number, number, string][] = [[218, 200, "Ventes du mois"], [430, 112, "Factures"], [554, 112, "Factures reçues"], [678, 112, "Articles livrés"], [802, 193, "En banque"]];
const Chiffres: React.FC<{ m: number; valeurs?: string[] }> = ({ m, valeurs }) => {
  const k = piste(m, [[62, 0], [63, 0.36], [64, 0.52], [65, 0.63], [66, 0.71], [67, 0.775], [68, 0.83], [69, 0.87], [70, 0.905], [72, 0.956], [75, 0.988], [79, 1]]);
  const V = valeurs ?? [`${nb(118600 + 9800 * k)} €`, nb(28 + 14 * k), nb(4 + 5 * k), nb(38 * k), `${nb(51300 + 2910 * k)} €`];
  return <>{CASES.map(([x, l, nom], i) => <Case key={nom} x={x} l={l} v={V[i]} nom={nom} p={piste(m - i * 0.7, [[62, 1], [63, 0.72], [64, 0.53], [66, 0.31], [68, 0.18], [71, 0.08], [75, 0.02], [79, 0]])} />)}</>;
};
const Ventes: React.FC<{ p: number; courbe?: number[] }> = ({ p, courbe }) => (
  <B x={218} y={299} l={777} h={269} r={12} b="#e5e9e8">
    <T x={20} y={25} t={12.4} g={600}>Ventes par jour</T><T x={20} y={43.5} t={11.6} c={GRIS}>Novembre 2026, hors taxes</T>
    <T x={680} y={31} t={11.5} g={500} a="c">Ventes</T><T x={741} y={31} t={11.5} g={500} c="#97999b" a="c">Achats</T><B x={653} y={48} l={107} h={1} r={0} f="#e9ebea" /><B x={653} y={47.5} l={53} h={2} r={0} f="#ef7e40" />
    {[0, 1, 2, 3].map((k) => <i key={k} style={{ position: "absolute", left: 20, top: 68 + k * 40.5, width: 740, height: 1, background: "#f5f6f5" }} />)}
    <svg width={740} height={170} style={{ position: "absolute", left: 20, top: 65, overflow: "visible" }}><path d={courbe ? trace(courbe, 740, 162) : TRACE} fill="none" stroke="#ec9455" strokeWidth={1.7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0 ? 1 : 0} /></svg>
    {Array.from({ length: 15 }, (_, i) => <T key={i} x={20 + (i / 14.75) * 740} y={241} t={9.8} c="#7d7f82">{i * 2 + 1} nov.</T>)}
  </B>
);

/** Vignettes des pièces : de vraies petites pages, dessinées ici. */
export const Vignette: React.FC<{ s: number; x: number; y: number; l?: number; h?: number }> = ({ s, x, y, l = 52, h = 33 }) => { const F = ["linear-gradient(140deg,#f6b48a,#d9622e)", "linear-gradient(150deg,#2b3340,#0f141b)", "linear-gradient(140deg,#fbd9bf,#ee8a55)", "linear-gradient(150deg,#50443b,#1d1611)", "linear-gradient(140deg,#f3e6da,#d8b698)"]; return (
  <div style={{ position: "absolute", left: x, top: y - h / 2, width: l, height: h, borderRadius: 6, overflow: "hidden", background: F[s] }}><div style={{ position: "absolute", left: l / 2 - 13, top: h * 0.17, width: 26, height: 40, borderRadius: 2.5, background: "#fff", boxShadow: "0 2px 7px rgba(20,10,0,.28)", transform: `rotate(${[-7, 5, -4, 8, -6][s]}deg)` }}>
    <i style={{ position: "absolute", left: 3.5, top: 4, width: 7, height: 3, borderRadius: 1, background: O }} />{[10, 13.5, 17, 20.5, 24, 27.5].map((q, i) => <i key={q} style={{ position: "absolute", left: 3.5, top: q, width: [19, 15, 18, 12, 16][(i + s) % 5], height: 1.4, borderRadius: 1, background: "#d9d6d2" }} />)}</div></div>); };
/** Les pièces du mois, de la plus grosse à la plus petite : la barre suit le montant. */
const PIECES: [string, string, string, number][] = [
  ["Facture F-2049 · Menuiserie Roux", "3\u00a0860,40 €", "Ventes · Envoyée", 3860.4],
  ["Commande BC-0119 · Papeteries Dumas", "2\u00a0496,00 €", "Achats · Envoyée", 2496],
  ["Devis D-0312 · Lemaire SAS", "2\u00a0150,00 €", "Ventes · Signé", 2150],
  ["Facture F-2053 · Roux Conseil", "1\u00a0920,00 €", "Ventes · Envoyée", 1920],
  ["Devis D-0314 · Bertin & Cie", "1\u00a0384,32 €", "Ventes · Brouillon", 1384.32],
];
const Pieces: React.FC<{ p: number }> = ({ p }) => (
  <B x={218} y={584} l={777} h={364} r={12} b="#e5e9e8">
    <T x={20} y={26} t={12.4} g={600}>Les pièces du mois</T><T x={20} y={46} t={11.6} c={GRIS}>Ventes et achats sur le même écran, du plus grand montant au plus petit.</T>
    {PIECES.map(([nom, montant, sous, v], i) => <div key={nom} style={{ position: "absolute", left: 0, top: 90 + i * 50 }}>
      <T x={20} y={0} t={11.4} c={GRIS}>{i + 1}</T><Vignette s={i} x={48.5} y={0} /><T x={113} y={-9} t={11.35} g={500}>{nom}</T><T x={759} y={-9} t={11.9} g={600} a="d">{montant}</T>
      <B x={113} y={8} l={540} h={4} r={2} f="#f5f4f2" /><B x={113} y={7.5} l={(181 * v) / 3860.4 * p} h={5} r={2.5} f="#ef7f42" /><T x={759} y={10} t={9.9} c={GRIS} a="d">{sous}</T></div>)}
    <T x={20} y={336} t={11.4} g={500} c="#ea8448">Voir toutes les pièces</T><Ic I={ArrowRight} x={146} y={336.5} t={11} c="#ea8448" />
  </B>
);
const Petite: React.FC<{ x: number; l: number; f: string; b: string; c: string; s: string; t: string; d: string }> = ({ x, l, f, b, c, s, t, d }) => <B x={x} y={964} l={l} h={118} r={12} f={f} b={b}><T x={19} y={27} t={11.4} c={c} g={500}>{s}</T><T x={19} y={49.5} t={14} g={600}>{t}</T><T x={19} y={73} t={11.6} c="#808285">{d}</T></B>;

/** Élément qui arrive plus grand que sa place et s'y range. */
export const Range: React.FC<{ cx: number; cy: number; s: number; dy?: number; vu: number; children: React.ReactNode }> = ({ cx, cy, s, dy = 0, vu, children }) => vu > 0 ? <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transformOrigin: `${cx}px ${cy}px`, opacity: vu, transform: `translateY(${dy}px) scale(${s})` }}>{children}</div> : null;

export const Cadre: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, borderRadius: 20, background: "#fff", boxShadow: `0 0 0 1px ${TRAIT}, 0 24px 60px -30px rgba(30,40,45,.10)` }}>
    {[20, 37, 54].map((x) => <i key={x} style={{ position: "absolute", left: x - 5.3, top: 14.7, width: 10.6, height: 10.6, borderRadius: 9, background: "#e4e5e4" }} />)}
    <i style={{ position: "absolute", left: 0, top: 37, width: LF, height: 1, background: TRAIT }} /><i style={{ position: "absolute", left: 192, top: 38, width: 1, height: HF - 39, background: TRAIT }} />{children}</div>
);

/** Le tableau de bord. `m` : image de sa première apparition dans la référence (62 = première image). */
/** Le panneau arrive de l’avant et se pose. */
const PANNEAU: [number, number][] = [[66, 1.215], [67, 1.187], [68, 1.155], [69, 1.125], [70, 1.098], [72, 1.055], [74, 1.028], [77, 1.009], [80, 1.002], [83, 1]];
export const Bord: React.FC<{ m: number; trait: number; defile?: boolean; soc?: Societe; actif?: number }> = ({ m, trait: p, defile, soc, actif = 0 }) => {
  const y = defile ? piste(m, [[91, 0], [93, 5], [95, 16], [96, 27], [97, 42], [98, 60], [99, 84], [100, 113], [101, 142], [102, 184], [103, 244], [104, 303], [105, 346], [106, 376], [107, 398], [108, 415], [109, 429], [110, 441], [111, 450], [112, 458], [114, 470], [116, 479], [119, 485], [123, 487]]) : 0;
  return (
    <Cadre><Menu actif={actif} nom={soc?.nom} />
      <i style={{ position: "absolute", left: 193, top: 38, width: 825, height: HF - 46, background: CREME }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, clipPath: m > 80 ? "inset(84px -400px 1px -400px)" : undefined }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transform: y ? `translateY(${-y}px)` : undefined }}>
          <T x={218} y={118} t={28.4} g={700} e={-0.02}>Tableau de bord</T><T x={218} y={145} t={11.35} c={GRIS}>{soc ? "L’activité de la société, à jour maintenant" : "L’activité de vos 2 dépôts, à jour maintenant"}</T>
          <Chiffres m={m} valeurs={soc?.valeurs} />
          <Range vu={borne((m - 65.9) / 1.4)} cx={606} cy={432} s={piste(m, PANNEAU)} dy={-160 * (piste(m, PANNEAU) - 1)}><Ventes p={p} courbe={soc?.courbe} /></Range>
          {defile && <>
            <Range vu={borne((m - 102) / 2)} cx={606} cy={766} s={piste(m, [[102, 1.12], [103, 1.1], [105, 1.066], [107, 1.042], [110, 1.02], [114, 1.006], [120, 1]])}><Pieces p={arrive(m, 103, 16)} /></Range>
            <Range vu={borne((m - 108) / 2)} cx={407} cy={1023} s={piste(m, [[108, 1.07], [110, 1.05], [113, 1.025], [117, 1.008], [123, 1]])} dy={piste(m, [[108.5, 60], [110, 44], [112, 26], [115, 13], [119, 3], [122, 0]])}><Petite x={218} l={380} f="#fff9f1" b="#f3dfc5" c="#c2793a" s="Stock à surveiller" t="Cartouche d’encre noire" d="12 en stock, 24 demandés." /></Range>
            <Range vu={borne((m - 113.5) / 2)} cx={807} cy={1023} s={piste(m, [[113.5, 1.07], [115, 1.053], [118, 1.026], [121, 1.009], [125.5, 1]])} dy={piste(m, [[114, 60], [115.5, 42], [118, 20], [120, 9], [123, 2], [125.5, 0]])}><Petite x={614} l={381} f="#fef7f2" b="#f6dfd1" c="#d0683a" s="Arrivée prévue" t="Commande BC-0119" d="Elle arrive au dépôt le jeudi 26 novembre." /></Range></>}
        </div>
      </div>
      <Barre titre={soc?.nom ?? "Votre entreprise"} />
    </Cadre>);
};

/* ── L'écran des automatisations : les services se relient à Omega ── */
export const NOEUDS: [LucideIcon | null, string, number, number][] = [[ReceiptText, "Ventes", 377.5, 191], [Package, "Stock", 377.5, 271], [ShoppingCart, "Achats", 377.5, 351], [Landmark, "Banque", 377.5, 431], [null, "Omega", 548.5, 311], [Calculator, "Comptabilité", 701.5, 311], [LayoutDashboard, "Tableau de bord", 855, 311]];
const lien = (x1: number, y1: number, x2: number, y2: number) => { const k = Math.max(14, Math.abs(x2 - x1) * 0.48); return `M${x1},${y1}C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`; };
/** Tant qu'il est tenu, le lien descend vers le curseur ; une fois posé, il entre à plat dans Omega. */
const tenu = (x2: number, y2: number, p: number) => { const x1 = 410.5, y1 = 191, dx = x2 - x1, dy = y2 - y1, a = Math.max(6, dx * (0.62 - 0.02 * p)), bx = x2 - dx * (0.12 + 0.36 * p), by = y2 - dy * 0.55 * (1 - p); return `M${x1},${y1}C${x1 + a},${y1} ${bx},${by} ${x2},${y2}`; };
const FIL = "#2f3235", PORTS: [number, number][] = [[410.5, 191], [410.5, 271], [410.5, 351], [410.5, 431], [515.5, 311], [581.5, 311], [668.5, 311], [734.5, 311], [822, 311]];
export const Liens: React.FC<{ tire: [number, number] | null; relie: number }> = ({ tire, relie }) => (
  <Cadre><Menu actif={1} />
    <i style={{ position: "absolute", left: 193, top: 84, width: 832, height: HF - 86, backgroundImage: "radial-gradient(circle,#dcdfde .85px,transparent 1.3px)", backgroundSize: "25px 25px", backgroundPosition: "14.5px 15px" }} />
    <Barre titre="Votre entreprise" filtres={false} />
    <svg width={LF} height={HF} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[1, 2, 3].map((i) => <path key={i} d={lien(410.5, NOEUDS[i][3], 515.5, 311)} fill="none" stroke={FIL} strokeWidth={0.72} />)}
      {tire && <path d={tenu(tire[0], tire[1], relie)} fill="none" stroke={FIL} strokeWidth={0.72} />}
      <path d="M581.5,311H668.5M734.5,311H822" stroke={FIL} strokeWidth={0.72} />
    </svg>
    {NOEUDS.map(([I, nom, x, y]) => <React.Fragment key={nom}>
      <B x={x - 33} y={y - 33} l={66} h={66} r={16.5} b="#edefee" style={{ boxShadow: "0 1px 2px rgba(20,30,30,.03), 0 5px 12px -7px rgba(20,30,30,.09)" }} />
      {I ? <Ic I={I} x={x} y={y} t={31} e={1.95} c="#101214" /> : <svg viewBox="40 40 432 432" width={35} height={35} style={{ position: "absolute", left: x - 17.5, top: y - 17.5 }}><path d={SYMBOLE} fill={O} fillRule="evenodd" /></svg>}</React.Fragment>)}
    {PORTS.map(([x, y], i) => <i key={i} style={{ position: "absolute", left: x - 3.25, top: y - 3.25, width: 6.5, height: 6.5, borderRadius: 9, background: "#fff", border: "0.9px solid #3a3d40", boxSizing: "border-box" }} />)}
  </Cadre>
);

/* ── Une carte de module, avec sa chaîne ── */
export const Module: React.FC<{ I: LucideIcon; nom: string; montant: string; note: string; v: number[]; chaine: string[]; id: string }> = ({ I, nom, montant, note, v, chaine, id }) => { const d = trace(v, 526, 62, 104); return (
  <B x={0} y={0} l={580} h={288} r={15} b="#eceeed">
    <B x={27} y={27} l={31} h={31} r={8} f="#fdefe5" /><Ic I={I} x={42.5} y={42.5} t={17} c="#ec7334" /><T x={70} y={42} t={17.2} g={600}>{nom}</T>
    <span style={{ position: "absolute", right: 27, top: 31, height: 23, padding: "0 9px", borderRadius: 12, background: "#f5f4f2", color: "#75777a", fontSize: 13.2, lineHeight: "23px" }}>{note}</span>
    <T x={26} y={85} t={35} g={300} e={-0.04}>{montant}</T>
    <svg width={526} height={62} style={{ position: "absolute", left: 27, top: 149, overflow: "visible" }}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f77332" stopOpacity=".2" /><stop offset="1" stopColor="#f77332" stopOpacity="0" /></linearGradient></defs><path d={`${d}L526,62L0,62Z`} fill={`url(#${id})`} /><path d={d} fill="none" stroke="#f0814a" strokeWidth={2} strokeLinejoin="round" /></svg>
    <div style={{ position: "absolute", left: 27, right: 27, top: 226, height: 36, display: "flex", alignItems: "center", gap: 19, fontSize: 15.2 }}>{chaine.map((c, i) => <React.Fragment key={c}>{i > 0 && <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}><ArrowRight size={13} color="#8b8d90" /><span style={{ fontSize: 10.8, lineHeight: "16px", padding: "0 7px", borderRadius: 9, background: "#f5f4f2", color: "#6d6f72" }}>auto</span></span>}<span style={{ color: "#7c7e82", whiteSpace: "nowrap", wordSpacing: 2 }}><b style={{ fontWeight: 600, color: "#15171a" }}>{c.split(" ")[0]}</b> {c.split(" ").slice(1).join(" ")}</span></React.Fragment>)}</div>
  </B>); };
