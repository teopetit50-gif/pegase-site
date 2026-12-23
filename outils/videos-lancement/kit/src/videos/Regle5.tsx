import { Banknote, Calculator, Check, FileText, Landmark, LucideIcon, Package, ReceiptText, Search, ShoppingCart, Stamp, Store, Tags, Truck, Warehouse } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { Cam, FlouCamera, fonce, freine, lance, recule } from "../kit/Elan";
import { MORCEAUX } from "../kit/morceaux";
import { AvecCharte, clamp, E, GEIST, melange, mix, MONO, p, useF } from "../kit/theme";
import { ARCHI, GROS, TACHES } from "./regle/metiers";
import { barres, C, Champ, CHOIX, Equerres, Fiche, Fleche, Grain, Grille, HL, Inter, Jour, K, LC, Matiere, milieu, Onde, Onglet, plein, Points, Rond, Roule, Symbole, SymboleMatiere, ToucheNoire, txt, Vue } from "./regle/pieces";

/**
 * FILM 5 · « RÉGLÉ SUR VOUS », 26,7 s. acme en est la colonne ; zapier donne la matière, le trop-plein et la liste ; hercules, la caméra qui descend d'une carte à son résultat.
 * Tout est en images absolues, base 30. Chaque plan et chaque passage portent leur modèle, à la seconde.
 * Cinq coupes dans l'élan, deux cachées dans la matière ; partout ailleurs, un élément du plan devient le plan suivant.
 */
const T = { deux: 42, trois: 80, quatre: 114, cinq: 158, six: 210, sept: 236, huit: 290, dix: 345, onze: 396, douze: 445, treize: 510, quatorze: 576, quinze: 630, seize: 690, dixsept: 722 };
export const DUREE_REGLE5 = 800;
/** L'arrivée après une coupe : `v`, le décalage de départ ; un grand coup de frein, puis une longue fin. Vitesse au départ : 0,3175 × v par image, à égaler avec 3,2 × chemin ÷ durée avant la coupe. */
const pose = (f: number, c: number) => (f <= c ? 1 : 0.7 * Math.exp(-(f - c) / 2.5) + 0.3 * Math.exp(-(f - c) / 8));
/** Un peu de flou au plus fort de la vitesse : il lie les instants superposés. */
const lie = (f: number, c: number, max = 6) => { const b = f < c ? lance(f, c, 7, max, 1.6) : freine(f, c, max, 2.4); return b < 0.4 ? 0 : b; };
const lin = (t: number) => t, interp = (v: number, a: number[], b: number[]) => interpolate(v, a, b, clamp);

/** Les mots un par un, à leur place finale : du gris vers leur couleur, d'un tiers de lettre plus bas, flous puis nets. Un mot dont l'image est passée est déjà là. */
const Mots: React.FC<{ m: string; de: number | number[]; ec?: number; taille: number; gris?: string; couleur?: string; d?: number; ls?: number; style?: React.CSSProperties }> = ({ m, de, ec = 3.5, taille, gris, couleur = C.encre, d = 12, ls = -0.034, style }) => {
  const f = useF(); return <span style={{ fontSize: taille, letterSpacing: `${ls}em`, whiteSpace: "pre", color: couleur, ...style }}>{m.split(" ").map((w, i) => { const s = Array.isArray(de) ? de[i] : de + i * ec, a = p(f, s, d), c = p(f, s + 2, d - 2, E.doux);
    return <React.Fragment key={i}>{i ? " " : ""}<span style={{ display: "inline-block", opacity: Math.min(1, a * 1.7), transform: a < 1 ? `translateY(${(1 - a) * 0.34 * taille}px)` : undefined, filter: a < 0.985 ? `blur(${(1 - a) * taille * 0.09}px)` : undefined, color: gris ? melange(gris, couleur, c) : undefined }}>{w}</span></React.Fragment>; })}</span>;
};
const Centre: React.FC<{ y?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ y = 540, style, children }) => <div style={{ ...milieu, top: y - 540, bottom: 540 - y, ...txt, ...style }}>{children}</div>;

/* ———— 1 · zapier 0,5 s. La roue des tâches tourne, une seule est nette ; elle s'emballe, tout monte. ———— */
const D7 = [-3, -2, -1, 0, 1, 2, 3, 4];
const Un = () => {
  const f = useF(), pos = -0.62 * freine(f, 0, 1, 4) + p(f, 9, 9, E.recul) + p(f, 20, 9, E.recul) + lance(f, T.deux, 13, 2.4, 2.2), y = -lance(f, T.deux, 12, 700), z = 1.04 + lance(f, T.deux, 12, 0.42);
  const touche = (k: number) => 90 * k * freine(f, 0, 1, 8) - 0.35 * k * f + y * k * 0.9;
  return (<><Matiere nuit zoom={z} dy={0.26 * y} dx={-0.3 * f} />
    <div style={{ position: "absolute", left: 102, top: 66 + y * 0.8, display: "flex", alignItems: "center", gap: 34, ...txt, color: C.blanc }}><span style={{ fontSize: 72, fontWeight: 520 }}>7 h 30</span><span style={{ height: 62, borderRadius: 32, background: "rgba(255,255,255,.12)", padding: "0 28px", display: "flex", alignItems: "center", gap: 16, fontSize: 32, letterSpacing: "-0.02em" }}><span style={{ width: 11, height: 11, borderRadius: 11, background: C.orange }} />Au comptoir</span></div>
    <Cam v={{ y, flou: lie(f, T.deux) }}>{TACHES.map(([I, t], i) => { const d = i - pos, g = (v: number[]) => interp(d, D7, v), k = Math.max(0, 1 - Math.abs(d) * 1.6), b = g([7, 4, 1, 0, 1.6, 4, 7, 10]), o = g([0, 0.2, 0.6, 1, 0.56, 0.3, 0.15, 0]); if (o < 0.01) return null;
      return <div key={t} style={{ position: "absolute", left: 70, top: g([172, 286, 402, 520, 642, 768, 896, 1030]), width: 1500, display: "flex", alignItems: "center", gap: 24, ...txt, letterSpacing: "-0.045em", fontWeight: 480 + 80 * k, fontSize: 84, color: C.blanc, opacity: o, filter: b > 0.3 ? `blur(${b}px)` : undefined, transform: `rotate(${g([-0.6, -0.3, 0, 0.3, 1, 1.8, 2.6, 3.4])}deg) scale(${1 + 0.07 * k})`, transformOrigin: "0 50%" }}><I size={50} strokeWidth={2} color={melange("#fcf9fd", C.orange, k)} />{t}</div>; })}</Cam>
    <ToucheNoire x={1500} y={250 + touche(1)} taille={118} r={3 - 0.06 * f} icone={Calculator} /><ToucheNoire x={1640} y={214 + touche(1.2)} taille={118} r={-6 + 0.05 * f} icone={FileText} flou={1} /><ToucheNoire x={1350} y={800 + touche(2)} taille={150} r={-3 + 0.05 * f} icone={Stamp} flou={4} /><ToucheNoire x={1522} y={792 + touche(1.7)} taille={150} r={2 - 0.05 * f} icone={Search} flou={3} />
  </>);
};

