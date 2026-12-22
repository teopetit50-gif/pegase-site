import React from "react";
import { AbsoluteFill } from "remotion";
import { Banknote, BookOpen, Calculator, Check, FileText, Landmark, LucideIcon, Package, ReceiptText, Ruler, Search, ShoppingCart, Stamp, Store, Tags, Truck, Warehouse } from "lucide-react";
import { MORCEAUX } from "../kit/morceaux";
import { AvecCharte, GEIST, MONO, Plan } from "../kit/theme";
import { TACHES } from "./regle/metiers";
import { C, Champ, Coche, Equerres, Fiche, Fleche, Grain, Grille, Logiciel, LW, Matiere, milieu, Onglet, plein, Roule, Symbole, SymboleMatiere, ToucheNoire, txt, Vue } from "./regle/pieces";

/**
 * FILM 5 · « RÉGLÉ SUR VOUS ». acme en est la colonne (ordre, grille, noir, orange) ; zapier donne la matière, le trop-plein et la liste ;
 * hercules, le logiciel qui s'ouvre et la caméra qui descend. Chaque plan porte son modèle, à la seconde.
 * Phrases, modules et données : page Métiers d'omegaai.fr. L'histoire : les tâches des deux métiers ouvrent le film, et reviennent barrées.
 */
