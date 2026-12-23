import { Search } from "lucide-react";
import React from "react";
import { arrive, borne, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { J, L1, L2, mesure, Mots, NOIR, ORANGE, PECHE, PERLE, frappe, lie, Tape, va, YO } from "./base";

/** Les quatre jours où quelqu'un cherche. Tout se dessine dans la carte : ces outils ne sont pas Omega. */
const CX = 170, CY = YO, CL = 940, ENTRE = 130, SORT = 150;
export const Pastille: React.FC<{ x: number; y: number; r: number; s: string; k?: number }> = ({ x, y, r, s, k = 1 }) => k <= 0 ? null : <span style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: "#eceae7", color: "#66615c", display: "grid", placeItems: "center", fontSize: r * 0.72, fontWeight: 600, letterSpacing: "-.02em", transform: `scale(${k})` }}>{s}</span>;
const Points: React.FC<{ t: number; x: number; y: number; k: number }> = ({ t, x, y, k }) => <>{[0, 1, 2].map((n) => <i key={n} style={{ position: "absolute", left: x + n * 15 * k, top: y - 4 * k, width: 8 * k, height: 8 * k, borderRadius: 4 * k, background: "#98928c", opacity: 0.3 + 0.7 * Math.max(0, Math.sin(t * 0.5 - n * 0.9)) }} />)}</>;