/* ———— 2 · zapier 2,9 s. Le trop-plein monte du bas, dans l'élan de la roue ; trois fenêtres nettes, le reste flou. Puis tout fonce vers la caméra (Evey 1,20). ———— */
const petit: React.CSSProperties = { fontSize: 23, fontWeight: 520 };
const FENETRES: [number, React.ReactNode][] = [
  [0.6, <Onglet key="a" x={1064} y={196} w={206} h={44} flou={6} ton="clair" o={0.8} />], [0.6, <Onglet key="b" x={1500} y={1000} w={236} h={48} flou={8} ton="clair" o={0.8} />],
  [0.7, <Onglet key="c" x={36} y={640} w={396} t="Tarifs par client" i={Tags} r={1} ton="clair" flou={6} o={0.85} />], [0.7, <Onglet key="d" x={620} y={940} w={400} t="Pièces à fournir" i={Stamp} r={2} flou={6} o={0.9} />],
  [0.65, <Fiche key="e" x={-60} y={96} w={590} h={250} r={2} flou={9} o={0.8}><div style={{ padding: "26px 34px", color: C.gris, fontSize: 24, borderBottom: `1.5px solid ${C.filet}` }}>Stock du dépôt</div>{["Ciment 35 kg", "Tôle ondulée 3 m"].map((a) => <div key={a} style={{ ...petit, padding: "24px 34px 0" }}>{a}</div>)}</Fiche>],
  [0.65, <Fiche key="f" x={1400} y={76} w={560} h={130} r={-2} flou={8} o={0.8}><div style={{ ...petit, lineHeight: 1.45, padding: "28px 34px" }}>Carrelages Marie<br />Remise inhabituelle</div></Fiche>],
  [0.8, <ToucheNoire key="g" x={300} y={472} taille={112} icone={Calculator} flou={5} o={0.8} r={-3} />], [0.8, <ToucheNoire key="h" x={1440} y={664} taille={140} r={-9} icone={ShoppingCart} flou={5} />],
  [0.8, <Onglet key="j" x={1500} y={388} w={352} t="Conteneur reçu" i={Truck} r={3} ton="clair" flou={6} o={0.9} />],
];
const NETTES: [number, React.ReactNode][] = [
  [0.72, <Onglet key="i" x={650} y={84} w={452} h={90} corps={32} t="Devis · 42 réf." i={ReceiptText} r={-4} />], [1.05, <Onglet key="k" x={120} y={800} w={486} h={90} corps={32} t="Stock à vérifier" i={Warehouse} r={-3} ton="rouge" />],
  [1.1, <Fiche key="l" x={1250} y={820} w={600} h={164} r={1}><div style={{ ...petit, fontSize: 32, lineHeight: 1.4, padding: "36px 42px" }}>Visite du 12 décembre<br /><span style={{ color: C.gris, fontWeight: 400 }}>8 réserves, 3 photos</span></div></Fiche>],
];
const PRES: [number, React.ReactNode][] = [[1.7, <Onglet key="m" x={-150} y={960} w={620} h={132} r={-6} flou={20} ton="vif" />], [1.6, <Onglet key="n" x={1680} y={560} w={520} h={120} r={5} flou={18} ton="clair" />], [0.7, <Onglet key="o" x={980} y={-76} w={430} h={110} r={3} flou={16} ton="rouge" />]];
const Deux = () => {
  const f = useF(), e = pose(f, T.deux), z = fonce(f, T.trois, 14, 1.52) * (1 + 0.0006 * (f - T.deux));
  const couche = ([k, n]: [number, React.ReactNode], i: number) => <Cam key={i} v={{ z: z ** (0.6 + 1.5 * k), y: 590 * k * e - 0.42 * k * (f - T.deux), flou: lie(f, T.deux) + lie(f, T.trois, 5) }}>{n}</Cam>;
  return (<><Matiere nuit force={0.72} dy={200 * e} zoom={1.04 * z} />{FENETRES.map(couche)}{NETTES.map(couche)}{PRES.map(couche)}
    <Cam v={{ z }}><Centre style={{ fontWeight: 540, letterSpacing: "-0.05em", textShadow: "0 0 60px rgba(0,0,0,.7)" }}><Mots m="Votre métier" de={T.deux + 2} ec={3} taille={150} ls={-0.05} couleur={C.blanc} /></Centre></Cam></>);
};

