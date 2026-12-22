import React from "react";
import { AbsoluteFill } from "remotion";
import { Banknote, BookOpen, Calculator, Check, FolderOpen, Landmark, LucideIcon, Package, ReceiptText, Ruler, ShoppingCart, Stamp, Store, Tags, Truck, Warehouse } from "lucide-react";
import { MORCEAUX } from "../kit/morceaux";
import { AvecCharte, GEIST, MONO, Plan } from "../kit/theme";

/**
 * FILM 5 · « RÉGLÉ SUR VOUS ». Il suit acme plan par plan (l'instant est noté à côté) : noir, blanc à peine lilas, un orange,
 * une grille, des carrés qui remplacent une image par une autre. Le sujet : le même logiciel, réglé pour deux métiers.
 * Phrases, modules et lignes : page Métiers d'omegaai.fr (commerce de gros, architectes). Textes un peu sous la taille d'acme.
 */
const T = 80;
const C = { noir: "#000", blanc: "#fcf9fd", encre: "#0b0a0c", gris: "#6e6b73", filet: "#e4e1e6", cellule: "#f0eef1", orange: "#fd5d00", peche: "#f8cab3", creme: "#fdeee4" };
const txt: React.CSSProperties = { fontFamily: GEIST, fontWeight: 380, letterSpacing: "-0.034em", whiteSpace: "nowrap", lineHeight: 1.1 };
const plein: React.CSSProperties = { position: "absolute", inset: 0 };
const milieu: React.CSSProperties = { ...plein, display: "flex", alignItems: "center", justifyContent: "center" };
const Noir = () => <AbsoluteFill style={{ background: C.noir }} />;
const Blanc = () => <AbsoluteFill style={{ background: C.blanc }} />;

