import React from "react";
import { GRIS, T } from "../extrait/base";
import { Ombre } from "../../kit/ombre";
import { FILET, NOIR, Valeur } from "./base";

/* Les deux papiers d'un tiers : la facture reçue et le bon de commande. Ce ne sont pas des écrans d'Omega. Leurs lignes sont à la même hauteur : on les compare d'un coup d'œil. */
export const FAC = { x: 86, y: 128, l: 560, h: 640 }, BON = { x: 714, y: 128, l: 480, h: 640 };
const LIGNES = [["Ramettes A4, 80 g", "120", "5,40", "648,00"], ["Classeurs à levier", "160", "3,20", "512,00"], ["Enveloppes C5, la boîte", "40", "11,50", "460,00"], ["Cartouches d’encre", "10", "46,00", "460,00"]];
export const RANG = (k: number) => (k < 4 ? 284 + 44 * k : 552);
/** Les quatre valeurs lues : leur place sur la facture, leur taille, leur largeur. */
export const LUES = [{ v: "Papeteries Dumas", x: 86, y: 47, t: 23, l: 184 }, { v: "12 nov. 2026", x: 38, y: 176, t: 17, l: 100 }, { v: "BC-0418", x: 218, y: 176, t: 17, l: 68 }, { v: "12 déc. 2026", x: 384, y: 176, t: 17, l: 100 }];

/** Une feuille : filet, ombre, hauteur variable. */
export const Feuille: React.FC<{ l: number; h: number; r?: number; fond?: string; o?: number; ombre?: number }> = ({ l, h, r = 11.5, fond = "#fff", o = 1, ombre = 1 }) => <div style={{ opacity: o }}><Ombre l={l} h={h} dy={26} flou={60} retrait={26} c="48,38,28" o={0.24 * ombre} /><svg width={l} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-0.5} y={-0.5} width={l + 1} height={h + 1} rx={r} fill={fond} stroke={FILET} /></svg></div>;
const Tableau: React.FC<{ l: number; fond: string; prix?: boolean; m: number[] }> = ({ l, fond, prix, m }) => <>
  <i style={{ position: "absolute", left: 24, top: 226, width: l - 48, height: 30, borderRadius: 6, background: fond }} />
  <T x={38} y={241} t={12} c={GRIS}>Désignation</T><T x={prix ? 332 : 312} y={241} t={12} c={GRIS} a="d">Qté</T>{prix && <T x={424} y={241} t={12} c={GRIS} a="d">Prix HT</T>}<T x={l - 38} y={241} t={12} c={GRIS} a="d">Total HT</T>
  {LIGNES.map(([a, q, p, s], k) => <React.Fragment key={k}><T x={38} y={RANG(k)} t={15} g={450} c={NOIR}>{a}</T><T x={prix ? 332 : 312} y={RANG(k)} t={15} c="#55575b" a="d">{q}</T>{prix && <T x={424} y={RANG(k)} t={15} c="#55575b" a="d">{p}</T>}<Valeur x={l - 38} y={RANG(k)} t={15} droite p={m[k] ?? 0}>{s}</Valeur><i style={{ position: "absolute", left: 24, top: RANG(k) + 21.5, width: l - 48, height: 1, background: "rgba(20,18,16,.07)" }} /></React.Fragment>)}
  <T x={l - 190} y={472} t={14} c={GRIS} a="d">Total HT</T><T x={l - 38} y={472} t={14} c="#55575b" a="d">2 080,00</T><T x={l - 190} y={500} t={14} c={GRIS} a="d">TVA 20 %</T><T x={l - 38} y={500} t={14} c="#55575b" a="d">416,00</T>
  <T x={l - 190} y={RANG(4)} t={17} g={550} c={NOIR} a="d">Total TTC</T><Valeur x={l - 38} y={RANG(4)} t={21} g={600} droite p={m[4] ?? 0}>2 496,00 €</Valeur>
</>;
export const Facture: React.FC<{ lu?: number[]; m?: number[] }> = ({ lu = [], m = [] }) => <div style={{ position: "absolute", left: 0, top: 0, width: FAC.l, height: FAC.h }}><Feuille l={FAC.l} h={FAC.h} />
  <i style={{ position: "absolute", left: 0, top: 0, width: FAC.l, height: 118, borderRadius: "11px 11px 0 0", background: "#f0efec" }} />
  <svg width={36} height={36} viewBox="0 0 36 36" style={{ position: "absolute", left: 36, top: 29 }}><rect width={36} height={36} rx={8} fill="#2f4a43" /><path d="M10 10.5h11l5 5v10.5H10z" fill="#fff" /><path d="M21 10.5l5 5h-5z" fill="#a9c4ba" /><path d="M13.5 19h9M13.5 22.4h6" stroke="#2f4a43" strokeWidth={1.6} strokeLinecap="round" /></svg>
  <Valeur x={LUES[0].x} y={LUES[0].y} t={LUES[0].t} g={600} p={lu[0] ?? 0}>{LUES[0].v}</Valeur><T x={86} y={76} t={13} c={GRIS}>Fournitures de bureau</T><T x={FAC.l - 38} y={47} t={23} g={500} c={NOIR} a="d" e={-0.02}>Facture</T><T x={FAC.l - 38} y={76} t={13} c={GRIS} a="d">Maison Laurent SAS</T>
  {["Date de facture", "Commande", "Échéance"].map((a, k) => <React.Fragment key={a}><T x={LUES[k + 1].x} y={150} t={12.5} c={GRIS}>{a}</T><Valeur {...LUES[k + 1]} p={lu[k + 1] ?? 0}>{LUES[k + 1].v}</Valeur></React.Fragment>)}
  <Tableau l={FAC.l} fond="#f0efec" prix m={m} />
</div>;

/* Le bon de commande : la même carte que dans la liste, dépliée. */
export const H_CARTE = 128, CREME = "#fdeadd";
export const EnTete: React.FC<{ n: string; qui: string; quoi: string; p?: number }> = ({ n, qui, quoi, p = 0 }) => <><T x={38} y={42} t={13} c="#8d7f76">Bon de commande</T><Valeur x={38} y={77} t={30} g={600} p={p} fond="#ffc9a6">{n}</Valeur><T x={BON.l - 38} y={42} t={13} c="#8d7f76" a="d">{quoi}</T><T x={BON.l - 38} y={77} t={18} g={550} c={NOIR} a="d" e={-0.01}>{qui}</T></>;
export const Bon: React.FC<{ h: number; p: number; m?: number[] }> = ({ h, p, m = [] }) => <div style={{ position: "absolute", left: 0, top: 0, width: BON.l, height: BON.h }}><Feuille l={BON.l} h={h} fond={CREME} />
  <EnTete n="BC-0418" qui="Papeteries Dumas" quoi="Fournitures" p={p} />
  {h > H_CARTE + 1 && <div style={{ position: "absolute", left: 0, top: 0, width: BON.l, height: BON.h, clipPath: `inset(${H_CARTE}px 0 ${BON.h - h}px 0)` }}><T x={38} y={150} t={12.5} c="#8d7f76">Commandé par</T><T x={38} y={176} t={17} g={550} c={NOIR} e={-0.015}>Maison Laurent SAS</T><T x={300} y={150} t={12.5} c="#8d7f76">Lignes</T><T x={300} y={176} t={17} g={550} c={NOIR}>4</T><Tableau l={BON.l} fond="#fadcc9" m={m} /></div>}
</div>;