/* ———— 3 à 5 · acme 1,8 à 5,4 s. « Votre » reste, « logiciel » prend la place de « métier ». Les quatre morceaux arrivent, deviennent le symbole ; il efface la phrase et tire la suivante. Puis un carré blanc s'ouvre derrière lui et la caméra recule : il n'était qu'une case (Bienvenue 11,40). ———— */
const CENTRES = [[299, 168], [145, 207], [352, 296], [152, 378]];
/** Un morceau du symbole, avec sa part de matière : posés ensemble, les quatre refont l'image du symbole. `ox, oy` : ce qu'il montre de la matière quand il est seul. */
const Morceau: React.FC<{ i: number; x: number; y: number; k: number; r: number; ox?: number; oy?: number; o?: number }> = ({ i, x, y, k, r, ox = 0, oy = 0, o = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 512, height: 512, clipPath: `path("${MORCEAUX[i]}")`, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${k}) translate(${-CENTRES[i][0]}px,${-CENTRES[i][1]}px)`, opacity: o }}><Img src={staticFile("decor/matiere.webp")} style={{ position: "absolute", left: 329 - 1200 + ox, top: 252 - 675 + oy, width: 2400, height: 1350 }} /></div>
);
const X5 = [276, 650, 858, 1067, 1276, 1646], H5 = 398, YA = 541 - H5 / 2, YB = 541 + H5 / 2, Y5 = [YA - 348, YA - 174, YB, YB + 180];
const NOMS = [["Comptabilité", "Ventes", "Achats", "Stock", "Boîte de réception"], ["Tableau de bord", "Clients", "Banque", "Paiements", "Encaissements"], ["Interventions", "Chantiers", "Trésorerie", "Documents", "Immobilisations"], ["Reprise des données", "", "Assistant", "Planning", "Journal d’activité"]];
const GrilleModules = () => {
  const f = useF(), etoile = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x} ${y - 17} Q${x} ${y} ${x + 17} ${y} Q${x} ${y} ${x} ${y + 17} Q${x} ${y} ${x - 17} ${y} Q${x} ${y} ${x} ${y - 17}Z`} fill="#8f8c93" stroke="#8f8c93" strokeWidth={2} />;
  const g = p(f, T.cinq + 11, 13, E.arrivee), d = p(f, T.cinq + 14, 13, E.arrivee), m1 = "linear-gradient(270deg,transparent,#000 60px)", m2 = "linear-gradient(90deg,transparent,#000 60px)", mot: React.CSSProperties = { position: "absolute", top: 0, height: H5, overflow: "hidden", ...txt, fontSize: 76, color: C.encre, display: "flex", alignItems: "center" };
  return (<><AbsoluteFill style={{ background: C.blanc }} />
    <div style={{ position: "absolute", left: 276, width: 1370, top: -600, height: YA + 600, background: C.cellule }} /><div style={{ position: "absolute", left: 276, width: 1370, top: YB, height: 1000, background: C.cellule }} />
    <div style={{ position: "absolute", left: -600, width: 876, top: YA, height: H5, background: C.cellule }} /><div style={{ position: "absolute", left: 1646, width: 900, top: YA, height: H5, background: C.cellule }} />
    <svg width={1920} height={1080} style={{ ...plein, overflow: "visible" }} stroke="#c5c2c8" strokeWidth={1.8} fill="none"><path d={X5.map((x) => `M${x} -400V${YA}M${x} ${YB}V1500`).join("") + `M276 ${YA}V${YB}M1646 ${YA}V${YB}M-600 ${YA}H2520M-600 ${YB}H2520M276 ${YA - 174}H1646M276 ${YA - 348}H1646M276 ${YB + 180}H1646M276 ${YB + 360}H1646M-600 541H276M1646 541H2520M114 ${YA}V${YB}M1811 ${YA}V${YB}`} />{etoile(276, YA)}{etoile(1646, YA)}{etoile(276, YB)}{etoile(1646, YB)}</svg>
    {NOMS.map((l, j) => l.map((n, i) => { const a = p(f, T.cinq + 13 + Math.abs(i - 2) * 1.6 + (j === 0 || j === 3 ? 3 : 0), 10); return n ? <span key={n} style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: X5[i] + 24, top: Y5[j] + 24 + (1 - a) * 14, fontSize: 32, color: "#a5a1a9", opacity: a }}>{n}</span> : null; }))}
    <div style={{ position: "absolute", left: 276, width: 1370, top: YA, height: H5 }}><div style={{ ...mot, right: 1370 - 620, width: 480, paddingRight: 54, justifyContent: "flex-end", opacity: Math.min(1, g * 2), WebkitMaskImage: m1, maskImage: m1 }}><span style={{ transform: `translateX(${(1 - g) * 400}px)` }}>Votre métier</span></div><div style={{ ...mot, left: 749, paddingLeft: 54, width: 500, opacity: Math.min(1, d * 2), WebkitMaskImage: m2, maskImage: m2 }}><span style={{ transform: `translateX(${-(1 - d) * 420}px)` }}>Votre logiciel</span></div></div>
  </>);
};
const TroisACinq = () => {
  const f = useF(), S = recule(f, T.trois, 0.62, 5), q = p(f, T.quatre, 17, E.recul), w = p(f, T.cinq, 15, E.milieu), c = p(f, T.cinq + 2, 19, E.recul), z = Math.exp(mix(Math.log(3.2), 0, c)), sort = fonce(f, T.six, 12, 0.75);
  const glisse = p(f, 85, 16, E.recul), xs = mix(mix(1224, 640, q), 960, p(f, T.cinq + 2, 14, E.recul)), ts = mix(124, 112, c), txt2 = p(f, T.quatre + 9, 17, E.arrivee), cote = mix(80, 2100, w), trait = p(f, T.cinq + 5, 8, E.doux);
  const P: [number, number, number, number, number][] = [[1, 1024, 541, 330, 40], [0, 1154, 462, 300, -120], [2, 1296, 546, -200, 160], [3, 1420, 541, -520, -60]];
  return (<>
    {f < T.cinq + 15 ? <><Matiere nuit zoom={mix(1.25, 1.7, q) - 0.2 * freine(f, T.trois, 1, 5)} dx={mix(0, -90, q) - 0.4 * (f - T.trois)} dy={mix(60, -60, q)} />
      {([[-160, 150, 520, 110, -8, 26, "rouge"], [1500, -20, 420, 96, 6, 22, "vif"], [210, 930, 380, 90, 5, 24, "clair"]] as const).map(([x, y, l, h, r, b, t]) => { const u = 1.5 - 0.8 * freine(f, T.trois, 1, 9) + 0.012 * (f - T.trois) + 1.2 * q; return u < 4 ? <Cam key={x} v={{ z: u * 0.78, o: 0.62 * (1 - q) }}><Onglet x={x} y={y} w={l} h={h} r={r} flou={b} ton={t} /></Cam> : null; })}
      {([[mix(960, 212, q), 46, "Gestion"], [mix(960, 1730, q), 998, "par Omega"]] as const).map(([x, y, t]) => <span key={t} style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", fontFamily: MONO, fontSize: 23, letterSpacing: "-0.03em", color: "#d9d6db", opacity: p(f, T.trois + 2, 8, lin) }}>{t}</span>)}
      {q > 0 ? <><div style={{ position: "absolute", left: xs - 900, top: -159, width: 1800, height: 1400, background: "radial-gradient(closest-side,rgba(253,93,0,.42),rgba(226,64,0,.24) 22%,rgba(150,34,0,.11) 48%,rgba(60,12,0,.04) 74%,transparent)", opacity: q }} /><Grain force={0.16 * q} /></> : null}
      {q < 1 ? <Cam v={{ z: S }}><div style={{ ...plein, clipPath: q > 0 ? `inset(0 ${1920 - (xs - 30)}px 0 0)` : undefined }}><Centre style={{ transform: `translateX(${-262 * glisse - 150 * q}px)`, opacity: 1 - q ** 2 }}><Mots m="Votre logiciel" de={[T.trois - 20, T.trois + 2]} taille={76} couleur={C.blanc} /></Centre></div></Cam> : null}
      {txt2 > 0 ? <div style={{ position: "absolute", left: xs + 64, top: 440, width: 1000, height: 200, overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 30px)", maskImage: "linear-gradient(90deg,transparent,#000 30px)" }}><div style={{ ...txt, position: "absolute", left: 24, top: 101, fontSize: 88, color: C.blanc, transform: `translate(${-(1 - txt2) * 660}px,-54%)` }}>se règle sur vous.</div></div> : null}</> : null}
    {w > 0 ? <AbsoluteFill style={{ clipPath: w < 1 ? `inset(${Math.max(-400, 541 - cote)}px ${Math.max(-400, 1920 - xs - cote)}px ${Math.max(-400, 539 - cote)}px ${Math.max(-400, xs - cote)}px)` : undefined, background: C.blanc }}><Cam v={{ z: z * sort, oy: 541 }}><GrilleModules /></Cam></AbsoluteFill> : null}
    {trait < 1 ? P.map(([i, x, y, ox, oy], j) => { const d = T.trois + 6 + j * 3; if (f < d) return null; const a = freine(f, d, 1, 5), u = p(f, T.quatre + (j ? 0.6 * j : 0), 16, E.recul), k = ts / 456;
      return <Morceau key={i} i={i} x={mix(x + 760 * a, xs + (CENTRES[i][0] - 256) * k, u)} y={mix(y + (j % 2 ? -120 : 90) * a + Math.sin((f + j * 14) / 13) * 5, 541 + (CENTRES[i][1] - 256) * k, u)} k={mix(0.4, k, u)} r={(1 - u) * ((j % 2 ? -150 : 120) * a + Math.sin((f + j * 9) / 17) * 4)} ox={ox * (1 - u)} oy={oy * (1 - u)} o={1 - trait} />; }) : null}
    {trait > 0 ? <Cam v={{ z: sort, oy: 541 }}><Symbole taille={ts} couleur={C.encre} trait={3.2} style={{ position: "absolute", left: xs - ts / 2, top: 541 - ts / 2, opacity: trait }} /></Cam> : null}
  </>);
};

/* ———— 5 → 6 · la case « Comptoir » devient la pastille « Comptoir », par-dessus la coupe. ———— */
const tourne = (f: number) => 0.09 * (f - T.six);
const surCercle = (a: number, r: number) => [960 + r * Math.cos((a * Math.PI) / 180), 541 + r * Math.sin((a * Math.PI) / 180)];
const Comptoir = () => {
  const f = useF(), nait = p(f, 184, 9, E.arrivee), q = p(f, T.six - 11, 18, E.recul), s = fonce(Math.min(f, T.six), T.six, 12, 0.75), [cx, cy] = surCercle(117 + tourne(f), 440); if (nait <= 0) return null;
  const x = mix(960 + (650 - 960) * s, cx - 134, q), y = mix(541 + (YB + 180 - 541) * s, cy - 47, q), w = mix(208 * s, 268, q), h = mix(180 * s, 94, q), e = mix(s, 1, q);
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 47 * q, overflow: "hidden", clipPath: nait < 1 ? `inset(${(1 - nait) * 100}% 0 0 0)` : undefined, boxShadow: `0 22px 44px rgba(240,80,10,${0.28 * q})` }}><div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 200 }}><Matiere zoom={2.4} dx={-110} dy={-30} grain={0.26} /></div>
    <Store size={36} strokeWidth={1.8} color="#fff" style={{ position: "absolute", left: 32, top: 29, opacity: p(q, 0.55, 0.4, lin) }} /><span style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: mix(24 * e, 88, q), top: mix(24 * e, 28, q), fontSize: 34, transform: `scale(${mix(0.941, 1, q) * e})`, transformOrigin: "0 0", fontWeight: 500, color: "#fff" }}>Comptoir</span></div>;
};

