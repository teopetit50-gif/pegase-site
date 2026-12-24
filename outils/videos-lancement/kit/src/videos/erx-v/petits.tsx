import React from "react";
import { Ombre } from "../../kit/ombre";
import { O, Rond } from "../extrait/base";
import { useI } from "../film/pieces";
import { arrive, borne } from "./base";
import { Lue } from "./pile";
import { BAS, BASSE, Feuille, GRANDE, LA, Rect, sur } from "./places";
import { RANGS } from "./papier";
import { F, LIGNES, TROUVE } from "./temps";

/** Une petite carte blanche posée au-dessus du reste. */
export const Plaque: React.FC<{ x: number; y: number; l: number; h: number; r: number; children?: React.ReactNode }> = ({ x, y, l, h, r, children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h }}><Ombre l={l} h={h} dy={14} flou={30} retrait={8} c="48,38,28" o={0.3} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: "#fff", boxShadow: "0 0 0 1px rgba(30,26,22,.1)" }}>{children}</div></div>;
/** On plonge dans une fenêtre, ou on en ressort, dans un cadre à bords ronds : `r` ce qu'on en voit, `trait` son filet. Le blanc de la page reste autour. */
export const Loupe: React.FC<{ r: Rect; rond?: number; trait?: number; children: React.ReactNode }> = ({ r, rond = 14, trait = 1, children }) => <>
  <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: BAS, clipPath: `inset(${r.y}px ${LA - r.x - r.l}px ${BAS - r.y - r.h}px ${r.x}px round ${rond}px)` }}>{children}</div>
  {trait > 0 && <svg width={LA} height={BAS} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={r.x + 0.5} y={r.y + 0.5} width={r.l - 1} height={r.h - 1} rx={rond - 0.5} fill="none" stroke="#dcdfe2" opacity={trait} /></svg>}</>;
/** Le guide : le signe d'Omega, tout petit. Il montre où le travail se fait. */
export const Guide: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 15, o = 1 }) => r <= 0.2 || o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: 60, height: 60, opacity: o, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${r / 30}) translate(-30px,-30px)` }}><i style={{ position: "absolute", inset: -5, borderRadius: "50%", background: "#fff" }} /><Rond r={30} signe="#fff" fond={O} style={{ position: "absolute", left: 0, top: 0 }} /></div>;
/** Une ligne surlignée sur un papier : la couleur la traverse, puis s'en va. `z` : x, y, largeur, hauteur sur le papier. */
export const Trait: React.FC<{ c: Feuille; z: readonly [number, number, number, number]; de: number; a: number }> = ({ c, z, de, a }) => { const t = useI(), p = arrive(t, de, 7), o = 1 - borne((t - a) / 5); if (t <= de || o <= 0) return null; const [x, y] = sur(c, z[0], z[1]); return <i style={{ position: "absolute", left: x, top: y, width: z[2] * c.s * p, height: z[3] * c.s, borderRadius: 5, background: "rgba(247,115,50,.17)", opacity: o }} />; };

/* ── Entre la facture et la commande : ce qui se répond. L'une est sous l'autre : le lien longe leur bord gauche, là où passe le guide. Il ne traverse aucun texte. ── */
export const BORD = GRANDE.x, JOINT = (GRANDE.y + GRANDE.h + BASSE.y) / 2, NO_H = 105, NO_B = 105;
export const rang = (k: number, c: Feuille = GRANDE) => sur(c, 0, RANGS[k])[1];
/** Du guide jusqu'au numéro : il suit le bord de la feuille, tourne sous le nom et touche la ligne surlignée. `h` : la hauteur de cette ligne. */
const Lien: React.FC<{ h: number; x: number; de: number; a: number }> = ({ h, x, de, a }) => { const t = useI(), p = arrive(t, de, 9), o = 1 - borne((t - a) / 5), v = Math.sign(h - JOINT) * 12; return t <= de || o <= 0 ? null : <svg width={LA} height={BAS} style={{ position: "absolute", left: 0, top: 0, opacity: o }}><path d={`M${BORD} ${JOINT}V${h - v}Q${BORD} ${h} ${BORD + 12} ${h}H${x}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={O} strokeWidth={2.8} /></svg>; };
export const Bord: React.FC = () => <><Trait c={GRANDE} z={[206, NO_H - 9, 172, 18]} de={TROUVE} a={F.compare + 4} /><Trait c={BASSE} z={[206, NO_B - 10, 172, 20]} de={TROUVE} a={F.compare + 4} />{[sur(GRANDE, 206, NO_H), sur(BASSE, 206, NO_B)].map(([x, h]) => <Lien key={h} h={h} x={x} de={TROUVE} a={F.compare + 2} />)}
  {LIGNES.map((d, k) => { const z = k < 3 ? [20, RANGS[k] - 9.5, 360, 19] as const : [146, RANGS[3] - 14, 234, 28] as const, a = F.suivante - 6; return <React.Fragment key={k}><Trait c={GRANDE} z={z} de={d} a={a} /><Trait c={BASSE} z={z} de={d} a={a} /></React.Fragment>; })}</>;
export const Marque: React.FC = () => { const t = useI(); return <>{LIGNES.map((d, k) => [GRANDE, BASSE].map((c) => <Lue key={`${k}-${c.y}`} x={BORD} y={rang(k, c)} de={d + (c === BASSE ? 6.5 : 6)} k={0.88} o={1 - borne((t - F.suivante + 5) / 5)} />))}</>; };
