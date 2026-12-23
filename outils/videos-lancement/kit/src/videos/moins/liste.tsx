import { Check } from "lucide-react";
import React from "react";
import { Ombre } from "../../kit/ombre";
import { borne, ENCRE, O, T } from "../extrait/base";
import { PLEIN } from "../film/debut";
import { mele } from "../film/pieces";

/**
 * LA LISTE DU LUNDI : la feuille sur laquelle chaque société note ce qui l'attend. Ce n'est pas un écran d'Omega.
 * Cinq lignes de gestion, puis la seule qui demande vraiment quelqu'un, la dernière, sur fond pêche.
 */
export type Ligne = [titre: string, service: string, picto: string];
export type Feuille = { soc: string; lignes: Ligne[]; elle: Ligne };
export const MAISON: Feuille = { soc: "Maison Laurent SAS", lignes: [["Commander les 18 articles", "Achats", "panier"], ["Réserver le stock", "Stock", "boite"], ["Planifier la livraison", "Agenda", "camion"], ["Préparer la facture", "Ventes", "facture"], ["Saisir l’écriture de vente", "Comptabilité", "livre"]], elle: ["Voir Anne-Marie Roux", "Cliente, Roux Conseil", "bulle"] };
export const ALPES: Feuille = { soc: "Alpes Distribution", lignes: [["Commander les emballages", "Achats", "panier"], ["Compter les cartons", "Stock", "boite"], ["Planifier la tournée", "Agenda", "camion"], ["Préparer deux factures", "Ventes", "facture"], ["Saisir la note d’énergie", "Comptabilité", "livre"]], elle: ["Recevoir une candidate", "Équipe commerciale", "bulle"] };
export const QUAIS: Feuille = { soc: "SCI des Quais", lignes: [["Commander les travaux", "Achats", "panier"], ["Relever les compteurs", "Immeuble", "boite"], ["Planifier l’entretien", "Agenda", "camion"], ["Préparer la quittance", "Loyers", "facture"], ["Saisir le loyer", "Comptabilité", "livre"]], elle: ["Visiter les bureaux", "Futur locataire", "bulle"] };

export const LARGE = 540, TETE = 88, RANG = 88, PIED = 10;
/** Hauteur de la feuille quand `n` lignes de gestion sont ouvertes (la dernière ligne y est toujours). */
export const haut = (n: number) => TETE + (n + 1) * RANG + PIED;
/** Le trait de stylo, deux tracés pour que les lignes ne se ressemblent pas. */
const TRAITS = ["M0,6.9C30,6.3 62,5.6 100,4.6", "M0,5.4C34,6.1 66,6 100,5.2"];

