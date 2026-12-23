import { Check, ChevronDown, House, Package, Search, User } from "lucide-react";
import React from "react";
import { arrive, borne, Cles, ENCRE, GRIS, O, T, useClair } from "../extrait/base";
import { piste, tient } from "./suit";
import { MAIS_S, PAYS_S } from "./mesures";
import { Forme, mele, PlanI, Recul, useI } from "./pieces";

/* ── La boîte orange : compteur, puis scène, puis curseur. Tailles relevées sur la référence, en 1280 × 720. ── */
export const LB: Cles = [[18, 40], [19, 68], [20, 76], [22, 79], [26, 79], [46, 80], [48, 82], [50, 86], [52, 93], [54, 103], [56, 122], [57, 137], [58, 163], [59, 210], [60, 282], [61, 394], [62, 625], [63, 804], [64, 934], [65, 1027], [66, 1094], [68, 1190], [70, 1250], [73, 1300], [78, 1340], [99, 1340], [102, 1290], [104, 1230], [105, 1201], [106, 1165], [107, 1080], [108, 962], [109, 780], [110, 505], [111, 474], [112, 270], [113, 171], [114, 124]];
export const HB: Cles = [[18, 40], [19, 62], [20, 69], [22, 72], [26, 72], [46, 73], [48, 75], [50, 79], [52, 84], [54, 92], [56, 109], [57, 123], [58, 147], [59, 189], [60, 262], [61, 361], [62, 515], [63, 615], [64, 678], [65, 718], [66, 748], [68, 792], [70, 818], [73, 850], [78, 880], [99, 880], [102, 820], [104, 772], [105, 752], [106, 730], [107, 702], [108, 662], [109, 600], [110, 515], [111, 474], [112, 372], [113, 317], [114, 292]];
export const RB: Cles = [[18, 8], [50, 10], [56, 15], [58, 23], [59, 32], [60, 46], [61, 62], [62, 84], [63, 100], [66, 116], [70, 122], [99, 124], [106, 126], [108, 140], [109, 168], [110, 205], [111, 220], [114, 220]];

/* ── « Vous avez signé 22 nouveaux devis. » ── */
const F1 = 64.5, G1 = [217.4, 202.1, 232.6, 423.9, 245.6].map((x) => x * F1 / 100), E1 = 0.2 * F1;
const S1: Cles = [[0, 2.02], [16.4, 2.02], [17.2, 1.9], [18, 1.56], [18.7, 1.27], [19.4, 1.12], [20.4, 1.045], [22, 1.014], [25, 1.002], [31, 0.998], [38, 0.998], [44, 1.006], [48, 1.017], [50, 1.027], [52, 1.042], [54, 1.065], [56, 1.1], [57, 1.128], [58, 1.168], [59, 1.229], [60, 1.33], [61, 1.5]];
const COMPTE: [number, number][] = [[18, 0], [20, 3], [21, 7], [22, 11], [23, 14], [24, 16], [25, 17], [26, 18], [27, 20], [30, 21], [36, 22]];
export const Signe: React.FC = () => {
  const i = useI(), s = piste(i, S1), b = piste(i, LB) / s, vu = borne((i - 18.2) / 0.9);
  const gauche = G1[0] + E1 + G1[1] + E1 + G1[2], gl = piste(i, [[40, 13], [48, 15], [50, 18], [54, 27], [57, 40], [59, 57], [60, 68], [61, 90]]), gr = piste(i, [[40, 20], [48, 22], [50, 25], [54, 37], [57, 54], [59, 85], [60, 108], [61, 150]]);
  const w = G1[0] + (E1 + G1[1]) * arrive(i, 6.4, 6) + (E1 + G1[2]) * arrive(i, 10.6, 6.5) + (gl + b) * arrive(i, 17.6, 7) + (gr + G1[3]) * arrive(i, 37.2, 7) + (E1 + G1[4]) * arrive(i, 45.2, 7);
  const x0 = 640 - w / 2, xb = x0 + gauche + gl + b / 2, xd = xb + b / 2 + gr, sort = piste(i, [[51, 0], [53, 5], [54, 11], [55, 21], [56, 38], [57, 62], [58, 96]]), nuit = piste(i, [[48, 0], [54, 0.2], [57, 0.5], [60, 1]]), n = COMPTE.filter(([t]) => i >= t).pop()?.[1] ?? 0;
  const mot = (x: number, de: number, t: string) => <div style={{ position: "absolute", left: 0, top: 360, fontSize: F1, fontWeight: 600, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#f1f2f3", opacity: borne((i - de + 0.4) / 2.2), transform: `translate(${x + 26 * (1 - arrive(i, de, 7)) * (de > 1 ? 1 : 0.4)}px,-50%)` }}>{t}</div>;
  if (i >= 61) return null;
  return <PlanI de={0} a={61} fond="#000">
    <Recul s={s}>{mot(x0, -1, "Vous")}{mot(x0 + G1[0] + E1, 7.4, "avez")}{mot(x0 + G1[0] + G1[1] + 2 * E1, 11.6, "signé")}
      {mot(xd, 38, "nouveaux")}{mot(xd + G1[3] + E1, 46, "devis.")}</Recul>
    <div style={{ opacity: vu }}><Boite x={640 + (xb - 640) * s} y={360} nuit={nuit} /></div>
    {i < 59 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: vu, clipPath: `inset(${360 - piste(i, HB) / 2}px 0)` }}><div style={{ position: "absolute", left: 0, top: 360, fontSize: 42.5, fontWeight: 700, letterSpacing: "-.035em", lineHeight: 1, color: "#fffaf0", transform: `translate(${640 + (xb - 640) * s}px,${1.5 - sort}px) translate(-50%,-50%) scale(${piste(i, [[18, 0.8], [21, 1], [46, 1], [54, 1.1], [58, 1.3]])})` }}>{n}</div></div>}
  </PlanI>;
};
/** Le fond de la boîte : orange plein, puis l'orange se retire vers le haut et laisse la nuit. */
const Boite: React.FC<{ x: number; y: number; nuit: number }> = ({ x, y, nuit }) => { const i = useI(); return (
  <Forme x={x} y={y} l={piste(i, LB)} h={piste(i, HB)} r={piste(i, RB)} fond="url(#nuit)"><defs><linearGradient id="nuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f77332" /><stop offset={0.62 - 0.4 * nuit} stopColor="#f47032" /><stop offset={1 - 0.42 * nuit} stopColor={mele("#f47032", "#7c3c12", nuit * 1.5)} /><stop offset={1 - 0.2 * nuit} stopColor={mele("#f47032", "#120700", nuit * 1.25)} /><stop offset="1" stopColor={mele("#f27033", "#000000", nuit * 1.1)} /></linearGradient></defs></Forme>); };

