import { Search } from "lucide-react";
import React from "react";
import { arrive, borne, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { CL, geo, J, mesure, milieu, Mots, NOIR, ORANGE, PECHE, PERLE, Q1, frappe, LA, lie, Tape, va, X0, YO } from "./base";
import type { Geo } from "./base";

/** Les quatre jours où quelqu'un cherche. Tout se dessine dans la carte : ces outils ne sont pas Omega. */
const CX = X0, CY = YO, HJ = 600, ENTRE = 130, SORT = 150;
/** La carte de la question, celle des trois jours, la bulle de jeudi. */
export const GRANDE: Geo = geo(X0, milieu(356), CL, 356, 34), JOUR: Geo = geo(X0, YO, CL, HJ, 26), BULLE: Geo = geo(142, 546, 482, 152, 62);
export const Pastille: React.FC<{ x: number; y: number; r: number; s: string; k?: number }> = ({ x, y, r, s, k = 1 }) => k <= 0 ? null : <span style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: "#eceae7", color: "#66615c", display: "grid", placeItems: "center", fontSize: r * 0.72, fontWeight: 600, letterSpacing: "-.02em", transform: `scale(${k})` }}>{s}</span>;
const Points: React.FC<{ t: number; x: number; y: number; k: number }> = ({ t, x, y, k }) => <>{[0, 1, 2].map((n) => <i key={n} style={{ position: "absolute", left: x + n * 15 * k, top: y - 4 * k, width: 8 * k, height: 8 * k, borderRadius: 4 * k, background: "#98928c", opacity: 0.3 + 0.7 * Math.max(0, Math.sin(t * 0.5 - n * 0.9)) }} />)}</>;