/** 1 · La question se tape ; à l'envoi, le même texte rétrécit et devient la bulle du message. */
export const LT = L1.length + L2.length, CQ = 56, XQ = 146, YQ = 246, YT = 440, YP1 = 494;
const KB = 27 / CQ, LB = () => mesure(L1, CQ, 500, -0.045) * KB, XB = () => CX + CL - 62 - LB(), YB = YO + 144;
export const Envoi: React.FC<{ t: number }> = ({ t }) => {
  const M = J.message, p = va(t, M - 3, 0.9), k = lie(1, KB, p), n = frappe(t, 3, 66, LT), y = -SORT * va(t, J.releve - 3, 0.9), part = 1 - borne((t - J.releve + 3) / 5), pied = 1 - borne((t - M) / 4), b = arrive(t, 5, 12), e = Math.sin(Math.PI * borne((t - 81) / 5));
  if (part <= 0) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1280, opacity: part, transform: `translateY(${y}px)` }}>
    {pied > 0 && <div style={{ opacity: pied }}><i style={{ position: "absolute", left: 90, top: YT, width: 1100, height: 1, background: "#efedea" }} /><Pastille x={172} y={YP1} r={25} s="AM" /><T x={212} y={YP1} t={24} g={500} e={-0.02}>Alice Morel</T><T x={352} y={YP1} t={24} c={GRIS} e={-0.02}>à Paul Girard</T>
      <span style={{ position: "absolute", left: 1000, top: YP1 - 28, width: 146, height: 56, borderRadius: 28, background: e > 0.05 ? PECHE : PERLE, transform: `scale(${(0.7 + 0.3 * b) * (1 - 0.06 * e)})`, display: "grid", placeItems: "center", fontSize: 24, fontWeight: 550, letterSpacing: "-.025em" }}>Envoyer</span></div>}
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${lie(XQ, XB(), p)}px,${lie(YQ, YB, p)}px) scale(${k})` }}>
      <i style={{ position: "absolute", left: -48, top: -72, width: LB() / KB + 96, height: 76 + 142, borderRadius: 46, borderBottomRightRadius: 12, background: PERLE, opacity: borne((p - 0.12) / 0.5) }} />
      <Tape x={0} y={0} c={CQ} lignes={[L1, L2]} n={n} barre={t < M - 3} /></div>
    {t > M && <Discussion t={t - M} />}
  </div>;
};
/** 2 · Quelqu'un la prend, et s'arrête : « Disponible » devient « Occupé ». */
const Discussion: React.FC<{ t: number }> = ({ t }) => { const o = borne((t - 9) / 4), av = arrive(t, 9, 11), pris = t >= 45, rep = t >= 30, d = arrive(t, 15, 9), r = arrive(t, 30, 10); return <>
  <Pastille x={CX + 58} y={CY + 42} r={25} s="PG" k={av} /><div style={{ opacity: o }}><T x={CX + 98} y={CY + 42} t={24} g={600} e={-0.02}>Paul Girard</T><i style={{ position: "absolute", left: CX, top: CY + 84, width: CL, height: 1, background: "#efedea" }} />
    <span style={{ position: "absolute", left: CX + 32, top: CY + 446, width: CL - 64, height: 58, borderRadius: 29, boxShadow: "inset 0 0 0 1.5px #e9e6e3" }} /><T x={CX + 62} y={CY + 475} t={22} c="#a9a49f">Écrire un message</T></div>
  <span style={{ position: "absolute", right: 1280 - CX - CL + 34, top: CY + 21, height: 42, padding: "0 20px 0 16px", borderRadius: 21, background: pris ? PECHE : PERLE, display: "flex", alignItems: "center", gap: 10, fontSize: 21, fontWeight: 550, letterSpacing: "-.025em", opacity: o, transformOrigin: "100% 50%", transform: `scale(${1 + 0.1 * Math.sin(Math.PI * borne((t - 45) / 9))})` }}><i style={{ width: 11, height: 11, borderRadius: 6, background: pris ? ORANGE : "#2fae66" }} />{pris ? "Occupé" : "Disponible"}</span>
  {t > 14 && <div style={{ position: "absolute", left: CX + 32, top: CY + 304, transformOrigin: "0 100%", transform: `translateY(${(1 - d) * 26}px) scale(${rep ? 0.94 + 0.06 * r : 0.8 + 0.2 * d})`, opacity: borne((t - 15) / 2), width: rep ? 442 : 118, height: 80, borderRadius: 34, borderBottomLeftRadius: 9, background: rep ? PECHE : PERLE }}>{rep ? <div style={{ position: "absolute", left: 32, top: 18, fontSize: 36, ...TITRE, letterSpacing: "-.045em", color: NOIR }}>Je regarde et je vous dis.</div> : <Points t={t} x={34} y={40} k={1.5} />}</div>}
</>; };

/** 3 · Le relevé : il cherche « acompte », ligne après ligne. */
const RELEVE: [string, string, string][] = [["03/11", "VIR RECU ACOMPTE", "12 000,00"], ["05/11", "VIR RECU FACTURE", "14 600,00"], ["09/11", "ABONNEMENTS NOVEMBRE", "12 000,00"], ["12/11", "VIR RECU ACOMPTE", "20 000,00"], ["13/11", "VIR RECU FACTURE", "9 800,00"]];
export const Releve: React.FC<{ t: number }> = ({ t }) => {
  const A = J.releve, p = va(t, A - 3, 0.9), q = va(t, J.tableur - 3, 0.9); if (p <= 0 || q >= 1) return null;
  const v = "acompte", n = frappe(t, A + 10, 13, v.length), h = 88, D = A + 24, pas = 6.2, rang = RELEVE.reduce((r, _, k) => r + (k ? arrive(t, D + k * pas, 5) : 0), 0);
  return <div style={{ position: "absolute", left: CX, top: CY, width: CL, opacity: borne((t - A - 2) / 4) * (1 - borne((t - J.tableur + 3) / 5)), transform: `translateY(${ENTRE * (1 - p) - SORT * q}px)` }}>
    <T x={34} y={42} t={27} g={600} e={-0.03}>Relevé de novembre</T><i style={{ position: "absolute", left: 0, top: 84, width: CL, height: 1, background: "#efedea" }} />
    <span style={{ position: "absolute", left: CL - 334, top: 15, width: 300, height: 54, borderRadius: 14, background: "#fff", boxShadow: `inset 0 0 0 ${t < D ? 2 : 1.4}px ${t < D ? ORANGE : "#dfdbd7"}` }}><Search size={21} color="#8f8a85" style={{ position: "absolute", left: 17, top: 16.5 }} /><T x={50} y={27} t={25} g={450} e={-0.02}>{v.slice(0, n)}</T></span>
    {t >= D - 1 && <i style={{ position: "absolute", left: 0, top: 85, width: CL, height: h, background: "#f8f6f4", opacity: borne((t - D + 1) / 3), transform: `translateY(${rang * h}px)` }} />}
    {RELEVE.map(([d, l, m], k) => { const ici = t >= D + k * pas + 2, oui = l.endsWith("ACOMPTE"), e = arrive(t, A + 3 + k * 2, 11); return <div key={k} style={{ position: "absolute", left: 0, top: 85 + k * h, width: CL, height: h, transform: `translateY(${(1 - e) * 40}px)`, opacity: (ici && !oui ? 0.36 : 1) * borne((t - A - 3 - k * 2) / 3) }}>{oui && <i style={{ position: "absolute", inset: 0, background: PECHE, clipPath: `inset(0 ${100 - 100 * arrive(t, D + k * pas + 1, 8)}% 0 0)` }} />}<i style={{ position: "absolute", left: 0, bottom: 0, width: CL, height: 1, background: "#f1eeeb" }} /><T x={34} y={44} t={25} c={GRIS}>{d}</T><T x={160} y={44} t={25} g={ici && oui ? 600 : 450} e={-0.01}>{l}</T><T x={CL - 34} y={44} t={27} a="d" g={ici && oui ? 600 : 450} e={-0.01}>{m}</T></div>; })}
  </div>;
};

/** 4 · Le tableur : il additionne à la main. */
const TABLE: [string, string][] = [["Acomptes", "32 000"], ["Factures", "24 400"], ["Abonnements", "12 000"], ["Loyers", "− 7 800"], ["Salaires", "− 48 000"], ["Fournisseurs", "− 12 600"]];
export const Tableur: React.FC<{ t: number }> = ({ t }) => {
  const A = J.tableur, p = va(t, A - 3, 0.9), o = borne((t - A - 2) / 4) * (1 - borne((t - J.crois + 3) / 5)); if (p <= 0 || o <= 0) return null;
  const v = "=SOMME(B1:B6)", F = A + 36, n = frappe(t, F, 12, v.length), h = 62, fini = t >= F + 16, g = 1 - 0.3 * va(t, J.crois, 0.7);
  return <div style={{ position: "absolute", left: CX, top: CY, width: CL, height: 540, opacity: o, transformOrigin: "50% 45%", transform: `translateY(${ENTRE * (1 - p)}px) scale(${g})` }}>
    <i style={{ position: "absolute", left: 0, top: 0, width: CL, height: 42, background: "#f5f3f1", borderBottom: "1px solid #e4e0dc" }} /><i style={{ position: "absolute", left: 0, top: 0, width: 76, height: 560, background: "#f5f3f1" }} />
    {["A", "B", "C"].map((c, k) => <T key={c} x={[262, 610, 850][k]} y={21} t={18} a="c" c="#8f8983">{c}</T>)}{[76, 448, 772].map((x) => <i key={x} style={{ position: "absolute", left: x, top: 0, width: 1, height: 560, background: "#e4e0dc" }} />)}
    {Array.from({ length: 8 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 42 + (r + 1) * h, width: CL, height: 1, background: "#e9e6e2" }} /><T x={38} y={42 + (r + 0.5) * h} t={18} a="c" c="#8f8983">{r + 1}</T></React.Fragment>)}
    {TABLE.map(([a, b], r) => { const d = A + 8 + r * 4.6; return <React.Fragment key={a}><T x={100} y={42 + (r + 0.5) * h} t={26} g={450} e={-0.02}><Mots texte={a} de={d} style={{ gap: 0 }} /></T><T x={748} y={42 + (r + 0.5) * h} t={27} a="d" g={450} e={-0.01}><Mots texte={b.replace(/ /g, "\u00a0")} de={d + 1.6} /></T></React.Fragment>; })}
    <T x={100} y={42 + 6.5 * h} t={26} g={650} e={-0.02}><Mots texte="Reste" de={F - 3} /></T>
    {t > F - 3 && <span style={{ position: "absolute", left: 448, top: 42 + 6 * h, width: 325, height: h + 1, background: fini ? PECHE : "#fff", boxShadow: `inset 0 0 0 3px ${ORANGE}` }}>{fini ? <T x={300} y={h / 2} t={29} a="d" g={650}><Mots texte="0" de={F + 16} /></T> : <T x={20} y={h / 2} t={26} g={500}>{v.slice(0, n)}</T>}</span>}
  </div>;
};

/** 5 · Jeudi : la feuille est devenue une bulle. */
export const Crois: React.FC<{ t: number }> = ({ t }) => { const A = J.crois, D = A + 21; return t < A + 7 || t > J.retour + 12 ? null : <>{t < D && <Points t={t} x={470} y={366} k={2.6} />}<div style={{ position: "absolute", left: 462, top: 364, fontSize: 90, ...TITRE, color: NOIR, opacity: 1 - borne((t - J.retour) / 4), transform: "translateY(-50%)" }}><Mots texte="Oui, je crois." de={D} a={J.retour} /></div></>; };
/** Celui qui répond : à gauche de la bulle, hors de la carte. */
export const Repondeur: React.FC<{ t: number }> = ({ t }) => <Pastille x={350} y={413} r={40} s="PG" k={arrive(t, J.crois + 8, 11) * (1 - arrive(t, J.retour, 7))} />;