/** Les deux petites mentions d'acme, en chasse fixe. */
const Mentions: React.FC<{ a: number; b: number }> = ({ a, b }) => (<>{[[a, 46, "Gestion"], [b, 998, "par Omega"]].map(([x, y, t]) => <span key={t} style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", fontFamily: MONO, fontSize: 23, letterSpacing: "-0.03em", color: "#d9d6db" }}>{t}</span>)}</>);
const Symbole: React.FC<{ taille: number; couleur: string; trait?: number; style?: React.CSSProperties }> = ({ taille, couleur, trait, style }) => (
  <svg width={taille} height={taille} viewBox="28 28 456 456" style={{ overflow: "visible", flex: "none", ...style }}>{MORCEAUX.map((d, i) => <path key={i} d={d} fill={trait ? "none" : couleur} stroke={trait ? couleur : undefined} strokeWidth={trait ? (trait * 456) / taille : undefined} strokeLinejoin="round" />)}</svg>
);
const CENTRES = [[299, 168], [145, 207], [352, 296], [152, 378]];
/** Les deux équerres d'acme aux coins d'une case. */
const Equerres = () => (<svg width="100%" height="100%" style={{ ...plein, overflow: "visible" }} fill="none" stroke={C.encre} strokeWidth={3.4}><svg x="100%" y={0} overflow="visible"><path d="M-27 21 H-15 V33" /></svg><svg x={0} y="100%" overflow="visible"><path d="M16 -32 V-18 H29" /></svg></svg>);
const Case: React.FC<{ x: number; y: number; w: number; h: number; peche?: boolean; taille?: number; children: React.ReactNode }> = ({ x, y, w, h, peche, taille = 74, children }) => (
  <div style={{ ...txt, position: "absolute", left: x, top: y, width: w, height: h, background: peche ? C.peche : C.blanc, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: taille, color: C.encre }}>{children}<Equerres /></div>
);
const Grille: React.FC<{ pas: number; x?: number; y?: number }> = ({ pas, x = 0, y = 0 }) => <div style={{ ...plein, backgroundImage: `linear-gradient(90deg, ${C.filet} 2px, transparent 2px), linear-gradient(${C.filet} 2px, transparent 2px)`, backgroundSize: `${pas}px ${pas}px`, backgroundPosition: `${x - 1}px ${y - 1}px` }} />;
const Trace: React.FC<{ d: string }> = ({ d }) => <svg width={1920} height={1080} style={plein}><path d={d} fill="none" stroke={C.encre} strokeWidth={3.4} /></svg>;

/* 0,6 s */ const Un = () => (<><Noir /><Mentions a={712} b={1230} /><div style={{ ...milieu, ...txt, fontSize: 118, color: C.blanc }}>Votre logiciel</div></>);
/* 1,8 s */ const Deux = () => (<><Noir /><Mentions a={960} b={960} /><div style={{ ...milieu, ...txt, fontSize: 74, color: C.blanc, transform: "translateX(-250px)" }}>Votre logiciel</div><svg width={1920} height={1080} style={plein}>{[[1, 1024, 541], [0, 1154, 468], [2, 1290, 541], [3, 1408, 541]].map(([i, x, y]) => <path key={i} d={MORCEAUX[i]} fill={C.blanc} transform={`translate(${x} ${y}) scale(.32) translate(${-CENTRES[i][0]} ${-CENTRES[i][1]})`} />)}</svg></>);
/* 3,0 s */ const Trois = () => (<><Noir /><Mentions a={212} b={1730} /><div style={{ ...milieu, ...txt, fontSize: 74, color: C.blanc, gap: 26 }}><Symbole taille={92} couleur={C.orange} />se règle sur vous.</div></>);

const HAUT = [["Comptabilité", "Ventes", "Achats", "Stock", "Boîte de réception"], ["Recouvrement", "Clients", "Banque", "Paiements", "Encaissements"]];
const BAS = [["Interventions", "Chantiers", "Trésorerie", "Documents", "Immobilisations"], ["Reprise des données", "", "Assistant", "", "Journal d’activité"]];
/** La grille d'acme : autour de la phrase, ses cases vides deviennent les modules de la gestion. */
const Modules: React.FC<{ h: number; noms?: boolean }> = ({ h, noms }) => {
  const X = [276, 650, 858, 1067, 1276, 1646], y0 = 541 - h / 2, y1 = 541 + h / 2;
  const nom = (n: string, x: number, y: number) => noms && n ? <span key={n} style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: x + 24, top: y + 24, fontSize: 30, color: C.gris }}>{n}</span> : null;
  const etoile = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x} ${y - 17} Q${x} ${y} ${x + 17} ${y} Q${x} ${y} ${x} ${y + 17} Q${x} ${y} ${x - 17} ${y} Q${x} ${y} ${x} ${y - 17}Z`} fill="#8f8c93" stroke="#8f8c93" strokeWidth={2} />;
  return (<><Blanc />
    <div style={{ position: "absolute", left: 276, width: 1370, top: 0, height: y0, background: C.cellule }} /><div style={{ position: "absolute", left: 276, width: 1370, top: y1, bottom: 0, background: C.cellule }} />
    <div style={{ position: "absolute", left: 0, width: 276, top: y0, height: h, background: C.cellule }} /><div style={{ position: "absolute", left: 1646, right: 0, top: y0, height: h, background: C.cellule }} />
    <svg width={1920} height={1080} style={plein} stroke="#c5c2c8" strokeWidth={1.8} fill="none"><path d={X.map((x) => `M${x} 0V${y0}M${x} ${y1}V1080`).join("") + `M276 ${y0}V${y1}M1646 ${y0}V${y1}M0 ${y0}H1920M0 ${y1}H1920M276 ${y0 - 174}H1646M276 ${y1 + 180}H1646M0 541H276M1646 541H1920M114 ${y0}V${y1}M1811 ${y0}V${y1}`} />{etoile(276, y0)}{etoile(1646, y0)}{etoile(276, y1)}{etoile(1646, y1)}</svg>
    {HAUT.map((l, j) => l.map((n, i) => nom(n, X[i], j ? y0 - 174 : y0 - 348)))}{BAS.map((l, j) => l.map((n, i) => nom(n, X[i], j ? y1 + 180 : y1)))}
    <div style={{ position: "absolute", left: 276, width: 1370, top: y0, height: h, ...txt, fontSize: 74, color: C.encre, display: "grid", gridTemplateColumns: "1fr 180px 1fr", alignItems: "center" }}><span style={{ textAlign: "right" }}>Votre métier</span><Symbole taille={104} couleur={C.encre} trait={3.2} style={{ margin: "0 auto" }} /><span>Votre logiciel</span></div>
  </>);
};
const carre = (cx: number, cy: number, w: number, h: number) => `M${cx - w / 2} ${cy - h / 2}h${w}v${h}h${-w}Z`;
const OUVRE = carre(960, 541, 872, 462) + carre(960, 541, 524, 772) + [-1, 1].map((s) => carre(960, 541 + s * 464, 116, 102) + [-1, 1].map((t) => carre(960 + t * 174, 541 + s * 464, 58, 52) + carre(960 + t * 350, 541 + s * 309, 110, 96) + carre(960 + t * 524, 541 + s * 154, 5, 5)).join("") + carre(960 + s * 524, 541, 19, 17)).join("");
/* 4,5 s */ const Quatre = () => (<><Noir /><Mentions a={960} b={960} /><AbsoluteFill style={{ clipPath: `path("${OUVRE}")` }}><Modules h={560} /></AbsoluteFill></>);
/* 5,4 s */ const Cinq = () => <Modules h={398} noms />;

const Pilule: React.FC<{ a: number; r: number; n: string; icone: LucideIcon; metier?: boolean }> = ({ a, r, n, icone: I, metier }) => (
  <div style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: 960 + r * Math.cos((a * Math.PI) / 180), top: 541 + r * Math.sin((a * Math.PI) / 180), transform: "translate(-50%,-50%)", height: 94, borderRadius: 47, boxSizing: "border-box", border: `2px solid ${metier ? C.peche : "#dedbe0"}`, background: metier ? C.peche : C.blanc, display: "flex", alignItems: "center", gap: 20, padding: "0 36px 0 14px", fontSize: 34, color: C.encre }}><span style={{ width: 64, height: 64, borderRadius: 64, background: metier ? C.orange : C.encre, display: "grid", placeItems: "center" }}><I size={34} strokeWidth={1.8} color="#fff" /></span>{n}</div>
);
const Cercles = () => (<><Blanc /><svg width={1920} height={1080} style={plein} fill="none" strokeWidth={2}>{[211, 368, 527, 688, 850, 1012].map((r, i) => <circle key={r} cx={960} cy={541} r={r} stroke={["#e6e3e8", "#dbd8dd", "#d0cdd3", "#c8c5cb", "#bfbcc2", "#b9b6bc"][i]} />)}</svg>
  <div style={{ ...milieu, ...txt, fontSize: 74, color: C.encre }}>Omega, plus votre métier.</div>
  <Pilule a={-97} r={470} n="Ventes" icone={ReceiptText} /><Pilule a={-41} r={440} n="Comptoir" icone={Store} metier /><Pilule a={12} r={527} n="Banque" icone={Landmark} /><Pilule a={62} r={455} n="Tarifs par client" icone={Tags} metier /><Pilule a={117} r={478} n="Achats" icone={ShoppingCart} /><Pilule a={167} r={540} n="Arrivages" icone={Truck} metier /><Pilule a={214} r={500} n="Stock" icone={Package} />
</>);
/* 7,5 s */ const Six = () => <Cercles />;
/** Les carrés noirs qui grossissent de gauche à droite, 91 × 98. */
const Trame: React.FC<{ de: number }> = ({ de }) => {
  const k = [0.02, 0.08, 0.2, 0.36, 0.53, 0.71, 0.84, 0.93], P = 91.4, Q = 98.2, bout = [3, 3, 2, 2, 1, 1, 1, 2, 2, 3, 3];
  return (<svg width={1920} height={1080} style={plein}>{bout.map((n, j) => <React.Fragment key={j}>
    {k.map((s, i) => <rect key={i} x={de + i * P + (P * (1 - s)) / 2} y={j * Q + (Q * (1 - s)) / 2} width={P * s} height={Q * s * 0.97} />)}
    <rect x={de + k.length * P} y={j * Q} width={1920} height={Q + 1} />{Array.from({ length: n }, (_, i) => <rect key={i} x={de + (k.length + i) * P} y={j * Q} width={P} height={Q} fill="none" stroke={["#dedbe0", "#6a686d", "#2e2d30"][i]} strokeWidth={[3, 2, 1.6][i]} />)}
  </React.Fragment>)}</svg>);
};
/* 8,1 s */ const Sept = () => (<><Cercles /><Trame de={500} /></>);
const Geant: React.FC<{ x: number; children: React.ReactNode }> = ({ x, children }) => <div style={{ position: "absolute", left: x, top: 292, fontFamily: MONO, fontWeight: 400, fontSize: 396, lineHeight: 1.2, letterSpacing: "-0.065em", color: C.blanc, whiteSpace: "nowrap" }}>{children}</div>;
/* 9,0 s */ const Huit = () => (<><Noir /><Geant x={196}>Un seul</Geant></>);

/* ———————————— Le logiciel, réglé pour un métier. Un seul écran, deux jeux de données. ———————————— */
type Ligne = [string, string, string, string, string, boolean?];
type Metier = { nom: string; titre: string; filtre: string; cols: string[]; lignes: Ligne[]; plus: [LucideIcon, string][]; regard: string; voir: string; valider: string };
const GROS: Metier = { nom: "Commerce de gros", titre: "Devis du comptoir", filtre: "Tous les artisans", cols: ["Client", "Pièce", "Montant", "Remise", "Statut"], plus: [[Store, "Comptoir"], [Truck, "Arrivages"], [Tags, "Tarifs par client"]], regard: "Deux devis demandent un regard.", voir: "Voir les 2 devis", valider: "Envoyer les devis",
  lignes: [["Menuiserie Laurent", "Devis · 42 réf.", "3 180 €", "8 %", "Prêt"], ["Plomberie Ramos", "Devis · 17 réf.", "1 240 €", "5 %", "Prêt"], ["Joseph Bâtiment", "Devis · 64 réf.", "7 920 €", "10 %", "Stock à vérifier", true], ["Électricité Hugues", "Devis · 23 réf.", "2 310 €", "5 %", "Prêt"], ["Carrelages Marie", "Devis · 31 réf.", "4 060 €", "12 %", "Remise inhabituelle", true], ["Terrassement Marc", "Devis · 9 réf.", "980 €", "3 %", "Prêt"], ["Atelier Rosier", "Devis · 12 réf.", "1 560 €", "5 %", "Prêt"], ["Bâti Services", "Devis · 28 réf.", "3 740 €", "8 %", "Prêt"]] };
const ARCHI: Metier = { nom: "Architectes", titre: "Honoraires de décembre", filtre: "Tous les projets", cols: ["Projet", "Phase", "Honoraires", "Reste dû", "Statut"], plus: [[Ruler, "Phases"], [BookOpen, "Visites de chantier"], [Stamp, "Permis"]], regard: "Deux factures demandent un regard.", voir: "Voir les 2 factures", valider: "Envoyer les factures",
  lignes: [["Pôle enfance", "APD · validée", "12 400 €", "12 400 €", "Prête"], ["Maison Lemoine", "PC · déposé", "6 800 €", "3 400 €", "Prête"], ["Groupe scolaire", "DCE · en cours", "21 600 €", "21 600 €", "Phase non validée", true], ["Villa Bellevue", "APS · validée", "4 200 €", "4 200 €", "Prête"], ["Clôture Martin", "DP · accordée", "1 100 €", "1 100 €", "Montant à vérifier", true], ["Immeuble Les Alizés", "Esquisse · validée", "3 900 €", "3 900 €", "Prête"], ["Extension Rolland", "APS · validée", "2 700 €", "1 350 €", "Prête"], ["Surélévation Dubois", "PC · déposé", "5 300 €", "5 300 €", "Prête"]] };
const MENU: [LucideIcon, string][] = [[ReceiptText, "Ventes"], [ShoppingCart, "Achats"], [Warehouse, "Stock"], [Landmark, "Banque"], [Banknote, "Trésorerie"], [Calculator, "Comptabilité"], [FolderOpen, "Documents"]];
const COL = [480, 960, 1280, 1440, 1600, 1920];
/** Tout tombe sur la grille : cases de 160, lignes de 80. */
const Ecran: React.FC<{ m: Metier; vide?: boolean }> = ({ m, vide }) => {
  const cel = (x: number, y: number, w: number, h: number, c: React.ReactNode, s?: React.CSSProperties) => <div style={{ ...txt, letterSpacing: "-0.028em", position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", gap: 18, fontSize: 31, color: C.encre, ...s }}>{c}</div>;
  return (<AbsoluteFill style={{ background: C.blanc }}>
    {vide ? null : m.plus.map(([, n], i) => <div key={n} style={{ position: "absolute", left: 0, top: 640 + i * 80, width: 480, height: 80, background: i === 0 ? C.peche : "#fdeade" }} />)}
    {vide ? null : m.lignes.map((l, i) => l[5] ? <div key={i} style={{ position: "absolute", left: 1600, top: 320 + i * 80, width: 320, height: 80, background: "#fdeade" }} /> : null)}
    <svg width={1920} height={1080} style={plein} stroke={C.filet} strokeWidth={2}><path d={vide ? Array.from({ length: 12 }, (_, i) => `M${i * 160} 0V1080M0 ${80 + i * 160}H1920`).join("") : Array.from({ length: 12 }, (_, i) => `M0 ${80 + i * 80}H1920`).join("") + COL.map((x) => `M${x} ${x === 480 ? 0 : 240}V${x === 480 ? 1080 : 960}`).join("") + "M1120 80V240"} /></svg>
    {vide ? null : <><div style={{ position: "absolute", left: 1122, top: 158, width: 798, height: 4, background: C.blanc }} />
    {cel(0, 0, 480, 80, <><Symbole taille={44} couleur={C.encre} />Omega</>, { fontSize: 36, fontWeight: 500 })}
    {MENU.map(([I, n], i) => <React.Fragment key={n}>{cel(0, 80 + i * 80, 480, 80, <><I size={32} strokeWidth={1.7} />{n}</>)}</React.Fragment>)}
    {m.plus.map(([I, n], i) => <React.Fragment key={n}>{cel(0, 640 + i * 80, 480, 80, <><I size={32} strokeWidth={1.7} />{n}</>)}</React.Fragment>)}
    {cel(1120, 80, 800, 160, <span style={{ lineHeight: 1.35 }}>{m.titre}<br /><span style={{ fontSize: 31, color: C.gris, letterSpacing: "-0.028em" }}>{m.filtre}</span></span>, { fontSize: 46, letterSpacing: "-0.04em", padding: "0 40px" })}
    {m.cols.map((c, k) => <React.Fragment key={c}>{cel(COL[k], 240, COL[k + 1] - COL[k], 80, c, { color: C.gris, fontSize: 28, padding: k === 2 || k === 3 ? "0 18px" : "0 26px", justifyContent: k === 2 || k === 3 ? "flex-end" : undefined })}</React.Fragment>)}
    {m.lignes.map((l, i) => <React.Fragment key={l[0]}>{[0, 1, 2, 3, 4].map((k) => <React.Fragment key={k}>{cel(COL[k], 320 + i * 80, COL[k + 1] - COL[k], 80, k === 4 && !l[5] ? <><Check size={28} strokeWidth={2} color={C.gris} />{l[4]}</> : k === 4 ? <><span style={{ width: 13, height: 13, flex: "none", background: C.orange }} />{l[4]}</> : l[k as 0], { justifyContent: k === 2 || k === 3 ? "flex-end" : undefined, padding: k === 2 || k === 3 ? "0 18px" : "0 26px", fontWeight: k === 0 ? 500 : 400, fontSize: k === 4 ? 28.5 : 31, color: k === 1 ? C.gris : C.encre })}</React.Fragment>)}</React.Fragment>)}
    {cel(480, 960, 800, 120, m.regard, { fontSize: 34 })}
    {cel(1280, 960, 320, 120, m.voir, { justifyContent: "center" })}{cel(1600, 960, 320, 120, m.valider, { justifyContent: "center", background: C.orange, color: "#fff", fontWeight: 500 })}</>}
    <Case x={480} y={80} w={640} h={160} peche taille={68}>{m.nom}</Case>
  </AbsoluteFill>);
};
/** Le damier d'acme : quelles cases de 160 montrent déjà l'image suivante. */
const damier = (l: string[]) => l.map((r, j) => [...r].map((c, i) => c === "x" ? `M${i * 160} ${j * 160 - 80}h160v160h-160Z` : "").join("")).join("");
const FIL = "M330 0 V8 Q330 40 362 40 H768 Q800 40 800 72 V80";
/* 10,8 s */ const Neuf = () => (<><Noir /><Geant x={92}>logiciel</Geant><AbsoluteFill style={{ clipPath: `path("${damier(["..xx....x..x", "x..xxxxx..x.", ".x.xx....xx.", "..........x.", "....x......x", ".xx..x..xx..", "x.x....x..xx", "..x.x..x.x.."])}")` }}><Ecran m={GROS} vide /><div style={{ position: "absolute", left: 480, top: -80, width: 160, height: 160, background: "#fbb48e" }} /></AbsoluteFill></>);
/* 11,7 s */ const Dix = () => (<><Ecran m={GROS} /><Trace d={FIL} /></>);
/* 13,2 s */ const Onze = () => (<><Blanc /><Grille pas={192} x={148} y={172} /><Trace d="M632 0 V37 Q632 77 672 77 H1183 Q1223 77 1223 117 V172" /><Case x={916} y={172} w={768} h={192} peche taille={76}>Du premier prix</Case><Case x={340} y={556} w={768} h={192} taille={76}>à la <Truck size={72} strokeWidth={1.35} /> livraison.</Case></>);
/** La vague de carrés orange de 11,1 s, ligne par ligne : première case, puis les teintes (b blanc, p pêche, m moyen, o orange). À gauche le nouveau métier, à droite l'ancien. */
const VAGUE: [number, string][] = [[10, "mo"], [7, "bmo"], [6, "mo"], [8, "po"], [3, "pmo"], [6, "mo"], [8, "mb"], [8, "mb"]];
const TEINTE: Record<string, string> = { b: C.blanc, p: C.peche, m: "#fbb48e", o: C.orange };
/* 11,1 s */ const Douze = () => (<><Ecran m={GROS} /><AbsoluteFill style={{ clipPath: `path("${VAGUE.map(([a], j) => `M0 ${j * 160 - 80}H${a * 160}v160H0Z`).join("")}")` }}><Ecran m={ARCHI} /></AbsoluteFill>
  <svg width={1920} height={1080} style={plein}>{VAGUE.map(([a, t], j) => [...t].map((c, i) => <rect key={`${j}${i}`} x={(a + i) * 160 + (c === "b" ? 1 : 0)} y={j * 160 - 80 + (c === "b" ? 1 : 0)} width={160 - (c !== "b" ? 0 : i === t.length - 1 ? 2 : 1)} height={160 - (c === "b" && j < 6 ? 2 : 0)} fill={TEINTE[c]} />))}</svg></>);
/* 11,7 s, second métier */ const Treize = () => (<><Ecran m={ARCHI} /><Trace d={FIL} /></>);
/* 15,3 s */ const Quatorze = () => (<><Blanc /><Grille pas={160} x={0} y={-19} /><Case x={480} y={461} w={960} h={160} taille={64}>Omega, réglé pour votre métier.</Case></>);
/* 16,9 s */ const Quinze = () => (<><AbsoluteFill style={{ background: C.orange }} /><div style={{ ...txt, position: "absolute", left: 186, top: 330, fontSize: 132, lineHeight: 1.14, color: C.blanc }}><span style={{ opacity: 0.3 }}>Choisissez votre métier.</span><br />Omega se règle.</div></>);
/* 17,7 s */ const Seize = () => (<><AbsoluteFill style={{ background: C.creme }} /><div style={milieu}><Symbole taille={900} couleur="#b3a59b" trait={2} /></div><div style={{ ...milieu, fontFamily: MONO, fontSize: 46, letterSpacing: "-0.06em", color: C.encre }}>Omega</div></>);

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix, Onze, Douze, Treize, Quatorze, Quinze, Seize];
export const DUREE_CADRES5 = T * P.length;
export const Cadres5: React.FC = () => <AbsoluteFill><AvecCharte charte="ref4">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
