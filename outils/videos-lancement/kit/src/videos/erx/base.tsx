import React from "react";
import { Img, staticFile } from "remotion";
import { arrive, borne, O } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { BOITES } from "../../kit/omega";
import { glisse, Vue } from "../travail/base";

/**
 * FILM 1 : « UN ERP RANGE. UN ERX EXÉCUTE. » La même facture arrive deux fois. Un ERP la range et vous laisse la suite ; Omega fait la suite, et vous cliquez une fois.
 * Une seule horloge, `t`, en images à 30 i/s depuis le début. Tout ce qui est posé est immobile. Trajets : ceux du film modèle (travail/base.tsx).
 */
export const F = { arrive: 0, range: 60, suite: 146, roue: 202, pile: 348, erp: 430, omega: 536, meme: 620, paie: 1108, clic: 1248, logo: 1308, fin: 1472 };

/** Le titre au-dessus d'un écran, remplacé par le suivant. */
export const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number }> = ({ de, a, mots, cle, q = 0 }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}>
    <span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>;
};
/** Un pas court : le même trajet que `glisse`, deux fois plus vite. */
export const pas = (t: number, de: number) => glisse(de + (t - de) * 2, de);

/* ── La fenêtre d'Omega, entière ou réduite à ce qui compte ── */
export type Zone = [number, number, number, number];
export const entreZones = (p: number, a: Zone, b: Zone) => a.map((v, k) => v + (b[k] - v) * p) as Zone;
/** Une photo de fenêtre à sa taille exacte : elle dépasse la fenêtre d'un pixel et demi en bas. La tasser à la hauteur de la fenêtre décale ce qu'on pose dessus. */
const Photo: React.FC<{ nom: string }> = ({ nom }) => <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: 840, height: nom === "echeances" ? 596 : 512 }} />;
/** `v` : où est la fenêtre. `z` : la partie qu'on en voit, en coordonnées de la fenêtre. Le cadre et l'ombre suivent la partie visible, en vectoriel. */
export const Cadre: React.FC<{ nom: string; v: Vue; z: Zone; r?: number; etats?: [string, boolean][]; children?: React.ReactNode }> = ({ nom, v, z, r = 12, etats = [], children }) => {
  const b = BOITES[nom], x = v.x + z[0] * v.s, y = v.y + z[1] * v.s, l = (z[2] - z[0]) * v.s, h = (z[3] - z[1]) * v.s, k = Math.min(36, h * 0.2), plein = etats.reduce((n, [, o], i) => (o ? i : n), -1);
  return <>
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><filter id="ombre" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1680} height={1120}><feGaussianBlur stdDeviation={22} /></filter></defs>
      <rect x={x + k} y={y + k + 26} width={l - 2 * k} height={h - 2 * k} rx={r} fill="rgba(48,38,28,.26)" filter="url(#ombre)" /><rect x={x - 0.5} y={y - 0.5} width={l + 1} height={h + 1} rx={r + 0.5} fill="#fff" stroke="rgba(20,18,16,.1)" /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, clipPath: `inset(${z[1]}px ${b.l - z[2]}px ${b.h - z[3]}px ${z[0]}px round ${r / v.s}px)` }}>
      <Photo nom={plein < 0 ? nom : etats[plein][0]} />{children}</div></>;
};

/** Une case qui se coche : la case pleine de la fenêtre, d'abord plus grande, qui se pose exactement sur la sienne (relevé au pixel dans les photos). */
export const Coche: React.FC<{ x: number; y: number; de: number }> = ({ x, y, de }) => {
  const t = useI(); if (t <= de || t > de + 8) return null;
  return <Img src={staticFile("ecrans/facture-case.webp")} style={{ position: "absolute", left: x, top: y, width: 20, height: 21, clipPath: "inset(1px 0 0 0 round 5.5px)", transformOrigin: "50% 52%", transform: `scale(${1 + 0.34 * (1 - arrive(t, de, 8))})` }} />;
};
/** Le bloc de couleur derrière un mot, dont la taille peut changer. */
export const BLOC = O;
export { arrive, borne };
