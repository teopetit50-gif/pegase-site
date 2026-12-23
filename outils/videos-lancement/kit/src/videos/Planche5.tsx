import React from "react";
import { AbsoluteFill } from "remotion";
import { Check, Landmark, LucideIcon, Package, Plus, ReceiptText, ShoppingCart, Store, Tags, Truck } from "lucide-react";
import { MORCEAUX } from "../kit/morceaux";
import { AvecCharte, MONO, Plan } from "../kit/theme";
import { C, Equerres, Fleche, Grille, milieu, plein, Symbole, txt } from "./regle/pieces";

/**
 * FILM 5 · « RÉGLÉ SUR VOUS », planche de la version 3. Deux vidéos seulement, copiées plan par plan, en longs morceaux :
 * acme de 0 à 10,8 s, zerodrift de 67,0 à 83,2 s, acme de 14,0 à 18,4 s. Lettres et couleurs d'acme partout. L'instant copié est écrit sur chaque plan.
 * Mots et données : page Métiers d'omegaai.fr (`components/metiers/textes.ts`).
 */
const T = 80, O = "#f05207", NUIT = "#1c1a1d", CARTE = "#fcf9fd", TETE = "#efedf0";
const Noir: React.FC<{ c?: string }> = ({ c = C.noir }) => <AbsoluteFill style={{ background: c }} />;
const Mentions: React.FC<{ a?: number; b?: number }> = ({ a = 960, b = 960 }) => (<>{([[a, 64, "Gestion"], [b, 1008, "par Omega"]] as const).map(([x, y, t]) => <span key={t} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", fontFamily: MONO, fontSize: 22, letterSpacing: "-0.03em", color: "#a9a6ac" }}>{t}</span>)}</>);

/* ———— acme, 0 à 10,8 s ———— */
/* 0,8 s */
const A1 = () => (<><Noir /><Mentions /><div style={{ ...milieu, ...txt, fontSize: 136, color: C.blanc }}>Votre logiciel</div></>);
/* 1,6 s : la phrase se range à gauche, les morceaux du symbole arrivent, blancs. */
const CENTRES = [[299, 168], [145, 207], [352, 296], [152, 378]];
const A2 = () => (<><Noir /><Mentions /><div style={{ ...txt, position: "absolute", right: 1920 - 1010, top: 541, transform: "translateY(-54%)", fontSize: 76, color: C.blanc }}>Votre logiciel</div>
  <svg width={1920} height={1080} style={plein} fill={C.blanc}>{[[1, 1084, 541], [0, 1180, 470], [2, 1278, 548], [3, 1376, 541]].map(([i, x, y]) => <path key={i} d={MORCEAUX[i]} transform={`translate(${x} ${y}) scale(.3) translate(${-CENTRES[i][0]} ${-CENTRES[i][1]})`} />)}</svg></>);
/* 3,0 s : le symbole complet, orange, tire la fin de la phrase. */
const A3 = () => (<><Noir /><Mentions a={150} b={1800} /><div style={{ ...milieu, gap: 34, ...txt, fontSize: 76, color: C.blanc }}><Symbole taille={92} couleur={O} />se règle sur vous.</div></>);
/* 3,9 s : la phrase est partie, le symbole n'est plus qu'un trait. */
const A4 = () => (<><Noir /><Mentions /><div style={milieu}><Symbole taille={92} couleur={O} trait={3} /></div></>);
/* 5,4 s : la grille. Les cases portent nos modules, une seule est orange : celle du métier. */
const X = [276, 650, 858, 1067, 1276, 1646], H = 398, YA = 541 - H / 2, YB = 541 + H / 2, Y = [YA - 348, YA - 174, YB, YB + 180];
const NOMS = [["Comptabilité", "Ventes", "Achats", "Stock", "Boîte de réception"], ["Tableau de bord", "Clients", "Banque", "Paiements", "Encaissements"], ["Interventions", "Chantiers", "Trésorerie", "Documents", "Immobilisations"], ["Reprise des données", "Comptoir", "Assistant", "Planning", "Journal d’activité"]];
const A6 = () => { const et = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x} ${y - 17} Q${x} ${y} ${x + 17} ${y} Q${x} ${y} ${x} ${y + 17} Q${x} ${y} ${x - 17} ${y} Q${x} ${y} ${x} ${y - 17}Z`} fill="#8f8c93" stroke="#8f8c93" strokeWidth={2} />;
  return (<><Noir c={C.blanc} />{[[276, 0, 1370, YA], [276, YB, 1370, 1080 - YB], [0, YA, 276, H], [1646, YA, 274, H]].map(([l, t, w, h]) => <div key={`${l}${t}`} style={{ position: "absolute", left: l, top: t, width: w, height: h, background: C.cellule }} />)}
    <div style={{ position: "absolute", left: X[1], top: Y[3], width: X[2] - X[1], height: 180, background: O }} />
    <svg width={1920} height={1080} style={plein} stroke="#c5c2c8" strokeWidth={1.8} fill="none"><path d={X.map((x) => `M${x} 0V${YA}M${x} ${YB}V1080`).join("") + `M276 ${YA}V${YB}M1646 ${YA}V${YB}M0 ${YA}H1920M0 ${YB}H1920M276 ${YA - 174}H1646M276 ${YB + 180}H1646M0 541H276M1646 541H1920M114 ${YA}V${YB}M1811 ${YA}V${YB}`} />{et(276, YA)}{et(1646, YA)}{et(276, YB)}{et(1646, YB)}</svg>
    {NOMS.map((l, j) => l.map((n, i) => <span key={n} style={{ ...txt, position: "absolute", left: X[i] + 24, top: Y[j] + 24, fontSize: 32, color: n === "Comptoir" ? "#fff" : "#a5a1a9", fontWeight: n === "Comptoir" ? 520 : 380 }}>{n}</span>))}
    <div style={{ position: "absolute", left: 276, width: 1370, top: YA, height: H, ...txt, fontSize: 76, color: C.encre, display: "grid", gridTemplateColumns: "1fr 236px 1fr", alignItems: "center" }}><span style={{ textAlign: "right" }}>Votre métier</span><Symbole taille={104} couleur={C.encre} trait={3.2} style={{ margin: "0 auto" }} /><span>Votre logiciel</span></div></>); };
/* 4,5 s : la grille s'ouvre depuis le symbole, par carrés, en disque. */
const CARRES = [[525, 309, 870, 461], [698, 154, 523, 770], [756, 52, 57, 57], [1105, 52, 57, 57], [900, 24, 120, 102], [556, 183, 110, 97], [1254, 183, 110, 97], [756, 977, 57, 52], [1105, 977, 57, 52], [900, 951, 120, 102], [556, 799, 110, 97], [1254, 799, 110, 97]];
const A5 = () => (<><Noir /><AbsoluteFill style={{ clipPath: `path("${CARRES.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}Z`).join("")}")` }}><A6 /></AbsoluteFill><svg width={1920} height={1080} style={plein} fill={C.blanc}>{[[427, 532, 17], [1475, 532, 17], [434, 384, 5], [1481, 384, 5], [434, 692, 5], [1481, 692, 5]].map(([x, y, t]) => <rect key={`${x}-${y}`} x={x} y={y} width={t} height={t} />)}</svg></>);
/* 7,4 s : les cercles et les pastilles ; celles du métier sont orange, comme la dernière arrivée chez elle. */
const Pilule: React.FC<{ a: number; r: number; n: string; i: LucideIcon; m?: boolean }> = ({ a, r, n, i: I, m }) => <div style={{ ...txt, position: "absolute", left: 960 + r * Math.cos((a * Math.PI) / 180), top: 541 + r * Math.sin((a * Math.PI) / 180), transform: "translate(-50%,-50%)", height: 90, borderRadius: 45, boxSizing: "border-box", border: `2px solid ${m ? C.moyen : "#e6e3e8"}`, background: m ? C.peche : C.blanc, display: "flex", alignItems: "center", gap: 16, padding: "0 32px 0 14px", fontSize: 32, color: C.encre }}><span style={{ width: 60, height: 60, borderRadius: 60, background: m ? O : C.encre, display: "grid", placeItems: "center" }}><I size={30} strokeWidth={2} color="#fff" /></span>{n}</div>;
const A7: React.FC<{ vide?: boolean }> = ({ vide }) => (<><Noir c={C.blanc} /><svg width={1920} height={1080} style={plein} fill="none" strokeWidth={2} stroke="#cfccd2">{[211, 368, 527, 688, 850, 1012].map((r) => <circle key={r} cx={960} cy={541} r={r} />)}</svg>{vide ? null : <><div style={{ ...milieu, ...txt, fontSize: 76, color: C.encre }}>Omega, plus votre métier.</div>
  <Pilule a={-103} r={470} n="Ventes" i={ReceiptText} /><Pilule a={-47} r={450} n="Comptoir" i={Store} m /><Pilule a={11} r={620} n="Banque" i={Landmark} /><Pilule a={62} r={450} n="Tarifs par client" i={Tags} m /><Pilule a={118} r={470} n="Achats" i={ShoppingCart} /><Pilule a={167} r={620} n="Arrivages" i={Truck} m /><Pilule a={214} r={520} n="Stock" i={Package} /></>}</>);
/* 7,9 et 8,3 s : des carrés noirs, de plus en plus gros vers la droite, mangent l'écran de droite à gauche. */
const Ronge: React.FC<{ de: number }> = ({ de }) => { const px = 91.5, py = 98.2, S: string[] = []; for (let c = -1; c < 22; c++) for (let r = 0; r < 11; r++) { const x = c * px, k0 = (x - de + 150 * Math.cos(((r - 5) / 5) * 1.5)) / (px * 7.4), k = k0 > 1.3 ? 1.02 : Math.max(0, Math.min(k0, 0.975 + 0.02 * Math.max(0, k0 - 1) * 3.2)); if (k > 0.03) S.push(`M${x + (px * (1 - k)) / 2} ${r * py + (py * (1 - k)) / 2}h${px * k}v${py * k}h${-px * k}Z`); } return <svg width={1920} height={1080} style={plein}><path d={S.join("")} fill="#000" /></svg>; };
const A8 = () => (<><A7 /><Ronge de={960} /></>);
/** « Un » en gros pixels orange, qui monte du bas : le mot suivant arrive toujours ainsi. */
const UN = ["X..X....", "X..X.XXX", "X..X.X.X", "X..X.X.X", "XXXX.X.X"];
const Pixels: React.FC<{ x: number; y: number; c?: number }> = ({ x, y, c = 54 }) => <svg width={1920} height={1080} style={plein}><path d={UN.map((l, j) => [...l].map((q, i) => q === "X" ? `M${x + i * c} ${y + j * c}h${c + 0.5}v${c + 0.5}h${-c - 0.5}Z` : "").join("")).join("")} fill={O} /></svg>;
const A9 = () => (<><A7 vide /><Ronge de={-60} /><Pixels x={1140} y={842} /></>);
/* 9,0 et 9,9 s : la chasse fixe, géante, sur une seule ligne ; la caméra suit les mots vers la droite. */
const geant: React.CSSProperties = { position: "absolute", fontFamily: MONO, fontWeight: 400, fontSize: 430, lineHeight: 1, letterSpacing: "-0.05em", whiteSpace: "nowrap", color: C.blanc, top: 330 };
const A10 = () => (<><Noir /><div style={{ ...geant, left: 170 }}>Un seul</div></>);
const A11 = () => (<><Noir /><div style={{ ...geant, left: -760 }}>Un seul logiciel</div></>);
/* 10,7 s : des carrés blancs tombent sur le mot et rendent le jour. */
const A12 = () => (<><Noir /><div style={{ ...geant, left: -110 }}>logiciel</div><svg width={1920} height={1080} style={plein}>{[[7, 0], [11, 0], [0, 1], [4, 1], [5, 1], [10, 1], [4, 2], [11, 2], [7, 3], [10, 3], [11, 3], [2, 4], [4, 4], [7, 4], [1, 5], [7, 5], [10, 5], [11, 5], [0, 6], [1, 6], [3, 6], [8, 6]].map(([c, r]) => <rect key={`${c}-${r}`} x={-25 + 160 * c} y={-56 + 160 * r} width={160} height={160} fill={C.blanc} stroke={C.filet} strokeWidth={2} />)}</svg></>);

/* ———— zerodrift, 67,0 à 83,2 s ———— */
/** Deux lignes à gauche, la seconde en couleur. `x` : où en est le pan ; `ec` : les mots, encore écartés, qui le rattrapent. */
const Phrase: React.FC<{ l: [string, string]; ec?: number; corps?: number; y?: number }> = ({ l, ec = 0, corps = 122, y = 438 }) => <div style={{ position: "absolute", left: 134, top: y, ...txt, fontWeight: 400, letterSpacing: "-0.045em", fontSize: corps, lineHeight: 1.32 }}>{l.map((t, j) => <div key={t} style={{ color: j ? O : C.blanc }}>{t.split(" ").map((m, i) => <span key={i} style={{ display: "inline-block", marginRight: "0.24em", transform: `translateX(${ec * i * (46 + 14 * j)}px)`, opacity: 1 - ec * Math.min(0.72, i * 0.17) }}>{m}</span>)}</div>)}</div>;
const P1: [string, string] = ["Les règles de votre métier.", "Et les vôtres."], P2: [string, string] = ["Un réglage.", "Toute l’entreprise."];
/* 67,1 s : un pan noir entre par la droite et recouvre l'écran, les mots le suivent. */
const Z1 = () => (<><Noir c={C.blanc} /><Grille pas={160} x={-25} y={-56} /><div style={{ position: "absolute", left: 218, top: 0, width: 1920, height: 1080, background: "#000", overflow: "hidden" }}><div style={{ position: "absolute", left: -104, top: 0, width: 1920, height: 1080 }}><Phrase l={P1} ec={0.75} /></div></div></>);
/* 67,8 s */
const Z2 = () => (<><Noir /><Phrase l={P1} /></>);
/** LA CARTE : 1240 de large (64,5 %), toujours à la même place. Seuls son contenu et sa hauteur changent. */
const LARGE = 1240;
const Carte: React.FC<{ h: number; fil?: string; children: React.ReactNode }> = ({ h, fil, children }) => (<><Noir c={NUIT} /><div style={{ position: "absolute", left: 340, top: 540 - h / 2, width: LARGE, height: h, borderRadius: 20, background: CARTE, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,.42)", ...txt, letterSpacing: "-0.025em", color: C.encre }}>
  <div style={{ height: 88, background: TETE, display: "flex", alignItems: "center", gap: 16, padding: "0 32px", fontSize: 30, fontWeight: 500 }}><span style={{ width: 48, height: 48, borderRadius: 11, background: C.encre, display: "grid", placeItems: "center" }}><Symbole taille={32} couleur="#fff" /></span>Omega{fil ? <span style={{ color: C.gris, fontWeight: 400 }}>·&nbsp;&nbsp;{fil}</span> : null}</div>{children}</div></>);
const Titre: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 40, top: 122, fontSize: 42, fontWeight: 500 }}>{children}</div>;
const Bloc: React.FC<{ x?: number; children: React.ReactNode }> = ({ x = 0, children }) => <div style={{ position: "absolute", left: x, top: 0, width: LARGE, height: "100%" }}>{children}</div>;
/* 72,0 s : cinq pastilles sur neuf se cochent, une à une, en noir : ce que ce métier-là demande. */
const PUCES: [string, boolean][][] = [[["Comptoir", true], ["Arrivages", true], ["Tarifs par client", true]], [["Stock", true], ["Devis aux artisans", true], ["Permis", false], ["Honoraires", false]], [["Situations de travaux", false], ["Visite de chantier", false]]];
const Puces = () => (<><Titre>Commerce de gros et quincaillerie</Titre>{PUCES.map((l, j) => <div key={j} style={{ position: "absolute", left: 40, top: 204 + j * 84, display: "flex", gap: 16 }}>{l.map(([n, c]) => <span key={n} style={{ height: 68, boxSizing: "border-box", borderRadius: 40, display: "flex", alignItems: "center", gap: 14, padding: c ? "0 30px 0 24px" : "0 28px", fontSize: 32, background: c ? C.encre : undefined, color: c ? "#fff" : C.encre, border: c ? undefined : `2px solid ${C.filet}` }}>{c ? <Check size={26} strokeWidth={2.6} /> : null}{n}</span>)}</div>)}</>);
const Z3 = () => <Carte h={488} fil="Votre métier"><Puces /></Carte>;
/** L'étiquette d'état : éteinte en gris, allumée dans la teinte du film. */
const Etat: React.FC<{ on: string; off?: string }> = ({ on, off }) => <span style={{ height: 44, borderRadius: 8, padding: "0 16px", display: "flex", alignItems: "center", gap: 9, fontSize: 26, fontWeight: 500, background: off ? "#e6e3e8" : "#fde3d5", color: off ? C.gris : "#c23f00" }}>{off ?? <><Check size={22} strokeWidth={3} />{on}</>}</span>;
/* 74,0 s : les règles de l'entreprise : ses tarifs, client par client. */
const TARIFS = [["Menuiserie Laurent", "8 %"], ["Plomberie Ramos", "5 %"], ["Joseph Bâtiment", "10 %"], ["Bâti Services", "8 %"]];
const Tarifs: React.FC<{ n?: number }> = ({ n = 4 }) => (<><Titre>Vos tarifs par client</Titre><div style={{ position: "absolute", left: 40, right: 40, top: 204, borderRadius: 12, background: "#fff" }}>{TARIFS.map(([c, r], i) => <div key={c} style={{ height: 84, boxSizing: "border-box", borderTop: i ? `2px solid ${C.cellule}` : undefined, display: "flex", alignItems: "center", gap: 20, padding: "0 26px", fontSize: 32 }}><Tags size={30} strokeWidth={1.8} color={C.gris} /><span>{c}</span><span style={{ flex: 1, color: C.gris }}>remise de {r}</span><Etat on="Appliquée" off={i < n ? undefined : "En attente"} /></div>)}</div>
  <div style={{ position: "absolute", left: 40, right: 40, top: 570, height: 78, boxSizing: "border-box", borderRadius: 12, border: `2px solid ${C.filet}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 30, color: C.gris }}><Plus size={26} />Ajouter un tarif</div></>);
