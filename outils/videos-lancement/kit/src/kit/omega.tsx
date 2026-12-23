import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../public/ecrans/boites.json";

/**
 * LES VRAIS ÉCRANS D'OMEGA : les fenêtres de la page d'accueil, et elles seules (règle de Teo, 23/12/2026).
 * Jamais l'espace client, jamais un écran redessiné. Les images sont faites par outils/ecrans.cjs, à 3 points par pixel.
 *
 *   <Fenetre nom="fiche" x={100} y={20} s={0.86}><Morceau nom="fiche-a1" /></Fenetre>
 *
 * Une fenêtre se pose et ne bouge plus. Ce qui change dedans est un Morceau (à sa vraie place) ou une seconde image par-dessus (etats).
 */
export type Boite = { x: number; y: number; l: number; h: number };
export const BOITES = boites as Record<string, Boite>;
const src = (nom: string) => staticFile(`ecrans/${nom}.webp`);

/** L'image entière d'une fenêtre, à sa taille d'origine. */
export const Vue: React.FC<{ nom: string; o?: number; style?: React.CSSProperties }> = ({ nom, o = 1, style }) => { const b = BOITES[nom]; return o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, opacity: o, clipPath: "inset(.7px round 11px)", ...style }} />; };
/** Un morceau de la fenêtre, posé à sa place exacte. */
export const Morceau: React.FC<{ nom: string; en?: string; o?: number; dy?: number; k?: number; ox?: string }> = ({ nom, en, o = 1, dy = 0, k = 1, ox = "50% 50%" }) => { const b = BOITES[nom], p = BOITES[en ?? nom]; return o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: p.x, top: p.y, width: b.l, height: b.h, opacity: o, transformOrigin: ox, transform: `translateY(${dy}px) scale(${k})` }} />; };
/** L'ombre large sous une fenêtre (l'équivalent de `0 dy flou*2 -retrait`), à poser avant elle. En box-shadow, le rendu à l'échelle 2 la coupe en carrés visibles : elle est donc dessinée au quart, floutée, puis agrandie. */
export const Ombre: React.FC<{ l: number; h: number; r: number; c: string; dy?: number; flou?: number; retrait?: number; x?: number; y?: number }> = ({ l, h, r, c, dy = 36, flou = 35, retrait = 36, x = 0, y = 0 }) => <i style={{ position: "absolute", left: x + retrait, top: y + retrait + dy, width: (l - 2 * retrait) / 4, height: (h - 2 * retrait) / 4, borderRadius: Math.max(0, r - retrait) / 4, background: c, filter: `blur(${flou / 4}px)`, transformOrigin: "0 0", transform: "scale(4)" }} />;
/** La fenêtre posée sur la scène : x, y = son coin en haut à gauche, s = son échelle. `etats` = les états suivants, chacun avec son opacité. */
export const Fenetre: React.FC<{ nom: string; x: number; y: number; s: number; etats?: [string, number][]; ombre?: number; children?: React.ReactNode }> = ({ nom, x, y, s, etats = [], ombre = 1, children }) => { const b = BOITES[nom], plein = etats.reduce((r, [, o], k) => (o >= 1 ? k : r), -1), base = plein < 0 ? nom : etats[plein][0]; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` }}>
    <Ombre l={b.l} h={b.h} r={11} dy={40} flou={40} c={`rgba(48,38,28,${0.3 * ombre})`} /><i style={{ position: "absolute", inset: 0, borderRadius: 11, background: "#fff", boxShadow: `0 0 0 1px rgba(20,18,16,${0.09 * ombre}), 0 2px 5px rgba(40,34,28,${0.05 * ombre})` }} />
    <Vue nom={base} />{etats.slice(plein + 1).map(([n, o]) => <Vue key={n} nom={n} o={o} />)}{children}
  </div>); };
/** Le point de la scène où se trouve un point de la fenêtre. */
export const surScene = (v: { x: number; y: number; s: number }, x: number, y: number): [number, number] => [v.x + x * v.s, v.y + y * v.s];
/** Le centre d'un morceau, en coordonnées de la fenêtre. */
export const centre = (nom: string): [number, number] => { const b = BOITES[nom]; return [b.x + b.l / 2, b.y + b.h / 2]; };
