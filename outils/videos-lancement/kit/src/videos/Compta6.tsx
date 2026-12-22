import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, Eye, FileText, Landmark, LayoutDashboard, BookOpen, LucideIcon, Package, PanelLeft, Plus, Minus, Maximize, ReceiptText, Search, ShoppingCart, Warehouse } from "lucide-react";
import React from "react";
import { AbsoluteFill, getInputProps, Img, staticFile } from "remotion";
import { Craie, CREME, Feuille, Mot, NUIT, Prise, Repere, ROSE, VERT } from "../kit/Craie";
import { Curseur } from "../kit/Objets";
import { INTER, MONO, Plan } from "../kit/theme";

/**
 * FILM 6 · LA COMPTABILITÉ QUI SE TIENT À JOUR, d'après T0, plan par plan.
 * L'instant écrit devant chaque plan est celui de la référence. Découpage : decoupages/6-comptabilite.md. Images fixes, rien ne bouge encore.
 * K règle d'un coup la taille de tous les mots : 1 = la taille mesurée sur la référence.
 */
const T = 60, K = Number(getInputProps().k ?? 0.92);
const Fond: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const ENCRE = "#04130c";
const petit: React.CSSProperties = { fontFamily: INTER, fontWeight: 450, letterSpacing: "-0.01em" };
const Note: React.FC<{ x: number; y: number; ancre?: "start" | "middle" | "end"; c?: string; g?: number; children: string }> = ({ x, y, ancre = "middle", c = CREME, g = 450, children }) => <text x={x} y={y} textAnchor={ancre} fill={c} style={{ ...petit, fontSize: 36, fontWeight: g }}>{children}</text>;

/* 0,7 s ; geste d'après granola 1,2 à 2,4 s : le cadre en tirets se referme sur le mot, le mot passe sur un bloc plein */
const Un = () => <><Fond c={CREME} /><Feuille><Repere jour force={0.8} d="M0 412H1920M0 712H1920M642 0V1080M1740 0V1080" /><Repere jour force={0.32} d="M1610 0V1080" /><Repere jour force={0.16} d="M1500 0V1080" />
  <Mot x={181} y={618} taille={218 * K} couleur="#1a1a1a">Vous</Mot><rect x={642} y={412} width={1098} height={300} fill={VERT} /><Mot x={1191} y={618} taille={236 * K} couleur={ENCRE} ancre="middle">grandissez</Mot></Feuille></>;

/* 1,45 s ; la grille s'écarte quand le mot grandit : plus on s'éloigne du mot, plus les repères se serrent. Quatre poignées tiennent le cadre. */
const Deux = () => <><Fond c={NUIT} /><Feuille>
  <Repere force={0.5} d="M0 356Q960 288 1920 356M0 728Q960 796 1920 728M282 0Q216 540 282 1080M1638 0Q1704 540 1638 1080" />
  <Repere force={0.3} d="M0 206Q960 128 1920 206M0 878Q960 956 1920 878M150 0Q84 540 150 1080M1770 0Q1836 540 1770 1080" />
  <Repere force={0.18} d="M0 108Q960 52 1920 108M0 976Q960 1032 1920 976M64 0Q18 540 64 1080M1856 0Q1902 540 1856 1080" />
  <Mot x={960} y={706} taille={466 * K} ancre="middle">Grandir</Mot>
  {[[253.5, 340.4], [1666.5, 340.4], [253.7, 743.6], [1666.3, 743.6]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 13} y={y - 13} width={26} height={26} fill={VERT} />)}
</Feuille></>;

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

/* 3,9 s ; trait d'après zapier 16 à 17,3 s : droit, 0,067 fois la taille du texte, il dépasse un peu à droite */ const Quatre = () => <><Fond c={CREME} />
  <div style={{ position: "absolute", left: 318, top: 312, width: 2000, height: 1200, borderRadius: 236, background: "linear-gradient(180deg,#e9e7e5,#e5e3e1)", boxShadow: "inset 0 0 0 3px #dedcd8, inset 0 0 0 11px #f4f2ef, inset 0 0 0 13px #e2e0dc" }} />
  <Feuille><Mot x={450} y={600} taille={176 * K} couleur="#4b4844" graisse={450} chasse={-0.028}>Saisir une écriture</Mot><rect x={456} y={548} width={1236} height={11} fill={VERT} /></Feuille></>;

const Rond: React.FC<{ x: number; r?: number; plein?: "tout" | "droite" }> = ({ x, r = 462, plein }) => <>
  {plein !== "tout" ? <Repere d={`M${x - r} 540a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`} /> : null}{plein ? null : <Repere d={`M${x} 0V1080`} />}
  {plein ? <path d={plein === "tout" ? `M${x - r} 540a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0M${x} ${540 - r}V${540 + r}` : `M${x} ${540 - r}A${r} ${r} 0 0 1 ${x} ${540 + r}Z`} fill="none" stroke="#fff" strokeWidth={6} /> : null}</>;