/* 72,5 s : la carte ne bouge pas, son contenu glisse vers la gauche, sa hauteur suit. */
const Z4 = () => <Carte h={620} fil="Vos règles"><Bloc x={-820}><Puces /></Bloc><Bloc x={420}><Tarifs n={0} /></Bloc></Carte>;
const Z5 = () => <Carte h={688} fil="Vos règles"><Tarifs /></Carte>;
/* 75,8 s */
const Z6 = () => (<><Noir /><Phrase l={P2} corps={146} y={362} /></>);
/* 78,3 et 80,1 s : un interrupteur, puis un choix. La flèche fait les deux clics. */
const Reglage: React.FC<{ choisi?: boolean }> = ({ choisi }) => (<><div style={{ position: "absolute", left: 40, right: 40, top: 130, height: 144, boxSizing: "border-box", borderRadius: 14, background: "#fff", padding: "0 32px", display: "flex", alignItems: "center" }}><div style={{ flex: 1 }}><div style={{ fontSize: 40, fontWeight: 500 }}>Omega pour le commerce de gros</div><div style={{ fontSize: 32, color: C.gris, marginTop: 8 }}>Comptoir, arrivages et tarifs par client</div></div><span style={{ position: "relative", width: 98, height: 54, borderRadius: 40, background: O }}><span style={{ position: "absolute", right: 5, top: 5, width: 44, height: 44, borderRadius: 40, background: "#fff" }} /></span></div>
  <div style={{ position: "absolute", left: 40, top: 304, fontFamily: MONO, fontSize: 24, letterSpacing: "0.02em", color: C.gris }}>OUVERT À</div>
  <div style={{ position: "absolute", left: 40, right: 40, top: 356, borderRadius: 14, overflow: "hidden", border: `2px solid ${C.filet}`, fontFamily: MONO, fontSize: 32, letterSpacing: "-0.02em" }}>{[["TOUTE L’ENTREPRISE", "5 services"], ["UN SEUL SERVICE", ""]].map(([t, n], i) => <div key={t} style={{ height: 96, background: i ? undefined : TETE, display: "flex", alignItems: "center", gap: 20, padding: "0 28px" }}><span style={{ flex: 1 }}>{t}</span><span style={{ ...txt, fontSize: 32, color: C.gris }}>{n}</span><span style={{ width: 40, height: 40, boxSizing: "border-box", borderRadius: 40, border: `3px solid ${i ? C.filet : C.encre}`, background: "#fff", display: "grid", placeItems: "center" }}>{choisi && !i ? <span style={{ width: 22, height: 22, borderRadius: 22, background: C.encre }} /> : null}</span></div>)}</div></>);