/* ── « Tout reste à faire » : le devis signé, et tout ce qu'il déclenche ── */
const Barres: React.FC<{ y: number; l: number[]; x?: number }> = ({ y, l, x = 26 }) => <>{l.map((w, k) => <i key={k} style={{ position: "absolute", left: x, top: y + k * 10, width: w, height: 4, borderRadius: 2, background: "#e3dfda" }} />)}</>;
const LIGNES = [[128, 22, 44], [104, 16, 38], [142, 20, 46]];
export const Devis: React.FC<{ pour?: string }> = ({ pour = "Lemaire SAS" }) => { const clair = useClair(); return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 330, height: 462, borderRadius: 7, background: clair ? "#fff" : "linear-gradient(180deg,#fffaf4,#fdf7f0)", boxShadow: clair ? "0 44px 80px -34px rgba(70,45,25,.34), 0 0 0 1px rgba(60,40,25,.09)" : "0 50px 90px -20px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.35)", overflow: "hidden", color: ENCRE }}>
    <i style={{ position: "absolute", left: 26, top: 26, width: 24, height: 24, borderRadius: 6, background: O }} /><Barres y={30} x={60} l={[86, 58]} />
    <T x={304} y={34} t={17} g={650} a="d" e={-0.03}>Devis D-0312</T><T x={304} y={53} t={10.5} c={GRIS} a="d">{pour}</T>
    <Barres y={92} l={[112, 92, 70]} /><Barres y={92} x={208} l={[96, 72, 84]} />
    <i style={{ position: "absolute", left: 26, top: 142, width: 278, height: 22, borderRadius: 4, background: "#f6eee6" }} />{[34, 196, 252].map((x, k) => <i key={x} style={{ position: "absolute", left: x, top: 151, width: [52, 30, 44][k], height: 4, borderRadius: 2, background: "#cfc5ba" }} />)}
    {LIGNES.map((L, k) => <React.Fragment key={k}><i style={{ position: "absolute", left: 34, top: 180 + k * 25, width: L[0], height: 4, borderRadius: 2, background: "#dcd6cf" }} /><i style={{ position: "absolute", left: 200, top: 180 + k * 25, width: L[1], height: 4, borderRadius: 2, background: "#dcd6cf" }} /><i style={{ position: "absolute", left: 296 - L[2], top: 180 + k * 25, width: L[2], height: 4, borderRadius: 2, background: "#c9c0b6" }} /><i style={{ position: "absolute", left: 26, top: 194 + k * 25, width: 278, height: 1, background: "#f0eae3" }} /></React.Fragment>)}
    <i style={{ position: "absolute", left: 26, top: 266, width: 278, height: 1, background: "#e9e2da" }} />
    <T x={26} y={288} t={12.5} g={600}>Bon pour accord</T>
    <svg width={190} height={84} viewBox="0 0 190 84" style={{ position: "absolute", left: 108, top: 280, overflow: "visible" }}><path d="M6,58C20,30 34,8 42,12C52,17 28,56 24,66C22,72 34,54 46,44C54,37 58,42 53,51C49,59 56,60 66,48C74,38 80,38 77,47C74,56 82,57 90,45C97,34 104,20 108,22C113,25 98,54 100,58C103,63 116,40 124,41C130,42 122,56 130,55C142,53 156,40 184,30" fill="none" stroke="#1c2a5e" strokeWidth={2.7} strokeLinecap="round" strokeLinejoin="round" /></svg>
    <i style={{ position: "absolute", left: 108, top: 362, width: 196, height: 1, background: "#d9d2ca" }} /><T x={108} y={374} t={9.6} c={GRIS}>{`${pour}, signé en ligne`}</T>
  </div>
); };
/** Pictogrammes pleins, dessinés ici. */
export const PLEIN: Record<string, React.ReactNode> = {
  panier: <><path d="M1.4 2.6h3.5l.9 3.1H22.4l-2.7 9.2a1.6 1.6 0 0 1-1.5 1.1H8.3a1.6 1.6 0 0 1-1.5-1.2L3.5 4.9H1.4z" /><circle cx="9.2" cy="20" r="2.1" /><circle cx="17.2" cy="20" r="2.1" /></>,
  boite: <><path d="M12 1.6 21.2 6.4 12 11.2 2.8 6.4z" /><path d="M2 8.3 11.1 13v9.6L2 17.8z" /><path d="M22 8.3 12.9 13v9.6L22 17.8z" /></>,
  camion: <><path d="M1.2 4.8h12.9v11.6h-3.2a3.1 3.1 0 0 0-5.8 0H1.2z" /><path d="M15.6 8.2h3.7l3.5 4.4v3.8h-1.7a3.1 3.1 0 0 0-5.5-1z" /><circle cx="8" cy="17.7" r="2.1" /><circle cx="18.3" cy="17.7" r="2.1" /></>,
  bulle: <path d="M3.8 3.2h16.4A1.8 1.8 0 0 1 22 5v10.8a1.8 1.8 0 0 1-1.8 1.8h-9.9L5 21.8v-4.2H3.8A1.8 1.8 0 0 1 2 15.8V5a1.8 1.8 0 0 1 1.8-1.8z" />,
  facture: <path fillRule="evenodd" d="M4.2 1.8 6.8 3.6 9.4 1.8 12 3.6l2.6-1.8 2.6 1.8 2.6-1.8v20.4l-2.6-1.8-2.6 1.8L12 20.4l-2.6 1.8-2.6-1.8-2.6 1.8zM7.8 7.9h8.4v1.9H7.8zM7.8 12.3h8.4v1.9H7.8z" />,
  livre: <><path d="M1.6 4.4c3.6-1 7.2-.6 9.5 1v15.4c-2.5-1.5-6-1.8-9.5-.9z" /><path d="M22.4 4.4c-3.6-1-7.2-.6-9.5 1v15.4c2.5-1.5 6-1.8 9.5-.9z" /></>,
};
type Carte = { x: number; y: number; l: number; k: number; de: number; I: string; t: string; s: string[]; m: "orange" | "blanc" | "verre" | "noir" | "nuit"; q: string };
const TACHES: Carte[] = [
  { x: 92, y: 332, l: 330, k: 0.78, de: 61, I: "panier", t: "Commande à passer", s: ["Chez le", "fournisseur"], m: "orange", q: "9 h 04" },
  { x: 845, y: 264, l: 379, k: 1, de: 64.5, I: "boite", t: "Stock à vérifier", s: ["Dans les deux dépôts"], m: "verre", q: "9 h 04" },
  { x: 16, y: 446, l: 396, k: 1, de: 69, I: "camion", t: "Livraison à préparer", s: ["Avec son bon", "de livraison"], m: "blanc", q: "9 h 04" },
  { x: 902, y: 434, l: 286, k: 0.75, de: 73.5, I: "bulle", t: "Client à prévenir", s: ["De la date", "de livraison"], m: "blanc", q: "9 h 04" },
  { x: 296, y: 554, l: 379, k: 1, de: 78, I: "facture", t: "Facture à établir", s: ["Au nom de Lemaire SAS"], m: "noir", q: "9 h 04" },
  { x: 786, y: 556, l: 332, k: 0.87, de: 83, I: "livre", t: "Écriture à saisir", s: ["Dans la comptabilité"], m: "nuit", q: "9 h 04" },
];
/** fond, titre, mention, heure, tuile, pictogramme, filet */
export const HABIT = { orange: ["#d5622c", "#190a03", "rgba(35,12,2,.62)", "rgba(35,12,2,.5)", "#070605", "#fff", "rgba(255,190,150,.12)"], blanc: ["#fff", "#141312", "#77736f", "#a5a19d", "#f07335", "#0b0908", "rgba(255,255,255,.9)"], verre: ["rgba(37,31,27,.95)", "#fbf8f5", "#aaa39d", "#716a65", "#fff", "#0b0908", "rgba(255,255,255,.055)"], noir: ["#070808", "#fbf8f5", "#a19c97", "#67635f", "#fff", "#0b0908", "rgba(255,255,255,.085)"], nuit: ["rgba(12,9,7,.96)", "#fbf8f5", "#a19c97", "#67635f", "#f07335", "#0b0908", "rgba(255,255,255,.075)"] };
const Tache: React.FC<Carte> = ({ x, y, l, k, de, I, t, s, m, q }) => { const i = useI(), [f, c, c2, c3, b, p, r] = HABIT[m], h = 138 * k, e = arrive(i, de, 20), seul = s.length < 2; return (
  <div style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: 11 * k, background: f, boxShadow: `0 26px 50px -20px rgba(0,0,0,.55), inset 0 0 0 1px ${r}`, opacity: borne((i - de + 0.4) / 2.2), transform: `translateY(${(1 - e) * 74}px) scale(${0.94 + 0.06 * e})` }}>
    <span style={{ position: "absolute", left: 33 * k, top: h / 2 - 36 * k, width: 72 * k, height: 72 * k, borderRadius: 5 * k, background: b, display: "grid", placeItems: "center" }}><svg width={31 * k} height={31 * k} viewBox="0 0 24 24" fill={p}>{PLEIN[I]}</svg></span>
    <T x={126 * k} y={h / 2 - 20 * k} t={20.6 * k} g={500} c={c} e={-0.05}>{t}</T>{s.map((v, j) => <T key={v} x={(seul ? 142 : 126) * k} y={h / 2 + (5 + j * 17.4) * k} t={13.6 * k} c={c2} e={-0.02}>{v}</T>)}
    {seul && <i style={{ position: "absolute", left: 126 * k, top: h / 2 + 0.6 * k, width: 10.4 * k, height: 10.4 * k, borderRadius: 9, background: "#f07a42" }} />}
    <T x={l - 32 * k} y={h / 2 - 20 * k} t={18 * k} c={c3} a="d" e={-0.04}>{q}</T>
  </div>); };