const T = 80;
const Mentions: React.FC<{ a: number; b: number }> = ({ a, b }) => (<>{[[a, 46, "Gestion"], [b, 998, "par Omega"]].map(([x, y, t]) => <span key={t} style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", fontFamily: MONO, fontSize: 23, letterSpacing: "-0.03em", color: "#d9d6db" }}>{t}</span>)}</>);

/* 1 · d'après zapier 0,5 s : la roue des tâches, une seule nette, les autres pâles et floues ; l'heure en haut, deux touches à droite. */
const Un = () => {
  const L = [[402, 0, 0.62, 1], [520, 0.3, 1, 0], [642, 1, 0.56, 1.6], [768, 1.8, 0.3, 4], [896, 2.6, 0.15, 7]];
  return (<><Matiere nuit />
    <div style={{ position: "absolute", left: 102, top: 66, display: "flex", alignItems: "center", gap: 34, ...txt, color: C.blanc }}><span style={{ fontSize: 72, fontWeight: 520 }}>7 h 30</span><span style={{ height: 54, borderRadius: 30, background: "rgba(255,255,255,.12)", padding: "0 24px", display: "flex", alignItems: "center", gap: 14, fontSize: 26, letterSpacing: "-0.02em" }}><span style={{ width: 11, height: 11, borderRadius: 11, background: C.orange }} />Au comptoir</span></div>
    {L.map(([y, r, o, b], i) => { const [I, t] = TACHES[i]; return <div key={t} style={{ position: "absolute", left: 70, top: y, display: "flex", alignItems: "center", gap: 24, ...txt, letterSpacing: "-0.045em", fontWeight: i === 1 ? 560 : 480, fontSize: i === 1 ? 92 : 84, color: C.blanc, opacity: o, filter: b ? `blur(${b}px)` : undefined, transform: `rotate(${r}deg)`, transformOrigin: "0 50%" }}><I size={50} strokeWidth={2} color={i === 1 ? C.orange : C.blanc} />{t}</div>; })}
    <ToucheNoire x={1500} y={250} taille={118} r={3} icone={Calculator} /><ToucheNoire x={1640} y={214} taille={118} r={-6} icone={FileText} flou={1} /><ToucheNoire x={1350} y={800} taille={150} r={-3} icone={Stamp} flou={4} /><ToucheNoire x={1522} y={792} taille={150} r={2} icone={Search} flou={3} />
  </>);
};

/* 2 · d'après zapier 2,9 s : le trop-plein. Une trentaine de petites fenêtres autour de la phrase, à ses places ; les plus proches sont floues. */
const petit: React.CSSProperties = { fontSize: 23, fontWeight: 520 };
const Deux = () => (<><Matiere nuit force={0.72} />
  <Onglet x={1064} y={194} w={206} h={44} flou={0.8} ton="clair" /><Onglet x={-40} y={433} w={170} h={56} flou={1} ton="clair" /><Onglet x={240} y={-18} w={224} h={42} flou={4} ton="pale" /><Onglet x={1504} y={-14} w={248} h={40} flou={4} ton="rouge" /><Onglet x={1856} y={280} w={90} h={48} flou={5} ton="pale" /><Onglet x={130} y={1048} w={176} h={34} flou={9} ton="clair" /><Onglet x={836} y={1040} w={112} h={26} flou={9} ton="pale" /><Onglet x={1512} y={1022} w={236} h={44} flou={6} ton="clair" /><Onglet x={760} y={668} w={90} h={22} flou={7} ton="pale" o={0.8} /><Onglet x={1890} y={690} w={90} h={52} flou={4} ton="rouge" />
  <Fiche x={-16} y={84} w={590} h={330} r={2}><div style={{ padding: "26px 34px", display: "flex", alignItems: "center", gap: 14, color: C.gris, fontSize: 24, borderBottom: `1.5px solid ${C.filet}` }}><Search size={22} />Stock du dépôt</div>{[["Ciment 35 kg", "120 sacs"], ["Tôle ondulée 3 m", "À recommander"], ["Tube PVC 100", "86 barres"], ["Vis inox 5×50", "Arrive jeudi"]].map(([a, b], i) => <div key={a} style={{ ...petit, display: "flex", justifyContent: "space-between", padding: "17px 34px 0" }}>{a}<span style={{ color: i === 1 ? "#e24a00" : C.gris, fontWeight: i === 1 ? 560 : 400 }}>{b}</span></div>)}</Fiche>
  <Fiche x={1330} y={88} w={620} h={146} r={-2}><div style={{ display: "flex", gap: 22, padding: "28px 30px" }}><span style={{ width: 62, height: 62, borderRadius: 40, background: C.peche, display: "grid", placeItems: "center" }}><Tags size={29} color="#c13d00" strokeWidth={2} /></span><span style={{ ...petit, lineHeight: 1.45 }}>Carrelages Marie<br /><span style={{ color: C.gris, fontWeight: 400 }}>Remise inhabituelle · 12 %</span></span><span style={{ marginLeft: "auto", color: C.gris, fontSize: 21 }}>4 060 €</span></div></Fiche>
  <Fiche x={1262} y={832} w={600} h={128} r={1}><div style={{ display: "flex", gap: 22, padding: "26px 30px" }}><span style={{ width: 62, height: 62, borderRadius: 16, background: C.orange, display: "grid", placeItems: "center" }}><BookOpen size={29} color="#fff" strokeWidth={2} /></span><span style={{ ...petit, lineHeight: 1.45 }}>Visite du 12 décembre<br /><span style={{ color: C.gris, fontWeight: 400 }}>8 réserves, 3 photos</span></span><span style={{ marginLeft: "auto", color: C.gris, fontSize: 21 }}>10 h</span></div></Fiche>
  <Fiche x={690} y={940} w={420} h={170} r={-3} flou={2.5} o={0.95}><div style={{ ...petit, padding: "26px 30px", lineHeight: 1.5 }}>PC Pôle enfance<br /><span style={{ color: C.gris, fontWeight: 400 }}>Instruction · 21 janv.</span></div></Fiche>
  <Onglet x={668} y={62} w={372} t="Devis · 42 réf." i={ReceiptText} r={-4} /><Onglet x={1510} y={362} w={352} t="Conteneur reçu" i={Truck} r={3} ton="clair" /><Onglet x={1428} y={462} w={430} t="Phase non validée" i={Ruler} r={-4} ton="rouge" /><Onglet x={36} y={652} w={396} t="Tarifs par client" i={Tags} r={1} ton="clair" /><Onglet x={150} y={766} w={424} t="Stock à vérifier" i={Warehouse} r={-3} ton="rouge" /><Onglet x={506} y={884} w={400} t="Pièces à fournir" i={Stamp} r={2} /><Onglet x={980} y={778} w={392} t="Montant à vérifier" i={Banknote} r={9} flou={4} />
  <ToucheNoire x={250} y={474} taille={112} icone={Calculator} flou={3} o={0.9} /><ToucheNoire x={384} y={470} taille={112} icone={FileText} flou={3} o={0.9} r={2} /><ToucheNoire x={1144} y={618} taille={150} r={-9} icone={ShoppingCart} flou={2} /><ToucheNoire x={1322} y={582} taille={150} r={-9} icone={Stamp} />
  {/* les plus proches de la caméra */}<Onglet x={-150} y={940} w={620} h={132} r={-6} flou={18} ton="vif" /><Onglet x={1650} y={560} w={520} h={120} r={5} flou={16} ton="clair" /><Onglet x={980} y={-70} w={430} h={110} r={3} flou={15} ton="rouge" />
  <div style={{ ...milieu, ...txt, fontSize: 150, fontWeight: 540, letterSpacing: "-0.05em", color: C.blanc, textShadow: "0 0 60px rgba(0,0,0,.7)" }}>Votre métier</div>
</>);

/* 3 · d'après acme 1,8 s : la phrase se range, quatre morceaux arrivent. Les fenêtres du plan d'avant s'éloignent encore, très floues. */
const CENTRES = [[299, 168], [145, 207], [352, 296], [152, 378]];
const Trois = () => {
  const P = [[1, 1024, 541], [0, 1154, 462], [2, 1296, 546], [3, 1420, 541]], tr = ([i, x, y]: number[]) => `translate(${x} ${y}) scale(.4) translate(${-CENTRES[i][0]} ${-CENTRES[i][1]})`;
  return (<><Matiere nuit zoom={1.25} dy={60} /><Onglet x={-160} y={150} w={520} h={110} r={-8} flou={26} o={0.62} ton="rouge" /><Onglet x={1500} y={-20} w={420} h={96} r={6} flou={22} o={0.5} ton="vif" /><Onglet x={210} y={930} w={380} h={90} r={5} flou={24} o={0.5} ton="clair" /><Mentions a={960} b={960} />
    <div style={{ ...milieu, ...txt, fontSize: 76, color: C.blanc, transform: "translateX(-262px)" }}>Votre logiciel</div>
    <svg width={0} height={0} style={{ position: "absolute" }}><clipPath id="morceaux5" clipPathUnits="userSpaceOnUse">{P.map((m) => <path key={m[0]} d={MORCEAUX[m[0]]} transform={tr(m)} />)}</clipPath></svg>
    <AbsoluteFill style={{ clipPath: "url(#morceaux5)" }}><Matiere zoom={0.5} dx={262} dy={-6} /></AbsoluteFill></>);
};
/* 4 · d'après acme 3,0 s : les morceaux sont devenus le symbole, la fin de la phrase sort de derrière lui. La lumière a monté. */
const Quatre = () => (<><Matiere nuit zoom={1.7} dx={-90} dy={-60} /><Mentions a={212} b={1730} />
  <div style={{ position: "absolute", left: -260, top: -159, width: 1800, height: 1400, background: "radial-gradient(closest-side,rgba(253,93,0,.42),rgba(226,64,0,.24) 22%,rgba(150,34,0,.11) 48%,rgba(60,12,0,.04) 74%,transparent)" }} /><Grain force={0.16} /><SymboleMatiere x={640} y={541} taille={124} zoom={0.34} dx={-300} />
  <div style={{ position: "absolute", left: 728, top: 541, transform: "translateY(-54%)", ...txt, fontSize: 88, color: C.blanc }}>se règle sur vous.</div></>);

/* 5 · d'après acme 5,4 s : la grille, le symbole au trait au centre ; les cases portent les modules, et quelques-unes s'ouvrent déjà sur la matière. */
const HAUT = [["Comptabilité", "Ventes", "Achats", "Stock", "Boîte de réception"], ["Recouvrement", "Clients", "Banque", "Paiements", "Encaissements"]];
const BAS = [["Interventions", "Chantiers", "Trésorerie", "Documents", "Immobilisations"], ["Reprise des données", "", "Assistant", "", "Journal d’activité"]];
const Cinq = () => {
  const X = [276, 650, 858, 1067, 1276, 1646], h = 398, y0 = 541 - h / 2, y1 = 541 + h / 2, Y = [y0 - 348, y0 - 174, y1, y1 + 180], HT = [174, 174, 180, 180], LIT = [[1, 0], [3, 0], [4, 1], [0, 2], [2, 2], [4, 3]], lit = (i: number, j: number) => LIT.some(([a, b]) => a === i && b === j);
  const etoile = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x} ${y - 17} Q${x} ${y} ${x + 17} ${y} Q${x} ${y} ${x} ${y + 17} Q${x} ${y} ${x - 17} ${y} Q${x} ${y} ${x} ${y - 17}Z`} fill="#8f8c93" stroke="#8f8c93" strokeWidth={2} />;
  return (<><AbsoluteFill style={{ background: C.blanc }} />
    <div style={{ position: "absolute", left: 276, width: 1370, top: 0, height: y0, background: C.cellule }} /><div style={{ position: "absolute", left: 276, width: 1370, top: y1, bottom: 0, background: C.cellule }} />
    <div style={{ position: "absolute", left: 0, width: 276, top: y0, height: h, background: C.cellule }} /><div style={{ position: "absolute", left: 1646, right: 0, top: y0, height: h, background: C.cellule }} />
    <AbsoluteFill style={{ clipPath: `path("${LIT.map(([i, j]) => `M${X[i]} ${Y[j]}H${X[i + 1]}V${Y[j] + HT[j]}H${X[i]}Z`).join("")}M0 ${y0}H114V541H0ZM1811 541H1920V${y1}H1811Z")` }}><Matiere /></AbsoluteFill>
    <svg width={1920} height={1080} style={plein} stroke="#c5c2c8" strokeWidth={1.8} fill="none"><path d={X.map((x) => `M${x} 0V${y0}M${x} ${y1}V1080`).join("") + `M276 ${y0}V${y1}M1646 ${y0}V${y1}M0 ${y0}H1920M0 ${y1}H1920M276 ${y0 - 174}H1646M276 ${y1 + 180}H1646M0 541H276M1646 541H1920M114 ${y0}V${y1}M1811 ${y0}V${y1}`} />{etoile(276, y0)}{etoile(1646, y0)}{etoile(276, y1)}{etoile(1646, y1)}</svg>
    {[...HAUT, ...BAS].map((l, j) => l.map((n, i) => n ? <span key={n} style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: X[i] + 24, top: Y[j] + 24, fontSize: 30, fontWeight: lit(i, j) ? 520 : 380, color: lit(i, j) ? "#fff" : C.gris }}>{n}</span> : null))}
    <div style={{ position: "absolute", left: 276, width: 1370, top: y0, height: h, ...txt, fontSize: 76, color: C.encre, display: "grid", gridTemplateColumns: "1fr 236px 1fr", alignItems: "center" }}><span style={{ textAlign: "right" }}>Votre métier</span><Symbole taille={112} couleur={C.encre} trait={3.2} style={{ margin: "0 auto" }} /><span>Votre logiciel</span></div>
  </>);
};

/* 6 · d'après acme 7,5 s : les cercles et les pastilles ; celles du métier sont dans la matière, celles du premier plan sont floues. */
const Pilule: React.FC<{ a: number; r: number; n: string; icone: LucideIcon; metier?: boolean; k?: number; flou?: number }> = ({ a, r, n, icone: I, metier, k = 1, flou }) => (
  <div style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: 960 + r * Math.cos((a * Math.PI) / 180), top: 541 + r * Math.sin((a * Math.PI) / 180), transform: `translate(-50%,-50%) scale(${k})`, filter: flou ? `blur(${flou}px)` : undefined, height: 94, borderRadius: 47, boxSizing: "border-box", border: metier ? undefined : "2px solid #dedbe0", overflow: "hidden", background: C.blanc, boxShadow: metier ? "0 22px 44px rgba(240,80,10,.28)" : "0 16px 34px rgba(40,20,30,.07)", display: "flex", alignItems: "center", gap: 20, padding: "0 36px 0 14px", fontSize: 34, fontWeight: metier ? 500 : 400, color: metier ? "#fff" : C.encre }}>
    {metier ? <Matiere zoom={2.6} dx={-60 - a / 4} grain={0.26} /> : null}<span style={{ position: "relative", width: 64, height: 64, borderRadius: 64, background: metier ? "#fff" : C.encre, display: "grid", placeItems: "center" }}><I size={34} strokeWidth={1.8} color={metier ? C.orange : "#fff"} /></span><span style={{ position: "relative" }}>{n}</span></div>
);
const Six = () => (<><AbsoluteFill style={{ background: C.blanc }} /><div style={{ position: "absolute", left: 960 - 850, top: 541 - 850, width: 1700, height: 1700, borderRadius: 900, background: "radial-gradient(closest-side,rgba(253,140,80,.34),rgba(251,180,142,.20) 34%,rgba(253,238,228,.5) 62%,transparent)" }} />
  <svg width={1920} height={1080} style={plein} fill="none" strokeWidth={2}>{[211, 368, 527, 688, 850, 1012].map((r, i) => <circle key={r} cx={960} cy={541} r={r} stroke={["#f3d9cc", "#ecd3c8", "#e2cdc5", "#d6c8c4", "#cbc3c4", "#c0bcc0"][i]} />)}</svg>
  <div style={{ ...milieu, ...txt, fontSize: 76, color: C.encre }}>Omega, plus votre métier.</div>
  <Pilule a={-97} r={440} n="Ventes" icone={ReceiptText} /><Pilule a={-41} r={450} n="Comptoir" icone={Store} metier /><Pilule a={12} r={560} n="Banque" icone={Landmark} /><Pilule a={60} r={440} n="Tarifs par client" icone={Tags} metier /><Pilule a={117} r={440} n="Achats" icone={ShoppingCart} /><Pilule a={165} r={600} n="Arrivages" icone={Truck} metier /><Pilule a={214} r={500} n="Stock" icone={Package} />
  <Pilule a={-24} r={870} n="Trésorerie" icone={Banknote} k={0.86} flou={1.6} /><Pilule a={31} r={960} n="Documents" icone={FileText} k={1.5} flou={11} /><Pilule a={-152} r={920} n="Comptabilité" icone={Calculator} k={1.5} flou={10} /><Pilule a={147} r={930} n="Permis" icone={Stamp} metier k={1.1} flou={4} />
</>);

/* 7 · d'après acme 9,0 s : la chasse fixe, géante, sur le noir ; la lumière monte derrière et va remplir le plan suivant. */
const Sept = () => { const l: React.CSSProperties = { position: "absolute", fontFamily: MONO, fontWeight: 440, fontSize: 344, lineHeight: 1, letterSpacing: "-0.065em", whiteSpace: "nowrap" }; return (<><Matiere nuit zoom={1.5} dx={-330} dy={-215} />
  <div style={{ ...l, left: 196, top: 150, color: C.blanc }}>Un seul</div><div style={{ ...l, left: 196, top: 520, color: C.blanc }}>logiciel</div></>); };

/* 8 · d'après zapier 5,8 s : la matière en plein cadre, la phrase, le champ, les choix qui s'effacent dessous. */
const Huit = () => (<><Matiere /><Champ s={1.3} x={-5} y={-126} saisie="Commerce de gros" curseur /></>);
/* 9 · d'après zapier 7,9 s : la caméra est sur le champ, le bouton blanc s'ouvre, la flèche clique. */
const Neuf = () => (<><Matiere zoom={1.5} dx={-120} dy={40} /><Champ s={2.61} x={-1333} y={-724} saisie="Commerce de gros et quincaillerie" bouton={1} flou={1} /><Fleche x={1470} y={596} taille={176} r={20} /></>);

/* 10 · d'après hercules 6,2 à 6,5 s : le champ est devenu une carte, le logiciel s'ouvre derrière et se remplit. */
const Papier = () => (<><AbsoluteFill style={{ background: "#f4f0f3" }} /><Grille pas={96} x={20} y={12} couleur="#e9e4e8" /></>);
const Dix = () => (<><Papier /><Vue s={1.06} x={430} y={96}><Logiciel sansMenu /></Vue>
  <div style={{ position: "absolute", left: 104, top: 236, width: 640, height: 640, borderRadius: 30, background: "#fff", boxShadow: "0 0 0 1.5px #e4e1e6, 0 50px 110px rgba(70,30,20,.20)", ...txt, letterSpacing: "-0.028em", color: C.encre }}>
    <div style={{ position: "absolute", right: 30, top: 30, width: 400, height: 116, borderRadius: 22, overflow: "hidden" }}><Matiere zoom={2.2} dx={-60} grain={0.26} /><div style={{ ...plein, padding: "17px 26px", fontSize: 33, lineHeight: 1.24, fontWeight: 500, color: "#fff" }}>Commerce de gros<br />et quincaillerie</div></div>
    {["Comptoir et devis aux artisans", "Arrivages et achats fournisseurs", "Tarifs par client", "Stock de milliers de références"].map((n, i) => <div key={n} style={{ position: "absolute", left: 30, right: 30, top: 176 + i * 86, height: 74, borderRadius: 16, border: `1.5px solid ${C.filet}`, background: "#fdfbfd", display: "flex", alignItems: "center", gap: 18, padding: "0 24px", fontSize: 29, fontWeight: 460, opacity: [1, 1, 1, 0.4][i] }}><Coche taille={34} fait={i < 2} pale={i === 3} />{n}</div>)}
    <div style={{ position: "absolute", left: 30, right: 30, bottom: 28, height: 68, borderRadius: 16, border: `1.5px solid ${C.filet}`, display: "flex", alignItems: "center", padding: "0 24px", fontSize: 25, color: "#a29da6" }}>Omega y ajoute ce que votre métier demande.</div>
  </div><Fleche x={656} y={826} taille={84} r={-8} /></>);
/* 11 · d'après hercules 7,4 s : sans coupe, la caméra est sur la première carte ; le chiffre finit de monter. */
const Onze = () => (<><Papier /><Vue s={1.72} x={-1536} y={7}><Logiciel /></Vue></>);
/* 12 · d'après hercules 8,4 s : elle descend sur la suivante. */
const Douze = () => (<><Papier /><Vue s={1.72} x={-1536} y={-690}><Logiciel /></Vue></>);

/* 13 · d'après hercules 2,4 s (le mot dans sa pastille) et granola 2,0 s (le contenu du bloc roule) : le métier change, chaque mot roule dans sa case, de gauche à droite. */
const vague = (front: number) => (x: number, y: number) => { const t = (front - x - (y % 170) * 0.5) / 640; return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); };
const Treize = () => (<><Papier /><Vue s={0.94} x={(1920 - LW * 0.94) / 2} y={262}><Logiciel t={vague(1230)} /></Vue>
  <div style={{ position: "absolute", left: 0, right: 0, top: 86, height: 112, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, ...txt, fontSize: 76, fontWeight: 460, color: C.encre }}>Omega pour<span style={{ position: "relative", width: 740, height: 112, overflow: "hidden", borderRadius: 20 }}><Matiere zoom={1.7} dx={-120} grain={0.28} /><Roule t={0.85} h={112} flou={0.05} style={{ position: "absolute", left: 0, right: 0, top: 0, color: "#fff", fontWeight: 500 }} a={<span style={{ width: "100%", textAlign: "center" }}>le commerce de gros</span>} b={<span style={{ width: "100%", textAlign: "center" }}>les architectes</span>} /></span></div></>);
/* 14 · d'après hercules 6,6 s (le logiciel en plein cadre, la caméra avance) et acme 11,7 s (la case pêche et ses équerres) : le même écran, réglé pour les architectes. */
const Quatorze = () => (<><Papier /><Vue s={1.18} x={-338} y={-8}><Logiciel t={() => 1} /></Vue></>);

/* 15 · d'après zapier 17,3 s : la liste du début revient sur la matière et se barre ligne par ligne. */
const Quinze = () => { const L = [["Faire le devis du comptoir", 1], ["Appliquer les tarifs du client", 1], ["Pointer le conteneur", 1], ["Facturer la phase validée", 0.62], ["Rédiger le compte rendu", 0]] as [string, number][]; return (<><Matiere />
  {L.map(([t, k], i) => <div key={t} style={{ position: "absolute", left: 300, top: 122 + i * 170, height: 110, display: "flex", alignItems: "center", gap: 44, ...txt, letterSpacing: "-0.04em", fontSize: 94, fontWeight: 460, color: "#fff" }}><span style={{ width: 80, height: 80, borderRadius: 22, flex: "none", boxSizing: "border-box", display: "grid", placeItems: "center", background: k ? "#fff" : "transparent", border: k ? undefined : "3px solid rgba(255,255,255,.7)", boxShadow: k ? "0 12px 26px rgba(160,40,0,.22)" : undefined }}>{k ? <Check size={46} strokeWidth={3.2} color={C.orange} /> : null}</span><span style={{ position: "relative", opacity: k ? 0.86 : 1 }}>{t}<span style={{ position: "absolute", left: -8, top: "53%", height: 6, borderRadius: 6, background: "#fff", width: `calc(${k * 100}% + ${k ? 40 * k : 0}px)` }} /></span></div>)}</>); };

/* 16 · d'après acme 15,3 s : la case et ses équerres dans la grille ; la grille est posée sur la matière. */
const Seize = () => (<><Matiere zoom={1.22} dx={-60} dy={-30} /><Grille pas={160} x={0} y={-19} couleur="rgba(255,255,255,.26)" /><div style={{ ...txt, position: "absolute", left: 320, top: 461, width: 1280, height: 160, background: C.blanc, display: "grid", placeItems: "center", fontSize: 76, color: C.encre, boxShadow: "0 40px 90px rgba(150,30,0,.26)" }}>Omega, réglé pour votre métier.<Equerres /></div></>);
/* 17 · d'après acme 17,7 s : le symbole, géant, sur le crème ; la matière est restée dedans. */
const DixSept = () => (<><AbsoluteFill style={{ background: C.creme }} /><SymboleMatiere x={960} y={541} taille={880} zoom={1.02} /><div style={{ ...milieu, fontFamily: GEIST, fontWeight: 540, fontSize: 64, letterSpacing: "-0.045em", color: C.encre }}>Omega</div></>);

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix, Onze, Douze, Treize, Quatorze, Quinze, Seize, DixSept];
export const DUREE_CADRES5 = T * P.length;
export const Cadres5: React.FC = () => <AbsoluteFill><AvecCharte charte="ref4">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
