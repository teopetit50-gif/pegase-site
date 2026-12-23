import React from "react";
import { borne, O } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";

/**
 * FILM 9, « IL ATTEND. » Une seule horloge, `t`, en images à 30 i/s depuis le début du film.
 *
 * L'idée : le film va vite, puis s'arrête pour de vrai. Du dernier mot de « Et il s'arrête. » jusqu'à l'arrivée d'Adam, plus rien ne se déplace,
 * pas même les passages : les mots paraissent et disparaissent sur place. Le mouvement revient avec Adam, la musique avec Omega.
 *
 * La musique bat à 113,4 : un temps = 15,875 images, une mesure = 63,5. Elle se coupe à la 3e mesure et reprend à la 11e, sur la première coche.
 */
export const TEMPS = 15.875;
export const F = {
  lit: 0, retrouve: 54, compare: 102, arrete: 168, bouton: 230, panne: 358, adam: 428, lire: 494, confirme: 606, reprend: 674, compta: 745, seuil: 838, dessous: 918, dessus: 984, journal: 1048, vous: 1152, logo: 1254, appel: 1362, fin: 1464,
};
/** Les coups qui tombent sur la musique. */
export const COCHE1 = 2 * TEMPS, COCHE2 = 5 * TEMPS, EXTRAIT = 7 * TEMPS, COUPE = 12 * TEMPS, REPRISE = 44 * TEMPS;

export const NOIR = "#111214", GRISE = "#8b8d91";
/** Un mot en couleur dans la phrase : dans ce film, seulement une personne. */
export const Couleur: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: O }}>{children}</span>;

export type Mots = [React.ReactNode, number][];
/** Une phrase : ses mots, leur image d'arrivée. `fige` : ils paraissent sur place, rien ne se déplace. `fin` : elle s'efface en cinq images et finit à cette image. */
export const Ligne: React.FC<{ y: number; x?: number; c: number; mots: Mots; fige?: boolean; fin?: number; vers?: number }> = ({ y, x = 640, c, mots, fige, fin, vers = -14 }) => {
  const t = useI(), s = fin === undefined ? 0 : borne((t - fin + 5) / 5); if (t < mots[0][1] - 1 || s >= 1) return null;
  return <div style={{ position: "absolute", left: x - 640, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.2, fontSize: c, ...TITRE, color: NOIR, opacity: 1 - s, transform: fige ? undefined : `translateY(${vers * s * s}px)` }}>{mots.map(([m, d], k) => <M key={k} de={d} dy={fige ? 0 : c * 0.42}>{m}</M>)}</div>;
};
/** Le curseur d'Adam : une flèche orange et son prénom. Sa pointe est en (x, y). */
export const Adam: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${k})` }}>
    <svg viewBox="0 0 60 60" width={40} height={40} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 3px 5px rgba(60,25,5,.2))" }}><path d="M1,2.6 Q1,0.6 2.6,1.9 L41.6,37.6 Q43.6,39.7 40.7,39.9 L18.6,41.6 Q17,41.8 16,42.9 L3.4,54.9 Q1,56.8 1,53.6 Z" fill={O} stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></svg>
    <span style={{ position: "absolute", left: 25, top: 29, height: 25, padding: "0 9px", borderRadius: 7, background: O, color: "#fff", fontSize: 14, fontWeight: 550, letterSpacing: "-.01em", lineHeight: "25px", whiteSpace: "nowrap", boxShadow: "0 3px 8px rgba(60,25,5,.16)" }}>Adam</span>
  </div>
);