const TITRE2 = "Tout reste à faire", ORDRE = [9, 2, 12, 6, 0, 11, 4, 13, 7, 3, 0, 5, 0, 10, 1, 8, 14, 5.5];
export const Reste: React.FC = () => {
  const i = useI(); if (i < 61 || i >= 111) return null;
  const s = piste(i, [[61, 0.34], [62, 0.5], [63, 0.6], [64, 0.692], [65, 0.757], [66, 0.802], [67, 0.838], [68, 0.864], [70, 0.904], [72, 0.934], [74, 0.953], [77, 0.972], [80, 0.983], [84, 0.992], [90, 0.999], [94, 1], [96, 0.998], [98, 0.993], [100, 0.985], [102, 0.973], [103, 0.9646], [104, 0.953], [105, 0.938], [106, 0.914], [107, 0.886], [108, 0.84], [109, 0.761], [110, 0.614], [111, 0.42]]);
  const l = piste(i, LB), h = piste(i, HB), braise = piste(i, [[61, 1], [63, 0.93], [66, 0.68], [70, 0.36], [74, 0.14], [79, 0.03], [84, 0]]), e = arrive(i, 61.5, 22), feu = piste(i, [[109, 0], [109.5, 0.1], [110, 0.34], [110.5, 0.76], [111, 1]]);
  return <PlanI de={61} a={111} fond="#000"><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: `inset(${360 - h / 2}px ${640 - l / 2}px round ${Math.min(piste(i, RB), l / 2, h / 2)}px)` }}>
    <i style={{ position: "absolute", left: -40, top: -90, width: 1360, height: 900, background: "radial-gradient(46% 62% at 2% 6%,rgba(150,96,62,.82),rgba(110,62,30,.34) 45%,transparent 78%),radial-gradient(46% 66% at 99% 5%,rgba(165,118,86,.86),rgba(120,72,38,.36) 45%,transparent 78%),linear-gradient(180deg,#4a2704 8%,#331a01 22%,#1b0e00 38%,#0a0500 54%,#000 74%)" }} />
    <i style={{ position: "absolute", left: -40, top: 360 - h / 2, width: 1360, height: 720, opacity: braise, background: "linear-gradient(180deg,#f77332 0,#ec6b32 13%,#c95a27 26%,#8d4417 40%,#4a2505 54%,#150900 67%,transparent 80%)", transformOrigin: "50% 0", transform: `scaleY(${h / 720})` }} />
    <Recul s={s}>
      <div style={{ position: "absolute", left: 0, width: 1280, top: 134.5, textAlign: "center", fontSize: 161, fontWeight: 400, letterSpacing: "-.052em", lineHeight: 1, whiteSpace: "pre", color: "#fff", transform: "translateY(-50%)" }}>{[...TITRE2].map((c, k) => { const d = 61.2 + ORDRE[k] * 0.86; return <span key={k} style={{ display: "inline-block", opacity: borne((i - d + 0.3) / 3), transform: `translateY(${(1 - arrive(i, d, 12)) * 78}px)` }}>{c}</span>; })}</div>
      <div style={{ position: "absolute", left: 470, top: 214, width: 330, height: 462, opacity: borne((i - 61.4) / 4), transformOrigin: "165px 231px", transform: `translateY(${(1 - e) * 90}px) perspective(1500px) rotateY(-9deg) rotateX(5deg) rotateZ(-2.6deg)`, WebkitMaskImage: "linear-gradient(180deg,#000 72%,rgba(0,0,0,.3) 92%,transparent)" }}><Devis /><i style={{ position: "absolute", left: 0, top: 0, width: 330, height: 462, borderRadius: 7, background: "linear-gradient(196deg,rgba(255,190,140,.10),rgba(70,30,6,.20) 60%,rgba(10,4,0,.80))" }} /></div>
      {TACHES.map((c) => <Tache key={c.t} {...c} />)}
    </Recul>
    <i style={{ position: "absolute", inset: 0, opacity: feu, background: "linear-gradient(150deg,#f17432 42%,#f59a65 62%,#fac99e 82%)" }} />
  </div></PlanI>;
};

