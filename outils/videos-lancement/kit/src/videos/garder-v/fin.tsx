import React from "react";
import { borne, Cles, O, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Croissant, ECLAT_CLAIR } from "../extrait/ouverture";
import * as D from "../film/mesures";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { piste, tient } from "../film/suit";
import { Horloge } from "../travail/base";
import { F, LA, MX, N } from "./base";

/** LA FIN, en hauteur : le même signe, la même barre qui découvre le nom, aux mêmes instants. La signature est dessous, sur deux lignes ; l'appel offert, sur trois. */
export const Y_LOGO = 480, CLIC_APPEL = [527, 606] as const;
/** Le signe finit en XM, la barre en XB. Les trajets sont ceux de la version large, ramenés à cette largeur. */
const XM = 158, XB = 622, RM = 58, NOM = 112, K = 0.8, px = (x: number) => XM + ((x - 331) * (MX - XM)) / 309, pb = (x: number) => XM + ((x - 331) * (XB - XM)) / 385;
const XS: Cles = [[1396, 640], [1400, 638], [1405, 629], [1408, 617], [1410, 604], [1412, 584], [1414, 552], [1415, 522], [1416, 481], [1417, 436], [1418, 404], [1419, 384], [1421, 360], [1424, 343], [1428, 333], [1434, 330], [1442, 331]], RS: Cles = [[1396, 196], [1397, 170], [1398, 151], [1399, 141], [1401, 126], [1403, 116], [1406, 106], [1410, 95], [1414, 85], [1416, 76], [1418, 67], [1421, 60.6], [1424, 57.4], [1430, 55], [1440, 54]];
const XL: Cles = [[1413.6, 262], [1414.4, 300], [1415.2, 366], [1416, 458], ...([[1417, 512], [1418, 558], [1419.4, 598], [1421, 628], [1424, 655], [1430, 672], [1440, 682], [1450, 685]] as Cles).map(([t, v]) => [t, v + 31 * borne((t - 1414) / 10)] as [number, number])];
const borde = (r: number) => 300 * (1 - Math.exp(-r / 300)), RECUL_LOGO = tient([[1449, 1], ...D.LOGO_S.filter(([t]) => t > 1450), [1490, 0.77]], 1449, 1474), RECUL_APPEL = tient([[1490, 1.15], ...D.START_S.map(([t, v]) => [t, v > 1 ? 1 + (v - 1) * 0.4 : v] as [number, number]), [1558, 0.984]], 1516, 1560);
const Recul: React.FC<{ s: number; y: number; children: React.ReactNode }> = ({ s, y, children }) => <div style={{ position: "absolute", inset: 0, transformOrigin: `${MX}px ${y}px`, transform: `scale(${s})` }}>{children}</div>;