const Rang: React.FC<{ y: number; l: Ligne; k: number; o?: number; dy?: number; barre?: number; elle?: boolean; coche?: number }> = ({ y, l: [t, s, p], k, o = 1, dy = 0, barre = 0, elle, coche = 0 }) => {
  if (o <= 0) return null; const fait = borne(coche * 2.2), gris = borne((barre - 0.45) * 2.4);
  return <div style={{ position: "absolute", left: 0, top: 0, width: LARGE, height: RANG, transform: `translateY(${y + dy}px)`, opacity: o }}>
    {elle ? <i style={{ position: "absolute", left: 10, top: 1, width: LARGE - 20, height: RANG - 2, borderRadius: 12, background: "#fff1e7" }} /> : k < 4 && <i style={{ position: "absolute", left: 30, top: RANG - 1, width: LARGE - 60, height: 1, background: "#efeae4" }} />}
    <span style={{ position: "absolute", left: 30, top: 30, width: 28, height: 28, borderRadius: 8, background: "#fff", boxShadow: `inset 0 0 0 1.8px ${elle ? O : "#cfc8c0"}` }} />
    {coche > 0 && <span style={{ position: "absolute", left: 30, top: 30, width: 28, height: 28, borderRadius: 8, background: O, display: "grid", placeItems: "center", opacity: fait, transform: `scale(${0.5 + 0.5 * coche})` }}><Check size={18} strokeWidth={3} color="#fff" /></span>}
    <div style={{ position: "absolute", left: 78, top: 14, height: 34, fontSize: 25.5, fontWeight: elle ? 600 : 500, letterSpacing: "-.032em", lineHeight: "34px", whiteSpace: "nowrap", color: mele(ENCRE, "#a9a49e", gris) }}>{t}
      {barre > 0 && <svg viewBox="0 0 100 12" preserveAspectRatio="none" style={{ position: "absolute", left: -7, top: 12, width: "calc(100% + 15px)", height: 12, overflow: "visible", clipPath: `inset(-6px ${100 - 104 * barre}% -6px -4px)` }}><path d={TRAITS[k % 2]} fill="none" stroke={O} strokeWidth={2.8} strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>}</div>
    <T x={78} y={61} t={16} c={elle ? "#a1603a" : mele("#85807a", "#bdb8b2", gris)} e={-0.01}>{s}</T>
    <svg width={24} height={24} viewBox="0 0 24 24" fill={elle ? O : mele("#c4bdb5", "#e2ddd8", gris)} style={{ position: "absolute", left: LARGE - 56, top: 32 }}>{PLEIN[p]}</svg>
  </div>;
};
/**
 * La feuille : `cx`, `cy` = son centre, `s` = son échelle.
 * Pour chaque ligne : `ouvre` = la place qu'elle prend (0 à 1), `vu` = son opacité, `barre` = le trait, `coche` = la case.
 */
export const Liste: React.FC<{ f: Feuille; cx: number; cy: number; s: number; ouvre?: (k: number) => number; vu?: (k: number) => number; barre?: (k: number) => number; coche?: (k: number) => number; corps?: number; o?: number; titre?: number }> = ({ f, cx, cy, s, ouvre = () => 1, vu = () => 1, barre = () => 0, coche = () => 0, corps = 1, o = 1, titre = 1 }) => {
  const E = f.lignes.map((_, k) => ouvre(k)), n = E.reduce((a, b) => a + b, 0), h = haut(n), faites = f.lignes.filter((_, k) => coche(k) > 0.3 || E[k] < 0.5).length, reste = 6 - faites; let y = TETE;
  return o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: LARGE, height: h, transformOrigin: "0 0", transform: `translate(${cx - (LARGE * s) / 2}px,${cy - (h * s) / 2}px) scale(${s})`, opacity: o }}>
    <div style={{ position: "absolute", inset: 0, opacity: corps }}><Ombre l={LARGE} h={h} dy={40} flou={84} retrait={40} c="70,45,25" o={0.36} /><i style={{ position: "absolute", inset: 0, borderRadius: 20, background: "#fff", boxShadow: "0 0 0 1px rgba(60,40,25,.09), 0 2px 6px rgba(70,45,25,.05)" }} /></div>
    <div style={{ opacity: corps }}><i style={{ position: "absolute", left: 0, top: TETE - 8, width: LARGE, height: 1, background: "#ece6df" }} /><T x={30} y={56} t={16} c="#85807a" e={-0.01}>{f.soc}</T><T x={LARGE - 30} y={31} t={16} c="#85807a" a="d" e={-0.01}>23 novembre</T><T x={LARGE - 30} y={56} t={16} g={600} c="#e0682a" a="d" e={-0.01}>{`${reste} à faire`}</T></div>
    <T x={30} y={29} t={26} g={600} e={-0.04} style={{ opacity: titre }}>Lundi matin</T>
    {f.lignes.map((l, k) => { const ici = y; y += E[k] * RANG; return <Rang key={k} y={ici} l={l} k={k} o={Math.min(vu(k), corps)} dy={(1 - vu(k)) * -10} barre={barre(k)} coche={coche(k)} />; })}
    <Rang y={y} l={f.elle} k={0} o={corps} elle />
  </div>;
};