/* ── « Mais quel logiciel s'en occupe ? » : la boîte devient curseur, écrit la phrase, puis devient l'étiquette ── */
const PHRASE0 = "Mais quel logiciel", LARG0 = [82.7, 131.8, 150.4, 196.4, 216.4, 270.9, 323.4, 373.5, 394.7, 414.7, 436.4, 488.1, 541.5, 559.4, 608, 626.4, 676.5, 697.7].map((v, k) => v - 0.5 * (k + 1)), F3 = 63.6, QUAND0 = [114.4, 115.6, 116.4, 117.4, 120.4, 122.6, 124.6, 126.6, 128.6, 130.8, 132.8, 135, 137.4, 139.4, 141.4, 143.6, 145.8, 148.2];
/** Le curseur avance avec chaque lettre, sans la devancer. */
const tete = (i: number, LARG: number[], QUAND: number[]) => QUAND.reduce((x, q, k) => { const t = borne((i - q + 0.7) / 1.7); return x + ((LARG[k] - (LARG[k - 1] ?? 0)) * F3 / 100) * t * t * (3 - 2 * t); }, 0);
const SUITE0 = "s’en occupe ?";
const MAIS: Cles = tient([[111, 3.6], [115, 3.5], [116, 3.4], ...MAIS_S.filter(([t]) => t >= 118)], 147, 169);
/** Une autre phrase peut prendre la place : ses lettres (largeurs cumulées à 100 px), leurs instants, son étiquette et la largeur de celle-ci. */
export const Quel: React.FC<{ phrase?: string; larg?: number[]; quand?: number[]; suite?: string; l3?: number }> = ({ phrase: PHRASE = PHRASE0, larg: LARG = LARG0, quand: QUAND = QUAND0, suite: SUITE = SUITE0, l3: L3 = 307 }) => {
  const clr = useClair(), ENC = clr ? "#111214" : "#f3f4f5", MIL = "#fbd3b4", CUR = clr ? "#f77332" : "#ffffff", i = useI(), s = piste(i, MAIS), x = tete(i, LARG, QUAND);
  const lc = i < 114 ? piste(i, LB) : (i < 140 ? piste(i, [[113, 171], [114, 124], [115, 95], [116, 78], [117, 66], [118, 55], [119, 43], [120, 30], [121, 18], [122, 10.5], [124, 8.6], [130, 7.6], [138, 7.2], [142, 7.2]]) : i < 152 ? 7.2 : piste(i, [[151, 7.2], [152, 7.2], [152.8, 12], [153.4, 34], [154, 74], [154.7, 116], [155.4, 160], [156, 194], [157, 240], [158, 268], [160, 290], [163, 299], [165, L3 * 1.001]])) * (i > 160 ? s : 1);
  const hc = i < 114 ? piste(i, HB) : i < 115 ? 292 - 26 * (i - 114) : 72.7 * s, ec = piste(i, [[114, 4], [118, 3.4], [122, 6], [152, 4], [154, 9], [158, 16]]), w = i < 114 ? 0 : x + ec + lc / s, x0 = 640 - w / 2, xf = 640 + (x0 + x + ec + lc / s / 2 - 640) * s, pose = borne((i - 113) / 3), xc = piste(i, [[111, 640], [112, 663], [113, 684], [114, 700], [115, 710], [118, 718]]) * (1 - pose) + xf * pose;
  const clair = borne((i - 112) / 9), orange = borne((i - 154.1) / 1.3), rond = piste(i, [[111, 240], [114, 240], [122, 6], [152, 4], [153.4, 20], [154, 38], [155, 30], [157, 12], [160, 9.5]]);
  return <PlanI de={111} a={183} fond="#000"><Forme x={xc} y={360} l={lc} h={hc} r={rond} fond={i < 123 ? "url(#feu)" : mele(CUR, "#f77332", orange)}><defs><linearGradient id="feu" x1="0.1" y1="0" x2="0.75" y2="1"><stop offset="0.35" stopColor={mele("#f17432", CUR, clair)} /><stop offset="1" stopColor={mele("#fac99e", CUR, clair)} /></linearGradient></defs></Forme>
    <Recul s={s}>
      <div style={{ position: "absolute", left: 0, top: 360, fontSize: F3, fontWeight: 400, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "pre", transform: `translate(${x0}px,-50%)` }}>{[...PHRASE].map((c, k) => { const q = QUAND[k], v = Math.max(borne((x + 6 - LARG[k] * F3 / 100) / piste(i, [[114, 40], [118, 60], [122, 125], [152, 120]])), borne((i - 155) / 13)); return <span key={k} style={{ opacity: borne((i - q) / 0.6), color: clr ? mele("#f77332", ENC, borne((v - 0.46) / 0.08)) : v < 0.5 ? mele("#f77332", MIL, v * 2) : mele(MIL, ENC, v * 2 - 1) }}>{c}</span>; })}</div>
      {i > 154.6 && <div style={{ position: "absolute", left: 0, top: 360, fontSize: 44, fontWeight: 600, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "pre", color: "#fffaf0", transform: `translate(${x0 + x + ec + 22}px,calc(-50% + 1px))` }}>{[...SUITE].map((c, k) => { const q = 155 + k * 0.82; return <span key={k} style={{ display: "inline-block", opacity: borne((i - q) / 1.4), transform: `translateX(${(1 - arrive(i, q, 5)) * 9}px)` }}>{c}</span>; })}</div>}
    </Recul></PlanI>;
};

