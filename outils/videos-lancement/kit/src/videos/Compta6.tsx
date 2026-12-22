import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, Eye, FileText, Landmark, LayoutDashboard, BookOpen, LucideIcon, Package, PanelLeft, Plus, Minus, Maximize, ReceiptText, Search, ShoppingCart, Warehouse } from "lucide-react";
import React from "react";
import { AbsoluteFill, getInputProps, Img, staticFile } from "remotion";
import { Craie, CREME, Croix, Feuille, Mot, NUIT, Prise, Repere, ROSE, VERT } from "../kit/Craie";
import { Curseur } from "../kit/Objets";
import { INTER, MONO, Plan } from "../kit/theme";

/**
 * FILM 6 · LA COMPTABILITÉ QUI SE TIENT À JOUR, d'après T0, plan par plan.
 * L'instant écrit devant chaque plan est celui de la référence. Découpage : decoupages/6-comptabilite.md. Images fixes, rien ne bouge encore.
 * K règle d'un coup la taille de tous les mots : 1 = la taille mesurée sur la référence.
 */
const T = 60, K = Number(getInputProps().k ?? 0.92);
const Fond: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const petit: React.CSSProperties = { fontFamily: INTER, fontWeight: 450, letterSpacing: "-0.01em" };
const Note: React.FC<{ x: number; y: number; ancre?: "start" | "middle" | "end"; c?: string; g?: number; children: string }> = ({ x, y, ancre = "middle", c = CREME, g = 450, children }) => <text x={x} y={y} textAnchor={ancre} fill={c} style={{ ...petit, fontSize: 36, fontWeight: g }}>{children}</text>;

/* 0,7 s */ const Un = () => { const m = "Vous grandissez", p = { x: 960, y: 648, taille: 236 * K, couleur: "#1a1a1a", ancre: "middle" as const }; return <><Fond c={CREME} /><Feuille>
  <Mot {...p}>{m}</Mot>
  <Craie graine="hausse" w={42} sec={0.05} droit pts={[[330, 868], [890, 372], [972, 742], [1392, 316]]} />
  <Craie graine="hausse-b" w={40} sec={0.05} pts={[[1210, 366], [1290, 344], [1396, 312]]} /><Craie graine="hausse-c" w={40} sec={0.05} pts={[[1396, 312], [1350, 384], [1318, 462]]} />
  <Mot {...p} seuls={[6, 7, 9]}>{m}</Mot>
</Feuille></>; };

/* 1,45 s */ const Deux = () => { const m = "Grandir", p = { x: 960, y: 706, taille: 466 * K, ancre: "middle" as const }; return <><Fond c={NUIT} /><Feuille>
  <Repere force={0.4} d="M0 356Q960 288 1920 356M0 728Q960 796 1920 728M282 0Q216 540 282 1080M1638 0Q1704 540 1638 1080" />
  <Mot {...p}>{m}</Mot>
  <Craie graine="fleche" w={96} sec={0.05} pts={[[440, 1130], [900, 652], [1440, 84]]} /><Craie graine="fleche-b" w={82} sec={0.05} pts={[[1040, 196], [1230, 160], [1444, 82]]} /><Craie graine="fleche-c" w={82} sec={0.05} pts={[[1446, 82], [1380, 240], [1336, 410]]} />
  <Mot {...p} seuls={[4, 5]}>{m}</Mot>
</Feuille></>; };

/* 2,75 s */ const Trois = () => {
  const m = "Grandir", ta = 181 * K * 1.02, rang = [[330, 0, 288, 498, 1392], [447, 300, 436, 436, 1474], [600, 440, 660, 354, 1556], [760, 660, 790, 436, 1474], [858, 806, 912, 498, 1392]];
  return <><Fond c={NUIT} /><Feuille>
    <Repere d="M0 175H1920M0 308H1920M0 455H1920M0 640H1920M0 786H1920M0 920H1920M316 0V1080M630 0V1080M1290 0V1080M1604 0V1080" />
    <clipPath id="mi"><rect x={632} y={0} width={656} height={1080} /></clipPath><clipPath id="ga"><rect x={0} y={0} width={608} height={1080} /></clipPath><clipPath id="dr"><rect x={1312} y={0} width={608} height={1080} /></clipPath>
    {rang.map(([y, a, b, g, d], i) => <g key={i}><clipPath id={`r${i}`}><rect x={0} y={a} width={1920} height={b - a} /></clipPath><g clipPath={`url(#r${i})`}>
      <g clipPath="url(#ga)"><Mot x={g} y={y} taille={ta}>{m}</Mot></g><g clipPath="url(#mi)"><Mot x={960} y={y} taille={ta} ancre="middle">{m}</Mot></g><g clipPath="url(#dr)"><Mot x={d} y={y} taille={ta} ancre="end">{m}</Mot></g></g></g>)}
    <Note x={760} y={142}>412 clients</Note><Note x={392} y={292}>ventes</Note><Note x={226} y={378}>42 factures</Note><Note x={160} y={506}>128 400 €</Note><Note x={128} y={626}>ce mois-ci</Note>
    <Note x={1160} y={966}>86 fournisseurs</Note><Note x={1530} y={842}>achats</Note><Note x={1700} y={764}>9 factures</Note><Note x={1770} y={626}>14 870,40 €</Note><Note x={1764} y={506}>à payer</Note>
  </Feuille></>; };

