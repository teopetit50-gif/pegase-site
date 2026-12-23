import { ArrowRight, FileText, LucideIcon, Mail, MessageSquare, Package, Receipt, ShoppingCart, UserRoundCheck, X as Croix } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { GEIST, IMPRIME } from "../../kit/theme";
import { Bord, HF, LF, Liens as Reseau } from "../extrait/logiciel";
import { cumul } from "./Cartes";
import { Relief } from "./Exemples";
import { abs, N, Tuile } from "./Pieces";

/**
 * LES ÉCRANS DU FILM 10, calqués sur playbook 3 (15,3 à 31,8 s) : place, taille, nombre de lignes et étiquette relevés sur elle au pixel, en 1920 × 1080.
 * La fenêtre est celle de l'extrait (`Bord`), son orange échangé contre le bleu du film. Les données sont celles d'omegaai.fr (`components/gestion/visuels.tsx`).
 */
const G = { encre: "#14171c", gris: "#6b7280", clair: "#9aa1ac", trait: "#e7eaef", champ: "#f3f5f8", pale: "#dfeafe", voile: "#edf3ff" };
const base: React.CSSProperties = { fontFamily: GEIST, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", whiteSpace: "nowrap", lineHeight: 1.2, color: G.encre, fontWeight: 500 };
const Tx: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; a?: "g" | "c" | "d"; children: React.ReactNode }> = ({ x, y, t, g = 500, c = G.encre, a = "g", children }) => <div style={{ ...base, position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : a === "c" ? "-50%" : "-100%"},-50%)`, fontSize: t, fontWeight: g, color: c }}>{children}</div>;
const B: React.FC<{ x: number; y: number; w: number; h: number; r?: number; f?: string; b?: string; o?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, r = 16, f = "#fff", b, o, style, children }) => <div style={{ ...base, ...abs(x, y, w, h), borderRadius: r, background: f, border: b ? `2px solid ${b}` : undefined, boxShadow: o, ...style }}>{children}</div>;
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: N.accent }}>{children}</span>;

/* ───────── la fenêtre ───────── */
/** Rouge et bleu échangés : l'orange de l'extrait devient le bleu du film, les crèmes deviennent des blancs froids. */
export const Echange: React.FC = () => <svg width="0" height="0" style={{ position: "absolute" }}><filter id="echange" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="matrix" values="0 0 1 0 0  0 1 0 0 0  1 0 0 0 0  0 0 0 1 0" /></filter></svg>;
/** La fenêtre d'Omega, 1026 × 612, agrandie `k` fois. Le bouton du film (la tuile) prend la place du croissant dans la barre du haut : c'est lui qu'on clique. */
export const Fenetre: React.FC<{ x: number; y: number; k: number; children?: React.ReactNode }> = ({ x, y, k, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: LF, height: HF, transform: `scale(${k})`, transformOrigin: "0 0", fontFamily: GEIST, letterSpacing: 0, lineHeight: 1.25, textRendering: "geometricPrecision" }}>
    <div style={{ ...abs(0, 0, LF, HF), borderRadius: 20, boxShadow: "0 36px 70px -24px rgba(30,48,80,.34), 0 4px 14px rgba(30,48,80,.08)" }} />
    <div style={{ ...abs(0, 0, LF, HF), borderRadius: 20, overflow: "hidden", filter: "url(#echange)" }}><Bord m={96} trait={1} /></div>
    <div style={{ ...abs(0, 0, LF, HF), borderRadius: 20, overflow: "hidden" }}><B x={1008} y={37.6} w={18} h={575} r={0} f="#f8fdff" /><B x={1008} y={82.9} w={18} h={1} r={0} f="#e9e9e7" /><B x={0} y={0} w={LF} h={37} r={0} f="#e6eaf0" style={{ mixBlendMode: "multiply" }} /></div>
    <B x={944} y={50} w={62} h={28} r={0} f="#f8fdff" /><Tuile t={22} style={{ position: "absolute", left: 946, top: 53, boxShadow: "none" }} />
    <B x={978} y={52} w={24} h={24} r={12} f="#a9c6fd" style={{ overflow: "hidden" }}><span style={{ ...abs(8, 5, 8, 8), borderRadius: 9, background: "#fff" }} /><span style={{ ...abs(5, 14.5, 14, 12), borderRadius: 9, background: "#fff" }} /></B>
    <B x={905} y={100} w={90} h={27} r={14} f="linear-gradient(180deg,#4585f8,#2a6cf0)" style={{ display: "grid", placeItems: "center", color: "#fff", fontSize: 11.8, fontWeight: 600, letterSpacing: "-0.01em" }}>29 à valider</B>
    {children}</div>);

/* ───────── ce qui entoure une carte ───────── */
/** Le cadre de l'exemple : un bord blanc à demi transparent, puis la carte et son filet. */
export const Ecran: React.FC<{ x: number; y: number; w: number; h: number; r?: number; m?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ x, y, w, h, r = 38, m = 16, style, children }) => (
  <div style={{ ...abs(x, y, w, h), borderRadius: r, background: "rgba(255,255,255,.72)", boxShadow: "0 30px 70px -20px rgba(30,48,80,.22), 0 2px 8px rgba(30,48,80,.05)", ...style }}><div style={{ ...abs(m, m, w - 2 * m, h - 2 * m), borderRadius: r - m * 0.7, background: "#fff", border: `2px solid ${G.trait}`, overflow: "hidden" }}><div style={{ position: "absolute", left: -m - 2, top: -m - 2, width: w, height: h }}>{children}</div></div></div>);
/** L'étiquette posée à droite de la carte : un point, un fait. (x, y) : son bord gauche et son milieu. */
export const Etiquette: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ ...base, position: "absolute", left: x, top: y - 36, height: 72, borderRadius: 24, background: "#fff", boxShadow: "0 14px 34px rgba(30,48,80,.14), 0 1px 4px rgba(30,48,80,.07)", display: "flex", alignItems: "center", gap: 14, padding: "0 28px 0 24px", fontSize: 32, fontWeight: 600, letterSpacing: "-0.035em" }}><i style={{ position: "absolute", left: -7, top: 28, width: 16, height: 16, background: "#fff", borderRadius: 3, transform: "rotate(45deg)" }} />
    <i style={{ width: 24, height: 24, borderRadius: 24, background: "rgba(47,116,245,.18)", display: "grid", placeItems: "center", position: "relative" }}><i style={{ width: 11, height: 11, borderRadius: 11, background: N.vif }} /></i><span style={{ position: "relative" }}>{children}</span></div>);

/* ───────── playbook 3, 21,0 s : la courbe (829 × 598) ───────── */
const CX = 128, CW = 628, CY = 434, CH = 222, X = (v: number) => CX + (v / 100) * CW, Y = (v: number) => CY - (v / 30) * CH;
const LIGNE = Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(cumul(i)).toFixed(1)}`).join("");
export const Courbe: React.FC = () => (<>
  <Tx x={50} y={62} t={42} g={600}>Travail de la nuit</Tx><Tx x={50} y={146} t={48} g={600}>29</Tx><Tx x={118} y={149} t={27} g={600} c={N.accent}>éléments prêts</Tx>
  <B x={452} y={119} w={326} h={54} r={27} f="#eceff3"><B x={7} y={6} w={108} h={42} r={21} o="0 2px 6px rgba(30,48,80,.14)" /><Tx x={61} y={27} t={25} g={600} a="c">Nuit</Tx><Tx x={173} y={27} t={25} c={G.gris} a="c">Semaine</Tx><Tx x={273} y={27} t={25} c={G.gris} a="c">Mois</Tx></B>
  {[30, 20, 10, 0].map((v) => <Tx key={v} x={104} y={Y(v)} t={24} c={G.gris} a="d">{v}</Tx>)}
  <svg width="829" height="598" style={{ position: "absolute", left: 0, top: 0 }}><defs><linearGradient id="sous10" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={N.vif} stopOpacity=".34" /><stop offset="1" stopColor={N.vif} stopOpacity=".02" /></linearGradient></defs><path d={`${LIGNE}L${X(100)},${CY}L${CX},${CY}Z`} fill="url(#sous10)" /><path d={`M${CX},${CY}H${X(100)}`} stroke={G.trait} strokeWidth="2" /><path d={LIGNE} fill="none" stroke={N.accent} strokeWidth="6.5" strokeLinejoin="round" strokeLinecap="round" /><circle cx={X(100)} cy={Y(29)} r="11" fill={N.accent} stroke="#fff" strokeWidth="4" /></svg>
  {["22 h", "0 h", "2 h", "4 h", "6 h"].map((h, i) => <Tx key={h} x={X(i * 25)} y={474} t={24} c={G.gris} a="c">{h}</Tx>)}
  <Tx x={414} y={537} t={28} c={G.gris} a="c"><b style={{ color: G.encre, fontWeight: 600 }}>12</b> factures lues &nbsp;·&nbsp; <b style={{ color: G.encre, fontWeight: 600 }}>17</b> messages rédigés</Tx></>);