/* ── « Celui-ci ? Ou celui-là ? » : deux outils qui ne font qu'un bout du travail ── */
export const Etiquette: React.FC<{ x: number; y: number; k: number; o: number; t: number; children: string }> = ({ x, y, k, o, t, children }) => <div style={{ position: "absolute", left: x, top: y, height: t * 1.62, padding: `0 ${t * 0.51}px`, borderRadius: 6, background: "#f47435", color: "#fffaf0", fontSize: t, fontWeight: 450, letterSpacing: "-.05em", lineHeight: `${t * 1.59}px`, whiteSpace: "nowrap", opacity: o, transform: `translate(-50%,-50%) scale(${k})` }}>{children}</div>;
const ART: [string, string, number][] = [["Ramette A4", "Carton de 5", 84], ["Classeur à levier", "À l’unité", 46], ["Enveloppes C4", "Boîte de 250", 38]];
const Appli: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 327, height: 580, background: "linear-gradient(180deg,#f7e3d5,#f6f1ec 34%,#f3efeb)", color: ENCRE }}>
    <T x={22} y={48} t={29} g={650} e={-0.035}>Stock</T><span style={{ position: "absolute", right: 20, top: 32, width: 32, height: 32, borderRadius: 16, background: "#fff", display: "grid", placeItems: "center" }}><User size={16} color="#6d6a67" /></span>
    <span style={{ position: "absolute", left: 20, top: 80, width: 287, height: 38, borderRadius: 11, background: "rgba(255,255,255,.85)" }}><Search size={15} color="#9a9691" style={{ position: "absolute", left: 13, top: 11.5 }} /><T x={37} y={19} t={14} c="#9a9691">Chercher un article</T></span>
    <span style={{ position: "absolute", left: 20, top: 134, width: 287, height: 208, borderRadius: 16, background: "#fff" }}><T x={17} y={26} t={14} g={600}>Articles en stock</T>
      <svg width={253} height={140} style={{ position: "absolute", left: 17, top: 52 }}>{[62, 78, 70, 92, 84, 104, 96, 74, 88, 110, 98].map((v, k) => <rect key={k} x={k * 23.6} y={138 - v} width={15} height={v} rx={4} fill="#e6e1db" />)}</svg></span>
    <span style={{ position: "absolute", left: 20, top: 356, width: 287, height: 162, borderRadius: 16, background: "#fff" }}>{ART.map(([a, b, q], k) => <React.Fragment key={a}>{k > 0 && <i style={{ position: "absolute", left: 17, top: k * 54, width: 253, height: 1, background: "#f0ece7" }} />}<T x={17} y={19 + k * 54} t={14.4} g={550}>{a}</T><T x={17} y={37 + k * 54} t={11.8} c={GRIS}>{b}</T><T x={270} y={27 + k * 54} t={16} g={600} a="d">{q}</T></React.Fragment>)}</span>
    {[House, Package, Search, User].map((I, k) => <I key={k} size={20} color={k === 1 ? ENCRE : "#aaa49e"} strokeWidth={1.9} style={{ position: "absolute", left: 47 + k * 71, top: 540 }} />)}
  </div>
);
const COLS: [string, number][] = [["Client", 190], ["Devis", 104], ["Commande", 118], ["Quantité", 100], ["Livraison", 132], ["Facture", 122], ["Envoyé", 92], ["Remarque", 160]];
const FEUILLE: (string | 0)[][] = [
  ["Lemaire SAS", "D-0312", "à passer ?", "38", 0, 0, 0, "voir le stock"], ["Bertin & Cie", "D-0314", 0, 0, 0, 0, 0, "brouillon"], ["Roux Conseil", "D-0309", "oui", "12", "18 nov.", "F-2053", 0, 0], ["Atelier Bertin", "D-0307", "oui", "60", "17 nov.", "F-2051", "oui", 0], ["Garage Perrin", "D-0305", "oui", 0, 0, 0, 0, "à vérifier"], ["Cabinet Vasseur", "D-0304", "oui", 0, 0, 0, 0, 0],
  ["Imprimerie Colin", "D-0302", 0, 0, 0, 0, "oui", 0], ["Maison Leroux", "D-0301", 0, 0, 0, 0, 0, 0], ["Fleurs Dumont", "D-0298", 0, 0, 0, 0, 0, "à vérifier"], ["Transports Girard", "D-0296", "oui", "140", 0, "F-2044", "oui", 0], ["Studio Nadal", "D-0295", "oui", "6", "9 nov.", "F-2043", 0, "à vérifier"], ["Lemaire SAS", "D-0291", "oui", "22", "6 nov.", "F-2040", "oui", 0], ["Boulangerie Petit", "D-0290", "oui", "15", "5 nov.", 0, 0, 0], ["Hôtel du Parc", "D-0288", "oui", "48", "4 nov.", "F-2037", "oui", 0]];
