import React from "react";
import { BOITES } from "../../kit/omega";
import { arrive, borne } from "../extrait/base";
import { GEIST } from "../../kit/theme";
import { PlanI, useI } from "../film/pieces";

/**
 * « VOTRE ÉQUIPE EST PRÊTE. » Une seule horloge, `t`, en images à 30 i/s depuis le début du film.
 * Page blanche : une phrase, puis un objet, au même endroit, jamais les deux ensemble (mise en scène étudiée sur `classe` et `explique`, recherche/exemples-blancs.md).
 * Le bouton revient trois fois, même place, même taille : il n'ose pas ; il clique, rien ne part ; il clique, ça part.
 */
export const F = {
  installe: 0, ose: 64, gris: 116, part: 190, chez: 248, videos: 310, metiers: 366, dossiers: 464, fenetre: 522, clique: 608, bouton: 646, rien: 700, fermes: 764, droit: 826, blanc: 906, pret: 920, ouvrons: 970, envois: 1026, encore: 1084, dernier: 1124, cette: 1174, prepare: 1234, tous: 1312, logo: 1366, appel: 1460, fin: 1552,
};
export const NOIR = "#111214", ORANGE = "#ef6f2c";
/** Une phrase tapée au centre. Chaque lettre a sa place dès le début : rien ne se décale pendant la frappe. Les mots entre crochets sont en orange : la couleur n'entre qu'avec Omega. */
export const Tape: React.FC<{ de: number; a: number; lignes: string[]; t?: number; pas?: number; pause?: number }> = ({ de, a, lignes, t: c = 60, pas = 0.72, pause = 0 }) => {
  const t = useI(); let n = 0, or = false;
  return <PlanI de={de} a={a}><div style={{ position: "absolute", left: 0, width: 1280, top: 0, height: 720, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: GEIST, fontSize: c, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.24, whiteSpace: "pre", color: NOIR }}>
    {lignes.map((l, j) => <div key={j}>{[...l].map((x, k) => { if (x === "[") { or = true; return null; } if (x === "]") { or = false; return null; } const q = de + 1 + n++ * pas + j * pause; return <span key={k} style={{ opacity: borne((t - q) / 0.9), color: or ? ORANGE : undefined }}>{x}</span>; })}</div>)}
  </div></PlanI>;
};
/** L'arrivée d'un objet : il monte de quelques points en apparaissant, puis ne bouge plus. */
export const pose = (t: number, de: number, dy = 10): React.CSSProperties => ({ opacity: borne((t - de + 0.5) / 4), transform: `translateY(${(1 - arrive(t, de, 9)) * dy}px)` });

/** Le cadrage du bouton : son centre au milieu de la page, à l'échelle GROS, dans les trois plans. */
export const GROS = 3.2, B = BOITES["essai-bouton"], BL = B.l * GROS, BH = B.h * GROS;
export const VUE_BOUTON = { s: GROS, x: 640 - (B.x + B.l / 2) * GROS, y: 360 - (B.y + B.h / 2) * GROS };

export const METIERS: [string, number, number, number][] = [["Dirigeant", 232, 262, 246], ["Comptable", 498, 262, 257], ["Commercial", 775, 262, 273], ["Expert-comptable", 316.5, 370, 370], ["Technicien", 706.5, 370, 257]];
export const HM = 88;
/** Une étiquette de métier : blanche, puis remplie d'un coup. */
export const Metier: React.FC<{ nom: string; l: number; plein: number }> = ({ nom, l, plein }) => (
  <div style={{ position: "relative", width: l, height: HM, borderRadius: 24, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.09), 0 2px 5px rgba(40,34,28,.05), 0 8px 18px -8px rgba(48,38,28,.12)", fontSize: 37, fontWeight: 500, letterSpacing: "-.025em", color: "#202322" }}>
    <i style={{ position: "absolute", inset: 0, borderRadius: 24, background: ORANGE, opacity: borne(plein * 2.4), transform: `scale(${0.95 + 0.05 * plein})` }} />
    <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: plein > 0.2 ? "#fff" : undefined }}>{nom}</span>
  </div>
);