/* 3,9 s */ const Quatre = () => <><Fond c={CREME} />
  <div style={{ position: "absolute", left: 318, top: 312, width: 2000, height: 1200, borderRadius: 236, background: "linear-gradient(180deg,#e9e7e5,#e5e3e1)", boxShadow: "inset 0 0 0 3px #dedcd8, inset 0 0 0 11px #f4f2ef, inset 0 0 0 13px #e2e0dc" }} />
  <Feuille><Mot x={450} y={600} taille={176 * K} couleur="#050505" graisse={450} chasse={-0.028}>Saisir une écriture</Mot><Croix graine="refus" x={752} y={612} k={1.16} /></Feuille></>;

const Rond: React.FC<{ x: number; r?: number; plein?: "tout" | "droite" }> = ({ x, r = 462, plein }) => <>
  {plein !== "tout" ? <Repere d={`M${x - r} 540a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`} /> : null}{plein ? null : <Repere d={`M${x} 0V1080`} />}
  {plein ? <path d={plein === "tout" ? `M${x - r} 540a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0M${x} ${540 - r}V${540 + r}` : `M${x} ${540 - r}A${r} ${r} 0 0 1 ${x} ${540 + r}Z`} fill="none" stroke="#fff" strokeWidth={6} /> : null}</>;

/* 4,6 s */ const Cinq = () => <><Fond c={NUIT} /><Feuille><Repere d="M-20 132L514 238M-20 948L514 842M514 238V842M1390 0V1080" /><Repere d="M212 540a302 302 0 1 0 604 0a302 302 0 1 0 -604 0M1088 540a302 302 0 1 0 604 0a302 302 0 1 0 -604 0" />
  <Mot x={960} y={600} taille={206 * K} ancre="middle">mais vos comptes</Mot><Note x={1390} y={214}>saisie</Note><Note x={1390} y={896}>tableurs</Note></Feuille></>;
/* 6,4 s */ const Six = () => <><Fond c={NUIT} /><Feuille><Repere d="M-20 32L244 86M-20 1048L244 994" /><Rond x={244} r={454} plein="droite" /><Rond x={1576} r={454} />
  <Mot x={304} y={588} taille={200 * K}>sont</Mot><Craie graine="va" w={30} bouts={[0.7, 0.35]} ventre={0.3} sec={0.75} pts={[[456, 694], [560, 746], [720, 818], [880, 884]]} /><Craie graine="va-b" w={18} bouts={[0.3, 0.7]} sec={0.9} pts={[[846, 800], [872, 832], [890, 872]]} /><Craie graine="va-c" w={18} bouts={[0.7, 0.4]} sec={0.9} pts={[[882, 892], [846, 908], [804, 914]]} /></Feuille></>;
/* 6,9 s */ const Tenus = () => <><Fond c={NUIT} /><Feuille><Rond x={-240} r={461} plein="tout" /><Repere d="M1103 77A461 461 0 0 1 1103 1001" /><path d="M1103 77A461 461 0 0 0 1103 1001M1103 74V1080" fill="none" stroke="#fff" strokeWidth={6} />
  <Mot x={184} y={588} taille={200 * K} ancre="end">sont</Mot><Mot x={692} y={588} taille={166 * K}>tenus</Mot><Craie graine="vers" w={30} bouts={[0.95, 0.35]} ventre={0.2} sec={0.75} pts={[[838, 786], [980, 724], [1130, 660], [1262, 602]]} /><Craie graine="vers-b" w={18} bouts={[0.7, 0.4]} sec={0.7} pts={[[1262, 596], [1206, 578], [1136, 580]]} /><Craie graine="vers-c" w={18} bouts={[0.7, 0.3]} sec={0.7} pts={[[1268, 604], [1226, 656], [1180, 708]]} /></Feuille></>;