const Tableur: React.FC = () => { const X = COLS.reduce<number[]>((a, [, l], k) => [...a, a[k] + l], [40]); return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, background: "#fbf9f7", color: ENCRE, overflow: "hidden" }}>
    <T x={24} y={27} t={16} g={600}>Suivi des commandes</T><T x={206} y={27} t={12.5} c="#a29d97">Modifié il y a 6 jours</T>{["Fichier", "Édition", "Insertion", "Format", "Données"].map((t, k) => <T key={t} x={620 + k * 74} y={27} t={13} c="#6f6b67">{t}</T>)}
    <span style={{ position: "absolute", left: 0, top: 52, width: 1003, height: 34, background: "#fff", borderTop: "1px solid #ece7e1", borderBottom: "1px solid #ece7e1" }}><T x={24} y={17} t={12.5} c="#6f6b67">D9</T><ChevronDown size={12} color="#a29d97" style={{ position: "absolute", left: 46, top: 11 }} /><i style={{ position: "absolute", left: 70, top: 8, width: 1, height: 18, background: "#e5dfd8" }} /></span>
    <span style={{ position: "absolute", left: 0, top: 87, width: 1003, height: 26, background: "#f4f0eb" }}>{COLS.map((_, k) => <T key={k} x={(X[k] + X[k + 1]) / 2} y={13} t={11.5} c="#8f8983" a="c">{"ABCDEFGH"[k]}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 113, width: 40, height: 430, background: "#f4f0eb" }} />
    <span style={{ position: "absolute", left: 40, top: 113, width: 963, height: 430, background: "#fff" }} />
    {Array.from({ length: 16 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 113 + r * 28.6, width: 1003, height: 1, background: "#ece7e1" }} />{r < 15 && <T x={20} y={127.5 + r * 28.6} t={11} c="#a29d97" a="c">{r + 1}</T>}</React.Fragment>)}
    {X.map((x, k) => <i key={k} style={{ position: "absolute", left: x, top: 87, width: 1, height: 456, background: "#ece7e1" }} />)}
    {COLS.map(([t], k) => <T key={t} x={X[k] + 10} y={127.5} t={12.8} g={650}>{t}</T>)}
    {FEUILLE.map((L, r) => L.map((v, k) => v ? <T key={`${r}${k}`} x={X[k] + 10} y={156.1 + r * 28.6} t={12.8} c={v === "à passer ?" ? "#c0561f" : k ? "#5b5854" : "#2c2a28"} g={k ? 400 : 450}>{v}</T> : null))}
    <span style={{ position: "absolute", left: 0, top: 543, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #e6e0d9" }}>{["Commandes", "Stock", "Factures"].map((t, k) => <React.Fragment key={t}>{!k && <i style={{ position: "absolute", left: 40, top: 0, width: 104, height: 28, background: "#fff" }} />}<T x={92 + k * 92} y={14} t={12} a="c" g={k ? 450 : 600} c={k ? "#8f8983" : ENCRE}>{t}</T></React.Fragment>)}</span>
  </div>); };
