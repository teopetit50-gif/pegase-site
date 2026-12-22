import React from "react";
import { ROUGE } from "./base5";

/**
 * Les dessins d'architecte, au trait : un plan de rez-de-chaussée, une coupe, une façade. Tout se TRACE : `k` va de 0 à 1.
 * Aucune cote chiffrée : des axes (A, B, C, 1, 2, 3), les noms des pièces, un cartouche.
 */
type Trait = [d: string, ep: number, debut: number, duree: number, coul?: string, fin?: string];
const ENCRE = "#17171a", FIN = "#8f8f96", CLAIR = "#c9c9cf";
const borne = (x: number) => Math.min(1, Math.max(0, x)), doux = (x: number) => 1 - (1 - x) ** 3;
const Traits: React.FC<{ l: Trait[]; k: number }> = ({ l, k }) => (<>{l.map(([d, ep, a, n, c = ENCRE, bout = "butt"], i) => { const u = doux(borne((k - a) / n)); return u > 0 ? <path key={i} d={d} pathLength={1} fill="none" stroke={c} strokeWidth={ep} strokeLinecap={bout as "butt"} strokeDasharray={u >= 1 ? undefined : `${u} 1`} /> : null; })}</>);
const Paraitre: React.FC<{ k: number; a: number; children: React.ReactNode }> = ({ k, a, children }) => { const u = borne((k - a) / 0.12); return u > 0 ? <g opacity={u}>{children}</g> : null; };

