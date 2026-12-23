import { Calculator, Landmark, ReceiptText, ShoppingCart } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { arrive, borne, Cles, Curseur, Frappe, Mot, piste, Plan, Rond, useN } from "./base";
import { Bord, HF, LF, Liens, Module } from "./logiciel";
import { Nom, Voici } from "./ouverture";

export const TITRE: React.CSSProperties = { fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.1, whiteSpace: "nowrap" };
/** Caméra à plat : la fenêtre à l'échelle s, son coin en (x, y). Positions relevées sur la référence, image par image. */
const S1: Cles = [[61, 1.6], [62, 1.425], [63, 1.323], [64, 1.247], [65, 1.19], [66, 1.149], [67, 1.12], [68, 1.097], [69, 1.08], [70, 1.066], [72, 1.044], [74, 1.03], [77, 1.015], [80, 1.004], [84, 0.997], [87, 0.995], [95, 0.995], [104, 0.99], [131, 0.99], [134, 0.982], [137, 0.975], [140, 0.967], [142, 0.958], [144, 0.944], [146, 0.921], [147, 0.904], [148, 0.88], [149, 0.845], [150, 0.8]];
const X1: Cles = [[61, -180], [62, -92], [63, -39], [64, 0], [65, 30], [66, 50], [67, 65], [68, 77], [69, 85.5], [70, 93], [72, 104], [74, 111], [77, 119], [80, 124.5], [84, 128.5], [87, 129.5], [93, 129.5], [95, 125], [97, 118], [98, 112.5], [99, 105.5], [100, 94], [101, 77], [102, 42], [103, -22], [104, -62], [105, -90], [106, -110], [107, -125], [108, -136], [110, -150], [112, -160], [114, -167], [117, -174.5], [120, -181], [123, -182], [131, -182], [134, -180], [137, -176], [140, -169], [142, -162], [144, -150], [146, -132], [147, -117], [148, -97], [149, -68], [150, -30]];
const Y1: Cles = [[61, -40], [62, 11], [63, 42], [64, 67], [65, 84], [66, 97], [67, 107], [68, 114], [69, 119], [70, 124], [72, 130], [74, 134.5], [77, 139.5], [80, 142.5], [84, 145.2], [87, 146], [93, 146], [97, 143], [99, 140], [100, 137], [101, 132], [102, 122], [103, 103], [104, 92], [105, 84], [106, 78], [108, 70.5], [110, 66], [113, 61.5], [117, 59], [122, 57.2], [124, 57], [131, 57], [134, 58], [138, 60], [141, 63], [143, 67], [145, 72], [147, 81], [148, 88], [149, 99], [150, 112]];
export const Camera: React.FC<{ s: number; x: number; y: number; children: React.ReactNode }> = ({ s, x, y, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` }}>{children}</div>;

export const Reunit: React.FC = () => {
  const n = useN(), pil = arrive(n, 72.6, 10), monte = piste(n, [[95, 0], [98, -5], [99, -14], [100, -30], [101, -40], [102, -52], [103, -70]]);
  return <Plan de={62} a={150}><Camera s={piste(n, S1)} x={piste(n, X1)} y={piste(n, Y1)}>
    {n < 104 && <div style={{ position: "absolute", left: 0, width: LF, top: -89, transform: `translateY(${monte}px)`, height: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontSize: 45.6, ...TITRE }}>
      <span style={{ display: "flex", gap: 11 }}><Mot de={63}>Il</Mot><Mot de={67}>réunit</Mot></span>
      <span style={{ display: "inline-flex", alignItems: "center", height: 55, padding: "0 21px", borderRadius: 9, background: "#f77332", color: "#fffaf0", fontSize: 32.4, fontWeight: 600, letterSpacing: "-.035em", opacity: borne((n - 72.4) / 1.8), transform: `translateX(${(1 - pil) * 46}px) scale(${1 + (1 - pil) * 0.1})` }}>toute la gestion</span></div>}
    <Bord m={n} defile trait={piste(n, [[68.5, 0], [72, 0.12], [78, 0.27], [84, 0.41], [90, 0.52], [96, 0.64], [101, 0.78], [106, 1]])} />
    <div style={{ position: "absolute", left: 1088, top: 246, ...TITRE, fontSize: 62 }}>
      <div><Mot de={102.4} dy={20} style={{ marginRight: 15 }}>de</Mot><Mot de={108.4} dy={16}>votre</Mot></div>
      <div style={{ fontSize: 44, fontWeight: 600, color: "#f1793c", marginTop: -3, letterSpacing: "-.045em" }}><Mot de={113.4} dy={14}>entreprise.</Mot></div></div>
  </Camera></Plan>;
};

/* ── La colonne des modules ── */
const PLAT: Cles = [[150, 664], [151, 589], [152, 553], [153, 528], [154, 509], [155, 494], [156, 482], [157, 473], [158, 465], [159, 459], [160, 453], [162, 445], [164, 438], [166, 431], [168, 424.5], [170, 418], [171, 413.5], [172, 409], [173, 403], [174, 395], [175, 386], [176, 374], [177, 360], [178, 341], [179, 314], [180, 278], [181, 242], [182, 214], [183, 194], [184, 178], [185, 166], [186, 157], [187, 151], [188, 147], [189, 145]];
const GLOBAL: Cles = [[190, 0], [192, -2], [194, -7], [196, -13], [197, -17], [198, -22], [199, -28], [200, -35], [201, -43], [202, -53], [203, -67], [204, -88], [205, -124], [206, -190]];
const EC: Cles = [[150, 1.416], [151, 1.341], [152, 1.282], [153, 1.235], [154, 1.194], [155, 1.163], [156, 1.139], [157, 1.123], [158, 1.109], [160, 1.083], [162, 1.065], [164, 1.05], [166, 1.036], [168, 1.024], [171, 1.01], [175, 1]];
/** Une courbe de tous les jours : la pente, plus les petites secousses de chaque point. */
const jours = (f: (t: number) => number, a: number, g: number) => Array.from({ length: 44 }, (_, k) => { const h = Math.sin((k + 1) * 12.9898 + g * 78.233) * 43758.5453, b = h - Math.floor(h); return Math.max(3, Math.min(99, f(k / 43) + (b - 0.5) * a + Math.sin(k * 0.9 + g) * a * 0.35)); });
const MODULES = [
  { I: ShoppingCart, nom: "Achats", montant: "14\u00a0870,40 €", note: "9 factures reçues", v: jours((t) => 34 + 40 * Math.sin(t * 2.5) - 6 * t, 11, 2), chaine: ["Commande reçue", "Facture lue", "Écriture passée"] },
  { I: ReceiptText, nom: "Ventes", montant: "128\u00a0400,00 €", note: "42 factures", v: jours((t) => 24 + 62 * Math.pow(t, 0.55) + 8 * Math.sin(t * 7), 8, 5), chaine: ["Devis signé", "Facture émise", "Écriture passée"] },
  { I: Landmark, nom: "Banque", montant: "54\u00a0210,36 €", note: "aujourd’hui", v: jours((t) => 52 + 26 * Math.sin(t * 8.4 + 0.3) + 18 * t, 12, 9), chaine: ["Relevé lu", "Facture pointée", "Écriture passée"] },
  { I: Calculator, nom: "Comptabilité", montant: "Novembre 2026", note: "à jour", v: jours((t) => 38 + 50 * t, 9, 13), chaine: ["Écriture passée", "Mois prêt"] },
];
export const Chaine: React.FC = () => {
  const n = useN(), s = piste(n, EC), y = piste(n, PLAT) - 211 * s, g = piste(n, GLOBAL), t: React.CSSProperties = { position: "absolute", fontSize: 34, fontWeight: 450, letterSpacing: "-.04em", color: "#2a2c30", whiteSpace: "nowrap", top: 360, lineHeight: 1.2 };
  return <Plan de={150} a={206}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${g < -20 ? g + 20 : 0}px)`, width: 1280, height: 720, WebkitMaskImage: "linear-gradient(180deg,transparent 7%,#000 24%,#000 77%,transparent 96%)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 580, transformOrigin: "0 0", transform: `translate(${640 - 290 * s}px,${y + (g < -20 ? -20 : g)}px) scale(${s})` }}>{MODULES.map((m, i) => <div key={m.nom} style={{ position: "absolute", left: 0, top: (i - 1) * 308 }}><Module {...m} id={`a${i}`} /></div>)}</div></div>
    <div style={{ ...t, right: 1280 - 293, transform: `translate(${piste(n, [[151, -190], [152, -139], [153, -120], [154, -101], [155, -87], [156, -75], [157, -64], [158, -56], [160, -43], [162, -34], [165, -24], [168, -17], [171, -11], [174, -6], [178, -2], [182, 0]])}px,calc(-50% + ${g}px))`, display: "flex", gap: 8 }}><Mot de={151}>Du</Mot><Mot de={157.6}>devis</Mot><Mot de={164}>signé</Mot></div>
    <div style={{ ...t, left: 982, transform: `translate(${piste(n, [[170, 14], [173, 6], [176, 2.5], [180, 0]])}px,calc(-50% + ${g}px))`, display: "flex", gap: 8 }}><Mot de={170.5}>à la</Mot><Mot de={177.4}>comptabilité.</Mot></div>
  </Plan>;
};

export const Tout: React.FC = () => {
  const n = useN(), r = arrive(n, 229.6, 7), y = piste(n, [[206, 100], [207, 74], [208, 54], [209, 41], [210, 31], [212, 19], [214, 12], [217, 6], [221, 2], [226, 0]]);
  return <Plan de={206} a={259}><div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 63, ...TITRE, fontWeight: 450, color: "#222427", transform: `translateY(${y - 2}px) scale(${piste(n, [[246, 1], [249, 0.993], [252, 0.975], [254, 0.953], [256, 0.922], [257, 0.9], [258, 0.872], [259, 0.83]])})` }}>
    <span style={{ display: "flex", gap: 14 }}><Mot de={206.6} dy={0} duree={1}>Tout</Mot><Mot de={214.4}>est</Mot><Mot de={220.4}>dans</Mot></span>
    <Rond r={36} signe="#fff" style={{ transform: `scale(${r})`, marginLeft: 4 }} /><Frappe texte="Omega" de={231.6} pas={1.25} style={{ fontWeight: 550, fontSize: 61, letterSpacing: "-.035em", transform: "translateY(3px)", marginLeft: 2 }} />
  </div></Plan>;
};