/* ———— 6 · acme 7,5 s. Les cercles arrivent trop grands et freinent ; les pastilles naissent en tournant. ———— */
const Pilule: React.FC<{ a: number; r: number; n: string; icone: LucideIcon; de: number; metier?: boolean; k?: number; flou?: number }> = ({ a, r, n, icone: I, de, metier, k = 1, flou }) => {
  const f = useF(), t = p(f, de, 13), [x, y] = surCercle(a - 15 * (1 - t) + tourne(f), r); if (t <= 0) return null;
  return <div style={{ ...txt, letterSpacing: "-0.03em", position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k * mix(0.66, 1, t)})`, opacity: Math.min(1, t * 1.6), filter: flou ? `blur(${flou}px)` : undefined, height: 94, borderRadius: 47, boxSizing: "border-box", border: metier ? undefined : "2px solid #dedbe0", overflow: "hidden", background: C.blanc, boxShadow: metier ? "0 22px 44px rgba(240,80,10,.28)" : "0 16px 34px rgba(40,20,30,.07)", display: "flex", alignItems: "center", gap: 18, padding: "0 38px 0 32px", fontSize: 34, fontWeight: metier ? 500 : 400, color: metier ? "#fff" : "#a5a1a9" }}>
    {metier ? <Matiere zoom={2.6} dx={-60 - a / 4} grain={0.26} /> : null}<I size={36} strokeWidth={1.8} style={{ position: "relative" }} /><span style={{ position: "relative" }}>{n}</span></div>;
};
const Six = () => { const f = useF(), s = recule(f, T.six, 1.47, 5) * (1 - 0.0005 * (f - T.six)), d = T.six; return (<><AbsoluteFill style={{ background: C.blanc }} />
  <Cam v={{ z: s, oy: 541 }}><div style={{ position: "absolute", left: 960 - 850, top: 541 - 850, width: 1700, height: 1700, borderRadius: 900, background: "radial-gradient(closest-side,rgba(253,140,80,.34),rgba(251,180,142,.20) 34%,rgba(253,238,228,.5) 62%,transparent)" }} />
    <svg width={1920} height={1080} style={{ ...plein, overflow: "visible" }} fill="none" strokeWidth={2}>{[211, 368, 527, 688, 850, 1012].map((r, i) => <circle key={r} cx={960} cy={541} r={r} stroke={["#f3d9cc", "#ecd3c8", "#e2cdc5", "#d6c8c4", "#cbc3c4", "#c0bcc0"][i]} />)}</svg>
    <Centre y={541}><Mots m="Omega, plus votre métier." de={[d - 12, d - 1, d + 2, d + 5]} taille={76} gris="#a89d9f" /></Centre></Cam>
  <Cam v={{ z: s ** 0.7, oy: 541 }}><Pilule de={d + 2} a={-97} r={440} n="Ventes" icone={ReceiptText} /><Pilule de={d + 5} a={-41} r={450} n="Tarifs par client" icone={Tags} metier /><Pilule de={d + 8} a={12} r={560} n="Banque" icone={Landmark} /><Pilule de={d + 10} a={60} r={440} n="Achats" icone={ShoppingCart} /><Pilule de={d + 6} a={165} r={600} n="Stock" icone={Package} /><Pilule de={d + 9} a={214} r={500} n="Arrivages" icone={Truck} metier /></Cam>
  <Cam v={{ z: s ** 1.6, oy: 541 }}><Pilule de={d - 20} a={-24} r={870} n="Trésorerie" icone={Banknote} k={0.86} flou={1.6} /><Pilule de={d - 20} a={31} r={960} n="Documents" icone={FileText} k={1.5} flou={11} /><Pilule de={d - 20} a={-152} r={920} n="Comptabilité" icone={Calculator} k={1.5} flou={10} /><Pilule de={d - 20} a={147} r={930} n="Permis" icone={Stamp} metier k={1.1} flou={4} /></Cam></>); };

/* ———— 7 · acme 9,0 s, sur la vague d'Evey 2,85 : la nuit monte, bordée de lumière, et passe derrière les mots. Puis la lumière gonfle jusqu'à tout remplir (Bienvenue 2,73). ———— */
const matiereZ = (f: number) => (f < T.huit ? 1.02 * fonce(f, T.huit, 13, 1.14) : 1.163 * (1.13 - 0.13 * freine(f, T.huit, 1, 5)) * (1 + 0.24 * p(f, 311, 25, E.recul)));
const Sept = () => {
  const f = useF(), v = mix(1725, 0, p(f, T.sept, 16, E.milieu)), z = fonce(f, T.huit, 14, 2.3), b = lance(f, T.huit, 9, 22, 1.8), r = 620 * p(f, T.huit - 15, 8, E.doux) + 2300 * lance(f, T.huit, 12, 1, 2.1), l: React.CSSProperties = { position: "absolute", left: 196, fontFamily: MONO, fontWeight: 440, lineHeight: 1, letterSpacing: "-0.065em" };
  return (<><div style={{ position: "absolute", left: 0, top: v - 640, width: 1920, height: 642, background: "radial-gradient(2300px 640px at 50% 100%,#000 44%,#3c0a00 56%,#b93000 69%,#fd5d00 79%,#fd9a5e 87%,rgba(253,214,190,.6) 94%,transparent)" }} />
    <div style={{ position: "absolute", left: 0, top: v, width: 1920, height: 1080, overflow: "hidden", background: "#000" }}><div style={{ position: "absolute", left: 0, top: -v, width: 1920, height: 1080 }}><div style={{ ...plein, WebkitMaskImage: v > 1 ? `linear-gradient(transparent ${v + 30}px,#000 ${v + 620}px)` : undefined, maskImage: v > 1 ? `linear-gradient(transparent ${v + 30}px,#000 ${v + 620}px)` : undefined, opacity: p(f, T.sept + 6, 13, E.doux) }}><Matiere nuit zoom={1.5 * z} dx={-330 - 420 * Math.log(z)} dy={-215 - 260 * Math.log(z) + 90 * freine(f, T.sept + 8, 1, 9)} /></div></div></div>
    <Cam v={{ z, ox: 1480, oy: 800, flou: b }}><div style={{ ...l, top: 150 }}><Mots m="Un seul" de={T.sept + 9} ec={2.5} taille={344} ls={-0.065} couleur={C.blanc} d={11} /></div><div style={{ ...l, top: 520 }}><Mots m="logiciel" de={T.sept + 14} taille={344} ls={-0.065} couleur={C.blanc} d={11} /></div></Cam>
    {r > 4 ? <AbsoluteFill style={{ WebkitMaskImage: `radial-gradient(circle at 1500px 830px,#000 ${r * 0.12}px,transparent ${r}px)`, opacity: p(f, T.huit - 15, 9, E.doux), maskImage: `radial-gradient(circle at 1500px 830px,#000 ${r * 0.12}px,transparent ${r}px)` }}><Matiere zoom={matiereZ(f)} /></AbsoluteFill> : null}</>);
};