/** Un demi-disque ou un disque plein, au bord exact du cercle. */
const Plein: React.FC<{ x: number; r: number; cote: "gauche" | "droite" | "tout"; c?: string }> = ({ x, r, cote, c = VERT }) => cote === "tout" ? <circle cx={x} cy={540} r={r} fill={c} /> : <path d={`M${x} ${540 - r}A${r} ${r} 0 0 ${cote === "droite" ? 1 : 0} ${x} ${540 + r}Z`} fill={c} />;

/* 4,6 s */ const Cinq = () => <><Fond c={NUIT} /><Feuille><Repere d="M-20 132L514 238M-20 948L514 842M514 238V842M1390 0V1080" /><Repere d="M212 540a302 302 0 1 0 604 0a302 302 0 1 0 -604 0M1088 540a302 302 0 1 0 604 0a302 302 0 1 0 -604 0" />
  <Mot x={960} y={600} taille={206 * K} ancre="middle">mais vos comptes</Mot><Note x={1390} y={214}>saisie</Note><Note x={1390} y={896}>tableurs</Note></Feuille></>;
/* 6,4 s */ const Six = () => <><Fond c={NUIT} /><Feuille><Repere d="M-20 32L244 86M-20 1048L244 994" /><Plein x={244} r={454} cote="droite" /><Rond x={244} r={454} plein="droite" /><Rond x={1576} r={454} />
  <Mot x={304} y={588} taille={200 * K} couleur={ENCRE}>sont</Mot></Feuille></>;
/* 6,9 s */ const Tenus = () => <><Fond c={NUIT} /><Feuille><Rond x={-240} r={461} plein="tout" /><Repere d="M1103 77A461 461 0 0 1 1103 1001" /><Plein x={1103} r={462} cote="gauche" /><path d="M1103 77A461 461 0 0 0 1103 1001M1103 74V1080" fill="none" stroke="#fff" strokeWidth={6} />
  <Mot x={184} y={588} taille={200 * K} ancre="end">sont</Mot><Mot x={692} y={588} taille={166 * K} couleur={ENCRE}>tenus</Mot></Feuille></>;
/* 8,2 s ; le cercle suivant est plein, et c'est vous */
const Sept = () => <><Fond c={NUIT} /><Feuille><path d="M76 0V1080M1426 78L1880 -14M1426 1002L1880 1094" stroke="#fff" strokeWidth={6} /><Rond x={76} plein="tout" /><Plein x={1426} r={464} cote="tout" c={ROSE} />
  <Mot x={34} y={586} taille={192 * K} ancre="end">tenus</Mot><Mot x={190} y={586} taille={192 * K}>par</Mot><Mot x={1426} y={594} taille={236 * K} ancre="middle" couleur="#fff">vous</Mot></Feuille></>;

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
 * LE PLAN AJOUTÉ, entre 15,6 et 15,7 s : une pièce est lue, puis rangée. T0 n'en a pas. Le tableur de 9,4 s revient, au jour, sans main.
 * Les champs qui se remplissent : rampcompta 28,9 à 31,1 s (largeur 756, une barre claire tant que le champ se lit, puis la valeur sur gris). Le cadre en tirets : granola 1,6 s.
 */
const N = "#0b0b0b", GR = "#8b8b8b", BANDE = [460, 640, 820, 1000];
const Texte: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; ancre?: "start" | "middle" | "end"; children: string }> = ({ x, y, t, g = 560, c = N, ancre = "start", children }) => <text x={x} y={y} textAnchor={ancre} fill={c} style={{ ...petit, fontSize: t, fontWeight: g, letterSpacing: "-0.025em" }}>{children}</text>;
/** La facture, en trois bandes : chacune fait face au champ qu'elle remplit. */
const Piece: React.FC<{ x: number; cadre: number }> = ({ x, cadre }) => <g transform={`translate(${x} 0)`}><Filets jour d={`M0 460H756V1000H0ZM40 640H716M40 820H716`} />
  <Texte x={40} y={BANDE[0] + 84} t={48} g={620}>Papeteries Dumas</Texte><g fill="#dcdcdc"><rect x={40} y={BANDE[0] + 114} width={250} height={11} rx={5.5} /><rect x={40} y={BANDE[0] + 138} width={176} height={11} rx={5.5} /></g>
  <Texte x={40} y={BANDE[1] + 105} t={40} g={450}>Facture reçue</Texte><Texte x={716} y={BANDE[1] + 105} t={44} ancre="end">8841</Texte><Texte x={40} y={BANDE[2] + 105} t={40} g={450}>Total TTC</Texte><Texte x={716} y={BANDE[2] + 105} t={44} ancre="end">1 032,48 €</Texte>
  <path d={cadre === 1 ? `M602 ${BANDE[1] + 48}H738V${BANDE[1] + 132}H602Z` : `M490 ${BANDE[2] + 48}H738V${BANDE[2] + 132}H490Z`} fill="none" stroke={N} strokeWidth={2.5} strokeDasharray="13 9" /></g>;