/** La lumière qui précède chaque écran : un anneau orange qui se retire. */
export const Aube: React.FC<{ de: number; cx: number; cy: number; duree: number }> = ({ de, cx, cy, duree }) => { const C = useClair() ? ["#ffffff", "#fdeadf", "#fabf9f", "#f88f5b", "#f79f6d", "#f7a274", "#fbd8c5"] : ["#050200", "#5a2c08", "#c85a28", "#f77332", "#f58f3e", "#f4783a", "#dca37c"], i = useI(), t = borne((i - de) / duree), r = piste(i, [[de, 58], [de + duree * 0.1, 44], [de + duree * 0.25, 24], [de + duree * 0.42, 2], [de + duree, -48]]); return t < 1 ? <i style={{ position: "absolute", inset: 0, opacity: piste(i, [[de, 1], [de + duree * 0.42, 1], [de + duree * 0.56, 0.86], [de + duree * 0.76, 0.32], [de + duree, 0]]), background: `radial-gradient(150% 130% at ${cx}% ${cy}%,${C[0]} ${r - 26}%,${C[1]} ${r - 8}%,${C[2]} ${r + 10}%,${C[3]} ${r + 24}%,${C[4]} ${r + 38}%,${C[5]} ${r + 54}%,${C[6]} ${r + 78}%)` }} /> : null; };
export const Celui: React.FC = () => {
  const i = useI(), sa = i < 213 ? piste(i, [[183, 1.44], [184, 1.3], [185, 1.215], [186, 1.16], [187, 1.125], [188, 1.1], [190, 1.067], [192, 1.041], [194, 1.026], [197, 1.01], [200, 1], [203, 0.9936], [206, 0.99], [209, 0.987], [213, 0.985]]) : (0.985 * piste(i, PAYS_S)) / 1.0592;
  const xa = piste(i, [[183, 640], [189, 639], [193, 634], [197, 620], [199, 605], [200, 596.5], [201, 580.7], [202, 556.5], [203, 517], [204, 442.5], [205, 284.6], [206, 208], [207, 148], [208, 102], [209, 69], [210, 44], [211, 27], [213, 4.5], [214, -4], [216, -19], [220, -35], [226, -46], [236, -53], [241, -50], [244, -44], [246, -35], [247, -27], [248, -15], [249, 2.6], [250, 30]]);
  const sb = piste(i, [[204.6, 1.72], [205.4, 1.52], [206, 1.41], [207, 1.29], [208, 1.215], [209, 1.165], [210, 1.128], [211, 1.1], [212, 1.078], ...PAYS_S.map(([t, v]) => [t, v] as [number, number]), [250, 0.89]]), xg = piste(i, [[204.6, 330], [205.4, 254], [206, 226], [207, 208], [208, 197], [210, 184], [212, 176], [214, 171], [216, 165.8], [220, 156], [224, 149], [230, 142], [236, 138], [241, 139.8], [244, 142.7], [246, 148.5], [247, 153.4], [248, 160.9], [249, 173.5], [250, 196]]);
  return <PlanI de={183} a={250} fond="#000">
    {i >= 204.6 && <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, transformOrigin: "0 0", transform: `translate(${xg}px,${359.5 - 285.5 * sb}px) scale(${sb})`, clipPath: "inset(0 round 24px)", opacity: borne((i - 204.4) / 0.9) }}><Tableur /><i style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(255,214,186,.16),transparent 30%,rgba(90,42,12,.05) 62%,rgba(70,30,6,.17))" }} /><Aube de={204.6} cx={26} cy={66} duree={10.5} /><Etiquette x={501.5} y={286} t={30.4} k={piste(i, [[205, 0.1], [207, 0.2], [209, 0.5], [211, 0.82], [213, 0.95], [216, 1]])} o={borne((i - 205.5) / 2)}>Ou celui-là ?</Etiquette></div>}
    <div style={{ position: "absolute", left: 0, top: 0, width: 327, height: 580, transformOrigin: "0 0", transform: `translate(${xa - 163.5 * sa}px,${359 - 290 * sa}px) scale(${sa})`, borderRadius: 24, overflow: "hidden", opacity: borne((i - 182.6) / 0.6), clipPath: "inset(0 round 24px)" }}><Appli /><i style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 45%,rgba(90,42,12,.05) 70%,rgba(70,30,6,.15))" }} /><Aube de={183} cx={8} cy={4} duree={10} /><Etiquette x={163.5} y={291} t={34} k={piste(i, [[183, 0.2], [185, 0.34], [186.5, 0.6], [188, 0.85], [190, 0.97], [193, 1]])} o={borne((i - 183.5) / 2)}>Celui-ci ?</Etiquette></div>
  </PlanI>;
};