/* 8,2 s */ const Sept = () => <><Fond c={NUIT} /><Feuille><path d="M76 0V1080M1426 78L1880 -14M1426 1002L1880 1094" stroke="#fff" strokeWidth={6} /><Rond x={76} plein="tout" /><Rond x={1426} plein="tout" />
  <Mot x={34} y={586} taille={192 * K} ancre="end">tenus</Mot><Mot x={190} y={586} taille={192 * K}>par</Mot><Mot x={576} y={586} taille={192 * K}>vous</Mot><Croix graine="non" couleur={ROSE} x={1430} y={536} /></Feuille></>;

const Case: React.FC<{ x: number; y: number; w: number; h: number; c?: string; t?: string; encre?: string; f?: string; angle?: number }> = ({ x, y, w, h, c = VERT, t, encre = "#04130c", f = INTER, angle = 0 }) => <g transform={`rotate(${angle} ${x + w / 2} ${y + h / 2})`}><rect x={x} y={y} width={w} height={h} fill={c} />{t ? <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fill={encre} style={{ fontFamily: f, fontSize: 38, fontWeight: 480, letterSpacing: "-0.005em" }}>{t}</text> : null}</g>;
const Filets: React.FC<{ d: string; jour?: boolean }> = ({ d, jour }) => <path d={d} fill="none" stroke={jour ? "#3c3c3c" : "#cfcfcf"} strokeWidth={2} />;

/* 9,4 s */ const Huit = () => <><Fond c={NUIT} /><Feuille><Repere d="M208 0V460M0 360H1920" /><Mot x={238} y={318} taille={204 * K}>chaque ligne</Mot>
  <Filets d="M208 460H1890M208 558H1890M208 658H1920M208 760H1890M208 460V1080M484 460V1080M764 460V1080M1064 460V1080M1396 460V1080" />
  {["A", "B", "C"].map((l, i) => <Note key={l} x={[624, 914, 1230][i]} y={522}>{l}</Note>)}{["1", "2", "3"].map((l, i) => <Note key={l} x={346} y={[622, 722, 824][i]}>{l}</Note>)}<Case x={764} y={658} w={300} h={102} t="1 032,48 €" /></Feuille>
  <Curseur type="main" taille={58} cles={[{ f: 0, x: 1006, y: 724 }]} /></>;
/* 10,5 s */ const Neuf = () => <><Fond c={NUIT} /><Feuille><Repere d="M0 360H1920" /><Mot x={640} y={318} taille={204 * K} ancre="end">chaque ligne</Mot><Mot x={1130} y={332} taille={204 * K}>à la main</Mot>
  <Filets d="M1066 460H1920M680 558H1850M0 658H1664M66 760H1606M234 460V1080M1296 460V1080M1760 460V1080" />{["A", "B", "C"].map((l, i) => <Note key={l} x={[86, 362, 638][i]} y={522}>{l}</Note>)}<Case x={1196} y={836} w={300} h={102} t="1 032,48 €" angle={-21} /></Feuille>
  <Prise x={1398} y={856} /></>;
const TEINTES = ["#f9c3d6", "#f7a4c1", "#f36b9b", "#f36b9b", "#f36b9b", "#f7a4c1"];
/* 12,4 s */ const Dix = () => <><Fond c={NUIT} /><Feuille><Repere d="M524 0V1080M1378 0V1080M0 420H1920" />
  <Filets d="M532 422H1370V1080M532 422V1080M812 422V1080M1090 422V1080M532 520H1370" />{["X", "Y", "Z"].map((l, i) => <Note key={l} x={672 + i * 280} y={484}>{l}</Note>)}
  {TEINTES.map((c, r) => [0, 1, 2].map((k) => { const ici = r === 3 && k === 1; return <Case key={`${r}${k}`} x={534 + k * 279} y={522 + r * 100} w={276} h={97} c={ici ? ROSE : c} t="###" f={MONO} encre={ici ? "#3d0019" : `rgba(90,0,36,${[0.3, 0.45, 1, 1, 1, 0.45][r] * (k === 1 || r === 3 ? 1 : 0.36)})`} />; }))}
  <Craie graine="cri" couleur="#fff" w={26} bouts={[0.75, 0.25]} ventre={0.25} sec={0.9} pts={[[918, 176], [932, 236], [944, 304]]} /><Craie graine="cri-b" couleur="#fff" w={24} bouts={[0.8, 0.25]} ventre={0.25} sec={0.9} pts={[[968, 170], [982, 228], [994, 292]]} />
  <Craie graine="pt" couleur="#fff" w={20} sec={0.7} pts={[[944, 342], [952, 350]]} /><Craie graine="pt-b" couleur="#fff" w={20} sec={0.7} pts={[[996, 336], [1006, 348]]} /></Feuille>
  <Prise x={1026} y={1006} /></>;
