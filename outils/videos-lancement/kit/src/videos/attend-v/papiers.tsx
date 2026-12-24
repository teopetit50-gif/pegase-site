import React from "react";
import { GRIS, T } from "../extrait/base";
import { Ombre } from "../../kit/ombre";
import { FILET, HAUT_OBJET, MARGE, NOIR, Valeur } from "./base";

/* Les deux papiers d'un tiers : la facture reçue et le bon de commande. Ce ne sont pas des écrans d'Omega.
   En hauteur, ils tiennent côte à côte en deux colonnes étroites : une désignation et son total. Leurs lignes restent à la même hauteur : on les compare d'un coup d'œil. */
const LP = 302, HP = 670, BORD = 34;
export const FAC = { x: MARGE, y: HAUT_OBJET, l: LP, h: HP }, BON = { x: MARGE + LP + 20, y: HAUT_OBJET, l: LP, h: HP }, GOUT = MARGE + LP + 10;
const LIGNES = [["Ramettes A4, 80 g", "648,00"], ["Classeurs à levier", "512,00"], ["Enveloppes C5", "460,00"], ["Cartouches d’encre", "460,00"]];
export const RANG = (k: number) => (k < 4 ? 382 + 44 * k : 632);
/** Les rangs de l'extrait (ecrans-film-9.cjs, « lu ») tombent aux mêmes hauteurs que ceux de la facture : chaque valeur part tout droit. */
export const CHAMP = (k: number) => 175.3 + 34.9 * k;
/** Les quatre valeurs lues : leur place sur la facture, leur taille, leur largeur. `x` : leur bord gauche. */
export const LUES = [{ v: "Papeteries Dumas", x: 78, y: 46, t: 21, l: 177.9 }, { v: "12 nov. 2026", x: 0, y: CHAMP(1), t: 18, l: 106.1 }, { v: "BC-0418", x: 0, y: CHAMP(2), t: 18, l: 75.4 }, { v: "12 déc. 2026", x: 0, y: CHAMP(3), t: 18, l: 107.6 }].map((u) => ({ ...u, x: u.x || LP - BORD - u.l }));

/** Une feuille : filet, ombre, hauteur variable. */
export const Feuille: React.FC<{ l: number; h: number; r?: number; fond?: string; o?: number; ombre?: number }> = ({ l, h, r = 11.5, fond = "#fff", o = 1, ombre = 1 }) => <div style={{ opacity: o }}><Ombre l={l} h={h} dy={26} flou={60} retrait={26} c="48,38,28" o={0.24 * ombre} /><svg width={l} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-0.5} y={-0.5} width={l + 1} height={h + 1} rx={r} fill={fond} stroke={FILET} /></svg></div>;
const Tableau: React.FC<{ fond: string; m: number[] }> = ({ fond, m }) => <>
  <i style={{ position: "absolute", left: 20, top: 322, width: LP - 40, height: 32, borderRadius: 6, background: fond }} />
  <T x={BORD} y={338} t={14.5} c={GRIS}>Désignation</T><T x={LP - BORD} y={338} t={14.5} c={GRIS} a="d">Total HT</T>
  {LIGNES.map(([a, s], k) => <React.Fragment key={k}><T x={BORD} y={RANG(k)} t={17.5} g={450} c={NOIR} e={-0.01}>{a}</T><Valeur x={LP - BORD} y={RANG(k)} t={17.5} droite p={m[k] ?? 0}>{s}</Valeur><i style={{ position: "absolute", left: 20, top: RANG(k) + 21.5, width: LP - 40, height: 1, background: "rgba(20,18,16,.07)" }} /></React.Fragment>)}
  <T x={BORD} y={559} t={16} c={GRIS}>Total HT</T><T x={LP - BORD} y={559} t={16} c="#55575b" a="d">2 080,00</T><T x={BORD} y={588} t={16} c={GRIS}>TVA 20 %</T><T x={LP - BORD} y={588} t={16} c="#55575b" a="d">416,00</T>
  <T x={BORD} y={RANG(4)} t={18} g={550} c={NOIR}>Total TTC</T><Valeur x={LP - BORD} y={RANG(4)} t={23} g={600} droite p={m[4] ?? 0}>2 496,00 €</Valeur>
