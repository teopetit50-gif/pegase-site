import React from "react";
import { arrive, O, T } from "../extrait/base";
import { useI } from "../film/pieces";
import { PIECES, Pose } from "./papier";

/* ── LES DOUZE FACTURES : la même liste, à la même place, les deux nuits. La première fois dans un logiciel gris qui les range, la seconde lues une par une. ── */
export const ORDRE = ["dumas", "vidal", "carpentier", "morel", "colin", "route", "lebrun", "net", "roche", "bonnet", "girard", "perrin"] as const;
export const EP = 0.307;
export const case_ = (k: number): [number, number] => [640 + ((k % 6) - 2.5) * 168, k < 6 ? 337 : 557];
/** Le rond orange d'une facture lue : il se pose d'un coup, comme une case qui se coche. */
const Lue: React.FC<{ x: number; y: number; de: number }> = ({ x, y, de }) => { const t = useI(); return t <= de ? null : <svg width={30} height={30} viewBox="0 0 30 30" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${1 + 0.34 * (1 - arrive(t, de, 8))}) translate(-15px,-15px)` }}><circle cx={15} cy={15} r={16.4} fill="#fff" /><circle cx={15} cy={15} r={14} fill={O} /><path d="M9.2 15.4l3.9 3.9 7.8-8" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>; };
/** `lues[k]` : l'image où la facture k est lue. `sans` : une facture qui n'est pas encore à sa place, son nom l'attend. */
export const Douze: React.FC<{ lues?: number[]; sans?: number; dy?: number }> = ({ lues = [], sans, dy = 0 }) => {
  const t = useI();
  return <>{ORDRE.map((p, k) => { const [x, y0] = case_(k), y = y0 + dy, lue = t > (lues[k] ?? 1e9); return <React.Fragment key={p}>
    {k !== sans && <Pose p={p} x={x} y={y} s={EP} />}
    <T x={x} y={y + 101} t={13.4} g={500} a="c" c="#2b2d30" e={-0.01}>{PIECES[p].nom}</T><T x={x} y={y + 118} t={12.4} g={lue ? 600 : 400} a="c" c={lue ? "#2b2d30" : "#8a8d91"}>{lue ? "Lue" : "À traiter"}</T>
    {lues[k] !== undefined && <Lue x={x + 50} y={y + 71} de={lues[k]} />}</React.Fragment>; })}</>;
};
/** Le logiciel qui range : un tiroir gris, sans marque et sans couleur. Il ne ressemble à aucun vrai logiciel, ni à Omega. */
export const Tiroir: React.FC = () => <div style={{ position: "absolute", left: 104, top: 204, width: 1072, height: 492, borderRadius: 14, background: "#eceef0", boxShadow: "inset 0 0 0 1px #dcdfe2" }}>
  <i style={{ position: "absolute", left: 0, top: 0, width: 1072, height: 36, borderRadius: "14px 14px 0 0", background: "#e0e3e6", boxShadow: "inset 0 0 0 1px #d5d8dc" }} />
  <T x={26} y={18} t={14.4} g={600} c="#54585d">Factures reçues</T><T x={1046} y={18} t={13.4} g={500} c="#7b7f84" a="d">12 à traiter</T></div>;