/** La lumière qui sort de la barre : elle part de ses deux coins, s'évase et s'éteint doucement. */
const TONS = ["#f9a273", "#fab48d", "#fbc5a6", "#fcd6c0", "#fde4d6", "#fef0e8", "#fff8f4"];
const Souffle: React.FC<{ x: number; h: number; l: number; sens: 1 | -1; vif: number }> = ({ x, h, l, sens, vif }) => <svg width={400} height={400} viewBox="0 -200 400 400" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transformOrigin: "0 0", transform: `translate(${x}px,${Y_LOGO}px) scale(${(sens * l) / 380},${h / 161}) translateY(-200px)` }}>
  <defs><radialGradient id={`vf${sens}`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={380} gradientTransform="scale(1.06,.46)">{[[0, 1], [0.2, 1], [0.36, 0.9], [0.52, 0.68], [0.7, 0.38], [0.86, 0.13], [1, 0]].map(([p, o], k) => <stop key={k} offset={p} stopColor={TONS[k]} stopOpacity={o} />)}</radialGradient>
    <linearGradient id={`vh${sens}`} x1="0" x2="1"><stop offset="0" stopColor="#f58048" /><stop offset=".5" stopColor="#f0733a" /><stop offset="1" stopColor="#c55a26" stopOpacity="0" /></linearGradient>
    <filter id={`vb${sens}`} x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="15" /></filter><filter id={`vc${sens}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0 5" /></filter><clipPath id={`vd${sens}`}><rect x={0} y={-200} width={440} height={400} /></clipPath></defs>
  <g clipPath={`url(#vd${sens})`}><path d="M-30,-74L20,-80C80,-112 170,-134 260,-124C340,-112 392,-60 392,0C392,60 340,112 260,124C170,134 80,112 20,80L-30,74Z" fill={`url(#vf${sens})`} filter={`url(#vb${sens})`} />{vif > 0.01 && <rect x={-20} y={-74} width={420} height={148} fill={`url(#vh${sens})`} opacity={vif} filter={`url(#vc${sens})`} />}</g>
</svg>;

const SIGNATURE: [string, number][][] = [[["Remplacez", 1416.6], ["votre", 1421.4], ["logiciel,", 1425]], [["ou", 1432], ["gardez-le.", 1435]]];
const Promesse: React.FC = () => {
  const i = useI(); if (i < 1396 || i >= 1486) return null; const n = i - 1384, g = piste(i, RECUL_LOGO), an = 1 - piste(i, [[1408, 0], [1411, 0.18], [1414, 0.42], [1416, 0.62], [1418, 0.84], [1421, 1]]), eclat = 1 - borne((n - 12) / 6), r = RM + ((piste(i, RS) - 54) * (170 - RM)) / 142, xs = px(piste(i, XS)), xl = pb(piste(i, XL));
  const hl = 1.1 * piste(i, [[1414, 250], [1416, 225], [1418, 198], [1421, 180], [1426, 168], [1434, 162], [1450, 161]]), queue = Math.min(piste(i, [[1414, 900], [1416, 760], [1418, 600], [1419.4, 380], [1421, 150], [1422.4, 24], [1423, 0]]), xl - 40), nait = borne((i - 1413.6) / 1.4), faisceau = 0.2 * piste(i, [[1421.6, 0], [1423, 30], [1424, 72], [1426, 150], [1430, 262], [1436, 330], [1444, 368], [1452, 380]]);
  return <Recul s={g} y={560}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${xs - 640 * K}px,${Y_LOGO - 360 * K}px) scale(${K})`, opacity: an }}>
      {n > 12.5 && <Croissant r={borde(piste(n, [[12, 215], [13, 304], [14, 379], [15, 432], [17, 502], [19, 550], [22, 611], [26, 690], [30, 780], [36, 920]]))} c="#2c1603" o={borne((n - 12.4) / 0.6)} dx={0} dy={0} trou={0.92} flou={26} />}
      <Croissant r={borde(piste(n, [[12, 205], [13, 236], [14, 276], [15, 309], [17, 346], [19, 375], [22, 404], [26, 456], [30, 530], [36, 660]]))} c="#7c3c12" o={1} dx={piste(n, [[14, 0.27], [22, 0.25], [30, 0.12]])} dy={piste(n, [[14, 0.2], [22, 0.17], [30, 0.07]])} trou={piste(n, [[14, 0.86], [22, 0.86], [30, 0.93]])} flou={piste(n, [[12, 46], [15, 30], [30, 40]])} />
      <Croissant r={borde(piste(n, [[13, 120], [14, 140], [15, 159], [17, 188], [19, 208], [22, 237], [26, 316], [30, 452], [32, 640], [36, 1000]]))} c="#76390f" o={borne((n - 13.5) / 3)} dx={piste(n, [[14, -0.24], [22, -0.22], [30, -0.08]])} dy={piste(n, [[14, -0.2], [22, -0.18], [30, -0.05]])} trou={piste(n, [[14, 0.88], [22, 0.88], [30, 0.96]])} flou={piste(n, [[14, 18], [22, 26], [31, 44]])} /></div>
    {/* le nom n'existe qu'à gauche de la barre : c'est elle qui le découvre */}
    {i > 1414 && <div style={{ position: "absolute", left: 0, top: Y_LOGO - 110, width: LA, height: 220, clipPath: `inset(0 ${LA - xl}px 0 0)` }}><div style={{ position: "absolute", left: XM + 84, top: 110, fontSize: NOM, ...TITRE, lineHeight: 1, color: N, transform: `translate(${1.2 * piste(i, [[1416, 70], [1418, 40], [1421, 18], [1424, 8], [1430, 1.5], [1436, 0]])}px,calc(-50% + 4px))` }}>Omega</div></div>}
    {eclat > 0 && <i style={{ position: "absolute", left: xs - r * 1.75, top: Y_LOGO - r * 1.75, width: r * 3.5, height: r * 3.5, borderRadius: "50%", opacity: eclat, background: ECLAT_CLAIR }} />}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${xs - RM}px,${Y_LOGO - RM}px) scale(${r / RM})` }}><Rond r={RM} signe="#fff" /></div>
    {i > 1413.6 && queue > 0.5 && <div style={{ opacity: nait }}><Souffle x={xl} h={hl} l={queue} sens={-1} vif={piste(i, [[1414, 1], [1415.4, 1], [1416, 0.92], [1417, 0.6], [1418, 0.24], [1419, 0.06], [1420, 0]])} /></div>}
    {faisceau > 0.5 && <Souffle x={xl + 5} h={hl} l={faisceau} sens={1} vif={0} />}
    {i > 1413.6 && <i style={{ position: "absolute", left: 0, top: 0, width: 5, height: 200, transformOrigin: "0 0", transform: `translate(${xl}px,${Y_LOGO - hl / 2}px) scale(${piste(i, [[1414, 2.8], [1416, 2.2], [1418, 1.3], [1421, 1], [1424, 1]])},${hl / 200})`, background: O, opacity: nait }} />}
    {i > 1416 && SIGNATURE.map((L, k) => <div key={k} style={{ position: "absolute", left: 0, width: LA, top: 640 + 62 * k - 35, height: 70, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 50, ...TITRE, color: N }}>{L.map(([m, d]) => <M key={m} de={d} dy={22}>{m}</M>)}</div>)}
  </Recul>;
};
const ligne = (y: number): React.CSSProperties => ({ position: "absolute", left: 0, width: LA, top: y - 60, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 80, ...TITRE, color: N });
const Appel: React.FC = () => { const i = useI(); return i < 1490 ? null : <Recul s={piste(i, RECUL_APPEL)} y={600}>
  <div style={ligne(492)}><M de={1490.4} dy={26}>Réservez</M><M de={1495} dy={26}>votre</M></div><div style={ligne(600)}><Cle de={1498} t={104}>appel offert</Cle></div><div style={ligne(708)}><M de={1507} dy={26}>sur</M><M de={1511.4} dy={26}>omegaai.fr.</M></div>
</Recul>; };
export const FinV: React.FC = () => <Horloge i={(t) => (t < F.appel ? t - F.logo + 1396 : 1490 + Math.min(44, t - F.appel))}><Promesse /><Appel /></Horloge>;