/* ———— 8 et 9 · zapier 5,8 puis 7,9 s, d'un seul mouvement. Le métier s'écrit, la caméra avance sur le bouton, la flèche clique. ———— */
const S9 = 2.61, X9 = -1333, Y9 = -724;
const Huit = () => {
  const f = useF(), u = p(f, 311, 25, E.recul), s = Math.exp(mix(Math.log(1.3), Math.log(S9), u)), a = recule(f, T.huit, 0.62, 5) * (1 + 0.0006 * Math.min(f - T.huit, 40) * (1 - u)), n = Math.floor(interp(f, [T.huit + 7, T.huit + 37], [0, GROS.nom.length + 0.99])), cx = mix(742, 878.5, u), cy = mix(512, 484, u), b = 12 * freine(f, T.huit, 1, 3);
  return (<><Matiere zoom={matiereZ(f)} dx={-120 * u} dy={40 * u} /><Cam v={{ z: a, flou: b }}><Champ s={s} x={960 - cx * s} y={540 - cy * s} titre={<Mots m="Choisissez votre métier." de={T.huit - 3} ec={2.5} taille={62} ls={-0.04} couleur="#fff" />} saisie={GROS.nom.slice(0, n)} curseur={n < GROS.nom.length || f % 16 < 9} bouton={p(f, 331, 8)} flou={u} choix={CHOIX.map((_, i) => p(f, T.huit + 7 + i * 2.5, 11))} /></Cam></>);
};

/* ———— 10 à 12 · les cartes. 9 → 10 : le bouton devient l'écran, le champ devient la ligne choisie, les mêmes mots (Bienvenue 11,40). ———— */
const X0 = (1920 - LC) / 2, HT = HL * 1.12, ombre = "0 0 0 1.5px rgba(80,30,10,.07), 0 6px 16px rgba(120,50,20,.05), 0 70px 120px -30px rgba(170,60,10,.24)";
const carteTxt: React.CSSProperties = { ...txt, letterSpacing: "-0.034em", fontSize: 14 * K, color: C.encre };
const Rangee: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ display: "flex", alignItems: "center", gap: 12 * K }}>{children}</span>;
type Reg = { a: React.ReactNode; b: React.ReactNode; t: number; ton: string; graisse?: number; inter?: number; nait?: number; pale?: boolean };
/** La carte : la case de matière en tête, des lignes dessous. `ouvre` : hauteur des lignes, en nombre de lignes. */
const CarteVive: React.FC<{ y: number; ht: number; ouvre: number; tete: React.ReactNode; lignes: Reg[]; caseO?: number }> = ({ y, ht, ouvre, tete, lignes, caseO = 1 }) => (<div style={{ position: "absolute", left: X0, top: y, width: LC, ...carteTxt }}>
  <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: ht + ouvre * HL, borderRadius: 12 * K, background: "#fff", boxShadow: ombre, overflow: "hidden" }}><div style={{ position: "absolute", left: 16 * K, right: 16 * K, top: ht + Math.min(0, (ouvre - Math.ceil(ouvre)) * HL * 0.4) }}>
    {lignes.map((r, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * HL, height: HL, boxSizing: "border-box", borderTop: i ? `2px solid ${C.cellule}` : undefined, display: "flex", alignItems: "center", color: r.ton, fontWeight: r.graisse ?? 420 }}><Roule t={r.t} h={HL - 4} flou={0.05} style={{ flex: 1 }} a={r.a} b={r.b} />{r.nait ? <span style={{ display: "flex", opacity: Math.min(1, r.nait * 1.5), transform: `scale(${mix(0.6, 1, r.nait)})` }}><Inter t={r.inter ?? 0} pale={r.pale} /></span> : null}</div>)}</div></div>
  <div style={{ position: "absolute", left: -46, top: 0, width: LC + 92, height: ht, borderRadius: 26, boxShadow: "0 34px 60px -14px rgba(214,62,0,.42)", opacity: caseO }}><div style={{ ...plein, borderRadius: 26, overflow: "hidden" }}><Matiere zoom={1.9} dx={-150} dy={-20} grain={0.3} /><div style={{ ...plein, padding: `0 ${16 * K + 46}px`, color: "#fff", fontWeight: 520, display: "flex", alignItems: "center" }}>{tete}</div></div></div>