/* 13,6 s */ const Onze = () => <><Fond c={NUIT} /><Feuille><Repere d="M820 0V1080M1100 0V1080M0 852H1920M0 956H1920" /><rect x={820} y={852} width={280} height={104} fill={VERT} /></Feuille></>;

const Logo: React.FC<{ h: number; y: number }> = ({ h, y }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, height: h, display: "flex", justifyContent: "center", alignItems: "center", gap: h * 0.12, fontFamily: INTER, fontWeight: 640, fontSize: h * 0.98, letterSpacing: "-0.055em", lineHeight: 1, color: "#050505" }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: h * 1.06, height: h * 1.06 }} />Omega</div>;
/* 14,4 s */ const Douze = () => <><Fond c={VERT} /><Logo h={300} y={390} /><div style={{ ...petit, position: "absolute", left: 292, top: 678, fontSize: 40, color: "#04130c" }}>Voici</div></>;
/* 15,2 s */ const Treize = () => <><Fond c="#fff" /><Logo h={132} y={474} /><Feuille>
  <Craie graine="s1" w={9} sec={0.4} bouts={[0.4, 0.3]} pts={[[960, 640], [1080, 622], [1206, 598]]} /><Craie graine="s2" w={9} sec={0.4} bouts={[0.4, 0.3]} pts={[[990, 660], [1100, 646], [1216, 622]]} /><Craie graine="s3" w={9} sec={0.4} bouts={[0.4, 0.3]} pts={[[1030, 678], [1120, 668], [1212, 650]]} />
  <Craie graine="m" w={12} sec={0.45} bouts={[0.5, 0.5]} pts={[[1080, 470], [1092, 412], [1130, 368], [1174, 350]]} /><Craie graine="m2" w={11} sec={0.45} bouts={[0.5, 0.6]} pts={[[1130, 344], [1156, 346], [1176, 348], [1166, 384]]} />
  <Craie graine="o" w={9} sec={0.35} bouts={[0.4, 0.3]} pts={[[1262, 300], [1218, 292], [1194, 322], [1214, 350], [1252, 344], [1264, 316], [1240, 296], [1204, 302]]} />
  <Craie graine="e" w={11} sec={0.35} bouts={[0.4, 0.3]} pts={[[836, 648], [760, 676], [700, 722], [704, 758], [764, 756], [846, 718], [890, 672], [872, 646], [800, 656]]} />
  <Craie graine="d1" w={12} sec={0.5} pts={[[788, 700], [762, 684]]} /><Craie graine="d2" w={12} sec={0.5} pts={[[738, 664], [716, 646]]} /><Craie graine="d3" w={12} sec={0.5} pts={[[700, 632], [684, 618]]} /><Craie graine="d4" w={12} sec={0.5} pts={[[668, 640], [664, 598], [706, 606]]} /><Craie graine="b" w={15} sec={0.5} bouts={[0.7, 0.4]} pts={[[606, 592], [594, 632], [578, 668]]} />
</Feuille></>;

/**
 * LE PLAN AJOUTÉ, entre 15,6 et 15,7 s : une pièce est lue, puis rangée. T0 n'en a pas. Le tableur de 9,4 s revient, au jour, sans main :
 * la case verte lue dans la facture est celle qui se range sur sa ligne.
 */
