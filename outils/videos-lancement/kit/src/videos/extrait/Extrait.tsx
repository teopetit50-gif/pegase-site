import { Calculator, Landmark, ReceiptText, ShoppingCart } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { arrive, borne, Cles, Frappe, Instants, Mot, piste, Plan, Rond, useN } from "./base";
import { Bord, HF, LF, Liens, Module } from "./logiciel";
import { Nom, Voici } from "./ouverture";

const TITRE: React.CSSProperties = { fontWeight: 500, letterSpacing: "-.045em", lineHeight: 1.1, whiteSpace: "nowrap" };
/** Caméra à plat : la fenêtre à l'échelle s, son coin en (x, y). Positions relevées sur la référence, image par image. */
const S1: Cles = [[61, 1.6], [62, 1.425], [63, 1.323], [64, 1.247], [65, 1.19], [66, 1.149], [67, 1.12], [68, 1.097], [69, 1.08], [70, 1.066], [72, 1.044], [74, 1.03], [77, 1.015], [80, 1.004], [84, 0.997], [87, 0.995], [95, 0.995], [104, 0.99], [131, 0.99], [134, 0.982], [137, 0.975], [140, 0.967], [142, 0.958], [144, 0.944], [146, 0.921], [147, 0.904], [148, 0.88], [149, 0.845], [150, 0.8]];
const X1: Cles = [[61, -180], [62, -92], [63, -39], [64, 0], [65, 30], [66, 50], [67, 65], [68, 77], [69, 85.5], [70, 93], [72, 104], [74, 111], [77, 119], [80, 124.5], [84, 128.5], [87, 129.5], [93, 129.5], [95, 125], [97, 118], [98, 112.5], [99, 105.5], [100, 94], [101, 77], [102, 42], [103, -22], [104, -62], [105, -90], [106, -110], [107, -125], [108, -136], [110, -150], [112, -160], [114, -167], [117, -174.5], [120, -181], [123, -182], [131, -182], [134, -180], [137, -176], [140, -169], [142, -162], [144, -150], [146, -132], [147, -117], [148, -97], [149, -68], [150, -30]];
const Y1: Cles = [[61, -40], [62, 11], [63, 42], [64, 67], [65, 84], [66, 97], [67, 107], [68, 114], [69, 119], [70, 124], [72, 130], [74, 134.5], [77, 139.5], [80, 142.5], [84, 145.2], [87, 146], [93, 146], [97, 143], [99, 140], [100, 137], [101, 132], [102, 122], [103, 103], [104, 92], [105, 84], [106, 78], [108, 70.5], [110, 66], [113, 61.5], [117, 59], [122, 57.2], [124, 57], [131, 57], [134, 58], [138, 60], [141, 63], [143, 67], [145, 72], [147, 81], [148, 88], [149, 99], [150, 112]];
const Camera: React.FC<{ s: number; x: number; y: number; children: React.ReactNode }> = ({ s, x, y, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` }}>{children}</div>;

const Reunit: React.FC = () => {
  const n = useN(), pil = arrive(n, 73.6, 9), monte = piste(n, [[95, 0], [98, -5], [99, -14], [100, -30], [101, -40], [102, -52], [103, -70]]);
  return <Plan de={62} a={150}><Camera s={piste(n, S1)} x={piste(n, X1)} y={piste(n, Y1)}>
    {n < 104 && <div style={{ position: "absolute", left: 0, width: LF, top: -89 + monte, height: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 13, fontSize: 45, ...TITRE }}>
      <span style={{ display: "flex", gap: 11 }}><Mot de={63}>Il</Mot><Mot de={67}>réunit</Mot></span>
      <span style={{ display: "inline-flex", alignItems: "center", height: 55, padding: "0 21px", borderRadius: 9, background: "#f77332", color: "#fff", fontSize: 33, fontWeight: 600, letterSpacing: "-.03em", opacity: borne((n - 73.4) / 2), transform: `translateX(${(1 - pil) * 46}px) scale(${1 + (1 - pil) * 0.1})` }}>toute la gestion</span></div>}
    <Bord m={n} defile trait={piste(n, [[68.5, 0], [72, 0.12], [78, 0.27], [84, 0.41], [90, 0.52], [96, 0.64], [101, 0.78], [106, 1]])} />
    <div style={{ position: "absolute", left: 1088, top: 246, ...TITRE, fontSize: 62 }}>
      <div><Mot de={103.2} dy={20} style={{ marginRight: 15 }}>de</Mot><Mot de={108.4} dy={16}>votre</Mot></div>
      <div style={{ fontSize: 44, fontWeight: 600, color: "#f1793c", marginTop: -3, letterSpacing: "-.045em" }}><Mot de={113.4} dy={14}>entreprise.</Mot></div></div>
  </Camera></Plan>;
};

/* ── La colonne des modules ── */
const PLAT: Cles = [[150, 664], [151, 589], [152, 553], [153, 528], [154, 509], [155, 494], [156, 482], [157, 473], [158, 465], [159, 459], [160, 453], [162, 445], [164, 438], [166, 431], [168, 424.5], [170, 418], [171, 413.5], [172, 409], [173, 403], [174, 395], [175, 386], [176, 374], [177, 360], [178, 341], [179, 314], [180, 278], [181, 242], [182, 214], [183, 194], [184, 178], [185, 166], [186, 157], [187, 151], [188, 147], [189, 145]];
const GLOBAL: Cles = [[190, 0], [192, -2], [194, -7], [196, -13], [197, -17], [198, -22], [199, -28], [200, -35], [201, -43], [202, -53], [203, -67], [204, -88], [205, -124], [206, -190]];
const EC: Cles = [[150, 1.416], [151, 1.341], [152, 1.282], [153, 1.235], [154, 1.194], [155, 1.163], [156, 1.139], [157, 1.123], [158, 1.109], [160, 1.083], [162, 1.065], [164, 1.05], [166, 1.036], [168, 1.024], [171, 1.01], [175, 1]];
const MODULES = [
  { I: ShoppingCart, nom: "Achats", montant: "14\u00a0870,40 €", note: "9 factures reçues", v: [30, 52, 38, 66, 61, 42, 50, 74, 80, 58, 47, 62, 55, 83, 76, 88, 70, 78], chaine: ["Commande", "Réception", "Facture", "Écriture"] },
  { I: ReceiptText, nom: "Ventes", montant: "128\u00a0400,00 €", note: "42 factures", v: [22, 45, 49, 47, 58, 63, 60, 68, 71, 66, 60, 57, 64, 75, 82, 79, 88, 97], chaine: ["Devis", "Livraison", "Facture", "Écriture"] },
  { I: Landmark, nom: "Banque", montant: "54\u00a0210,36 €", note: "aujourd’hui", v: [38, 52, 78, 64, 82, 70, 48, 54, 74, 60, 68, 50, 40, 62, 79, 71, 90, 96], chaine: ["Relevé", "Rapprochement", "Écriture"] },
  { I: Calculator, nom: "Comptabilité", montant: "Novembre 2026", note: "à jour", v: [40, 44, 52, 50, 58, 63, 60, 68, 66, 72, 78, 74, 82, 80, 86, 88, 91, 95], chaine: ["Écriture", "Contrôle", "Clôture"] },
];
const Chaine: React.FC = () => {
  const n = useN(), s = piste(n, EC), y = piste(n, PLAT) - 211 * s, g = piste(n, GLOBAL), t: React.CSSProperties = { position: "absolute", fontSize: 34, fontWeight: 450, letterSpacing: "-.04em", color: "#2a2c30", whiteSpace: "nowrap", top: 360 + g, lineHeight: 1.2 };
  return <Plan de={150} a={206}>
    <div style={{ position: "absolute", left: 0, top: g < -20 ? g + 20 : 0, width: 1280, height: 720, WebkitMaskImage: "linear-gradient(180deg,transparent 7%,#000 24%,#000 77%,transparent 96%)" }}>
      <div style={{ position: "absolute", left: 640 - 290 * s, top: y + (g < -20 ? -20 : g), width: 580, transformOrigin: "0 0", transform: `scale(${s})` }}>{MODULES.map((m, i) => <div key={m.nom} style={{ position: "absolute", left: 0, top: (i - 1) * 308 }}><Module {...m} id={`a${i}`} /></div>)}</div></div>
    <div style={{ ...t, right: 1280 - 293, transform: `translate(${piste(n, [[151, -190], [152, -139], [153, -120], [154, -101], [155, -87], [156, -75], [157, -64], [158, -56], [160, -43], [162, -34], [165, -24], [168, -17], [171, -11], [174, -6], [178, -2], [182, 0]])}px,-50%)`, display: "flex", gap: 8 }}><Mot de={151}>Du</Mot><Mot de={157.6}>devis</Mot><Mot de={164}>signé</Mot></div>
    <div style={{ ...t, left: 982, transform: `translate(${piste(n, [[170, 14], [173, 6], [176, 2.5], [180, 0]])}px,-50%)`, display: "flex", gap: 8 }}><Mot de={170.5}>à la</Mot><Mot de={177.4}>comptabilité.</Mot></div>
  </Plan>;
};

const Tout: React.FC = () => {
  const n = useN(), r = arrive(n, 229.6, 7), y = piste(n, [[206, 100], [207, 74], [208, 54], [209, 41], [210, 31], [212, 19], [214, 12], [217, 6], [221, 2], [226, 0]]);
  return <Plan de={206} a={259}><div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 63, ...TITRE, fontWeight: 450, letterSpacing: "-.042em", color: "#222427", transform: `translateY(${y - 2}px) scale(${piste(n, [[246, 1], [249, 0.993], [252, 0.975], [254, 0.953], [256, 0.922], [257, 0.9], [258, 0.872], [259, 0.83]])})` }}>
    <span style={{ display: "flex", gap: 14 }}><Mot de={206.6} dy={0} duree={1}>Tout</Mot><Mot de={214.4}>est</Mot><Mot de={220.4}>dans</Mot></span>
    <Rond r={36} signe="#fff" style={{ transform: `scale(${r})`, marginLeft: 4 }} /><Frappe texte="Omega" de={231.6} pas={1.25} style={{ fontWeight: 550, fontSize: 61, letterSpacing: "-.035em", transform: "translateY(3px)", marginLeft: 2 }} />
  </div></Plan>;
};

/* ── La scène en perspective : un service de plus se relie à Omega ── */
const CAM: Record<number, number[]> = { 258: [24, 28.4, -32.5, 3.3, 322, 182], 259: [24, 28.2, -29.2, 2.89, 311, 172], 260: [24, 28, -26.5, 2.57, 297.5, 164], 262: [23.9, 27.4, -23.6, 2.33, 284, 155], 264: [23.8, 26, -21.5, 2.16, 270, 151], 267: [23.6, 23.8, -18.4, 1.98, 246, 146], 276: [23.4, 19.4, -12.1, 1.63, 151, 129], 284: [24.4, 2.5, -3, 1.6, 98, 97], 286: [25.2, -6.2, 2.2, 1.61, 72, 83], 290: [25.6, -13.7, 5.7, 1.61, 51, 69.7], 300: [26.9, -20.5, 9.1, 1.61, 36, 57], 306: [28, -23.6, 10.9, 1.59, 26, 58], 312: [32.5, -25, 11, 1.52, 22, 54], 315: [38, -26, 11, 1.4, 22, 52] };
const cam = (n: number) => [0, 1, 2, 3, 4, 5].map((k) => piste(n, Object.keys(CAM).map(Number).sort((a, b) => a - b).map((i) => [i, CAM[i][k]] as [number, number])));
/** La fenêtre est dessinée trois fois plus grande puis réduite : le texte reste net sous la perspective. */
const Z = 3, D = 1600, rad = Math.PI / 180;
/** Le même calcul que la perspective CSS, pour poser le curseur (qui reste face à nous) sur un point de la fenêtre. */
const projette = ([rx, ry, rz, s, tx, ty]: number[], x: number, y: number) => {
  let a = (x - LF / 2) * s, b = (y - HF / 2) * s, c = 0; const R = (u: number, v: number, t: number) => [u * Math.cos(t * rad) - v * Math.sin(t * rad), u * Math.sin(t * rad) + v * Math.cos(t * rad)];
  [a, b] = R(a, b, rz); { const t = ry * rad, a2 = a * Math.cos(t) + c * Math.sin(t); c = -a * Math.sin(t) + c * Math.cos(t); a = a2; } [b, c] = R(b, c, rx);
  a += tx; b += ty; const k = D / (D - c); return [640 + a * k, 360 + b * k];
};
const Relie: React.FC = () => {
  const n = useN(), q = cam(n), [rx, ry, rz, s, tx, ty] = q;
  const lx = piste(n, [[258, 418], [262, 402], [266, 380], [270, 367], [273, 364], [278, 364], [280, 374], [282, 397], [284, 425], [286, 449], [288, 462], [290, 466], [303, 466], [307, 474], [312, 486]]), ly = piste(n, [[258, 214], [262, 202], [266, 188], [270, 178], [273, 176], [278, 176], [280, 186], [282, 212], [284, 246], [286, 278], [288, 297], [290, 303], [303, 303], [307, 316], [312, 332]]);
  const [cx, cy] = projette(q, lx, ly), pris = n >= 278, a = piste(n, [[277, 0], [280, 22], [284, 46], [288, 68], [292, 76], [302, 76], [307, 58], [312, 30]]), k = piste(n, [[258, 1.75], [262, 1.32], [267, 1.12], [276, 1]]) * (1 - 0.12 * arrive(n, 276, 3) + 0.12 * arrive(n, 290, 4));
  return <Plan de={259} a={315}><div style={{ position: "absolute", inset: 0, opacity: piste(n, [[309.5, 1], [312, 0.8], [313, 0.62], [314, 0.36], [315, 0]]) }}>
    <div style={{ position: "absolute", inset: 0, perspective: D, perspectiveOrigin: "640px 360px" }}><div style={{ position: "absolute", left: 640 - (LF * Z) / 2, top: 360 - (HF * Z) / 2, width: LF * Z, height: HF * Z, transform: `translate(${tx}px,${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s / Z})` }}><div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, zoom: Z }}><Liens tire={pris ? (n >= 290 ? [466, 303] : [lx, ly]) : null} relie={arrive(n, 290, 5)} /></div></div></div>
    <svg viewBox="0 0 60 60" width={80} height={80} style={{ position: "absolute", left: cx, top: cy, overflow: "visible", transformOrigin: "0 0", transform: `rotate(${a}deg) scale(${k})`, filter: "drop-shadow(0 5px 7px rgba(10,20,25,.22))" }}><path d="M1.5,1.5 L48,31.5 Q49.5,33.5 46.5,34.2 L27,38.5 L14.5,54 Q12.4,56 11.4,53 Z" fill="#1d2023" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg>
  </div></Plan>;
};

const CestTout: React.FC<{ y: number }> = ({ y }) => {
  const n = useN();
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y, display: "flex", justifyContent: "center", gap: 21, fontSize: 92, ...TITRE, color: "#26282b", transform: `translateY(-50%) scale(${piste(n, [[315, 1.72], [316, 1.51], [317, 1.34], [318, 1.22], [319, 1.165], [320, 1.13], [322, 1.085], [325, 1.045], [329, 1.015], [334, 1]])})` }}>
    <Mot de={315} dy={0}>Et</Mot><Mot de={318.8} dy={0}>c’est</Mot><Mot de={323.4} dy={0}>tout</Mot><Mot de={327.4} dy={0}>!</Mot></div>;
};
/** Les deux derniers plans n'en font qu'un : la fenêtre monte et prend la place de la phrase. */
const Fin: React.FC = () => {
  const n = useN(), y = piste(n, [[338.6, 730], [339, 520], [340, 271], [341, 238], [342, 214], [343, 198], [344, 187], [345, 180], [346, 173.5], [347, 169], [348, 165], [350, 160], [352, 156], [355, 153], [359, 150.5], [364, 150]]);
  return <Plan de={315} a={FINI}>
    {n < 341.7 && <div style={{ position: "absolute", inset: 0, opacity: 1 - borne((n - 340.3) / 1.3) }}><CestTout y={piste(n, [[332, 344], [335, 341], [337, 331], [338, 322], [339, 309], [340, 276], [341, 214], [342, 130]])} /></div>}
    {n >= 338.6 && <Camera s={0.99} x={132} y={y}>
      {n >= 341.6 && <div style={{ position: "absolute", left: 0, width: LF, top: -98, height: 60, display: "flex", alignItems: "center", justifyContent: "center", gap: 13, fontSize: 54, ...TITRE, color: "#26282b" }}><Mot de={342}>À</Mot><Mot de={344}>vous</Mot><Mot de={349.6}>de</Mot><Mot de={355}>jouer.</Mot></div>}
      <Bord m={n - 278} trait={piste(n, [[345.5, 0.26], [348, 0.36], [351, 0.45], [357, 0.62], [363, 0.85], [370, 1]])} /></Camera>}
  </Plan>;
};
const FINI = 400;
export const Extrait: React.FC<{ instants?: number[] }> = ({ instants }) => <Instants.Provider value={instants ?? null}><AbsoluteFill style={{ background: "#fff" }}><Voici /><Nom /><Reunit /><Chaine /><Tout /><Relie /><Fin /></AbsoluteFill></Instants.Provider>;
