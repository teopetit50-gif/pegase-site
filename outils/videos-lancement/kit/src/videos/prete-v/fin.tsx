import React from "react";
import { appui, chemin } from "../../kit/Suite";
import { arrive, borne, Cles, Curseur, O, Plan, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { CREME2 } from "../extrait/logiciel";
import { Croissant, ECLAT_CLAIR } from "../extrait/ouverture";
import * as D from "../film/mesures";
import { M, PlanI, useI } from "../film/pieces";
import { piste, tient } from "../film/suit";
import { LS, MX, SIGNE, T } from "./base";

/**
 * LA FIN COMMUNE, EN HAUTEUR. Mêmes instants et mêmes trajets que `../film/final.tsx`, dans l'horloge de ce plan-là (images 1396 à 1560) :
 * le rond rétrécit et part à gauche, la barre de lumière découvre le nom, la phrase monte ; puis l'invitation, sur trois rangs.
 */
const N = 9999, XS: Cles = [[1396, 640], [1400, 638], [1405, 629], [1408, 617], [1410, 604], [1412, 584], [1414, 552], [1415, 522], [1416, 481], [1417, 436], [1418, 404], [1419, 384], [1421, 360], [1424, 343], [1428, 333], [1434, 330], [1442, 331]], RS: Cles = [[1396, 196], [1397, 170], [1398, 151], [1399, 141], [1401, 126], [1403, 116], [1406, 106], [1410, 95], [1414, 85], [1416, 76], [1418, 67], [1421, 60.6], [1424, 57.4], [1430, 55], [1440, 54]];
/** La barre part d'à côté du rond et s'arrête au bout du nom. */
const XB: Cles = [[1413.6, 398], [1415.2, 399], [1416, 408], [1417, 434], [1418, 466], [1419.4, 512], [1421, 552], [1424, 588], [1430, 610], [1440, 618]], HB: Cles = [[1414, 250], [1416, 225], [1418, 198], [1421, 182], [1423, 168], [1425, 140], [1427, 92], [1429, 44], [1431, 0]];
const RECUL_LOGO = tient([[1449, 1], ...D.LOGO_S.filter(([t]) => t > 1450), [1490, 0.77]], 1449, 1474), RECUL_APPEL = tient([[1490, 1.15], ...D.START_S.map(([t, v]) => [t, v > 1 ? 1 + (v - 1) * 0.4 : v] as [number, number]), [1558, 0.984]], 1516, 1560);
const borde = (r: number) => 300 * (1 - Math.exp(-r / 300));
const Rang: React.FC<{ y: number; c: number; mots: [string, number][] }> = ({ y, c, mots }) => <div style={{ position: "absolute", left: 0, width: LS, top: y - c * 0.6, height: c * 1.2, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.19, fontSize: c, ...TITRE, color: "#111214" }}>{mots.map(([m, d]) => <M key={m} de={d} dy={c * 0.36}>{m}</M>)}</div>;

export const Promesse: React.FC = () => {
  const i = useI(); if (i < 1396 || i >= 1490) return null; const n = i - 1384;
  const g = piste(i, RECUL_LOGO), an = 1 - piste(i, [[1408, 0], [1411, 0.18], [1414, 0.42], [1416, 0.62], [1418, 0.84], [1421, 1]]), eclat = 1 - borne((n - 12) / 6), r = piste(i, RS) * (1 + (58 / 54 - 1) * borne((i - 1396) / 20)), xs = MX + ((piste(i, XS) - 640) * (SIGNE.x - MX)) / (331 - 640), xb = piste(i, XB), hb = piste(i, HB), Y = SIGNE.y;
  return <PlanI de={1396} a={1490}><div style={{ position: "absolute", left: 0, top: 0, width: LS, height: 1280, transformOrigin: `${MX}px 560px`, transform: `scale(${g})` }}>
    {/* les ondes : le même dessin, dont le centre est à (640, 360) */}
    <div style={{ position: "absolute", left: xs - 640, top: Y - 360, width: 1280, height: 720, opacity: an }}>
      {n > 12.5 && <Croissant r={borde(piste(n, [[12, 215], [13, 304], [14, 379], [15, 432], [17, 502], [19, 550], [22, 611], [26, 690], [30, 780], [36, 920]]))} c="#2c1603" o={borne((n - 12.4) / 0.6)} dx={0} dy={0} trou={0.92} flou={26} />}
      <Croissant r={borde(piste(n, [[12, 205], [13, 236], [14, 276], [15, 309], [17, 346], [19, 375], [22, 404], [26, 456], [30, 530], [36, 660]]))} c="#7c3c12" o={1} dx={piste(n, [[14, 0.27], [22, 0.25], [30, 0.12]])} dy={piste(n, [[14, 0.2], [22, 0.17], [30, 0.07]])} trou={piste(n, [[14, 0.86], [22, 0.86], [30, 0.93]])} flou={piste(n, [[12, 46], [15, 30], [30, 40]])} />
      <Croissant r={borde(piste(n, [[13, 120], [14, 140], [15, 159], [17, 188], [19, 208], [22, 237], [26, 316], [30, 452], [32, 640], [36, 1000]]))} c="#76390f" o={borne((n - 13.5) / 3)} dx={piste(n, [[14, -0.24], [22, -0.22], [30, -0.08]])} dy={piste(n, [[14, -0.2], [22, -0.18], [30, -0.05]])} trou={piste(n, [[14, 0.88], [22, 0.88], [30, 0.96]])} flou={piste(n, [[14, 18], [22, 26], [31, 44]])} /></div>
    {/* le nom n'existe qu'à gauche de la barre : c'est elle qui le découvre */}
    {i > 1414 && <div style={{ position: "absolute", left: 0, top: 0, width: LS, height: 1280, clipPath: `inset(0 ${LS - xb}px 0 0)` }}><div style={{ position: "absolute", left: SIGNE.x + 84, top: Y, fontSize: 112, ...TITRE, lineHeight: 1, color: "#111214", transform: `translate(${piste(i, [[1416, 86], [1418, 50], [1421, 22], [1424, 10], [1430, 2], [1436, 0]])}px,calc(-50% + 4px))` }}>Omega</div></div>}
    {eclat > 0 && <i style={{ position: "absolute", left: xs - r * 1.75, top: Y - r * 1.75, width: r * 3.5, height: r * 3.5, borderRadius: "50%", opacity: eclat, background: ECLAT_CLAIR }} />}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${xs - 58}px,${Y - 58}px) scale(${r / 58})` }}><Rond r={58} signe="#fff" /></div>
    {i > 1413.6 && hb > 0.5 && <i style={{ position: "absolute", left: 0, top: 0, width: 5, height: 200, borderRadius: 2.5, transformOrigin: "0 0", transform: `translate(${xb}px,${Y - hb / 2}px) scale(${piste(i, [[1414, 2.4], [1416, 2], [1418, 1.3], [1421, 1], [1424, 1]])},${hb / 200})`, background: O, opacity: borne((i - 1413.6) / 1.4) }} />}
    <Rang y={606} c={48} mots={[["On", 1416.6], ["ouvre", 1420], ["quand", 1424]]} /><Rang y={664} c={48} mots={[["votre", 1429], ["équipe", 1433], ["est", 1437], ["prête.", 1441]]} />
  </div></PlanI>;
};

/** L'invitation : trois rangs, au milieu de ce qu'Instagram laisse voir. */
const CA = 84, YA = [478, 588, 696], HB2 = 106;
export const Appel: React.FC = () => { const i = useI(), e = arrive(i, 1498, 9); return <PlanI de={1490} a={1560}><div style={{ position: "absolute", left: 0, top: 0, width: LS, height: 1280, transformOrigin: `${MX}px ${YA[1]}px`, transform: `scale(${piste(i, RECUL_APPEL)})` }}>
  <Rang y={YA[0]} c={CA} mots={[["Réservez", 1490.4], ["votre", 1495]]} />
  <div style={{ position: "absolute", left: 0, width: LS, top: YA[1] - HB2 / 2, height: HB2, display: "flex", justifyContent: "center" }}><span style={{ display: "inline-flex", alignItems: "center", height: HB2, padding: "0 34px 4px", boxSizing: "border-box", borderRadius: 20, background: O, color: CREME2, fontSize: 72, fontWeight: 580, letterSpacing: "-.045em", whiteSpace: "nowrap", opacity: borne((i - 1498 + 0.4) / 1.8), transform: `translateX(${(1 - e) * 30}px) scale(${0.84 + 0.16 * e})`, transformOrigin: "0 50%" }}>appel offert</span></div>
  <Rang y={YA[2]} c={CA} mots={[["sur", 1507], ["omegaai.fr.", 1511.4]]} />
</div></PlanI>; };

/** La flèche clique, puis s'en va : c'est au spectateur. L'adresse reste posée jusqu'à la dernière image, celle qu'on voit quand la vidéo s'arrête. */
export const Clique: React.FC<{ t: number }> = ({ t }) => { const A = T.appel, [x, y] = chemin(t, [[0, 0, 790, 1330], [A + 18, A + 32, 684, 800], [A + 26, A + 38, 556, 602], [A + 58, A + 72, 800, 640]]); return t < A ? null : <Plan de={-N} a={N} fond="transparent"><Curseur x={x} y={y} k={0.84 * (1 - 0.14 * appui(t, A + 41))} /></Plan>; };
