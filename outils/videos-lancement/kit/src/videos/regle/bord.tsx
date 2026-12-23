import React from "react";
import { Calculator, Calendar, ChevronDown, ChevronsUpDown, Landmark, LayoutDashboard, LucideIcon, Moon, Package, PanelLeft, ReceiptText, Settings, ShoppingCart, Sparkles, Store, Tags, Truck, Workflow } from "lucide-react";
import { SYMBOLE } from "../../kit/symbole";
import { GEIST } from "../../kit/theme";

/**
 * L'ÉCRAN D'OMEGA pour le film 5. Reprise de la fenêtre de l'extrait (`extrait/logiciel.tsx`, `Bord`, commit 61d487af) : mêmes places, mêmes chiffres,
 * repère de 1026 × 612. Deux choses changent : les couleurs sont celles du film, et le menu porte en plus les trois entrées du métier.
 */
export const LB = 1026, HB = 612;
const O = "#f05207", ENCRE = "#0b0a0c", GRIS = "#77747c", TRAIT = "#e8e5ea", FOND = "#fcf9fd", PALE = "#fdeae0";
const T: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; a?: "g" | "c"; e?: number; children: React.ReactNode }> = ({ x, y, t, g = 400, c = ENCRE, a = "g", e = -0.012, children }) => <div style={{ position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : "-50%"},calc(-50% + ${(t * 0.07).toFixed(2)}px))`, fontSize: t, fontWeight: g, color: c, letterSpacing: `${e}em`, whiteSpace: "nowrap", lineHeight: 1.25, fontVariantNumeric: "tabular-nums" }}>{children}</div>;
const Ic: React.FC<{ I: LucideIcon; x: number; y: number; t?: number; c?: string; e?: number }> = ({ I, x, y, t = 13, c = ENCRE, e = 2 }) => <I size={t} color={c} strokeWidth={e} style={{ position: "absolute", left: x - t / 2, top: y - t / 2 }} />;
const B: React.FC<{ x: number; y: number; l: number; h: number; r?: number; f?: string; b?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, l, h, r = 7, f = "#fff", b, style, children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: r, background: f, border: b ? `1px solid ${b}` : undefined, boxSizing: "border-box", ...style }}>{children}</div>;

const MENU: [LucideIcon, string][] = [[LayoutDashboard, "Tableau de bord"], [Workflow, "Automatisations"], [ReceiptText, "Ventes"], [ShoppingCart, "Achats"], [Package, "Stock"], [Landmark, "Banque"], [Calculator, "Comptabilité"]];
const METIER: [LucideIcon, string][] = [[Store, "Comptoir"], [Truck, "Arrivages"], [Tags, "Tarifs par client"]];
const PAS = 28.8;
/** `n` : combien d'entrées du métier sont arrivées dans le menu. */
const Menu: React.FC<{ n: number }> = ({ n }) => (<>
  <B x={13} y={50} l={166} h={46} r={8} b={TRAIT} /><svg viewBox="40 40 432 432" width={11} height={11} style={{ position: "absolute", left: 24, top: 59.5 }}><path d={SYMBOLE} fill={O} fillRule="evenodd" /></svg>
  <T x={39} y={65.5} t={8.6} c={GRIS} e={0.035}>MON ESPACE</T><T x={24} y={81.5} t={11.6} g={600}>Votre entreprise</T><Ic I={ChevronsUpDown} x={163} y={73} t={12} c={GRIS} />
  <T x={20} y={122} t={10} c={GRIS}>Gestion</T><B x={13} y={135} l={166} h={26} r={5} f="#f1eef2" />
  {MENU.map(([I, nom], i) => <React.Fragment key={nom}><Ic I={I} x={26} y={148 + i * PAS} t={12.5} /><T x={39} y={148 + i * PAS} t={11.6} g={i ? 450 : 540}>{nom}</T></React.Fragment>)}
  <T x={20} y={362} t={10} c={GRIS}>Commerce de gros</T>
  {METIER.slice(0, n).map(([I, nom], i) => <React.Fragment key={nom}><B x={13} y={375 + i * PAS} l={166} h={26} r={5} f={PALE} /><Ic I={I} x={26} y={388 + i * PAS} t={12.5} c={O} /><T x={39} y={388 + i * PAS} t={11.6} g={540} c="#c23f00">{nom}</T></React.Fragment>)}
  <Ic I={Settings} x={26} y={561} t={12.5} /><T x={39} y={561} t={11.6} g={450}>Réglages</T><Ic I={Sparkles} x={26} y={590} t={12.5} /><T x={39} y={590} t={11.6} g={450}>Assistant</T>
</>);
const Barre = () => (<>
  <i style={{ position: "absolute", left: 193, top: 84, width: 832, height: 1, background: TRAIT }} /><Ic I={PanelLeft} x={220} y={64} t={13} /><B x={244} y={57} l={1} h={14} r={0} f={TRAIT} /><T x={257} y={64} t={12.4} g={500}>Votre entreprise</T>
  <B x={456} y={51} l={150} h={26} r={6} f="#f1eef2" /><B x={456} y={52} l={73} h={24} r={5} f={O} /><T x={492.5} y={64} t={11.6} g={500} c="#fff" a="c">Ventes</T><T x={566} y={64} t={11.6} g={450} c={GRIS} a="c">Achats</T>
  <B x={613} y={51} l={79} h={27} r={6} b={TRAIT} /><T x={621} y={64} t={11.4} g={500}>30 jours</T><Ic I={ChevronDown} x={679} y={64.5} t={11} />
  <B x={698} y={49} l={240} h={30} r={6} b={TRAIT} /><Ic I={Calendar} x={715} y={64} t={12} /><T x={735} y={64} t={11.4} g={450}>1er nov. 2026 - 30 nov. 2026</T>
  <Ic I={Moon} x={957} y={64} t={16} e={1.9} /><B x={976} y={52} l={24} h={24} r={12} f={ENCRE} style={{ overflow: "hidden" }}><span style={{ position: "absolute", left: 8, top: 5, width: 8, height: 8, borderRadius: 9, background: "#fff" }} /><span style={{ position: "absolute", left: 5, top: 14.5, width: 14, height: 12, borderRadius: 9, background: "#fff" }} /></B>
</>);

const COURBE = [16, 22, 9, 14, 4, 4, 4, 17, 5, 4, 4, 4, 33, 9, 13, 5, 19, 5, 6, 5, 4, 52, 9, 26, 17, 5, 30, 6, 4, 4, 4, 4, 86, 10, 4, 4, 4, 29, 19, 20, 26, 48, 35, 34, 38, 66, 47, 46, 45, 34, 44, 45, 45, 45, 45, 45, 62, 82, 60, 57, 57, 57, 48, 58, 60, 86, 71, 77, 75, 80, 84, 76, 98, 77, 77, 78, 98, 84, 97, 98, 97, 92, 102, 103];
const trace = (v: number[], l: number, h: number, m = 110) => { const P = v.map((y, i) => [(i / (v.length - 1)) * l, h * (1 - y / m)]); return P.reduce((d, [x, y], i) => { if (!i) return `M${x.toFixed(2)},${y.toFixed(2)}`; const [a, b] = P[i - 1], k = (x - a) * 0.46; return `${d}C${(a + k).toFixed(2)},${b.toFixed(2)} ${(x - k).toFixed(2)},${y.toFixed(2)} ${x.toFixed(2)},${y.toFixed(2)}`; }, ""); };
const TRACE = trace(COURBE, 740, 162);
const nb = (v: number) => Math.round(v).toLocaleString("fr-FR").replace(/\s/g, "\u00a0");
/** Les chiffres du mois : des cases claires, jamais un bandeau. Celle que montre la courbe est cerclée. `k` : où en sont les chiffres. */
const CASES: [number, number, string][] = [[218, 186, "Ventes du mois"], [413, 128, "Factures"], [550, 140, "Factures reçues"], [699, 130, "Articles livrés"], [838, 157, "En banque"]];
const Chiffres: React.FC<{ k: number }> = ({ k }) => { const V = [`${nb(118600 + 9800 * k)} €`, nb(28 + 14 * k), nb(4 + 5 * k), nb(38 * k), `${nb(51300 + 2910 * k)} €`]; return <>{CASES.map(([x, l, nom], i) => <B key={nom} x={x} y={173} l={l} h={102} r={12} f={i ? "#fff" : "#fff6f1"} b={i ? TRAIT : undefined} style={{ boxShadow: `${i ? "" : `inset 0 0 0 1.6px ${O}, `}0 1px 2px rgba(20,20,30,.04), 0 4px 10px -8px rgba(20,20,30,.07)` }}><T x={i ? 17 : 18} y={i ? 31 : 32} t={12.6} g={450} c="#5f5c64">{nom}</T><T x={i ? 16 : 17} y={i ? 67 : 68} t={29} g={500} e={-0.042}>{V[i]}</T></B>)}</>; };

/** La fenêtre entière. `k` les chiffres, `trait` la courbe, `n` les entrées du métier : 0 au départ, tout est posé par défaut. */
export const Bord: React.FC<{ k?: number; trait?: number; n?: number }> = ({ k = 1, trait = 1, n = 3 }) => (
  <div style={{ position: "relative", width: LB, height: HB, borderRadius: 16, background: "#fff", overflow: "hidden", fontFamily: GEIST, color: ENCRE }}>
    {[20, 37, 54].map((x) => <i key={x} style={{ position: "absolute", left: x - 5.3, top: 14.7, width: 10.6, height: 10.6, borderRadius: 9, background: "#e2dfe4" }} />)}
    <i style={{ position: "absolute", left: 193, top: 38, right: 0, bottom: 0, background: FOND }} /><i style={{ position: "absolute", left: 0, top: 37, width: LB, height: 1, background: TRAIT }} /><i style={{ position: "absolute", left: 192, top: 38, width: 1, height: HB - 38, background: TRAIT }} />
    <Menu n={n} /><Barre />
    <T x={218} y={118} t={28.5} g={700} e={-0.028}>Tableau de bord</T><T x={218} y={145} t={11.6} c={GRIS}>L’activité de vos 2 dépôts, à jour maintenant</T><Chiffres k={k} />
    <B x={218} y={296} l={777} h={272} r={12} b={TRAIT}><T x={20} y={26} t={12.6} g={600}>Ventes par jour</T><T x={20} y={44} t={11.2} c={GRIS}>Novembre 2026, hors taxes</T><T x={680} y={32} t={11.6} g={500} a="c">Ventes</T><T x={741} y={32} t={11.6} c={GRIS} a="c" g={450}>Achats</T><B x={653} y={49} l={107} h={1} r={0} f={TRAIT} /><B x={653} y={48.5} l={53} h={2} r={0} f={O} />
      <svg width={740} height={170} style={{ position: "absolute", left: 20, top: 68, overflow: "visible" }}><path d={TRACE} fill="none" stroke={O} strokeWidth={1.9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${trait} 2`} opacity={trait > 0 ? 1 : 0} /></svg>
      {Array.from({ length: 15 }, (_, i) => <T key={i} x={20 + (i / 14.5) * 740} y={244} t={9.6} c={GRIS}>{i * 2 + 1} nov.</T>)}</B>
  </div>
);