</>;
export const Facture: React.FC<{ lu?: number[]; m?: number[] }> = ({ lu = [], m = [] }) => <div style={{ position: "absolute", left: 0, top: 0, width: LP, height: HP }}><Feuille l={LP} h={HP} />
  <i style={{ position: "absolute", left: 0, top: 0, width: LP, height: 134, borderRadius: "11px 11px 0 0", background: "#f0efec" }} />
  <svg width={34} height={34} viewBox="0 0 36 36" style={{ position: "absolute", left: BORD, top: 29 }}><rect width={36} height={36} rx={8} fill="#2f4a43" /><path d="M10 10.5h11l5 5v10.5H10z" fill="#fff" /><path d="M21 10.5l5 5h-5z" fill="#a9c4ba" /><path d="M13.5 19h9M13.5 22.4h6" stroke="#2f4a43" strokeWidth={1.6} strokeLinecap="round" /></svg>
  <Valeur x={LUES[0].x} y={LUES[0].y} t={LUES[0].t} g={600} p={lu[0] ?? 0}>{LUES[0].v}</Valeur><T x={BORD} y={99} t={25} g={500} c={NOIR} e={-0.02}>Facture</T><T x={LP - BORD} y={101} t={16} c={GRIS} a="d">Fournitures</T>
  {["Client", "Date de facture", "Commande", "Échéance"].map((a, k) => <React.Fragment key={a}><T x={BORD} y={CHAMP(k)} t={16} c={GRIS}>{a}</T>{k ? <Valeur x={LP - BORD} y={LUES[k].y} t={LUES[k].t} droite p={lu[k] ?? 0}>{LUES[k].v}</Valeur> : <T x={LP - BORD} y={CHAMP(0)} t={18} g={550} c={NOIR} a="d" e={-0.015}>Maison Laurent</T>}</React.Fragment>)}
  <Tableau fond="#f0efec" m={m} />
</div>;

/* Le bon de commande : la même carte que dans la liste, dépliée. */
export const H_CARTE = 134, CREME = "#fdeadd";
export const EnTete: React.FC<{ n: string; qui: string; quoi: string; p?: number }> = ({ n, qui, quoi, p = 0 }) => <><T x={BORD} y={31} t={16} c="#8d7f76">Bon de commande</T><Valeur x={BORD} y={67} t={29} g={600} p={p} fond="#ffc9a6">{n}</Valeur><T x={BORD} y={105} t={17.5} g={550} c={NOIR} e={-0.01}>{qui}</T><T x={BON.l - BORD} y={69} t={16} c="#8d7f76" a="d">{quoi}</T></>;
export const Bon: React.FC<{ h: number; p: number; m?: number[] }> = ({ h, p, m = [] }) => <div style={{ position: "absolute", left: 0, top: 0, width: BON.l, height: BON.h }}><Feuille l={BON.l} h={h} fond={CREME} />
  <EnTete n="BC-0418" qui="Papeteries Dumas" quoi="Fournitures" p={p} />
  {h > H_CARTE + 1 && <div style={{ position: "absolute", left: 0, top: 0, width: BON.l, height: BON.h, clipPath: `inset(${H_CARTE}px 0 ${BON.h - h}px 0)` }}><T x={BORD} y={CHAMP(0) + 4} t={16} c="#8d7f76">Commandé par</T><T x={BORD} y={CHAMP(1)} t={18} g={550} c={NOIR} e={-0.015}>Maison Laurent</T><T x={BORD} y={CHAMP(2) + 16} t={16} c="#8d7f76">Lignes</T><T x={BON.l - BORD} y={CHAMP(2) + 16} t={18} g={550} c={NOIR} a="d">4</T><Tableau fond="#fadcc9" m={m} /></div>}
</div>;