/** 1 · La question se tape, sur trois lignes ; à l'envoi, le même texte rétrécit et devient la bulle du message. */
export const LT = Q1.reduce((n, l) => n + l.length, 0), CQ = 46, PASQ = 1.36, XQ = X0 + 42, HAUTQ = 66;
/** Le pied d'une barre : son trait et ses mots, comptés depuis le bas de la carte. */
export const TRAIT = 100, PIED = 50;
const KB = 31 / CQ, LB = () => mesure(Q1[1], CQ, 500, -0.045), PB = 40, DB = 108;
export const Envoi: React.FC<{ t: number }> = ({ t }) => {
  const M = J.message, p = va(t, M - 3, 0.9), k = lie(1, KB, p), n = frappe(t, 3, 66, LT), y = -SORT * va(t, J.releve - 3, 0.9), part = 1 - borne((t - J.releve + 3) / 5), pied = 1 - borne((t - M) / 4), b = arrive(t, 5, 12), e = Math.sin(Math.PI * borne((t - 81) / 5)), G = GRANDE, YT = G.y + G.h - TRAIT, YP1 = G.y + G.h - PIED, HT = CQ * PASQ;
  if (part <= 0) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, width: LA, opacity: part, transform: `translateY(${y}px)` }}>
    {pied > 0 && <div style={{ opacity: pied }}><i style={{ position: "absolute", left: G.x, top: YT, width: G.l, height: 1, background: "#efedea" }} /><Pastille x={XQ + 22} y={YP1} r={22} s="AM" /><T x={XQ + 56} y={YP1} t={23} g={500} e={-0.02}>Alice Morel</T><T x={XQ + 186} y={YP1} t={23} c={GRIS} e={-0.02}>à Paul Girard</T>
      <span style={{ position: "absolute", left: 494, top: YP1 - 27, width: 140, height: 54, borderRadius: 27, background: e > 0.05 ? PECHE : PERLE, transform: `scale(${(0.7 + 0.3 * b) * (1 - 0.06 * e)})`, display: "grid", placeItems: "center", fontSize: 24, fontWeight: 550, letterSpacing: "-.025em" }}>Envoyer</span></div>}
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${lie(XQ, CX + CL - 26 - (LB() + PB) * KB, p)}px,${lie(G.y + HAUTQ, CY + DB + (HT / 2 + PB * 0.7) * KB, p)}px) scale(${k})` }}>
      <i style={{ position: "absolute", left: -PB, top: -HT / 2 - PB * 0.7, width: LB() + 2 * PB, height: 3 * HT + 1.4 * PB, borderRadius: 42, borderBottomRightRadius: 11, background: PERLE, opacity: borne((p - 0.12) / 0.5) }} />
      <Tape x={0} y={0} c={CQ} lignes={Q1} n={n} barre={t < M - 3} pas={PASQ} /></div>
    {t > M && <Discussion t={t - M} />}
  </div>;
};
/** 2 · Quelqu'un la prend, et s'arrête : « Disponible » devient « Occupé ». */
const REP = "Je regarde et je vous dis.";
const Discussion: React.FC<{ t: number }> = ({ t }) => { const o = borne((t - 9) / 4), av = arrive(t, 9, 11), pris = t >= 45, rep = t >= 30, d = arrive(t, 15, 9), r = arrive(t, 30, 10), c = 38; return <>
  <Pastille x={CX + 50} y={CY + 42} r={25} s="PG" k={av} /><div style={{ opacity: o }}><T x={CX + 88} y={CY + 42} t={25} g={600} e={-0.02}>Paul Girard</T><i style={{ position: "absolute", left: CX, top: CY + 84, width: CL, height: 1, background: "#efedea" }} />
    <span style={{ position: "absolute", left: CX + 26, top: CY + HJ - 84, width: CL - 52, height: 58, borderRadius: 29, boxShadow: "inset 0 0 0 1.5px #e9e6e3" }} /><T x={CX + 54} y={CY + HJ - 55} t={22} c="#a9a49f">Écrire un message</T></div>
  <span style={{ position: "absolute", right: LA - CX - CL + 28, top: CY + 21, height: 42, padding: "0 20px 0 16px", borderRadius: 21, background: pris ? PECHE : PERLE, display: "flex", alignItems: "center", gap: 10, fontSize: 21, fontWeight: 550, letterSpacing: "-.025em", opacity: o, transformOrigin: "100% 50%", transform: `scale(${1 + 0.1 * Math.sin(Math.PI * borne((t - 45) / 9))})` }}><i style={{ width: 11, height: 11, borderRadius: 6, background: pris ? ORANGE : "#2fae66" }} />{pris ? "Occupé" : "Disponible"}</span>
  {t > 14 && <div style={{ position: "absolute", left: CX + 26, top: CY + 352, transformOrigin: "0 100%", transform: `translateY(${(1 - d) * 26}px) scale(${rep ? 0.94 + 0.06 * r : 0.8 + 0.2 * d})`, opacity: borne((t - 15) / 2), width: rep ? mesure(REP, c, 500, -0.045) + 62 : 118, height: 84, borderRadius: 36, borderBottomLeftRadius: 9, background: rep ? PECHE : PERLE }}>{rep ? <div style={{ position: "absolute", left: 31, top: 42, transform: "translateY(-50%)", fontSize: c, ...TITRE, letterSpacing: "-.045em", color: NOIR }}>{REP}</div> : <Points t={t} x={34} y={42} k={1.5} />}</div>}
</>; };

/** 3 · Le relevé : il cherche « acompte », ligne après ligne. */
const RELEVE: [string, string, string][] = [["03/11", "VIR RECU ACOMPTE", "12 000,00"], ["05/11", "VIR RECU FACTURE", "14 600,00"], ["09/11", "ABONNEMENTS NOVEMBRE", "12 000,00"], ["12/11", "VIR RECU ACOMPTE", "20 000,00"], ["13/11", "VIR RECU FACTURE", "9 800,00"]];
export const Releve: React.FC<{ t: number }> = ({ t }) => {
  const A = J.releve, p = va(t, A - 3, 0.9), q = va(t, J.tableur - 3, 0.9); if (p <= 0 || q >= 1) return null;
  const v = "acompte", n = frappe(t, A + 10, 13, v.length), h = 103, D = A + 24, pas = 6.2, rang = RELEVE.reduce((r, _, k) => r + (k ? arrive(t, D + k * pas, 5) : 0), 0), M = h / 2;
  return <div style={{ position: "absolute", left: CX, top: CY, width: CL, opacity: borne((t - A - 2) / 4) * (1 - borne((t - J.tableur + 3) / 5)), transform: `translateY(${ENTRE * (1 - p) - SORT * q}px)` }}>
    <T x={28} y={42} t={26} g={600} e={-0.03}>Relevé de novembre</T><i style={{ position: "absolute", left: 0, top: 84, width: CL, height: 1, background: "#efedea" }} />
    <span style={{ position: "absolute", left: CL - 280, top: 15, width: 254, height: 54, borderRadius: 14, background: "#fff", boxShadow: `inset 0 0 0 ${t < D ? 2 : 1.4}px ${t < D ? ORANGE : "#dfdbd7"}` }}><Search size={21} color="#8f8a85" style={{ position: "absolute", left: 17, top: 16.5 }} /><T x={50} y={27} t={25} g={450} e={-0.02}>{v.slice(0, n)}</T></span>
    {t >= D - 1 && <i style={{ position: "absolute", left: 0, top: 85, width: CL, height: h, background: "#f8f6f4", opacity: borne((t - D + 1) / 3), transform: `translateY(${rang * h}px)` }} />}
    {RELEVE.map(([d, l, m], k) => { const ici = t >= D + k * pas + 2, oui = l.endsWith("ACOMPTE"), e = arrive(t, A + 3 + k * 2, 11); return <div key={k} style={{ position: "absolute", left: 0, top: 85 + k * h, width: CL, height: h, transform: `translateY(${(1 - e) * 40}px)`, opacity: (ici && !oui ? 0.36 : 1) * borne((t - A - 3 - k * 2) / 3) }}>{oui && <i style={{ position: "absolute", inset: 0, background: PECHE, clipPath: `inset(0 ${100 - 100 * arrive(t, D + k * pas + 1, 8)}% 0 0)` }} />}<i style={{ position: "absolute", left: 0, bottom: 0, width: CL, height: 1, background: "#f1eeeb" }} /><T x={28} y={M} t={22} c={GRIS}>{d}</T><T x={106} y={M} t={23.5} g={ici && oui ? 600 : 450} e={-0.025}>{l}</T><T x={CL - 34} y={M} t={26} a="d" g={ici && oui ? 600 : 450} e={-0.015}>{m}</T></div>; })}
  </div>;
};

/** 4 · Le tableur : il additionne à la main. */
const TABLE: [string, string][] = [["Acomptes", "32 000"], ["Factures", "24 400"], ["Abonnements", "12 000"], ["Loyers", "− 7 800"], ["Salaires", "− 48 000"], ["Fournisseurs", "− 12 600"]];
export const Tableur: React.FC<{ t: number }> = ({ t }) => {
  const A = J.tableur, p = va(t, A - 3, 0.9), o = borne((t - A - 2) / 4) * (1 - borne((t - J.crois + 3) / 5)); if (p <= 0 || o <= 0) return null;
  const v = "=SOMME(B1:B6)", F = A + 36, n = frappe(t, F, 12, v.length), H0 = 44, h = (HJ - H0) / 8, fini = t >= F + 16, g = 1 - 0.3 * va(t, J.crois, 0.7), L0 = 58, L1 = 316, L2 = 566;
  return <div style={{ position: "absolute", left: CX, top: CY, width: CL, height: HJ, opacity: o, transformOrigin: "50% 45%", transform: `translateY(${ENTRE * (1 - p)}px) scale(${g})` }}>
    <i style={{ position: "absolute", left: 0, top: 0, width: CL, height: H0, background: "#f5f3f1", borderBottom: "1px solid #e4e0dc" }} /><i style={{ position: "absolute", left: 0, top: 0, width: L0, height: HJ + 20, background: "#f5f3f1" }} />
    {["A", "B", "C"].map((c, k) => <T key={c} x={[(L0 + L1) / 2, (L1 + L2) / 2, (L2 + CL) / 2][k]} y={22} t={18} a="c" c="#8f8983">{c}</T>)}{[L0, L1, L2].map((x) => <i key={x} style={{ position: "absolute", left: x, top: 0, width: 1, height: HJ + 20, background: "#e4e0dc" }} />)}
    {Array.from({ length: 8 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: H0 + (r + 1) * h, width: CL, height: 1, background: "#e9e6e2" }} /><T x={L0 / 2} y={H0 + (r + 0.5) * h} t={18} a="c" c="#8f8983">{r + 1}</T></React.Fragment>)}
    {TABLE.map(([a, b], r) => { const d = A + 8 + r * 4.6; return <React.Fragment key={a}><T x={L0 + 22} y={H0 + (r + 0.5) * h} t={28} g={450} e={-0.02}><Mots texte={a} de={d} style={{ gap: 0 }} /></T><T x={L2 - 22} y={H0 + (r + 0.5) * h} t={29} a="d" g={450} e={-0.01}><Mots texte={b.replace(/ /g, "\u00a0")} de={d + 1.6} /></T></React.Fragment>; })}
    <T x={L0 + 22} y={H0 + 6.5 * h} t={28} g={650} e={-0.02}><Mots texte="Reste" de={F - 3} /></T>
    {t > F - 3 && <span style={{ position: "absolute", left: L1, top: H0 + 6 * h, width: L2 - L1 + 1, height: h + 1, background: fini ? PECHE : "#fff", boxShadow: `inset 0 0 0 3px ${ORANGE}` }}>{fini ? <T x={L2 - L1 - 22} y={h / 2} t={31} a="d" g={650}><Mots texte="0" de={F + 16} /></T> : <T x={18} y={h / 2} t={26} g={500} e={-0.02}>{v.slice(0, n)}</T>}</span>}
  </div>;
};

/** 5 · Jeudi : la feuille est devenue une bulle. */
export const Crois: React.FC<{ t: number }> = ({ t }) => { const A = J.crois, D = A + 21, B = BULLE, y = B.y + B.h / 2; return t < A + 7 || t > J.retour + 12 ? null : <>{t < D && <Points t={t} x={B.x + 50} y={y} k={2.6} />}<div style={{ position: "absolute", left: B.x + 46, top: y - 1, fontSize: 80, ...TITRE, color: NOIR, opacity: 1 - borne((t - J.retour) / 4), transform: "translateY(-50%)" }}><Mots texte="Oui, je crois." de={D} a={J.retour} /></div></>; };
/** Celui qui répond : à gauche de la bulle, hors de la carte. */
export const Repondeur: React.FC<{ t: number }> = ({ t }) => <Pastille x={94} y={BULLE.y + BULLE.h - 36} r={36} s="PG" k={arrive(t, J.crois + 8, 11) * (1 - arrive(t, J.retour, 7))} />;
