import React from "react";
import { Ombre } from "../../kit/ombre";
import { borne, O, Rond } from "../extrait/base";
import { Recul, useI } from "../film/pieces";
import { surScene } from "../../kit/omega";
import { CENTRE, ORDRE, ROND } from "./cartes";
import { feuille, Fiche, LOIN } from "./fiche";
import { FILET } from "./pieces";
import { GX, GY, Rien, Tableau, X, Y3 } from "./rythme";
import { BAS, CARTE, COL, F, PAGE, PASSE, PAS, Rect, SAUTE, SERRE, SORT, suite, va, VALIDE } from "./temps";
import { LEMAIRE } from "./clients";

/* ── LE CADRE : une seule feuille, du symbole à la carte. Elle s'ouvre en tableau, elle se resserre sur les trois ronds, elle devient la fiche, puis elle se replie en carte. ── */
export const FENETRE: Rect = { x: LOIN.x, y: LOIN.y, l: 1226 * LOIN.s, h: 811.5 * LOIN.s, r: 9 }, RONDS: Rect = { x: 180, y: 185, l: 920, h: 440, r: 26 };
export const cadre = (t: number) => suite(t, t < F.dit ? ROND : feuille(t), t < F.dit ? [[F.rythme, 17, PAGE], [F.rien, 15, RONDS], [F.fiche - 5, 9, FENETRE]] : [[F.plie, 12, CARTE(LEMAIRE)]]);
export const Cadre: React.FC = () => {
  const t = useI(); if (t < F.rythme || t >= F.retour + 1) return null; const g = cadre(t), ouvre = borne((t - F.rythme) / 3), pose = va(t, F.rythme + 6, 12) * (1 - borne((t - F.plie) / 6)), teinte = va(t, F.plie - 1, 7), fond = teinte > 0 ? `rgb(255,${255 - 11 * teinte},${255 - 19 * teinte})` : "#fff";
  return <>{pose > 0 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)` }}><Ombre l={g.l} h={g.h} dy={26} flou={52} retrait={22} c="70,45,25" o={0.26 * pose} /></div>}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: BAS, background: fond, opacity: ouvre, clipPath: `inset(${g.y}px ${1280 - g.x - g.l}px ${BAS - g.y - g.h}px ${g.x}px round ${g.r}px)` }}><Tableau /><Fiche /><Rien /></div>
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ouvre }}><rect x={g.x + 0.5} y={g.y + 0.5} width={g.l - 1} height={g.h - 1} rx={g.r} fill="none" stroke={teinte > 0.5 ? "#f58a50" : FILET} strokeWidth={teinte > 0.5 ? 2 : 1} /></svg></>; };

/* ── LE GUIDE : le symbole. Il ouvre le tableau, coche les mois, entre dans les trois ronds, désigne le résumé, puis passe de carte en carte. ── */
type Pt = { x: number; y: number; r: number };
const pt = (x: number, y: number, r: number): Rect => ({ x, y, l: r, h: 0, r: 0 }), [ex, ey] = surScene(LOIN, 269, 161.5);
const C = (k: number) => { const g = CARTE(k); return pt(g.x + 252, g.y, 17); };
const ALLER: [number, number, Rect][] = [[F.rythme, 15, pt(X(0), PAGE.y, 23)], ...[1, 2, 3, 4, 5, 6].map((k) => [COL(k) - 3, 6, pt(X(k), PAGE.y, 23)] as [number, number, Rect]), ...SAUTE.map((d, k) => [d, 9, pt(GX(k), GY, 34)] as [number, number, Rect]), [F.fiche - 4, 9, pt(ex, ey, 11)]];
const RETOUR: [number, number, Rect][] = [...ORDRE.map((k, i) => [PASSE + i * PAS - 3, 6, C(k)] as [number, number, Rect]), [SERRE, 16, pt(CENTRE.x, CENTRE.y, 58)]];
export const guide = (t: number): Pt | null => { if (t < F.omega + 6) return null; const q = t < F.retour ? suite(t, pt(403, 360, 74), ALLER) : suite(t, C(LEMAIRE), RETOUR); return { x: q.x, y: q.y, r: q.l }; };
export const Guide: React.FC = () => {
  const t = useI(), q = guide(t); if (!q || (t > F.dit - 12 && t < PASSE - 8)) return null; const nait = t < F.rythme ? va(t, F.omega + 6, 12) : t > F.retour ? va(t, PASSE - 8, 7) : 1, fond = 1 - borne((t - F.dit + 22) / 8) * (t < F.retour ? 1 : 0), R = 74;
  return <Recul s={1}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${q.x - R}px,${q.y - R}px) scale(${((q.r / R) * nait * fond).toFixed(5)})`, transformOrigin: `${R}px ${R}px` }}><Rond r={R} signe="#fff" fond={O} /></div></Recul>; };
