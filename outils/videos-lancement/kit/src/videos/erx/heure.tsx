import React from "react";
import { arrive, borne, O, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Forme, M, useI } from "../film/pieces";
import { glisse } from "../travail/base";

/* ── L'HEURE : le bloc orange, seule couleur du film. Il a sa place dans chaque phrase ; seul, il déroule les heures. ── */
/** Largeur des mots en em (Geist 500, interlettrage du film), mesurée dans le navigateur : le bloc se place au pixel. */
const EM: Record<string, number> = { "Il": 0.4436, "est": 1.3192, ".": 0.158, ",": 0.158, "Tout": 1.8164, "le": 0.7408, "monde": 2.9282, "rentré.": 2.6456, "Votre": 2.2732, "logiciel": 2.905, "aussi.": 2.3248, "À": 0.634, "rien": 1.549, "n’a": 1.209, "bougé.": 2.808, "Reprenons": 4.5272, "à": 0.51, "Omega,": 3.2646, "lui,": 1.095, "commence.": 4.8622, "lit": 0.7386, "la": 0.7362, "facture.": 3.1686, "retrouve": 3.4834, "commande.": 4.9048, "Puis": 1.7652, "il": 0.4196, "prend": 2.4296, "suivante.": 3.6854, "douze": 2.575, "factures": 3.4826, "sont": 1.8476, "lues.": 1.8898, "Rien": 1.863, "n’est": 2.0182, "parti.": 2.056, "attend": 2.7092, "votre": 2.1624, "accord.": 3.0318, "Vous": 2.115, "dites": 2.0324, "oui.": 1.4002, "Ce": 1.1706, "soir,": 1.641, "recommence.": 5.6722 };
/** La place de l'heure dans une phrase. */
export const H = "#";
const LB = 142, HB = 62.5, TB = 43, C0 = 66, PAS = 178;
export type Place = { x: number; y: number; k: number };
/** Une ligne centrée : où va chaque mot, et où va l'heure. `large` = largeur prise par l'heure (le signe d'Omega est plus étroit). */
export const ligne = (mots: string[], c: number, y: number, large = LB) => {
  const k = c / C0; let x = 0, h = 0; const X: number[] = [];
  mots.forEach((m, i) => { const avant = mots[i - 1]; if (i) x += m === "." || m === "," ? c * 0.045 : m === H || avant === H ? c * 0.25 : c * 0.2; X.push(x); if (m === H) { h = x + (large * k) / 2; x += large * k; } else x += EM[m] * c; });
  const d = 640 - x / 2; return { X: X.map((v) => v + d), heure: { x: h + d, y, k } as Place };
};
/** Les mots d'une phrase arrivent l'un après l'autre à leur place, puis s'en vont ensemble. */
export const Ligne: React.FC<{ de: number; a: number; mots: string[]; c?: number; y?: number; large?: number }> = ({ de, a, mots, c = 46, y = 76, large }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null;
  const { X } = ligne(mots, c, y, large); let d = 0;
  return <div style={{ position: "absolute", left: 0, top: 0, fontSize: c, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-c * 0.4 * s * s}px)` }}>{mots.map((m, i) => { if (m === H) return null; const q = d; d += m.length < 2 ? 1.4 : 1.6 + 0.34 * m.length; return <span key={i} style={{ position: "absolute", left: X[i], top: y, transform: "translateY(-50%)" }}><M de={de + q} dy={c * 0.42}>{m}</M></span>; })}</div>;
};
/** La phrase à gauche d'un écran, sur deux lignes, sous l'heure. */
export const Gauche: React.FC<{ de: number; a: number; un: string[]; deux: string[] }> = ({ de, a, un, deux }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null; let d = 0;
  return <div style={{ position: "absolute", left: 84, top: 296, fontSize: 57, ...TITRE, lineHeight: 1.12, color: "#111214", opacity: 1 - s, transform: `translateY(${-22 * s * s}px)` }}>{[un, deux].map((L, i) => <div key={i} style={{ display: "flex", gap: 11.4 }}>{L.map((m) => { const q = d; d += 1.6 + 0.34 * m.length; return <M key={m} de={de + q} dy={24}>{m}</M>; })}</div>)}</div>;
};
/** De place en place : [départ, place]. Le bloc part d'un repos et arrive au suivant. */
export const trajet = (t: number, P: [number, Place][]): Place => P.slice(1).reduce((v, [de, w]) => { const p = glisse(t, de); return p <= 0 ? v : { x: v.x + (w.x - v.x) * p, y: v.y + (w.y - v.y) * p, k: v.k * Math.pow(w.k / v.k, p) }; }, P[0][1]);

const heureDe = (i: number) => `${((i % 24) + 24) % 24}\u00a0h`;
/** `q` : l'heure (22, 23, 24 = minuit… 30 = 6 h). `ruban` : les autres heures se voient de part et d'autre. `rond` : le bloc devient le signe d'Omega. */
export const Heure: React.FC<{ v: Place; q: number; ruban?: number; rond?: number; de?: number }> = ({ v, q, ruban = 0, rond = 0, de = -99 }) => {
  const t = useI(), e = arrive(t, de, 9), o = borne((t - de + 0.4) / 1.8), z = v.k * (0.84 + 0.16 * e), D = 78 * z, l = LB * z + (D - LB * z) * rond, h = HB * z + (D - HB * z) * rond, r = 10 * z + (D / 2 - 10 * z) * rond, x = v.x + (1 - e) * 24, n = Math.round(q), grand = 1 + 0.26 * borne((z - 1) / 1.5);
  if (o <= 0) return null;
  const heures = (blanc: boolean) => [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((j) => { const i = n + j, d = Math.abs(i - q), f = blanc ? 1 : ruban * Math.max(0, 0.3 - 0.07 * d); return f <= 0 || (blanc && d > 0.95) ? null : <React.Fragment key={i}>
    <div style={{ position: "absolute", left: 0, top: 0, fontSize: TB, fontWeight: blanc ? 600 : 500, letterSpacing: "-.045em", lineHeight: 1.2, whiteSpace: "nowrap", color: blanc ? "#fffaf0" : "#111214", opacity: f, transform: `translate(${x + (i - q) * PAS * z}px,${v.y}px) scale(${z * grand}) translate(-50%,-50%)`, transformOrigin: "0 0" }}>{heureDe(i)}</div>
    {!blanc && <i style={{ position: "absolute", left: 0, top: 0, width: 2 * z, height: 13 * z, borderRadius: 1, background: "#111214", opacity: ruban * Math.max(0, 0.34 - 0.07 * Math.abs(i + 0.5 - q)), transform: `translate(${x + (i + 0.5 - q) * PAS * z - z}px,${v.y - 6.5 * z}px)` }} />}</React.Fragment>; });
  return <div style={{ position: "absolute", inset: 0, opacity: o }}>{ruban > 0 && heures(false)}
    <Forme x={x} y={v.y} l={l} h={h} r={r} fond={O} />
    {rond < 0.36 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: 1 - borne((rond - 0.06) / 0.3), clipPath: `inset(${v.y - h / 2}px ${1280 - x - l / 2}px ${720 - v.y - h / 2}px ${x - l / 2}px round ${r}px)` }}>{heures(true)}</div>}
    {rond > 0.5 && <div style={{ position: "absolute", left: 0, top: 0, width: 78, height: 78, opacity: borne((rond - 0.5) / 0.3), transformOrigin: "0 0", transform: `translate(${x - D / 2}px,${v.y - D / 2}px) scale(${z})` }}><Rond r={39} signe="#fff" fond="transparent" /></div>}
  </div>;
};
