import React from "react";
import { Img, staticFile } from "remotion";
import { arrive, borne, O } from "../extrait/base";
import { useI } from "../film/pieces";
import { BOITES } from "../../kit/omega";
import { Vue } from "../travail/base";

export { F } from "./temps";


/* ── La fenêtre d'Omega, entière ou réduite à ce qui compte ── */
export type Zone = [number, number, number, number];
export const entreZones = (p: number, a: Zone, b: Zone) => a.map((v, k) => v + (b[k] - v) * p) as Zone;
/** Une photo de fenêtre à sa taille exacte : elle dépasse la fenêtre d'un pixel et demi en bas. La tasser à la hauteur de la fenêtre décale ce qu'on pose dessus. */
const Photo: React.FC<{ nom: string }> = ({ nom }) => <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: 840, height: nom === "echeances" ? 596 : 512 }} />;
/** Le dessous d'une fenêtre : son ombre, son fond et son filet. `e` : la force de l'ombre. */
export const Dessous: React.FC<{ x: number; y: number; l: number; h: number; r?: number; e?: number; o?: number }> = ({ x, y, l, h, r = 12, e = 1, o = 1 }) => { const k = Math.min(36 * e, h * 0.2); return <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}><defs><filter id="ombre" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1680} height={1120}><feGaussianBlur stdDeviation={22} /></filter></defs>
  <rect x={x + k} y={y + k + 26 * e} width={l - 2 * k} height={h - 2 * k} rx={r} fill="rgba(48,38,28,.26)" filter="url(#ombre)" /><rect x={x - 0.5} y={y - 0.5} width={l + 1} height={h + 1} rx={r + 0.5} fill="#fff" stroke="rgba(20,18,16,.1)" /></svg>; };
/** `v` : où est la fenêtre. `z` : la partie qu'on en voit, en coordonnées de la fenêtre. Le cadre et l'ombre suivent la partie visible, en vectoriel. */
export const Cadre: React.FC<{ nom: string; v: Vue; z: Zone; r?: number; etats?: [string, boolean][]; nue?: boolean; children?: React.ReactNode }> = ({ nom, v, z, r = 12, etats = [], nue, children }) => {
  const b = BOITES[nom], x = v.x + z[0] * v.s, y = v.y + z[1] * v.s, l = (z[2] - z[0]) * v.s, h = (z[3] - z[1]) * v.s, plein = etats.reduce((n, [, o], i) => (o ? i : n), -1);
  return <>
    <Dessous x={x} y={y} l={l} h={h} r={r} e={Math.min(1, v.s)} />
    <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, clipPath: `inset(${z[1]}px ${b.l - z[2]}px ${b.h - z[3]}px ${z[0]}px round ${r / v.s}px)` }}>
      {!nue && <Photo nom={plein < 0 ? nom : etats[plein][0]} />}{children}</div></>;
};

/** Une case qui se coche : la case pleine de la fenêtre, d'abord plus grande, qui se pose exactement sur la sienne (relevé au pixel dans les photos). */
export const Coche: React.FC<{ x: number; y: number; de: number }> = ({ x, y, de }) => {
  const t = useI(); if (t <= de || t > de + 8) return null;
  return <Img src={staticFile("ecrans/facture-case.webp")} style={{ position: "absolute", left: x, top: y, width: 20, height: 21, clipPath: "inset(1px 0 0 0 round 5.5px)", transformOrigin: "50% 52%", transform: `scale(${1 + 0.34 * (1 - arrive(t, de, 8))})` }} />;
};
/** Le bloc de couleur derrière un mot, dont la taille peut changer. */
export const BLOC = O;
export { arrive, borne };