const Champs: React.FC<{ x: number; lus: number; dernier?: boolean }> = ({ x, lus, dernier = true }) => <g transform={`translate(${x} 0)`}><linearGradient id="lit"><stop offset="0" stopColor="#7ff0c0" /><stop offset="0.4" stopColor="#12d983" /><stop offset="1" stopColor="#b4f7da" /></linearGradient>
  {[["Tiers", "Papeteries Dumas"], ["Pièce", "8841"], ["Montant", "1 032,48 €"]].map(([l, v], i) => i === 2 && !dernier ? null : <g key={l} transform={`translate(0 ${BANDE[i] + 28})`}><rect width={756} height={124} fill={i >= lus ? "#e0fbee" : i === 2 ? VERT : "#f2f1ef"} /><Texte x={40} y={76} t={40} g={450} c={i === 2 && i < lus ? ENCRE : "#77746f"}>{l}</Texte>{i < lus ? <Texte x={250} y={77} t={44} c={i === 2 ? ENCRE : N}>{v}</Texte> : <rect x={250} y={56} width={i === lus ? 338 : 210} height={13} rx={6.5} fill="url(#lit)" opacity={i === lus ? 1 : 0.45} />}</g>)}</g>;
const Lecture: React.FC<{ lus: number }> = ({ lus }) => <><Fond c="#fff" /><Feuille><Repere jour d="M208 0V460M964 360V460M1030 360V1080M1786 360V1080M208 1000V1080M964 1000V1080M0 360H1920M0 460H208M964 460H1920M964 640H1920M964 820H1920M964 1000H1920M0 640H208M0 820H208M0 1000H208" />
  <Mot x={238} y={318} taille={204 * K} couleur={N}>chaque pièce, lue</Mot><Piece x={208} cadre={lus === 3 ? 2 : lus} /><Champs x={1030} lus={lus} /></Feuille></>;
/* +0,0 s */ const Lit = () => <Lecture lus={1} />;
/* +0,7 s */ const Lue = () => <Lecture lus={3} />;
/* +1,2 s */ const Passe = () => <><Fond c="#fff" /><Feuille><Repere jour d="M0 360H1920" /><Mot x={520} y={318} taille={204 * K} couleur={N} ancre="end">chaque pièce, lue</Mot><Mot x={930} y={332} taille={204 * K} couleur={N}>puis rangée</Mot>
  <Champs x={-330} lus={3} dernier={false} /><Filets jour d="M900 460H1920M760 558H1920M660 658H1850M900 760H1780M1090 460V1080M1500 460V1080M1740 460V1080" /><Case x={480} y={796} w={440} h={112} t="1 032,48 €" /></Feuille></>;
/* +1,7 s */ const Rangee = () => { const X = [208, 484, 904, 1124, 1444, 1712], L = [["F-2053", "Roux Conseil", "Ventes", "1 920,00 €", "Envoyée"], ["8841", "Papeteries Dumas", "Achats", "1 032,48 €", "Payée"], ["BC-0119", "Papeteries Dumas", "Achats", "2 496,00 €", "Envoyée"], ["D-0314", "Bertin & Cie", "Ventes", "1 384,32 €", "Brouillon"]]; return <><Fond c="#fff" /><Feuille><Repere jour d="M208 0V460M0 360H1920" /><Repere jour force={0.6} d="M0 658H208M0 760H208M1712 658H1920M1712 760H1920" />
  <Mot x={238} y={318} taille={204 * K} couleur={N}>puis rangée</Mot><Filets jour d={`M208 460H1712M208 558H1712M208 658H1712M208 760H1712M208 860H1712M208 960H1712${X.map((x) => `M${x} 460V1080`).join("")}`} />
  {["Pièce", "Tiers", "Module", "Montant", "État"].map((t, i) => <Note key={t} x={i === 3 ? X[4] - 30 : X[i] + 30} y={522} ancre={i === 3 ? "end" : "start"} c={GR}>{t}</Note>)}<Case x={1124} y={658} w={320} h={102} />
  {L.map((l, r) => l.map((t, i) => <Note key={`${r}${i}`} x={i === 3 ? X[4] - 30 : X[i] + 30} y={622 + r * 100} ancre={i === 3 ? "end" : "start"} c={r === 1 ? N : GR} g={r === 1 ? 560 : 430}>{t}</Note>))}</Feuille></>; };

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

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Tenus, Sept, Huit, Neuf, Dix, Onze, Douze, Treize, Lit, Lue, Passe, Rangee, Quatorze, Quinze, Tenez, Seize, DixSept, Retour, DixHuit];
export const DUREE_COMPTA_6 = T * P.length;
export const Compta6: React.FC = () => <AbsoluteFill>{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AbsoluteFill>;