const Z7 = () => (<><Carte h={596} fil="Réglages"><Reglage /></Carte><Fleche x={1470} y={440} taille={92} r={-8} /></>);
const Z8 = () => (<><Carte h={596} fil="Réglages"><Reglage choisi /></Carte><Fleche x={1470} y={648} taille={92} r={-8} /></>);
/* 82,5 s : la même carte, son contenu a glissé ; cinq services s'allument, un à un. */
const SERVICES = ["Ventes", "Achats", "Stock", "Banque", "Comptabilité"];
const Services: React.FC<{ n?: number }> = ({ n = 5 }) => (<><div style={{ position: "absolute", left: 40, top: 124, fontFamily: MONO, fontSize: 24, color: C.gris }}>COMMERCE DE GROS</div><div style={{ position: "absolute", left: 38, top: 156, fontSize: 60, fontWeight: 480, letterSpacing: "-0.035em" }}>Activé dans toute l’entreprise</div>
  <span style={{ position: "absolute", right: 40, top: 126, padding: 16, borderRadius: 16, background: "#eae7ec", display: "flex", gap: 12 }}>{[<Symbole key="s" taille={42} couleur="#fff" />, <Store key="m" size={36} strokeWidth={2} color="#fff" />].map((e, i) => <span key={i} style={{ width: 66, height: 66, borderRadius: 14, background: i ? O : C.encre, display: "grid", placeItems: "center" }}>{e}</span>)}</span>
  <div style={{ position: "absolute", left: 40, right: 40, top: 258, borderRadius: 12, background: "#fff" }}>{SERVICES.map((s, i) => <div key={s} style={{ height: 76, boxSizing: "border-box", borderTop: i ? `2px solid ${C.cellule}` : undefined, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 32 }}><span style={{ flex: 1 }}>{s}</span><Etat on="Activé" off={i < n ? undefined : "Éteint"} /></div>)}</div>
  <div style={{ position: "absolute", left: 40, top: 664, fontSize: 32, color: C.gris, opacity: n < 5 ? 0 : 1 }}>Chaque service travaille avec vos règles.</div></>);