const h = (x: number, y: number, X: number) => `M${x} ${y}H${X}`, v = (x: number, y: number, Y: number) => `M${x} ${y}V${Y}`;
/** Murs porteurs : ils s'arrêtent aux baies. */
const MURS: Trait[] = [
  [h(55, 70, 112), 10, 0.0, 0.1], [h(182, 70, 292), 10, 0.05, 0.12], [h(362, 70, 440), 10, 0.1, 0.1], [h(536, 70, 585), 10, 0.14, 0.08], [v(580, 70, 118), 10, 0.18, 0.08], [v(580, 196, 250), 10, 0.22, 0.08], [h(585, 250, 548), 10, 0.26, 0.07], [h(424, 250, 395), 10, 0.28, 0.07],
  [v(400, 250, 270), 10, 0.3, 0.06], [v(400, 326, 345), 10, 0.32, 0.06], [h(405, 340, 338), 10, 0.33, 0.08], [h(256, 340, 214), 10, 0.36, 0.07], [h(166, 340, 55), 10, 0.38, 0.1], [v(60, 345, 312), 10, 0.42, 0.06], [v(60, 268, 146), 10, 0.44, 0.1], [v(60, 98, 65), 10, 0.48, 0.06],
];
const CLOISONS: Trait[] = [
  [v(230, 70, 198), 5, 0.3, 0.12], [v(230, 242, 340), 5, 0.34, 0.12], [h(60, 190, 168), 5, 0.36, 0.1], [h(204, 190, 230), 5, 0.42, 0.05], [h(60, 250, 168), 5, 0.4, 0.1], [h(204, 250, 230), 5, 0.46, 0.05], [v(145, 190, 206), 5, 0.44, 0.04], [v(145, 238, 250), 5, 0.46, 0.04], [v(400, 70, 128), 5, 0.38, 0.08], [h(230, 205, 292), 5, 0.42, 0.08],
];
const baieH = (x: number, X: number, y: number, a: number): Trait[] => [[h(x, y - 4, X), 1.2, a, 0.1], [h(x, y, X), 1.2, a + 0.02, 0.1], [h(x, y + 4, X), 1.2, a + 0.04, 0.1]];
const baieV = (x: number, y: number, Y: number, a: number): Trait[] => [[v(x - 4, y, Y), 1.2, a, 0.1], [v(x, y, Y), 1.2, a + 0.02, 0.1], [v(x + 4, y, Y), 1.2, a + 0.04, 0.1]];
const BAIES: Trait[] = [...baieH(112, 182, 70, 0.3), ...baieH(292, 362, 70, 0.33), ...baieH(440, 536, 70, 0.36), ...baieV(580, 118, 196, 0.4), ...baieH(424, 548, 250, 0.43), ...baieV(400, 270, 326, 0.46), ...baieH(256, 338, 340, 0.48), ...baieV(60, 268, 312, 0.5), ...baieV(60, 98, 146, 0.52)];
const PORTES: Trait[] = [
  ["M168 190V154", 1.8, 0.5, 0.08], ["M168 154A36 36 0 0 1 204 190", 1, 0.53, 0.1, FIN], ["M168 250V286", 1.8, 0.52, 0.08], ["M168 286A36 36 0 0 0 204 250", 1, 0.55, 0.1, FIN], ["M145 206H113", 1.8, 0.54, 0.08], ["M113 206A32 32 0 0 0 145 238", 1, 0.57, 0.1, FIN], ["M166 340V292", 1.8, 0.56, 0.08], ["M166 292A48 48 0 0 1 214 340", 1, 0.59, 0.1, FIN],
];
const rect = (x: number, y: number, w: number, H: number, r = 0) => r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${H - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(H - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z` : `M${x} ${y}h${w}v${H}h${-w}z`;
const MEUBLES: Trait[] = [
  [rect(82, 84, 62, 78, 5), 1.1, 0.6, 0.14, FIN], [rect(87, 88, 24, 15, 4), 1, 0.66, 0.1, FIN], [rect(115, 88, 24, 15, 4), 1, 0.67, 0.1, FIN], ["M82 112H144", 1, 0.68, 0.08, FIN],
  [rect(76, 258, 72, 54, 5), 1.1, 0.62, 0.14, FIN], [rect(80, 262, 15, 21, 4), 1, 0.68, 0.1, FIN], [rect(80, 287, 15, 21, 4), 1, 0.69, 0.1, FIN], ["M102 258V312", 1, 0.7, 0.08, FIN],
  [rect(68, 198, 34, 44, 7), 1.1, 0.64, 0.12, FIN], [rect(74, 204, 22, 32, 9), 1, 0.7, 0.1, FIN],
  [rect(236, 77, 158, 24), 1.1, 0.6, 0.14, FIN], [rect(262, 81, 28, 15, 3), 1, 0.68, 0.1, FIN], ["M334 89m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0", 1, 0.7, 0.08, FIN], ["M350 89m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0", 1, 0.71, 0.08, FIN], [rect(270, 128, 88, 30, 3), 1.1, 0.64, 0.14, FIN],
  [rect(430, 104, 78, 44, 4), 1.1, 0.62, 0.14, FIN], ...[442, 462, 482].flatMap((x, i): Trait[] => [[rect(x, 92, 14, 9, 3), 1, 0.7 + i * 0.01, 0.08, FIN], [rect(x, 151, 14, 9, 3), 1, 0.71 + i * 0.01, 0.08, FIN]]),
  [rect(470, 206, 86, 30, 7), 1.1, 0.66, 0.14, FIN], ["M513 206V236", 1, 0.74, 0.06, FIN], [rect(496, 178, 36, 18, 4), 1, 0.72, 0.1, FIN],
];
const TERRASSE: Trait[] = [[`M400 340H580V250`, 1.2, 0.58, 0.16, FIN], ...Array.from({ length: 11 }, (_, i): Trait => [`M${416 + i * 15} 255V340`, 0.8, 0.62 + i * 0.012, 0.1, CLAIR])];
const AXES_X = [60, 230, 400, 580], AXES_Y = [70, 205, 340];
const AXES: Trait[] = [...AXES_X.map((x, i): Trait => [v(x, 30, 372), 0.8, 0.02 + i * 0.03, 0.2, CLAIR]), ...AXES_Y.map((y, i): Trait => [h(30, y, 606), 0.8, 0.06 + i * 0.03, 0.2, CLAIR])];

export const PlanMaison: React.FC<{ k: number; coupe?: number; style?: React.CSSProperties }> = ({ k, coupe = k, style }) => (
  <svg viewBox="6 4 620 384" style={{ display: "block", width: "100%", height: "100%", ...style }}>
    <g strokeDasharray="9 4 2 4"><Traits l={AXES} k={k} /></g>
    {AXES_X.map((x, i) => <Paraitre key={x} k={k} a={0.04 + i * 0.03}><circle cx={x} cy={20} r={10} fill="#fff" stroke={FIN} strokeWidth={1} /><text x={x} y={24} textAnchor="middle" fontSize={11} fontWeight={600} fill={ENCRE}>{"ABCD"[i]}</text></Paraitre>)}
    {AXES_Y.map((y, i) => <Paraitre key={y} k={k} a={0.08 + i * 0.03}><circle cx={20} cy={y} r={10} fill="#fff" stroke={FIN} strokeWidth={1} /><text x={20} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={ENCRE}>{i + 1}</text></Paraitre>)}
    <Traits l={TERRASSE} k={k} /><Traits l={MEUBLES} k={k} /><Traits l={BAIES} k={k} /><Traits l={PORTES} k={k} /><Traits l={CLOISONS} k={k} /><Traits l={MURS} k={k} />
    {([["Chambre", 188, 112], ["Chambre", 110, 327], ["Bain", 122, 232], ["Cuisine", 284, 186], ["Séjour", 446, 194], ["Entrée", 286, 290], ["Terrasse", 490, 304]] as const).map(([n, x, y], i) => <Paraitre key={i} k={k} a={0.74 + i * 0.02}><rect x={x - n.length * 3.1 - 5} y={y - 11} width={n.length * 6.2 + 10} height={16} rx={4} fill="#fff" /><text x={x} y={y + 1} textAnchor="middle" fontSize={11} fontWeight={600} letterSpacing="-.01em" fill={ENCRE}>{n}</text></Paraitre>)}
    {coupe > 0 ? <g><path d="M330 44V366" pathLength={1} stroke={ROUGE} strokeWidth={1.8} fill="none" strokeDasharray={`${doux(borne((coupe - 0.55) / 0.3))} 1`} />{([44, 366] as const).map((y, i) => <Paraitre key={y} k={coupe} a={0.6 + i * 0.2}><path d={`M330 ${y}l12 -6v12z`} fill={ROUGE} /><text x={348} y={y + 4} fontSize={12} fontWeight={700} fill={ROUGE}>A</text></Paraitre>)}</g> : null}
  </svg>
);

const COUPE: Trait[] = [
  ["M0 118H240", 2.4, 0, 0.2], ["M34 118V60", 5, 0.1, 0.15], ["M206 118V60", 5, 0.14, 0.15], ["M24 64L120 20L216 64", 4.5, 0.22, 0.25], ["M34 112H206", 4, 0.3, 0.2], ["M36 66H204", 2, 0.4, 0.16], ["M124 112V66", 3, 0.42, 0.12], ["M60 62L120 34L180 62", 1, 0.5, 0.2, FIN], ["M120 34V66", 1, 0.55, 0.1, FIN], ["M90 48V66M150 48V66", 1, 0.58, 0.1, FIN],
  ["M52 112V84H74V112", 1.2, 0.6, 0.15, FIN], ["M140 112V96H178V112", 1.2, 0.64, 0.15, FIN], ["M190 92V76", 1.4, 0.66, 0.1, FIN], ...Array.from({ length: 16 }, (_, i): Trait => [`M${4 + i * 15.4} 130l10 -11`, 0.9, 0.6 + i * 0.012, 0.1, CLAIR]),
];
export const Coupe: React.FC<{ k: number }> = ({ k }) => <svg viewBox="-4 8 248 128" style={{ display: "block", width: "100%", height: "100%" }}><Traits l={COUPE} k={k} /></svg>;
const FACADE: Trait[] = [
  ["M0 118H240", 2.2, 0, 0.2], [rect(46, 58, 150, 60), 2, 0.12, 0.25], ["M36 60L70 24H172L206 60Z", 2, 0.22, 0.28], ["M148 34V16H162V26", 1.6, 0.4, 0.12], [rect(60, 74, 26, 26), 1.4, 0.44, 0.14], ["M73 74V100M60 87H86", 1, 0.5, 0.1, FIN], [rect(98, 78, 20, 40), 1.6, 0.48, 0.14], [rect(130, 72, 54, 46), 1.4, 0.5, 0.16], ["M157 72V118", 1, 0.56, 0.1, FIN],
  ...Array.from({ length: 6 }, (_, i): Trait => [`M${66 - i * 4.4} ${30 + i * 5}H${176 + i * 4.4}`, 0.7, 0.5 + i * 0.03, 0.14, CLAIR]), ["M222 118V84", 1.4, 0.6, 0.1, FIN], ["M222 86m-15 -8a15 18 0 1 0 30 0a15 18 0 1 0 -30 0", 1.2, 0.64, 0.16, FIN], ["M18 118V96", 1.2, 0.66, 0.1, FIN], ["M18 94m-10 -5a10 12 0 1 0 20 0a10 12 0 1 0 -20 0", 1.1, 0.7, 0.16, FIN],
];
export const Facade: React.FC<{ k: number }> = ({ k }) => <svg viewBox="-4 8 248 118" style={{ display: "block", width: "100%", height: "100%" }}><Traits l={FACADE} k={k} /></svg>;