</div>);
const GRIS = "#8b8790", CLAIR = "#b9b5be";
const pourGros = <Rangee><Symbole taille={20 * K} couleur="#fff" style={{ margin: `0 ${-2 * K}px` }} /><span>Omega pour {GROS.pour}</span></Rangee>;
const Reglages: React.FC<{ y: number; titre?: number; t?: number[]; etats: number[] }> = ({ y, titre = 0, t = [0, 0, 0], etats }) => <CarteVive y={y} ht={HT} ouvre={3} tete={<><Symbole taille={20 * K} couleur="#fff" style={{ margin: `0 ${10 * K}px 0 ${-2 * K}px` }} />Omega pour&nbsp;<Roule t={titre} h={HL} flou={0.05} style={{ flex: 1 }} a={GROS.pour} b={ARCHI.pour} /></>}
  lignes={etats.map((e, i) => ({ a: GROS.reglages[i], b: ARCHI.reglages[i], t: t[i], ton: i === 1 ? C.encre : e > 0.5 ? GRIS : CLAIR, graisse: i === 1 ? 500 : 420, inter: e, nait: 1, pale: i !== 1 }))} />;
const Resultat: React.FC<{ titre: React.ReactNode; note: React.ReactNode; children: React.ReactNode }> = ({ titre, note, children }) => <div style={{ position: "absolute", left: X0, top: 920, width: LC, borderRadius: 12 * K, background: "#fff", boxShadow: ombre, ...carteTxt }}><div style={{ padding: `${20 * K}px ${20 * K}px ${21 * K}px` }}><div style={{ display: "flex", alignItems: "baseline", fontSize: 18 * K, fontWeight: 540, letterSpacing: "-0.045em", marginBottom: 17 * K }}>{titre}<span style={{ marginLeft: "auto", color: "#a5a1a9", fontSize: 14 * K, fontWeight: 400, letterSpacing: "-0.03em" }}>{note}</span></div>{children}</div></div>;

const PAS = (LC - 40 * K) / 26;
/** 312 lignes, 312 points : le nombre écrit est toujours celui des points allumés. */
const Pointage: React.FC<{ n: number }> = ({ n }) => { const r = Math.floor(n / 26), c = (n % 26) * PAS, y = r * PAS; return <div style={{ position: "relative", width: 26 * PAS, height: 12 * PAS }}><div style={{ ...plein, backgroundImage: "radial-gradient(circle at 50% 50%, #ece8ee 12px, transparent 13px)", backgroundSize: `${PAS}px ${PAS}px` }} /><div style={{ ...plein, clipPath: n >= 312 ? undefined : `polygon(0 0,100% 0,100% ${y}px,${c}px ${y}px,${c}px ${y + PAS}px,0 ${y + PAS}px)` }}><Points cols={26} rangs={12} pas={PAS} r={12} /></div></div>; };
/** La carte naît pleine de matière ; elle s'en vide de gauche à droite et découvre son contenu (hercules 7,4 s, Commas 5,2 s). */
const Eclat: React.FC<{ de: number }> = ({ de }) => { const f = useF(), t = p(f, de, 16, E.doux), a = t * 142, m = `linear-gradient(98deg,transparent ${a - 38}%,#000 ${a}%)`; return t >= 1 ? null : <div style={{ ...plein, borderRadius: 12 * K, overflow: "hidden", WebkitMaskImage: m, maskImage: m }}><Matiere zoom={1.25} dx={-60} grain={0.3} /></div>; };
const DixADouze = () => {
  const f = useF(), o = p(f, T.dix, 14, E.recul), h = p(f, T.dix, 18, E.recul), m = p(f, T.onze, 14, E.recul), d = p(f, T.douze, 19, E.recul), roule = (i: number) => p(f, T.onze + 2 + i * 3, 12, E.recul), i0 = p(f, 412, 7, E.doux), i1 = p(f, 420, 7, E.doux);
  const s0 = 1.06 + 0.0002 * Math.max(0, Math.min(f, T.douze) - T.dix - 18), s = mix(s0, 1.04, d), x = 960 * (1 - s), y = mix(540 * (1 - s0), -790, d), sort = lance(f, T.treize, 11, 1), n = Math.round(312 * p(f, 461, 24, E.doux));
  const bx = 1086 * S9 + X9, by = 482 * S9 + Y9, R = mix(80, 2050, o), Rm = mix(60, 2300, p(f, T.dix - 1, 11, E.recul));
  const flouD = 2 + 260 * o * (1 - o), disque5 = `radial-gradient(circle at ${bx}px ${by}px,#000 ${Math.max(0, R - flouD)}px,transparent ${R + flouD * 0.2}px)`;
  /* le champ, dans sa place d'écran, vers la ligne choisie, dans la sienne */
  const L = [mix(342 * S9 + X9, (X0 - 46) * s0 + 960 * (1 - s0), h), mix(421 * S9 + Y9, ((1080 - 3 * HL) / 2) * s0 + 540 * (1 - s0), h), mix(800 * S9, (LC + 92) * s0, h), mix(122 * S9, HL * s0, h)], taille = mix(34 * S9, 14 * K * s0, h), ic = mix(51 * S9, 130 * s0, h), tx = mix(94 * S9, 200 * s0, h);
  const flouB = 40 + 0.35 * Rm, masqueB = `radial-gradient(circle at ${bx - L[0]}px ${by - L[1]}px,#000 ${Math.max(0, Rm - flouB)}px,transparent ${Rm}px)`;
  const ligne = (B: boolean) => <div style={{ ...plein, borderRadius: mix(24 * S9, 26 * s0, h), overflow: "hidden", background: B ? undefined : "linear-gradient(96deg,#fff8f1,#ffe9dc 55%,#fff1ea)", ...(B && Rm < 2290 ? { WebkitMaskImage: masqueB, maskImage: masqueB } : {}) }}>{B ? <Matiere zoom={1.9} dx={-150 * s0} dy={-20 * s0} grain={0.3} /> : null}
    <span style={{ position: "absolute", left: ic, top: "50%", transform: "translate(-50%,-50%)", display: "flex" }}>{B ? <span style={{ transform: `scale(${mix(1.5, s0, h)})` }}><Rond choisi /></span> : <Symbole taille={42 * S9 * mix(1, 0.6, h)} couleur={C.orange} />}</span><span style={{ ...txt, position: "absolute", left: tx, top: "50%", fontSize: taille, fontWeight: mix(380, 520, h), letterSpacing: `${mix(-0.03, -0.034, h)}em`, transform: "translateY(-50%)", color: B ? "#fff" : C.encre }}>{GROS.nom}</span></div>;
  const lignes: Reg[] = [0, 1, 2].map((i) => ({ a: i < 2 ? <Rangee><Rond />{["BTP", ARCHI.nom][i]}</Rangee> : null, b: GROS.reglages[i], t: i < 2 ? roule(i) : 1, ton: i === 1 ? melange(GRIS, C.encre, i1) : i === 2 ? CLAIR : GRIS, graisse: i === 1 ? 420 + 80 * i1 : 420, inter: [i0, i1, 0][i], pale: i !== 1, nait: p(f, T.onze + 9 + i * 2, 9) }));
  return (<><Huit />
    <AbsoluteFill style={{ ...(o < 1 ? { WebkitMaskImage: disque5, maskImage: disque5 } : {}) }}><Jour dx={-120 * d - 420 * sort} dy={-40 * m - 50 * d} gy={-480 * d} /></AbsoluteFill>
    <Cam v={{ x: -900 * sort, ry: -26 * sort, flou: lie(f, T.treize) + 6 * Math.max(0, 1 - Math.abs(f - T.douze - 8) / 5) }}><Vue s={s} x={x} y={y}>{h >= 1 || f > T.dix + 5 ? <div style={{ opacity: p(f, T.dix + 5, 5, lin) * (1 - 0.25 * d), filter: d > 0.05 ? `blur(${5 * d}px)` : undefined }}><CarteVive y={mix((1080 - 3 * HL) / 2, 224, m)} ht={mix(HL, HT, m)} ouvre={mix(2 * p(f, T.dix + 6, 14, E.arrivee), 3, m)} caseO={h >= 1 ? 1 : 0} tete={<Roule t={p(f, T.onze, 12, E.recul)} h={HL} flou={0.05} style={{ flex: 1 }} a={<Rangee><Rond choisi />{GROS.nom}</Rangee>} b={pourGros} />} lignes={lignes} /></div> : null}
      {d > 0 ? <div style={{ position: "absolute", left: 0, top: 0 }}><Resultat titre={<span style={{ fontFeatureSettings: "'tnum'" }}>{n} {n < 2 ? "ligne pointée" : "lignes pointées"}</span>} note="8 h"><Pointage n={n} /></Resultat><div style={{ position: "absolute", left: X0, top: 920, width: LC, height: 747 }}><Eclat de={T.douze + 7} /></div></div> : null}</Vue></Cam>
    {h < 1 ? <div style={{ position: "absolute", left: L[0], top: L[1], width: L[2], height: L[3], borderRadius: mix(24 * S9, 26, h), filter: h > 0.03 && h < 0.97 ? `blur(${4.5 * Math.sin(Math.PI * h)}px)` : undefined, boxShadow: `0 0 0 ${2 * S9 * (1 - h)}px rgba(253,106,28,${1 - h}), 0 34px 60px -14px rgba(214,62,0,.42)` }}>{ligne(false)}{ligne(true)}</div> : null}</>);
};
/** La flèche va du champ à la ligne choisie, puis s'en va. */
const Souris = () => { const f = useF(), a = p(f, 322, 18, E.recul), c = p(f, T.dix + 1, 17, E.recul), s = p(f, 392, 12, E.chute), appui = p(f, 341, 3, E.doux) * (1 - p(f, 345, 5, E.doux)); if (f < 322 || s >= 1) return null; return <div style={{ position: "absolute", inset: 0, transform: `translate(${mix(620, 0, a) + 420 * s}px,${mix(560, 0, a) + 620 * s}px)` }}><Fleche x={mix(1470, 1494, c)} y={mix(596, 376, c)} taille={mix(176, 112, c) * (1 - 0.12 * appui)} r={mix(20, -8, c)} /></div>; };