const Z9 = () => <Carte h={740}><Services /></Carte>;

/* ———— acme, 14,0 à 18,4 s ———— */
/* 15,3 s : la case blanche dans la grille, ses deux équerres. */
const B1 = () => (<><Noir c={C.blanc} /><Grille pas={144} x={12} y={8} /><div style={plein}><div style={{ position: "absolute", left: 445, top: 441, width: 1006, height: 142, background: C.blanc, display: "flex", alignItems: "center", justifyContent: "center", ...txt, fontSize: 68, color: C.encre }}>Construit autour de votre métier.<Equerres /></div></div></>);
/* 16,9 s : l'aplat orange ; la première ligne est montée et a pâli, la seconde est blanche. */
const B2 = () => (<><Noir c={O} /><div style={{ position: "absolute", left: 184, top: 270, ...txt, fontSize: 168, lineHeight: 1.06, letterSpacing: "-0.045em", color: "#fff" }}><div style={{ opacity: 0.34 }}>Omega se règle</div><div>sur vous.</div></div></>);
/* 17,8 s : le symbole géant, au trait fin, le nom au milieu. L'adresse est à nous. */
const B3 = () => (<><Noir c={C.creme} /><div style={{ position: "absolute", left: 960 - 410, top: 492 - 410 }}><Symbole taille={820} couleur="#b9aaa0" trait={2} /></div><div style={{ ...milieu, bottom: 96, ...txt, fontSize: 64, fontWeight: 540, letterSpacing: "-0.045em", color: C.encre }}>Omega</div><div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 950, textAlign: "center", fontSize: 56, fontWeight: 460, letterSpacing: "-0.025em", color: C.encre }}>omegaai.fr</div></>);

const P = [A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12, Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8, Z9, B1, B2, B3];
export const DUREE_PLANCHE5 = T * P.length;
export const Planche5: React.FC = () => <AbsoluteFill><AvecCharte charte="ref4">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
