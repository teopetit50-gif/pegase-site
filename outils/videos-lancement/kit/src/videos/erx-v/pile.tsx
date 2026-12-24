import React from "react";
import { arrive, O, T } from "../extrait/base";
import { useI } from "../film/pieces";
import { Photo } from "./base";
import { LP, PIECES, Pose } from "./papier";
import { BARRE, BAS, CARTE, MX, TIROIR } from "./places";
import { COLS } from "./temps";

/* ── LES DOUZE FACTURES : la même liste, à la même place, les deux nuits. La première fois dans un logiciel gris qui les range, la seconde lues une par une. ── */
export const ORDRE = ["dumas", "vidal", "carpentier", "morel", "colin", "route", "lebrun", "net", "roche", "bonnet", "girard", "perrin"] as const;
export const EP = 0.295;
/** Trois rangées de quatre : les papiers sont deux fois plus larges, à l'échelle de l'image, que dans la version large. */
export const case_ = (k: number): [number, number] => [MX + ((k % COLS) - (COLS - 1) / 2) * 146, TIROIR.y + BARRE + 100 + Math.floor(k / COLS) * 222];
/** Le coin du bas à droite d'un papier, là où se pose sa coche. */
export const COIN_L: [number, number] = [47, 68];
/** Le rond orange d'une facture lue : il se pose d'un coup, comme une case qui se coche. `k` : sa taille. */
export const Lue: React.FC<{ x: number; y: number; de: number; k?: number; o?: number }> = ({ x, y, de, k = 1, o = 1 }) => { const t = useI(); return t <= de || o <= 0 ? null : <svg width={30} height={30} viewBox="0 0 30 30" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${k * (1 + 0.34 * (1 - arrive(t, de, 8)))}) translate(-15px,-15px)` }}><circle cx={15} cy={15} r={16.4} fill="#fff" /><circle cx={15} cy={15} r={14} fill={O} /><path d="M9.2 15.4l3.9 3.9 7.8-8" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>; };
export type Ou = { x: number; y: number; s: number; a?: number; o?: number; ombre?: number; h?: number; q?: number; vide?: number; carte?: number };
/** Les douze, chacune où `ou` la met. `nom` : ce qu'on voit de son nom, qui la suit. `lues[k]` : l'image où la facture k est lue. La première est au-dessus des autres. */
export const Douze: React.FC<{ ou: (k: number) => Ou | null; nom?: (k: number) => number; lues?: number[]; coche?: number }> = ({ ou, nom = () => 1, lues = [], coche = 1 }) => {
  const t = useI();
  return <>{ORDRE.map((p, i) => { const k = 11 - i, P = ou(k), q = ORDRE[k]; if (!P || P.y < -300 || P.y > BAS + 100) return null; const z = P.s / EP, n = nom(k), lue = t > (lues[k] ?? 1e9); return <React.Fragment key={q}>
    <Pose p={q} {...P}>{P.carte && P.h ? <div style={{ position: "absolute", left: 0, bottom: 0, width: CARTE.l, height: CARTE.h, transformOrigin: "0 100%", transform: `scale(${(LP * P.s) / CARTE.l})`, opacity: P.carte }}><Photo nom="carte-lue" /></div> : null}</Pose>
    {n > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: n, transform: `translate(${P.x}px,${P.y}px)` }}><T x={0} y={98} t={16} g={500} a="c" c="#2b2d30" e={-0.01}>{PIECES[q].nom}</T><T x={0} y={117} t={14.4} g={lue ? 600 : 400} a="c" c={lue ? "#2b2d30" : "#8a8d91"}>{lue ? "Lue" : "À traiter"}</T></div>}
    {lue && <Lue x={P.x + COIN_L[0] * z} y={P.y + COIN_L[1] * z} de={lues[k]} k={1.08 * z} o={coche} />}</React.Fragment>; })}</>;
};
/** `titre` : ce qu'on voit encore de sa barre. L'encre pâlit, sans calque : un calque ferait bouger la phrase d'une fraction de pixel.
    Le logiciel qui range : un tiroir gris, sans marque et sans couleur. Il ne ressemble à aucun vrai logiciel, ni à Omega. */
export const Tiroir: React.FC<{ n?: number; titre?: number }> = ({ n = 12, titre = 1 }) => <div style={{ position: "absolute", left: TIROIR.x, top: TIROIR.y, width: TIROIR.l, height: TIROIR.h, borderRadius: 14, background: "#eceef0", boxShadow: "inset 0 0 0 1px #dcdfe2" }}>
  <i style={{ position: "absolute", left: 0, top: 0, width: TIROIR.l, height: BARRE, borderRadius: "14px 14px 0 0", background: "#e0e3e6", boxShadow: "inset 0 0 0 1px #d5d8dc" }} />
  {titre > 0 && <><T x={22} y={BARRE / 2} t={19} g={600} c={`rgba(84,88,93,${titre})`}>Factures reçues</T><T x={TIROIR.l - 22} y={BARRE / 2} t={18} g={500} c={`rgba(123,127,132,${titre})`} a="d">{`${n} à traiter`}</T></>}</div>;
