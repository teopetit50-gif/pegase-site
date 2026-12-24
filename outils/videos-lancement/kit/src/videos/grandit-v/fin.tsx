import React from "react";
import { borne, Cles, O, Rond, useClair } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Croissant, ECLAT_CLAIR } from "../extrait/ouverture";
import * as D from "../film/mesures";
import { M, PlanI, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { piste, tient } from "../film/suit";

/* ── LA FIN EN HAUTEUR. Mêmes instants et mêmes gestes que `Promesse` et `Appel` (film/final.tsx) ; tout tient dans 720 × 1280.
      La phrase est sous le nom, et non à sa droite : la barre de lumière se couche, elle découvre le nom de haut en bas, et sa lumière descend sur la phrase. ── */
export const MX = 360, YL = 480;
/** Tout le plan s'éloigne ou s'approche autour d'un point. */
const Loin: React.FC<{ s: number; y: number; children: React.ReactNode }> = ({ s, y, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 720, height: 1280, transformOrigin: `${MX}px ${y}px`, transform: `scale(${s})` }}>{children}</div>;
/** La lumière qui sort de la barre : elle part de ses deux coins, s'évase et s'éteint doucement. Ici, elle descend. */
const Souffle: React.FC<{ y: number; h: number; l: number; sens: 1 | -1; vif: number }> = ({ y, h, l, sens, vif }) => { const clair = useClair(), F = clair ? ["#f9a273", "#fab48d", "#fbc5a6", "#fcd6c0", "#fde4d6", "#fef0e8", "#fff8f4"] : ["#f8834a", "#ee7138", "#bd5c27", "#874313", "#5a2b08", "#3a1b03", "#2a1300"]; return (
  <svg width={400} height={400} viewBox="0 -200 400 400" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transformOrigin: "0 0", transform: `translate(${MX}px,${y}px) rotate(90deg) scale(${(sens * l) / 380},${h / 161}) translateY(-200px)` }}>
    <defs><radialGradient id={`f${sens}`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={380} gradientTransform="scale(1.06,.46)"><stop offset="0" stopColor={F[0]} /><stop offset=".2" stopColor={F[1]} /><stop offset=".36" stopColor={F[2]} stopOpacity=".9" /><stop offset=".52" stopColor={F[3]} stopOpacity=".68" /><stop offset=".7" stopColor={F[4]} stopOpacity=".38" /><stop offset=".86" stopColor={F[5]} stopOpacity=".13" /><stop offset="1" stopColor={F[6]} stopOpacity="0" /></radialGradient>
      <linearGradient id={`g${sens}`} x1="0" x2="1"><stop offset="0" stopColor="#fff6ec" /><stop offset=".1" stopColor="#ffe0c4" stopOpacity=".96" /><stop offset=".3" stopColor="#fbb286" stopOpacity=".72" /><stop offset=".62" stopColor="#f58a50" stopOpacity=".28" /><stop offset="1" stopColor="#f07338" stopOpacity="0" /></linearGradient>
      <linearGradient id={`h${sens}`} x1="0" x2="1"><stop offset="0" stopColor="#f58048" /><stop offset=".5" stopColor="#f0733a" /><stop offset="1" stopColor="#c55a26" stopOpacity="0" /></linearGradient>
      <filter id={`b${sens}`} x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="15" /></filter><filter id={`e${sens}`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0 1.6" /></filter><filter id={`c${sens}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0 5" /></filter><clipPath id={`d${sens}`}><rect x={0} y={-200} width={440} height={400} /></clipPath></defs>
    <g clipPath={`url(#d${sens})`}><path d="M-30,-74L20,-80C80,-112 170,-134 260,-124C340,-112 392,-60 392,0C392,60 340,112 260,124C170,134 80,112 20,80L-30,74Z" fill={`url(#f${sens})`} filter={`url(#b${sens})`} />
      {vif > 0.01 && <rect x={-20} y={-74} width={420} height={148} fill={`url(#h${sens})`} opacity={vif} filter={`url(#c${sens})`} />}{!clair && <rect x={-4} y={-80} width={86} height={160} fill={`url(#g${sens})`} filter={`url(#e${sens})`} />}</g>
  </svg>
); };

/* Le rond va du centre à la gauche du nom, et passe de 196 à RF. */
const RF = 61, NOM = 93, XF = 202, XN = 283, YB = 572;
const XS: Cles = ([[1396, 640], [1400, 638], [1405, 629], [1408, 617], [1410, 604], [1412, 584], [1414, 552], [1415, 522], [1416, 481], [1417, 436], [1418, 404], [1419, 384], [1421, 360], [1424, 343], [1428, 333], [1434, 330], [1442, 331]] as Cles).map(([t, v]) => [t, MX + ((v - 640) * (MX - XF)) / 309] as [number, number]);
const RS: Cles = ([[1396, 196], [1397, 170], [1398, 151], [1399, 141], [1401, 126], [1403, 116], [1406, 106], [1410, 95], [1414, 85], [1416, 76], [1418, 67], [1421, 60.6], [1424, 57.4], [1430, 55], [1440, 54]] as Cles).map(([t, v]) => [t, RF + ((v - 54) * (196 - RF)) / 142] as [number, number]);
/* La barre descend, de 312 à YB : les mêmes instants que la barre du film large. */
const YS: Cles = ([[1413.6, 262], [1414.4, 300], [1415.2, 366], [1416, 458], [1417, 521.3], [1418, 570.4], [1419.4, 614.7], [1421, 649.7], [1424, 686], [1430, 703], [1440, 713], [1450, 716]] as Cles).map(([t, v]) => [t, 312 + ((v - 262) * (YB - 312)) / 454] as [number, number]);
/** Rien ne va jusqu'au bord : les ondes s'arrêtent à 290 du centre, et y restent quand le rond part à gauche. */
const borde = (r: number) => 290 * (1 - Math.exp(-r / 290));
const RECUL_LOGO = tient([[1449, 1], ...D.LOGO_S.filter(([t]) => t > 1450), [1490, 0.77]], 1449, 1474), RECUL_APPEL = tient([[1490, 1.15], ...D.START_S.map(([t, v]) => [t, v > 1 ? 1 + (v - 1) * 0.4 : v] as [number, number]), [1558, 0.984]], 1516, 1560);
export const PromesseV: React.FC<{ lignes: [string, number][][] }> = ({ lignes }) => {
  const i = useI(), clair = useClair(); if (i < 1396 || i >= 1490) return null; const n = i - 1384;
  const g = piste(i, RECUL_LOGO), an = 1 - piste(i, [[1408, 0], [1411, 0.18], [1414, 0.42], [1416, 0.62], [1418, 0.84], [1421, 1]]), eclat = 1 - borne((n - 12) / 6), r = piste(i, RS), xs = piste(i, XS), yb = piste(i, YS), lb = piste(i, [[1414, 520], [1416, 500], [1418, 476], [1421, 460], [1426, 450], [1434, 446], [1450, 445]]), queue = Math.min(piste(i, [[1414, 520], [1416, 440], [1418, 350], [1419.4, 230], [1421, 100], [1422.4, 18], [1423, 0]]), yb - 250), nait = borne((i - 1413.6) / 1.4), faisceau = piste(i, [[1421.6, 0], [1423, 22], [1424, 54], [1426, 112], [1430, 196], [1436, 248], [1444, 276], [1452, 285]]), dt = piste(i, [[1416, 130], [1417, 110], [1418, 92], [1420, 59], [1421, 45], [1424, 23], [1428, 9], [1433, 3], [1440, 0]]);
  return <PlanI de={1396} a={1490} fond="#000"><Loin s={g} y={YL + 80}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translate(${MX - 640}px,${YL - 360}px)`, opacity: an }}>
      {n > 12.5 && <Croissant r={borde(piste(n, [[12, 215], [13, 304], [14, 379], [15, 432], [17, 502], [19, 550], [22, 611], [26, 690], [30, 780], [36, 920]]))} c="#2c1603" o={borne((n - 12.4) / 0.6)} dx={0} dy={0} trou={0.92} flou={26} />}
      <Croissant r={borde(piste(n, [[12, 205], [13, 236], [14, 276], [15, 309], [17, 346], [19, 375], [22, 404], [26, 456], [30, 530], [36, 660]]))} c="#7c3c12" o={1} dx={piste(n, [[14, 0.27], [22, 0.25], [30, 0.12]])} dy={piste(n, [[14, 0.2], [22, 0.17], [30, 0.07]])} trou={piste(n, [[14, 0.86], [22, 0.86], [30, 0.93]])} flou={piste(n, [[12, 46], [15, 30], [30, 40]])} />
      <Croissant r={borde(piste(n, [[13, 120], [14, 140], [15, 159], [17, 188], [19, 208], [22, 237], [26, 316], [30, 452], [32, 640], [36, 1000]]))} c="#76390f" o={borne((n - 13.5) / 3)} dx={piste(n, [[14, -0.24], [22, -0.22], [30, -0.08]])} dy={piste(n, [[14, -0.2], [22, -0.18], [30, -0.05]])} trou={piste(n, [[14, 0.88], [22, 0.88], [30, 0.96]])} flou={piste(n, [[14, 18], [22, 26], [31, 44]])} /></div>
    {/* le nom n'existe qu'au-dessus de la barre : c'est elle qui le découvre */}
    {i > 1414 && <div style={{ position: "absolute", left: 0, top: 0, width: 720, height: 1280, clipPath: `inset(0 0 ${1280 - yb}px 0)` }}><div style={{ position: "absolute", left: XN, top: YL, fontSize: NOM, fontWeight: 550, letterSpacing: "-.045em", lineHeight: 1, color: clair ? "#111214" : "#f1f2f4", whiteSpace: "nowrap", transform: `translateY(calc(-50% + ${3.4 + piste(i, [[1416, 44], [1418, 25], [1421, 11], [1424, 5], [1430, 1], [1436, 0]])}px))` }}>Omega</div></div>}
    {eclat > 0 && <i style={{ position: "absolute", left: xs - r * 1.75, top: YL - r * 1.75, width: r * 3.5, height: r * 3.5, borderRadius: "50%", opacity: eclat, background: ECLAT_CLAIR }} />}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${xs - 54}px,${YL - 54}px) scale(${r / 54})` }}><Rond r={54} signe={clair ? "#fff" : "#000"} /></div>
    {i > 1413.6 && queue > 0.5 && <div style={{ opacity: nait }}><Souffle y={yb} h={lb * 0.92} l={queue} sens={-1} vif={piste(i, [[1414, 1], [1415.4, 1], [1416, 0.92], [1417, 0.6], [1418, 0.24], [1419, 0.06], [1420, 0]])} /></div>}
    {faisceau > 0.5 && <Souffle y={yb + 5} h={lb * 0.92} l={faisceau} sens={1} vif={0} />}
    {i > 1413.6 && <i style={{ position: "absolute", left: 0, top: 0, width: 500, height: 5, transformOrigin: "0 0", transform: `translate(${MX - lb / 2}px,${yb}px) scale(${lb / 500},${piste(i, [[1414, 2.8], [1416, 2.2], [1418, 1.3], [1421, 1], [1424, 1]])})`, background: O, opacity: nait }} />}
    {i > 1416 && <div style={{ position: "absolute", left: 0, width: 720, top: 606, fontSize: 46, fontWeight: 450, letterSpacing: "-.045em", lineHeight: 1.18, whiteSpace: "nowrap", color: clair ? "#2a1a10" : "#fbefe6", transform: `translateY(${dt}px)` }}>{lignes.map((L, k) => <div key={k} style={{ display: "flex", gap: 11, justifyContent: "center" }}>{L.map(([m, d]) => <M key={m} de={d} dy={18}>{m}</M>)}</div>)}</div>}
  </Loin></PlanI>;
};

/** « Réservez votre appel offert sur omegaai.fr. », sur trois lignes. YA : la ligne du bouton. */
export const YA = 580;
export const AppelV: React.FC = () => { const i = useI(), clair = useClair(), ligne = (y: number): React.CSSProperties => ({ position: "absolute", left: 0, width: 720, top: y - 60, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 76, ...TITRE, fontWeight: clair ? 500 : 600, color: clair ? "#111214" : "#f1f1f0" }); return <PlanI de={1490} a={1560} fond="#000"><Loin s={piste(i, RECUL_APPEL)} y={YA}>
  <div style={ligne(YA - 112)}><M de={1490.4} dy={26}>Réservez</M><M de={1495} dy={26}>votre</M></div>
  <div style={ligne(YA)}><Cle de={1498} t={104}>appel offert</Cle></div>
  <div style={ligne(YA + 120)}><M de={1507} dy={26}>sur</M><M de={1511.4} dy={26}>omegaai.fr.</M></div>
</Loin></PlanI>; };
