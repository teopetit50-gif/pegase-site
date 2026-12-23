import React from "react";
import { Ombre } from "../../kit/ombre";
import { O, Rond } from "../extrait/base";
import { useI } from "../film/pieces";
import { arrive, borne } from "./base";
import { Lue } from "./pile";
import { DROITE, GRANDE, Rect, sur } from "./places";
import { F, LIGNES, TROUVE } from "./temps";

/** Une petite carte blanche posée au-dessus du reste. */
export const Plaque: React.FC<{ x: number; y: number; l: number; h: number; r: number; children?: React.ReactNode }> = ({ x, y, l, h, r, children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h }}><Ombre l={l} h={h} dy={14} flou={30} retrait={8} c="48,38,28" o={0.3} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: "#fff", boxShadow: "0 0 0 1px rgba(30,26,22,.1)" }}>{children}</div></div>;
/** On plonge dans une fenêtre, ou on en ressort, dans un cadre à bords ronds : `r` ce qu'on en voit, `trait` son filet. Le blanc de la page reste autour. */
export const Loupe: React.FC<{ r: Rect; rond?: number; trait?: number; children: React.ReactNode }> = ({ r, rond = 14, trait = 1, children }) => <>
  <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: `inset(${r.y}px ${1280 - r.x - r.l}px ${720 - r.y - r.h}px ${r.x}px round ${rond}px)` }}>{children}</div>
  {trait > 0 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={r.x + 0.5} y={r.y + 0.5} width={r.l - 1} height={r.h - 1} rx={rond - 0.5} fill="none" stroke="#dcdfe2" opacity={trait} /></svg>}</>;
/** Le guide : le signe d'Omega, tout petit. Il montre où le travail se fait. */
export const Guide: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 15, o = 1 }) => r <= 0.2 || o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: 60, height: 60, opacity: o, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${r / 30}) translate(-30px,-30px)` }}><i style={{ position: "absolute", inset: -5, borderRadius: "50%", background: "#fff" }} /><Rond r={30} signe="#fff" fond={O} style={{ position: "absolute", left: 0, top: 0 }} /></div>;
/** Une ligne surlignée sur un papier : la couleur la traverse, puis s'en va. `z` : x, y, largeur, hauteur sur le papier. */
export const Trait: React.FC<{ c: { x: number; y: number; s: number }; z: readonly [number, number, number, number]; de: number; a: number }> = ({ c, z, de, a }) => { const t = useI(), p = arrive(t, de, 7), o = 1 - borne((t - a) / 5); if (t <= de || o <= 0) return null; const [x, y] = sur(c, z[0], z[1]); return <i style={{ position: "absolute", left: x, top: y, width: z[2] * c.s * p, height: z[3] * c.s, borderRadius: 5, background: "rgba(247,115,50,.17)", opacity: o }} />; };

/* ── Entre la facture et la commande : ce qui se répond. ── */
const BC = 156, X0 = sur(GRANDE, 374, 0)[0], X1 = sur(DROITE, 26, 0)[0], RANGS = [235, 275, 315, 426];
export const rang = (k: number) => sur(GRANDE, 0, RANGS[k])[1];
export const BC_Y = sur(GRANDE, 0, BC)[1];
const Lien: React.FC<{ y: number; de: number; a: number }> = ({ y, de, a }) => { const t = useI(), p = arrive(t, de, 7), o = 1 - borne((t - a) / 5); return t <= de || o <= 0 ? null : <i style={{ position: "absolute", left: 640 - (640 - X0) * p, top: y - 1.2, width: (X1 - X0) * p, height: 2.4, borderRadius: 2, background: O, opacity: o }} />; };
export const Bord: React.FC = () => <><Trait c={GRANDE} z={[214, 146, 162, 20]} de={TROUVE} a={F.compare + 4} /><Trait c={DROITE} z={[24, 144, 84, 24]} de={TROUVE} a={F.compare + 4} /><Lien y={BC_Y} de={TROUVE} a={F.compare + 2} />
  {LIGNES.map((d, k) => { const z = k < 3 ? [32, RANGS[k] - 14, 336, 28] as const : [150, 402, 226, 48] as const, a = F.suivante - 6; return <React.Fragment key={k}><Trait c={GRANDE} z={z} de={d} a={a} /><Trait c={DROITE} z={k < 3 ? z : [26, 402, 350, 48]} de={d} a={a} /><Lien y={rang(k)} de={d} a={a} /></React.Fragment>; })}</>;
export const Marque: React.FC = () => { const t = useI(); return <>{LIGNES.map((d, k) => <Lue key={k} x={640} y={rang(k)} de={d + 6} k={1.1} o={1 - borne((t - F.suivante + 5) / 5)} />)}</>; };