/* ── La scène en perspective : un service de plus se relie à Omega ── */
const CAM: Record<number, number[]> = { 258: [25.4, 25, -32.6, 3.3, 190, 199], 259: [25.4, 25, -29.4, 2.92, 188.6, 187], 260: [25.4, 25, -26.6, 2.6, 188.1, 178], 261: [25.4, 25, -23.96, 2.35, 188.09, 171.01], 262: [25.4, 25, -21.86, 2.16, 188.23, 164.58], 263: [25.4, 25, -20.39, 2.04, 188.58, 160.06], 264: [25.68, 25.14, -19.73, 1.96, 190.2, 157.32], 266: [25.64, 25.02, -18.08, 1.83, 190.59, 152.24], 268: [25.12, 24.54, -16.68, 1.75, 188.5, 148.96], 271: [24.87, 23.55, -15.14, 1.68, 182.98, 144.32], 274: [24.95, 21.93, -13.75, 1.64, 174.21, 138.77], 277: [25.09, 19.53, -12.1, 1.62, 160.57, 131.33], 280: [25.78, 15.29, -9.84, 1.6, 139.8, 120.53], 281: [26.32, 13.51, -9.03, 1.59, 132.12, 116.83], 282: [26.43, 11.31, -7.81, 1.59, 120.74, 110.9], 283: [26.69, 8.27, -6.18, 1.59, 105.15, 103.16], 284: [26.43, 1.56, -2.48, 1.58, 72.47, 86.89], 285: [27.23, -3.51, 0.27, 1.57, 43.89, 72.69], 286: [27.32, -6.11, 1.65, 1.57, 30.46, 66.07], 288: [27.39, -9.59, 3.46, 1.56, 13.68, 57.76], 290: [27.52, -12.33, 4.88, 1.55, 0.61, 51.27], 293: [27.75, -15.26, 6.4, 1.54, -12.66, 44.49], 297: [28.01, -18, 7.75, 1.53, -24.57, 38.69], 301: [28.46, -19.9, 8.72, 1.52, -31.62, 35.08], 306: [28.91, -21.95, 9.65, 1.5, -33.75, 32.12], 309: [30.17, -23.61, 10.42, 1.48, -32.64, 32.79], 311: [31.67, -23.83, 10.53, 1.45, -29.16, 34.11], 312: [33.01, -23.97, 10.62, 1.43, -25.47, 35.58], 313: [35.26, -23.93, 10.86, 1.39, -19.03, 38.16], 314: [39.16, -24.34, 11.23, 1.34, -8.78, 42.34], 315: [43.5, -24.6, 11.6, 1.29, 2, 47] };
const cam = (n: number) => [0, 1, 2, 3, 4, 5].map((k) => piste(n, Object.keys(CAM).map(Number).sort((a, b) => a - b).map((i) => [i, CAM[i][k]] as [number, number])));
/** La fenêtre est dessinée trois fois plus grande puis réduite : le texte reste net sous la perspective. */
const Z = 3, D = 1600, rad = Math.PI / 180;
/** Le même calcul que la perspective CSS, pour poser le curseur (qui reste face à nous) sur un point de la fenêtre. */
const projette = ([rx, ry, rz, s, tx, ty]: number[], x: number, y: number) => {
  let a = (x - LF / 2) * s, b = (y - HF / 2) * s, c = 0; const R = (u: number, v: number, t: number) => [u * Math.cos(t * rad) - v * Math.sin(t * rad), u * Math.sin(t * rad) + v * Math.cos(t * rad)];
  [a, b] = R(a, b, rz); { const t = ry * rad, a2 = a * Math.cos(t) + c * Math.sin(t); c = -a * Math.sin(t) + c * Math.cos(t); a = a2; } [b, c] = R(b, c, rx);
  a += tx; b += ty; const k = D / (D - c); return [640 + a * k, 360 + b * k];
};
export const Relie: React.FC = () => {
  const n = useN(), q = cam(n), [rx, ry, rz, s, tx, ty] = q;
  const lx = piste(n, [[259, 450], [260, 449], [261, 443], [262, 437], [264, 431], [266, 426], [268, 422], [270, 420], [272, 418], [276, 420], [278, 426], [280, 432], [281, 436], [282, 442], [283, 448], [284, 459], [285, 469], [286, 477], [288, 489], [290, 498], [294, 505], [298, 508], [302, 509], [304, 508], [306, 508], [308, 516], [310, 529], [312, 534], [315, 516]]), ly = piste(n, [[259, 221], [260, 213], [261, 207], [262, 204], [264, 201], [266, 200], [268, 199], [270, 196], [272, 195], [276, 195], [278, 198], [280, 202], [281, 206], [282, 215], [283, 229], [284, 252], [285, 276], [286, 291], [288, 305], [290, 309], [294, 311], [298, 312], [302, 315], [304, 317], [306, 319], [308, 324], [310, 331], [312, 335], [315, 332]]);
  const [cx, cy] = projette(q, lx, ly), pris = n >= 276.5, pose = piste(n, [[285, 0], [287, 0.18], [288.5, 0.6], [290, 0.92], [292, 1]]), a = piste(n, [[259, -8], [260, -8], [261, -8], [262, -8], [264, -7], [266, -6], [268, -5], [270, -5], [272, -5], [276, -4], [278, -3], [280, 0], [281, 4], [282, 8], [283, 17], [284, 29], [285, 41], [286, 47], [288, 56], [290, 59], [294, 61], [298, 62], [302, 62], [304, 60], [306, 54], [308, 43], [310, 20], [312, 8], [315, 2]]), k = piste(n, [[259, 1.40], [260, 1.27], [261, 1.22], [262, 1.18], [264, 1.08], [266, 0.97], [268, 0.90], [270, 0.84], [272, 0.80], [276, 0.80], [278, 0.80], [280, 0.80], [281, 0.82], [282, 0.83], [283, 0.85], [284, 0.85], [285, 0.85], [286, 0.85], [288, 0.83], [290, 0.81], [294, 0.79], [298, 0.78], [302, 0.80], [304, 0.82], [306, 0.83], [308, 0.84], [310, 0.84], [312, 0.82], [315, 0.80]]);
  return <Plan de={259} a={315}><div style={{ position: "absolute", inset: 0, opacity: piste(n, [[309.5, 1], [312, 0.8], [313, 0.62], [314, 0.36], [315, 0]]) }}>
    <div style={{ position: "absolute", inset: 0, perspective: D, perspectiveOrigin: "640px 360px" }}><div style={{ position: "absolute", left: 640 - (LF * Z) / 2, top: 360 - (HF * Z) / 2, width: LF * Z, height: HF * Z, transform: `translate(${tx}px,${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s / Z})` }}><div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, zoom: Z }}><Liens tire={pris ? [lx + (515.5 - lx) * pose, ly + (311 - ly) * pose] : null} relie={pose} /></div></div></div>
    <Curseur x={cx} y={cy} a={a} k={k} />
  </div></Plan>;
};