/* ───────── playbook 3, 23,2 s : la carte du monde devient la facture lue (808 × 742) ───────── */
const FACTURE = [["Cartouche d’encre noire", "1 240,00 €"], ["Ramette A4, carton de 5", "480,00 €"], ["Classeur à levier", "360,00 €"]];
export const Lue: React.FC = () => (<>
  <Tx x={48} y={60} t={42} g={600}>Facture fournisseur</Tx>
  <div style={{ ...abs(126, 108, 556, 480), background: "#fff", boxShadow: "0 0 0 2px #edf0f4, 0 22px 50px -12px rgba(30,48,80,.24)", fontFamily: "'Baskervville', serif", fontFeatureSettings: '"lnum","tnum"', color: "#8d949f", fontSize: 25, whiteSpace: "nowrap", lineHeight: 1.2 }}>
    <div style={{ textAlign: "center", fontFamily: IMPRIME, fontWeight: 800, fontVariationSettings: '"opsz" 6', fontSize: 33, marginTop: 26, letterSpacing: "0.03em", color: "#3b424e" }}>PAPETERIES DUMAS</div><div style={{ textAlign: "center", marginTop: 6, fontSize: 23 }}>Facture</div>
    <div style={{ margin: "20px 42px 0" }}>{FACTURE.map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0 9px", borderBottom: "2px solid #eef0f4" }}><span>{a}</span><span>{b}</span></div>)}</div>
    <div style={{ margin: "16px 26px 0", padding: "11px 16px 13px", background: "#cfe0fe", color: "#0f1a33", display: "flex", justifyContent: "space-between", fontSize: 31, fontWeight: 700 }}><span>Total à régler</span><span>2 496,00 €</span></div></div>
  <B x={126} y={480} w={556} h={228} r={22} b={G.trait} o="0 20px 44px -10px rgba(30,48,80,.2)"><Tx x={28} y={33} t={29} g={600}>Lu par Omega</Tx>
    <B x={10} y={153} w={532} h={54} r={14} f={G.pale} />{[["Fournisseur", "Papeteries Dumas"], ["Commande", "BC-0119"], ["Total à régler", "2 496,00 €"]].map(([a, b], i) => <React.Fragment key={a}><Tx x={28} y={82 + i * 49} t={29} g={i === 2 ? 600 : 500} c={i === 2 ? G.encre : G.gris}>{a}</Tx><Tx x={524} y={82 + i * 49} t={29} g={600} c={i === 2 ? N.accent : "#4b5563"} a="d">{b}</Tx></React.Fragment>)}</B></>);

/* ───────── playbook 3, 25,2 s : l'anneau et sa légende (886 × 482) ───────── */
const PARTS: [string, number, string][] = [["Factures fournisseurs", 12, "#8fb6fb"], ["Clients inactifs", 8, N.vif], ["Clients à rappeler", 6, "#bcd3fc"], ["Demandes clients", 3, "#c9ced7"]];
const arc = (a: number, b: number, R: number, r: number) => { const P = (t: number, q: number) => `${(q * Math.sin(t)).toFixed(2)},${(-q * Math.cos(t)).toFixed(2)}`, g = b - a > Math.PI ? 1 : 0; return `M${P(a, R)}A${R},${R} 0 ${g} 1 ${P(b, R)}L${P(b, r)}A${r},${r} 0 ${g} 0 ${P(a, r)}Z`; };
export const Sources: React.FC = () => { let c = 0; return (<>
  <Tx x={50} y={64} t={42} g={600}>Agents · Cette nuit</Tx>
  <svg width="300" height="300" viewBox="-150 -150 300 300" style={{ position: "absolute", left: 22, top: 134 }}>{PARTS.map(([n, v, f], i) => { const a = (c / 29) * 2 * Math.PI, b = ((c + v) / 29) * 2 * Math.PI, m = (a + b) / 2; c += v; return <path key={n} d={arc(a + 0.014, b - 0.014, 121, 86)} fill={f} transform={i !== 1 ? undefined : `translate(${8 * Math.sin(m)},${-8 * Math.cos(m)})`} />; })}</svg>
  <Tx x={172} y={270} t={52} g={600} a="c">29</Tx><Tx x={172} y={312} t={26} c={G.gris} a="c">éléments</Tx>
  <B x={334} y={196} w={516} h={64} r={18} f={G.pale} />{PARTS.map(([n, v, f], i) => <React.Fragment key={n}><i style={{ ...abs(352, 143 + i * 74, 22, 22), borderRadius: 22, background: f }} /><Tx x={394} y={154 + i * 74} t={34} c={i !== 1 ? G.gris : G.encre} g={i !== 1 ? 500 : 600}>{n}</Tx><Tx x={830} y={154 + i * 74} t={34} g={600} c={i !== 1 ? "#4b5563" : N.accent} a="d">{v}</Tx></React.Fragment>)}</>); };

/* ───────── playbook 3, 27,2 s : trois cartes en éventail (477 × 691) ───────── */
const ONGLETS: LucideIcon[] = [Mail, MessageSquare, UserRoundCheck];
const Fil: React.FC<{ q: string; r: string; y: number }> = ({ q, r, y }) => (<><B x={38} y={y} w={320} h={116} r={20} f="#eef3fb" /><B x={54} y={y + 16} w={248} h={38} r={19} o="0 2px 6px rgba(30,48,80,.08)" /><Tx x={70} y={y + 35} t={18} c={G.gris}>{q}</Tx><B x={86} y={y + 62} w={256} h={38} r={19} f="linear-gradient(180deg,#4585f8,#2263e6)" /><Tx x={102} y={y + 81} t={17.5} c="#fff">{r}</Tx></>);
export const Boite: React.FC<{ actif: number }> = ({ actif }) => (<>
  <Tx x={48} y={54} t={25} g={600}>Messages</Tx>{ONGLETS.map((I, i) => <I key={i} size={27} strokeWidth={2} color={i === actif ? N.accent : "#aab1bc"} style={{ position: "absolute", left: 94 + i * 131, top: 93 }} />)}<B x={36} y={137} w={405} h={2} r={0} f={G.trait} /><B x={42 + actif * 131} y={135} w={131} h={4} r={2} f={N.accent} />
  {actif === 1 ? <>
    {[["8", "clients", "inactifs"], ["6", "clients", "à rappeler"], ["3", "demandes", "clients"]].map(([n, a, b], i) => <B key={n} x={36 + i * 137} y={162} w={129} h={101} r={16} f={i === 2 ? G.pale : "#f6f8fb"} b={i === 2 ? "#6f9ff8" : G.trait}><Tx x={15} y={26} t={29} g={600} c={i === 2 ? N.accent : G.encre}>{n}</Tx><Tx x={15} y={57} t={17.5} c={G.gris}>{a}</Tx><Tx x={15} y={78} t={17.5} c={G.gris}>{b}</Tx></B>)}
    <Tx x={46} y={302} t={21} g={600}>Réponses rédigées</Tx><B x={332} y={284} w={106} h={34} r={17} b={G.trait} /><Tx x={347} y={301} t={16.5}>Tout voir</Tx><ArrowRight size={15} style={{ position: "absolute", left: 413, top: 294 }} />
    <B x={36} y={334} w={340} h={304} r={18} b={G.trait} /><Fil y={352} q="Pouvez-vous m’envoyer un devis ?" r="Voici notre devis D-0314." />
    <Tx x={56} y={500} t={17.5} c={G.gris}>Bertin & Cie · 24 cartouches</Tx><Tx x={56} y={530} t={21} g={600}>Le devis est joint,</Tx><Tx x={56} y={557} t={21} g={600}>1 384,32 € TTC</Tx><FileText size={19} color={G.gris} style={{ position: "absolute", left: 56, top: 594 }} /><Tx x={84} y={604} t={18} c={G.gris}>D-0314</Tx><Tx x={178} y={604} t={18} g={600} c={N.accent}>À valider</Tx>
    <B x={390} y={334} w={340} h={304} r={18} b={G.trait} /><B x={404} y={352} w={320} h={116} r={20} f="#eef3fb" /><Tx x={408} y={500} t={17.5} c={G.gris}>Roux Conseil</Tx><Tx x={408} y={530} t={21} g={600}>La facture</Tx>
  </> : actif ? <>
    <B x={42} y={164} w={58} h={58} r={16} f={N.vif} style={{ display: "grid", placeItems: "center", color: "#fff", fontSize: 25, fontWeight: 600 }}>RC</B><Tx x={118} y={178} t={21} g={600}>Roux Conseil</Tx><B x={114} y={195} w={134} h={32} r={9} f={G.pale} b="#6f9ff8" /><Tx x={181} y={211} t={17.5} c={N.accent} a="c">Facture F-2053</Tx>
    <Tx x={42} y={268} t={21} g={600}>Clients</Tx>{[["BC", "Bertin & Cie"], ["RC", "Roux Conseil"], ["LS", "Lemaire SAS"]].map(([a, b], i) => <React.Fragment key={a}><B x={70 + i * 134} y={292} w={64} h={64} r={32} f={i === 1 ? G.pale : "#f1f4f8"} style={{ display: "grid", placeItems: "center", fontSize: 21, fontWeight: 600, color: i === 1 ? N.accent : "#7b8492" }}>{a}</B><Tx x={102 + i * 130} y={378} t={17} a="c" c={G.gris}>{b}</Tx></React.Fragment>)}
    <Tx x={42} y={426} t={21} g={600}>Réponse</Tx><B x={42} y={448} w={393} h={158} r={18} f="#f6f8fb" b={G.trait} />{["Bonjour, votre facture F-2053", "est jointe : 1 920,00 €."].map((l, i) => <Tx key={l} x={62} y={484 + i * 33} t={21}>{l}</Tx>)}<Tx x={62} y={574} t={18} g={600} c={N.accent}>À valider</Tx><B x={42} y={632} w={74} h={6} r={3} f="#d6dbe3" />
  </> : <>
    <Tx x={42} y={172} t={21} g={600}>Pièces jointes</Tx>{([FileText, ShoppingCart, Package, Receipt] as LucideIcon[]).map((I, i) => <React.Fragment key={i}><B x={42 + i * 101} y={196} w={58} h={58} r={18} f={i === 2 ? G.pale : "#f1f4f8"} style={{ display: "grid", placeItems: "center" }}><I size={27} strokeWidth={1.9} color={i === 2 ? N.accent : "#7b8492"} /></B><Tx x={71 + i * 101} y={277} t={17} a="c" c={G.gris}>{["Devis", "Commande", "Livraison", "Facture"][i]}</Tx></React.Fragment>)}
    <Tx x={42} y={330} t={21} g={600}>Lemaire SAS</Tx><Tx x={42} y={360} t={18} c={G.gris}>Livraison BL-0871</Tx><B x={42} y={388} w={393} h={190} r={18} f="#f6f8fb" b={G.trait} />
    {["Bonjour,", "la livraison BL-0871 est faite :", "38 articles."].map((l, i) => <Tx key={l} x={64} y={424 + i * 34} t={21} c={G.encre}>{l}</Tx>)}<Tx x={64} y={546} t={18} g={600} c={N.accent}>À valider</Tx><B x={42} y={606} w={74} h={6} r={3} f="#d6dbe3" /></>}</>);
export const Eventail: React.FC = () => (<>
  {([[300, 254, -5.6, 0], [1218, 246, 5.2, 2]] as const).map(([x, y, a, n]) => <div key={n} style={{ position: "absolute", left: x, top: y, transform: `rotate(${a}deg) scale(.93)`, transformOrigin: "50% 50%" }}><Ecran x={0} y={0} w={477} h={691}><Boite actif={n} /></Ecran></div>)}
  <Ecran x={738} y={200} w={477} h={691} style={{ background: "rgba(255,255,255,.86)", boxShadow: "0 40px 90px -20px rgba(30,48,80,.3), 0 2px 8px rgba(30,48,80,.06)" }}><Boite actif={1} /></Ecran></>);

/* ───────── playbook 3, 29,2 s : la carte haute (525 × 858) ───────── */
const DEVIS: [string, number][] = [["Ramettes", 372], ["Cartouches", 213.6], ["Classeurs", 414], ["Enveloppes", 154]];
export const Devis: React.FC = () => (<>
  <Tuile t={36} style={{ position: "absolute", left: 40, top: 30, boxShadow: "none" }} /><Tx x={92} y={48} t={27} g={600}>Devis D-0314</Tx><Tx x={484} y={48} t={21} c={G.gris} a="d">Bertin & Cie</Tx>
  <Tx x={150} y={94} t={22} c={G.clair} a="c">Réponse</Tx><Tx x={375} y={94} t={22} g={600} a="c">Devis joint</Tx><B x={40} y={119} w={445} h={2} r={0} f={G.trait} /><B x={264} y={117} w={221} h={4} r={2} f={N.accent} />
  <Tx x={40} y={152} t={22} g={600}>En bref</Tx>{[["4", "articles"], ["24", "cartouches"], ["30 j", "de validité"]].map(([n, a], i) => <B key={n} x={40 + i * 152} y={176} w={141} h={92} r={16} f="#f6f8fb" b={G.trait}><Tx x={15} y={30} t={29} g={600}>{n}</Tx><Tx x={15} y={63} t={19} c={G.gris}>{a}</Tx></B>)}
  <Tx x={40} y={312} t={22} g={600}>Montant par article</Tx>{DEVIS.map(([n, v], i) => { const h = (v / 414) * 92, x = 88 + i * 116; return <React.Fragment key={n}><Tx x={x} y={452 - h - 18} t={19} g={i === 2 ? 600 : 500} c={i === 2 ? G.encre : G.gris} a="c">{v.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} €</Tx><B x={x - 23} y={452 - h} w={46} h={h} r={6} f={i === 2 ? N.accent : "#b3ccfa"} /><Tx x={x} y={472} t={18} c={G.gris} a="c">{n}</Tx></React.Fragment>; })}
  <Tx x={40} y={522} t={22} g={600}>Total : 1 384,32 €</Tx><B x={40} y={545} w={370} h={12} r={6} f={N.accent} /><B x={412} y={545} w={73} h={12} r={6} f="#b3ccfa" /><Tx x={40} y={580} t={19} c={G.gris}><b style={{ color: G.encre, fontWeight: 600 }}>1 153,60 €</b> HT &nbsp;&nbsp; <b style={{ color: G.encre, fontWeight: 600 }}>230,72 €</b> de TVA</Tx>
  <Tx x={40} y={624} t={22} g={600}>Quantités</Tx>{([["Classeurs", 120], ["Cartouches", 24], ["Ramettes", 6]] as const).map(([n, v], i) => <React.Fragment key={n}><Tx x={40} y={660 + i * 34} t={20} c={G.encre}>{n}</Tx><B x={226} y={656 + i * 34} w={150} h={8} r={4} f="#e8ecf2" /><B x={226} y={656 + i * 34} w={Math.max(9, (150 * v) / 120)} h={8} r={4} f={N.accent} /><Tx x={485} y={660 + i * 34} t={19} c={G.gris} a="d">{v}</Tx></React.Fragment>)}
  <B x={36} y={758} w={453} h={66} r={18} f={G.voile} /><Tx x={56} y={791} t={22} g={600}>Rien n’est parti</Tx><B x={352} y={769} w={124} h={44} r={22} f="linear-gradient(180deg,#4585f8,#2263e6)" /><Tx x={414} y={791} t={22} g={600} c="#fff" a="c">Valider</Tx></>);

/* ───────── playbook 3, 18,8 s : le panneau ouvert dans la fenêtre (900 de large) ───────── */
export const Panneau: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => { const k = w / 900; return (
  <div style={{ ...abs(x, y, w, h), borderRadius: 14, overflow: "hidden", boxShadow: "0 18px 40px -8px rgba(30,60,130,.38)", background: "#3f82f7" }}><div style={{ position: "absolute", left: 0, top: 0, width: 900, height: h / k, transform: `scale(${k})`, transformOrigin: "0 0" }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 84% 18%,rgba(190,215,255,.7),rgba(140,182,253,.3) 22%,rgba(91,149,251,0) 44%),linear-gradient(180deg,#5b95fb,#3479f6 420px)" }} />
    <Tuile t={56} style={{ position: "absolute", left: 40, top: 34, boxShadow: "0 0 0 3px rgba(255,255,255,.55)" }} /><Tx x={116} y={62} t={42} g={600} c="#fff">Omega</Tx><Croix size={34} color="rgba(255,255,255,.8)" style={{ position: "absolute", left: 826, top: 44 }} />
    <Tx x={40} y={162} t={46} g={600} c="#fff">Cette nuit</Tx><Tx x={40} y={216} t={34} c="rgba(255,255,255,.86)">De 22 h à 6 h</Tx><div style={{ position: "absolute", left: 632, top: 108 }}><Relief t={196} /></div>
    <B x={318} y={284} w={264} h={66} r={33} f="rgba(255,255,255,.2)" b="rgba(255,255,255,.3)" /><Tx x={450} y={317} t={33} g={600} c="#fff" a="c">29 à valider</Tx>
    <B x={0} y={384} w={900} h={2000} r={44} f="#eef1f5" />{([[Courbe, 829, 598, 414], [Lue, 808, 742, 1020], [Sources, 886, 482, 1786]] as const).map(([C, cw, ch, t]) => { const s = 836 / cw; return <div key={t} style={{ ...abs(32, t, 836, ch * s), borderRadius: 34, background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: cw, height: ch, transform: `scale(${s})`, transformOrigin: "0 0" }}><C /></div></div>; })}
  </div></div>); };

/* ───────── playbook 3, 9,0 s : les fenêtres en escalier (340 × 232) ───────── */
const barreMini = (f: string, p: string) => <><div style={{ ...abs(0, 0, 340, 20), background: f }} />{["#c3c9d3", "#c3c9d3", "#c3c9d3"].map((c, i) => <i key={i} style={{ ...abs(9 + i * 11, 7, 6.5, 6.5), borderRadius: 9, background: p || c }} />)}</>;
const Log: React.FC<{ k: number; sombre?: boolean; children: React.ReactNode }> = ({ k, children }) => <div style={{ ...abs(0, 20, 340 / k, 212 / k), transform: `scale(${k})`, transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>;
const LISTE = [["D-0314", "Bertin & Cie", "1 384,32 €"], ["F-2053", "Roux Conseil", "1 920,00 €"], ["BC-0119", "Papeteries Dumas", "2 496,00 €"], ["BL-0871", "Lemaire SAS", "38 articles"], ["8841", "Papeteries Dumas", "1 032,48 €"]];
const NUIT = [["22 h 00", "3 réponses rédigées"], ["1 h 00", "6 clients à rappeler"], ["2 h 30", "12 factures lues"], ["4 h 15", "8 messages rédigés"], ["6 h 00", "29 éléments prêts"]];
export const Mini: React.FC<{ x: number; y: number; w: number; n: "bord" | "reseau" | "facture" | "liste" | "nuit" | "messages" | "devis" | "courbe"; flou?: number; a?: number }> = ({ x, y, w, n, flou, a = 0 }) => { const s = n === "nuit"; return (
  <div style={{ ...abs(x, y, w, w * 0.682), filter: flou ? `blur(${flou}px)` : undefined, transform: a ? `perspective(1400px) rotateY(${a}deg)` : undefined }}><div style={{ ...base, ...abs(0, 0, 340, 232), transform: `scale(${w / 340})`, transformOrigin: "0 0", borderRadius: 9, overflow: "hidden", background: s ? "#f3f7ff" : "#fff", boxShadow: "0 18px 44px rgba(12,24,56,.34), 0 1px 4px rgba(12,24,56,.16)" }}>
    {n === "bord" || n === "reseau" ? <div style={{ ...abs(0, 0, LF, HF), transform: `scale(${340 / LF})`, transformOrigin: "0 0", filter: "url(#echange)", letterSpacing: 0, lineHeight: 1.25 }}>{n === "bord" ? <><Bord m={96} trait={1} /><B x={976} y={50} w={28} h={28} r={14} f="#fdc6a9" /></> : <Reseau tire={[466, 303]} relie={1} />}</div>
      : n === "facture" ? <Log k={0.42}><div style={{ position: "absolute", left: 0, top: -100 }}><Lue /></div></Log> : n === "courbe" ? <Log k={0.41}><Courbe /></Log> : n === "devis" ? <Log k={0.648}><Devis /></Log>
      : n === "messages" ? <Log k={0.713}><Boite actif={1} /></Log>
      : <Log k={0.5}>{(s ? NUIT : LISTE).map((l, i) => <React.Fragment key={l[0]}><Tx x={34} y={112 + i * 62} t={26} g={600} c={s ? N.accent : G.encre}>{l[0]}</Tx><Tx x={s ? 190 : 166} y={112 + i * 62} t={26} c={s ? "#3d4553" : G.gris}>{l[1]}</Tx>{l[2] ? <Tx x={646} y={112 + i * 62} t={26} g={600} a="d">{l[2]}</Tx> : null}<B x={34} y={141 + i * 62} w={612} h={2} r={0} f={s ? "#dce7fc" : G.trait} /></React.Fragment>)}<Tx x={34} y={48} t={32} g={600}>{s ? "Cette nuit" : "Dernières pièces"}</Tx></Log>}
    {barreMini(s ? "#d9e6fe" : "#f1f3f6", s ? "#8fb6fb" : "")}</div></div>); };
export { V };