/* ———— 13 et 14 · Evey 6,90 puis hercules 7,4 s, sans coupe. La carte des réglages arrive de droite, en volume ; le métier roule dans sa case, puis chaque réglage à son tour. La caméra descend, comme au plan 12, vers ce que ce métier-là en tire : l'onde pousse, se remplit, puis ses barres s'élargissent et refont la matière (Bienvenue 2,73). ———— */
const LO = LC - 40 * K, HO = 330, NO = 54;
const TreizeQuatorze = () => {
  const f = useF(), e = pose(f, T.treize), r = (i: number) => p(f, T.treize + 13 + i * 3.4, 13, E.recul), d = p(f, T.quatorze, 19, E.recul), s0 = 1.06 + 0.0002 * (Math.min(f, T.quatorze) - T.treize), s = mix(s0, 1.04, d), y = mix(540 * (1 - s0), -744, d);
  const z = fonce(f, T.quinze, 14, 2.1), m = lance(f, T.quinze, 14, 1, 2.6), joue = p(f, T.quatorze + 15, 27, E.doux), ox = 960, oy = 1284 * 1.04 - 744;
  const pas = (LO / NO) * 1.04 * z, bl = mix(0.52, 1.06, Math.min(1, m * 1.3)) * pas, B0 = barres(HO, NO, (LO / NO) * 0.52), B = Array.from({ length: NO + 28 }, (_, i) => B0[i - 14] ?? B0[(i + 26) % NO] * Math.min(1, m * 5));
  return (<><Jour dx={-60 + 280 * e - 60 * d} dy={-40 - 50 * d} gy={-440 * d} /><Cam v={{ z, ox, oy: mix(540, oy, d), x: 825 * e, ry: 34 * e, rx: 13 * Math.sin(Math.PI * d), flou: lie(f, T.treize) + 6 * Math.max(0, 1 - Math.abs(f - T.quatorze - 8) / 5) }}><Vue s={s} x={960 * (1 - s)} y={y}>
    <div style={{ opacity: 1 - 0.25 * d, filter: d > 0.05 ? `blur(${5 * d}px)` : undefined }}><Reglages y={224} etats={[1, 1, 0]} titre={r(0)} t={[r(1), r(2), r(3)]} /></div>
    {d > 0 ? <Resultat titre={<span style={{ opacity: 1 - p(f, T.quinze - 11, 4, lin) }}>Visite de chantier dictée</span>} note={<span style={{ opacity: 1 - p(f, T.quinze - 11, 4, lin) }}>6 min</span>}><div style={{ opacity: 1 - p(f, T.quinze - 13, 4, lin) }}><Onde w={LO} h={HO} n={NO} joue={joue} pousse={(i) => p(f, T.quatorze + 4 + i * 0.22, 12)} /></div></Resultat> : null}</Vue></Cam>
    {m > 0.001 ? <AbsoluteFill style={{ opacity: p(f, T.quinze - 13, 3, lin), clipPath: `path("${B.map((b, i) => { const c = ox + (i - 14 - NO / 2 + 0.5) * pas, h = mix(b * 1.04 * z, 2600, m) / 2; return `M${c - bl / 2} ${oy - h}h${bl}v${2 * h}h${-bl}Z`; }).join("")}")` }}><Matiere zoom={1.02 * fonce(f, T.quinze, 13, 1.14)} /></AbsoluteFill> : null}</>);
};