const N = "#0b0b0b", GR = "#8b8b8b";
const Piece: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 0)`}><Filets jour d="M0 1090V460H856V1090M44 664H812M44 890H812" />
  <text x={44} y={546} fill={N} style={{ ...petit, fontSize: 46, fontWeight: 620, letterSpacing: "-0.03em" }}>Papeteries Dumas</text><Note x={812} y={546} ancre="end" c={GR}>Facture reçue</Note><Note x={812} y={616} ancre="end" c={N} g={600}>8841</Note>
  {[[300, 96], [386, 118], [236, 84]].map(([a, b], i) => <g key={i} fill="#dcdcdc"><rect x={44} y={712 + i * 60} width={a} height={12} rx={6} /><rect x={812 - b} y={712 + i * 60} width={b} height={12} rx={6} /></g>)}<Note x={44} y={966} ancre="start" c={N}>Total TTC</Note></g>;
/* +0,0 s */ const Lue = () => <><Fond c="#fff" /><Feuille><Repere jour d="M208 0V460M0 360H1920M1064 0V460M1064 534H1370M1064 604H1370M1064 953H1370" />
  <Mot x={238} y={318} taille={204 * K} couleur={N}>chaque pièce, lue</Mot><Piece x={208} /><Case x={764} y={902} w={256} h={102} t="1 032,48 €" />
  <Craie graine="lit" w={13} sec={0.4} bouts={[0.4, 0.5]} pts={[[560, 480], [380, 478], [246, 500], [228, 542], [330, 582], [500, 584], [650, 560], [672, 520], [580, 486], [440, 468]]} />
  <Craie graine="lit-b" w={13} sec={0.4} bouts={[0.5, 0.4]} pts={[[926, 640], [980, 637], [1034, 628]]} />
  {([["Tiers", 546], ["Pièce", 616], ["Montant", 966]] as [string, number][]).map(([t, y]) => <Note key={t} x={1400} y={y} ancre="start" c={N}>{t}</Note>)}</Feuille></>;
/* +0,7 s */ const Passe = () => <><Fond c="#fff" /><Feuille><Repere jour d="M0 360H1920" /><Mot x={520} y={318} taille={204 * K} couleur={N} ancre="end">chaque pièce, lue</Mot><Mot x={930} y={332} taille={204 * K} couleur={N}>puis rangée</Mot>
  <Piece x={-560} /><Filets jour d="M900 460H1920M760 558H1920M660 658H1850M900 760H1780M1090 460V1080M1500 460V1080M1740 460V1080" /><Case x={560} y={782} w={300} h={102} t="1 032,48 €" /></Feuille></>;
/* +1,2 s */ const Rangee = () => { const X = [208, 484, 904, 1124, 1444], L = [["F-2053", "Roux Conseil", "Ventes", "1 920,00 €"], ["8841", "Papeteries Dumas", "Achats", "1 032,48 €"], ["BC-0119", "Papeteries Dumas", "Achats", "2 496,00 €"], ["D-0314", "Bertin & Cie", "Ventes", "1 384,32 €"]]; return <><Fond c="#fff" /><Feuille><Repere jour d="M208 0V460M0 360H1920" />
  <Mot x={238} y={318} taille={204 * K} couleur={N}>puis rangée</Mot><Filets jour d={`M208 460H1890M208 558H1890M208 658H1920M208 760H1890M208 860H1890M208 960H1890${X.map((x) => `M${x} 460V1080`).join("")}`} />
  {["Pièce", "Tiers", "Module", "Montant"].map((t, i) => <Note key={t} x={X[i] + 30} y={522} ancre="start" c={GR}>{t}</Note>)}<Case x={1124} y={658} w={320} h={102} />
  {L.map((l, r) => l.map((t, i) => <Note key={`${r}${i}`} x={i === 3 ? X[4] - 30 : X[i] + 30} y={622 + r * 100} ancre={i === 3 ? "end" : "start"} c={r === 1 ? N : GR} g={r === 1 ? 560 : 430}>{t}</Note>))}
  <Craie graine="fait" w={20} sec={0.62} bouts={[0.6, 0.9]} pts={[[1500, 706], [1520, 722], [1536, 742]]} /><Craie graine="fait-b" w={20} sec={0.62} bouts={[0.9, 0.35]} pts={[[1534, 744], [1566, 698], [1616, 646]]} /></Feuille></>; };

/* La fenêtre du logiciel, dessinée à l'échelle 1 (1 724 × 925), puis approchée. */
const G = "#6d7178", LI = "#e7e8ec";
const ui: React.CSSProperties = { fontFamily: INTER, color: "#101114", letterSpacing: "-0.012em", whiteSpace: "nowrap" };
const Nav: React.FC<{ I?: LucideIcon; y: number; t: string; bout?: React.ReactNode; sous?: boolean }> = ({ I, y, t, bout, sous }) => <div style={{ position: "absolute", left: sous ? 43 : 20, right: 21, top: y, height: 24, display: "flex", alignItems: "center", gap: 9, fontSize: 14.5, color: G }}>{I ? <I size={15} strokeWidth={1.6} /> : null}{t}<span style={{ marginLeft: "auto", display: "grid" }}>{bout}</span></div>;
const Noeud: React.FC<{ x: number; y: number; c: string; titre: string; code: string; montant: string; date: string; etat: string; ouvert?: string }> = ({ x, y, c, titre, code, montant, date, etat, ouvert }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 201, height: 121, boxSizing: "border-box", borderRadius: 9, border: `1.4px solid ${c}`, borderLeftWidth: 4, background: "#fff", padding: "0 0 0 10px" }}>
    <div style={{ height: 29, display: "flex", alignItems: "center", fontSize: 12.6, fontWeight: 600, borderBottom: `1px solid ${LI}`, marginLeft: -10, paddingLeft: 10, paddingRight: 10 }}>{titre}{ouvert ? <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 500 }}>{ouvert}</span> : null}</div>
    <div style={{ fontFamily: MONO, fontSize: 10.2, color: G, marginTop: 7, letterSpacing: 0 }}>{code}</div><div style={{ fontSize: 13.4, fontWeight: 600, marginTop: 4 }}>{montant}</div><div style={{ fontSize: 10.6, color: G, marginTop: 4 }}>{date}</div>
    <div style={{ position: "absolute", left: 10, right: 12, bottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontSize: 10, color: G, border: `1px solid ${LI}`, borderRadius: 7, padding: "2px 7px" }}>{etat}</span><span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10.6, fontWeight: 560 }}><Eye size={11} strokeWidth={1.9} />Voir</span></div>
  </div>);
const Touche: React.FC<{ x?: number; r?: number; y: number; t: React.ReactNode; pale?: boolean }> = ({ x, r, y, t, pale }) => <span style={{ position: "absolute", left: x, right: r, top: y, height: 31, display: "flex", alignItems: "center", gap: 7, padding: "0 12px", borderRadius: 8, border: `1px solid ${LI}`, background: "#fff", fontSize: 13, fontWeight: 540, color: pale ? "#9a9da4" : undefined }}>{t}</span>;
const VE = "#22c063", BL = "#2f6bb0", RO = "#c01f45";
const LIENS: [number, number, number, number, string][] = [[763, 225, 902, 370, "Écriture passée"], [763, 367, 902, 370, "Écriture passée"], [763, 509, 902, 370, "Écriture passée"], [763, 651, 902, 370, "Proposée"], [763, 793, 902, 658, "Écriture passée"], [1103, 370, 1228, 514, "Rapprochement"], [1103, 514, 1228, 514, ""], [1103, 658, 1228, 514, "Rapprochement"]];
const Fenetre: React.FC<{ x: number; y: number; k: number; doigt: [number, number] }> = ({ x, y, k, doigt }) => <>
  <div style={{ ...ui, position: "absolute", left: x, top: y, width: 1724, height: 925, transform: `scale(${k})`, transformOrigin: "0 0", borderRadius: 17, border: "1px solid #dcdde2", background: "#fff", boxSizing: "border-box", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: "0 auto 0 0", width: 256, background: "#f7f7fa", borderRight: `1px solid ${LI}` }}>
      <div style={{ position: "absolute", left: 13, top: 17, display: "flex", alignItems: "center", gap: 5, fontSize: 18.5, fontWeight: 660, letterSpacing: "-0.045em" }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: 23, height: 23 }} />Omega</div>
      <Search size={15} strokeWidth={1.6} color={G} style={{ position: "absolute", left: 179, top: 24 }} /><PanelLeft size={15} strokeWidth={1.6} color={G} style={{ position: "absolute", left: 220, top: 24 }} />
      <span style={{ position: "absolute", left: 20, top: 68, width: 31, height: 31, borderRadius: 8, border: `1px solid ${LI}`, display: "grid", placeItems: "center", background: "#fdfdfe" }}><Warehouse size={15} strokeWidth={1.6} color={G} /></span>
      <div style={{ position: "absolute", left: 60, top: 67, fontSize: 14, fontWeight: 560, lineHeight: "17px" }}>Votre entreprise<div style={{ fontSize: 13, fontWeight: 420, color: G }}>Dépôt nord</div></div><ChevronsUpDown size={14} strokeWidth={1.7} color={G} style={{ position: "absolute", right: 20, top: 77 }} />
      <div style={{ position: "absolute", left: 13, right: 13, top: 116, height: 1, background: LI }} />
      <div style={{ position: "absolute", left: 12, right: 12, top: 133, height: 42, boxSizing: "border-box", borderRadius: 9, border: `1px solid ${LI}`, background: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 13px", fontFamily: MONO, fontSize: 13.6, letterSpacing: "-0.02em", color: "#4c5057" }}><span style={{ width: 7, height: 7, borderRadius: 9, background: VE }} />3 lignes à traiter</div>
      <Nav I={LayoutDashboard} y={188} t="Tableau de bord" /><Nav I={FileText} y={224} t="Documents" /><Nav I={ReceiptText} y={260} t="Ventes" bout={<ChevronRight size={15} strokeWidth={1.7} />} /><Nav I={ShoppingCart} y={296} t="Achats" bout={<ChevronRight size={15} strokeWidth={1.7} />} /><Nav I={BookOpen} y={332} t="Comptabilité" bout={<ChevronDown size={15} strokeWidth={1.7} />} />
      {["Clients", "Fournisseurs", "Rapprochement"].map((t, i) => <Nav key={t} sous y={364 + i * 32} t={t} bout={<ChevronRight size={14} strokeWidth={1.7} />} />)}{["Plan comptable", "TVA de novembre", "Soldes comptables", "Relevé de novembre"].map((t, i) => <Nav key={t} sous y={460 + i * 32} t={t} />)}<Nav I={Package} y={592} t="Stock" /><Nav I={Landmark} y={628} t="Banque" />
      <div style={{ position: "absolute", left: 20, bottom: 24, fontSize: 13.5, fontWeight: 540, display: "flex", gap: 14 }}><span style={{ color: G }}>V</span>Votre compte</div>
    </div>
    <div style={{ position: "absolute", left: 301, top: 46, fontSize: 14.5, fontWeight: 540, display: "flex", alignItems: "center", gap: 6 }}><ChevronLeft size={15} strokeWidth={2} />Retour</div>
    <div style={{ position: "absolute", left: 382, top: 41, fontSize: 20.5, fontWeight: 620, letterSpacing: "-0.022em" }}>Comptabilité</div><div style={{ position: "absolute", left: 382, top: 69, fontSize: 13.8, color: G }}>Relevé de novembre · Compte courant · 54 210,36 €</div>
    <div style={{ position: "absolute", left: 293, right: 16, top: 107, bottom: 18, borderRadius: 13, border: `1px solid ${LI}`, backgroundImage: "radial-gradient(#dfe0e6 0.9px, transparent 1px)", backgroundSize: "13px 13px" }} />
    <Touche x={308} y={124} t="Tout sélectionner" /><Touche x={450} y={124} t="Effacer" /><Touche r={140} y={124} t={<>Novembre 2026<ChevronDown size={13} color={G} /></>} /><Touche r={32} y={124} t="Tout déplier" pale />
    <svg width={1724} height={925} style={{ position: "absolute", left: 0, top: 0 }}>{LIENS.map(([a, b, c, d, t], i) => <g key={i}><path d={`M${a} ${b}C${(a + c) / 2 + 12} ${b} ${(a + c) / 2 - 12} ${d} ${c} ${d}`} fill="none" stroke="#c3c5cb" strokeWidth={1.2} />{t ? <text x={(a + c) / 2} y={(b + d) / 2 + (Math.abs(b - d) < 9 ? 3 : 0)} textAnchor="middle" fill="#2a2c31" stroke="#fff" strokeWidth={5} paintOrder="stroke" style={{ fontFamily: INTER, fontSize: 10.2, fontWeight: 460 }}>{t}</text> : null}</g>)}</svg>
    <Noeud x={562} y={164} c={VE} titre="Facture F-2048" code="VIR BERTIN ET CIE" montant="+ 1 240,00 €" date="Bertin & Cie · Ventes" etat="Rapprochée" /><Noeud x={562} y={306} c={VE} titre="Facture F-2049" code="VIR ROUX CONSEIL" montant="+ 3 860,40 €" date="Roux Conseil · Ventes" etat="Rapprochée" />
    <Noeud x={562} y={448} c={VE} titre="Facture F-2053" code="FACTURE ENVOYÉE" montant="+ 1 920,00 €" date="Roux Conseil · Ventes" etat="Envoyée" /><Noeud x={562} y={590} c={VE} titre="Facture F-2044" code="VIR LEMAIRE SAS" montant="+ 684,00 €" date="Lemaire SAS · Ventes" etat="Proposée" /><Noeud x={562} y={732} c={VE} titre="Facture 8841" code="FACTURE REÇUE" montant="− 1 032,48 €" date="Papeteries Dumas · Achats" etat="Rapprochée" />
    <Noeud x={902} y={309} c={BL} titre="Compte 411000" code="PLAN COMPTABLE" montant="Clients" date="Sert à : Ventes" etat="Ventes" /><Noeud x={902} y={453} c={RO} titre="Loyer du dépôt" code="PRLV LOYER DEPOT" montant="− 2 300,00 €" date="Aucune pièce" etat="À justifier" /><Noeud x={902} y={597} c={BL} titre="Compte 401000" code="PLAN COMPTABLE" montant="Fournisseurs" date="Sert à : Achats" etat="Achats" />
    <Noeud x={1228} y={453} c={VE} titre="Relevé de novembre" code="COMPTE COURANT" montant="54 210,36 €" date="9 lignes sur 12" etat="3 lignes à traiter" />
    <div style={{ position: "absolute", left: 316, bottom: 34, display: "grid", gap: 11 }}><Plus size={14} /><Minus size={14} /><Maximize size={13} /></div>
    <div style={{ position: "absolute", right: 32, bottom: 34, border: `1px solid ${LI}`, borderRadius: 9, background: "#fff", padding: "9px 13px", fontSize: 12, display: "grid", gap: 6 }}><span style={{ color: G }}>Repères</span>{[[VE, "Pièce"], [BL, "Compte"], [RO, "À justifier"]].map(([c, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 7 }}><i style={{ width: 8, height: 8, borderRadius: 8, background: c }} />{t}</span>)}</div>
  </div><Curseur type="main" taille={62} cles={[{ f: 0, x: doigt[0], y: doigt[1] }]} /></>;
/* 15,95 s */ const Quatorze = () => <><Fond c="#fff" /><Fenetre x={106} y={84} k={1.06} doigt={[628, 772]} /></>;
/* 17,4 s */ const Quinze = () => <><Fond c="#fff" /><Fenetre x={180} y={96} k={1.89} doigt={[548, 378]} /></>;

/* 17,95 s */ const Tenez = () => <><Fond c="#fff" /><Feuille><Mot x={960} y={600} taille={222 * K} couleur="#141414" ancre="middle">Tenez</Mot></Feuille></>;
/* 18,3 s */ const Seize = () => <><Fond c="#fff" /><Feuille><Mot x={960} y={606} taille={216 * K} couleur="#050505" ancre="middle">votre entreprise,</Mot>
  <Craie graine="sous" w={32} sec={0.28} bouts={[0.55, 0.95]} pts={[[176, 778], [300, 720], [452, 676], [620, 652], [720, 648]]} /><Craie graine="sous-b" w={30} sec={0.4} bouts={[0.9, 0.7]} pts={[[708, 656], [560, 696], [420, 744], [322, 778]]} /><Craie graine="sous-c" w={26} sec={0.4} bouts={[0.7, 0.6]} pts={[[324, 780], [400, 772], [450, 764]]} /></Feuille></>;
/* 19,6 s */ const DixSept = () => <><Fond c="#fff" /><Feuille><Mot x={960} y={600} taille={232 * K} couleur="#050505" ancre="middle">pas vos comptes</Mot></Feuille></>;
/* 21,0 s */ const Retour = () => <><Fond c="#fff" /><Feuille><Craie graine="boucle" w={19} sec={0.42} bouts={[0.35, 0.55]} pts={[[767, 486], [892, 445], [1026, 416], [1153, 403], [1256, 407], [1323, 429], [1344, 465], [1318, 510], [1247, 560], [1140, 608], [1011, 647], [876, 673], [753, 683], [656, 674], [598, 649], [587, 610], [624, 563], [699, 512], [815, 465], [950, 427]]} /></Feuille><Logo h={138} y={466} /></>;
/* 22,0 s */ const DixHuit = () => <><Fond c="#fff" /><Feuille><Mot x={972} y={582} taille={168 * K} couleur="#050505" ancre="middle" graisse={540}>omegaai.fr</Mot><text x={560} y={446} textAnchor="start" fill="#050505" style={{ ...petit, fontSize: 40 }}>rendez-vous sur</text></Feuille></>;

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Tenus, Sept, Huit, Neuf, Dix, Onze, Douze, Treize, Lue, Passe, Rangee, Quatorze, Quinze, Tenez, Seize, DixSept, Retour, DixHuit];
export const DUREE_COMPTA_6 = T * P.length;
export const Compta6: React.FC = () => <AbsoluteFill>{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AbsoluteFill>;