const CestTout: React.FC<{ y: number }> = ({ y }) => {
  const n = useN();
  return <div style={{ position: "absolute", left: 0, width: 1280, top: 0, display: "flex", justifyContent: "center", gap: 21, fontSize: 92, ...TITRE, color: "#26282b", transform: `translateY(calc(${y}px - 50%)) scale(${piste(n, [[315, 1.72], [316, 1.51], [317, 1.34], [318, 1.22], [319, 1.165], [320, 1.13], [322, 1.085], [325, 1.045], [329, 1.015], [334, 1]])})` }}>
    <Mot de={315} dy={0}>Et</Mot><Mot de={318.8} dy={0}>c’est</Mot><Mot de={323.4} dy={0}>tout</Mot><Mot de={327.4} dy={0}>!</Mot></div>;
};
/** Les deux derniers plans n'en font qu'un : la fenêtre monte et prend la place de la phrase. */
export const Fin: React.FC<{ a?: number }> = ({ a = FINI }) => {
  const n = useN(), y = piste(n, [[333.5, 742], [335, 728], [336.5, 684], [338, 580], [339, 456], [340, 336], [341, 264], [342, 224], [343, 202], [344, 189.5], [345, 181.5], [347, 170.5], [349, 163.5], [351, 159], [355, 154], [361, 151], [364, 150]]);
  return <Plan de={315} a={a}><div style={{ position: "absolute", inset: 0, transform: `scale(${a < FINI ? piste(n, [[366, 1], [368, 0.997], [370, 0.99], [372, 0.976], [373, 0.963], [374, 0.942], [375, 0.908], [376, 0.86]]) : 1})` }}>
    {n < 340 && <div style={{ position: "absolute", inset: 0, opacity: 1 - borne((n - 336.8) / 2.6) }}><CestTout y={piste(n, [[334, 344], [335.5, 341], [337, 330], [338.5, 304], [340, 256]])} /></div>}
    {n >= 333.5 && <Camera s={0.99} x={132} y={y}>
      {n >= 340 && <div style={{ position: "absolute", left: 0, width: LF, top: -98, height: 60, display: "flex", alignItems: "center", justifyContent: "center", gap: 13, fontSize: 54, ...TITRE, color: "#26282b" }}><Mot de={340.4}>À vous</Mot><Mot de={345.4}>de</Mot><Mot de={350.8}>jouer.</Mot></div>}
      <Bord m={n - 279} trait={piste(n, [[345.5, 0.26], [348, 0.36], [351, 0.45], [357, 0.62], [363, 0.85], [370, 1]])} /></Camera>}
  </div></Plan>;
};
const FINI = 400;
export const Extrait: React.FC = () => <AbsoluteFill style={{ background: "#fff" }}><Voici /><Nom /><Reunit /><Chaine /><Tout /><Relie /><Fin /></AbsoluteFill>;