/* ———— 15 · zapier 17,3 s. Les tâches du début reviennent sur la matière et se barrent, l'une après l'autre. ———— */
const Quinze = () => {
  const f = useF(), z = recule(f, T.quinze, 0.64, 5), y = -lance(f, T.seize, 12, 700), Z = 1.163 * (1.13 - 0.13 * freine(f, T.quinze, 1, 5)) + lance(f, T.seize, 12, 0.2);
  return (<><Matiere zoom={Z} dy={0.25 * y} /><Cam v={{ z, y, flou: lie(f, T.seize) }}>{TACHES.slice(0, 5).map(([, t], i) => { const a = p(f, T.quinze - 3 + i * 2.4, 13), d = T.quinze + 19 + i * 5.2, c = p(f, d, 6), k = p(f, d + 1, 8, E.doux); return a <= 0 ? null : <div key={t} style={{ position: "absolute", left: 300, top: 122 + i * 170 + (1 - a) * 90, height: 110, opacity: Math.min(1, a * 1.5), filter: a < 0.98 ? `blur(${(1 - a) * 12}px)` : undefined, display: "flex", alignItems: "center", gap: 44, ...txt, letterSpacing: "-0.04em", fontSize: 90, fontWeight: 460, color: "#fff" }}>
    <span style={{ position: "relative", width: 80, height: 80, borderRadius: 22, flex: "none", boxSizing: "border-box", border: `3px solid rgba(255,255,255,${0.7 + 0.3 * c})` }}><span style={{ position: "absolute", inset: -3, borderRadius: 22, display: "grid", placeItems: "center", background: "#fff", opacity: Math.min(1, c * 2), transform: `scale(${mix(0.5, 1, c)})`, boxShadow: "0 12px 26px rgba(160,40,0,.22)" }}><Check size={46} strokeWidth={3.2} color={C.orange} /></span></span>
    <span style={{ position: "relative", opacity: 1 - 0.14 * k }}>{t}<span style={{ position: "absolute", left: 4, right: 0, top: "54%", height: 5, borderRadius: 5, background: "#fff", transformOrigin: "0 50%", transform: `scaleX(${k})` }} /></span></div>; })}</Cam></>);
};

/* ———— 16 · acme 15,3 s. Une case de la grille monte du bas, s'élargit de deux à huit cases et prend la phrase. 17 · acme 17,7 s : il ne reste que « Omega » ; la caméra recule, la matière était dans le symbole (Commas 3,53 à 5,70). ———— */
const RESTE = 769.5;
const Seize = () => {
  const f = useF(), e = pose(f, T.seize), l = p(f, T.seize + 2, 13, E.recul), q = p(f, T.dixsept, 14, E.recul), k = p(f, T.dixsept, 21, E.recul), s = Math.exp(mix(Math.log(64), Math.log(820 / 456), k)), c = p(f, T.dixsept + 1, 16, E.doux), mx = mix(362, 256, c), my = mix(372, 256, c), fin = p(f, T.dixsept + 6, 4, E.doux);
  const w = mix(mix(320, 1280, l), 400, q), h = mix(160, 120, q), Y = 541 + 590 * e, id = "symbole-fin", yc = mix(541, 492, k);
  const matiere = <><Matiere zoom={mix(1.22, 1.02, k) + 0.24 * e} dx={mix(-60, 0, k)} dy={mix(-30, 0, k) + 150 * e} />{k < 1 ? <div style={{ ...plein, opacity: 1 - p(k, 0, 0.5, lin) }}><Grille pas={160} x={0} y={-19 + 590 * e} couleur="rgba(255,255,255,.26)" /></div> : null}</>;
  return (<><AbsoluteFill style={{ background: C.creme }} />
    {k <= 0 ? matiere : k < 1 ? <><svg width={0} height={0} style={{ position: "absolute" }}><clipPath id={id} clipPathUnits="userSpaceOnUse">{MORCEAUX.map((d, i) => <path key={i} d={d} transform={`translate(960 ${yc}) scale(${s}) translate(${-mx} ${-my})`} />)}</clipPath></svg><AbsoluteFill style={{ clipPath: `url(#${id})` }}>{matiere}</AbsoluteFill></> : <SymboleMatiere x={960} y={492} taille={820} zoom={1.02} />}
    <div style={{ position: "absolute", left: 960 - w / 2, top: mix(Y, 492, q) - h / 2, width: w, height: h, overflow: "hidden", background: `rgba(252,249,253,${1 - fin})`, boxShadow: `0 40px 90px rgba(150,30,0,${0.26 * (1 - q)})` }}><div style={{ ...milieu, ...txt, color: C.encre, transform: `scale(${mix(1, 64 / 76, q)})` }}>
      <span style={{ width: 237.3, flex: "none", fontWeight: mix(380, 540, q), textAlign: "center" }}><Mots m="Omega" de={T.seize - 8} taille={76} ls={mix(-0.034, -0.045, q)} /></span><span style={{ width: RESTE * l * (1 - q), flex: "none", overflow: "hidden", opacity: 1 - q }}><Mots m=", réglé pour votre métier." de={[T.seize + 4, T.seize + 5, T.seize + 8, T.seize + 11, T.seize + 14]} taille={76} /></span></div><div style={{ ...plein, opacity: p(l, 0.7, 0.3, lin) * (1 - p(q, 0, 0.3, lin)) }}><Equerres /></div></div>
    <div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 950, textAlign: "center", fontWeight: 460, letterSpacing: "-0.025em" }}><Mots m="omegaai.fr" de={T.dixsept + 20} taille={56} ls={-0.025} /></div></>);
};

const Film = () => { const f = useF(); return (<AbsoluteFill style={{ background: "#000" }}>
  {f < T.deux ? <Un /> : f < T.trois ? <Deux /> : f < T.six ? <TroisACinq /> : f < T.huit ? <>{f < T.sept + 16 ? <><Six /><Comptoir /></> : null}{f >= T.sept ? <Sept /> : null}</> : f < T.dix ? <Huit /> : f < T.treize ? <DixADouze /> : f < T.quinze ? <TreizeQuatorze /> : f < T.seize ? <Quinze /> : <Seize />}
  {f >= 180 && f < T.six ? <Comptoir /> : null}{f >= 322 && f < 410 ? <Souris /> : null}</AbsoluteFill>); };
/** Le flou de caméra, autour des coupes et des grands gestes seulement. */
const COUPES = [T.deux, T.trois, T.six, T.huit, T.treize, T.quinze, T.seize];
const VIFS: [number, number, number][] = [...COUPES.map((c) => [c - 7, c + 8, 16] as [number, number, number]), [T.dix + 2, T.dix + 12, 16], [T.douze + 3, T.douze + 15, 18], [T.quatorze + 3, T.quatorze + 15, 18], [T.dixsept + 2, T.dixsept + 16, 12]];
export const Regle5: React.FC = () => <AbsoluteFill><AvecCharte charte="ref4"><FlouCamera coupes={COUPES} vifs={VIFS}><Film /></FlouCamera></AvecCharte></AbsoluteFill>;
