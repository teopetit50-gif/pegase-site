import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/passe-v/boites.json";
import { arrive, borne, O, useClair } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { CREME2 } from "../extrait/logiciel";
import * as D from "../film/mesures";
import { M, PlanI, useI } from "../film/pieces";
import { piste, tient } from "../film/suit";

/** La fiche de la page d'accueil, en version téléphone, ouverte par Maya (outils/vertical/ecrans-telephone.cjs, `passeV`). */
type Boite = { x: number; y: number; l: number; h: number };
const B = boites as Record<string, Boite>, src = (nom: string) => staticFile(`ecrans/passe-v/passe-${nom}.webp`);
export const Vue: React.FC = () => { const b = B["passe-fiche"]; return <Img src={src("fiche")} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, maxWidth: "none" }} />; };
export const Morceau: React.FC<{ nom: string; o?: number; dy?: number }> = ({ nom, o = 1, dy = 0 }) => { const b = B[`passe-${nom}`]; return o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, maxWidth: "none", opacity: o, transform: `translateY(${dy}px)` }} />; };

/** La fin : la phrase du plan `Appel` (film/final.tsx), aux mêmes instants, sur trois lignes. */
const RECUL = tient([[1490, 1.15], ...D.START_S.map(([t, v]) => [t, v > 1 ? 1 + (v - 1) * 0.4 : v] as [number, number]), [1558, 0.984]], 1516, 1560), T = 76, Y = 580, PAS = 106;
export const Appel: React.FC = () => {
  const i = useI(), clair = useClair(), e = arrive(i, 1498, 9), ligne = (k: number): React.CSSProperties => ({ position: "absolute", left: 0, width: 720, top: Y + k * PAS - 60, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: T, ...TITRE, fontWeight: 500, color: clair ? "#111214" : "#f1f1f0" });
  return <PlanI de={1490} a={1560}><div style={{ position: "absolute", left: 0, top: 0, width: 720, height: 1280, opacity: piste(i, [[1534, 1], [1537, 0.93], [1540, 0.8], [1544, 0.56], [1548, 0.33], [1552, 0.15], [1556, 0.03], [1558, 0]]), transformOrigin: `360px ${Y}px`, transform: `scale(${piste(i, RECUL)})` }}>
    <div style={ligne(-1)}><M de={1490.4} dy={26}>Réservez</M><M de={1495} dy={26}>votre</M></div>
    <div style={ligne(0)}><span style={{ display: "inline-flex", alignItems: "center", height: 100, padding: "0 36px", borderRadius: 18, background: O, color: CREME2, fontSize: 68, fontWeight: 600, letterSpacing: "-.045em", opacity: borne((i - 1498 + 0.4) / 1.8), transform: `translateX(${(1 - e) * 36}px) scale(${0.84 + 0.16 * e})`, transformOrigin: "0 50%" }}>appel offert</span></div>
    <div style={ligne(1)}><M de={1507} dy={26}>sur</M><M de={1511.4} dy={26}>omegaai.fr.</M></div>
  </div></PlanI>; };
