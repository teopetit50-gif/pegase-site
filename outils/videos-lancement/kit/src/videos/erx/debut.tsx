import { Search } from "lucide-react";
import React from "react";
import { T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Forme, M, PlanI, Recul, useI } from "../film/pieces";
import { Dit, entre, fuit, glisse, monte, vient } from "../travail/base";
import { arrive, BLOC, borne, F, Haut, pas } from "./base";
import { Pose } from "./papier";

/* ── « Votre ERP la range. » : un vieux logiciel de gestion, gris, qui n'est pas Omega ── */
const X = [28, 128, 366, 484, 610, 846], H = 45, LE = 980, HE = 540, HAUTE = 152;
const LISTE: string[][] = [
  ["12 nov.", "Papeteries Dumas", "8841", "12 déc.", "1\u00a0032,48 €"], ["11 nov.", "Loca Pro", "4471", "15 déc.", "2\u00a0140,00 €"], ["10 nov.", "Axelia", "88-1205", "20 déc.", "546,20 €"], ["10 nov.", "Atelier Bertin", "1187", "10 déc.", "1\u00a0240,00 €"],
  ["9 nov.", "Imprimerie Colin", "5630", "9 déc.", "684,00 €"], ["6 nov.", "Garage Perrin", "1185", "6 déc.", "412,50 €"], ["5 nov.", "Transports Girard", "0954", "5 déc.", "760,00 €"], ["4 nov.", "Loca Pro", "4432", "4 déc.", "2\u00a0140,00 €"]];
const Erp: React.FC<{ ligne: number; suite: number }> = ({ ligne, suite }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LE, height: HE, borderRadius: 7, background: "#f1f2f3", color: "#2b2d30", overflow: "hidden", boxShadow: "0 0 0 1px rgba(30,32,36,.16), 0 40px 80px -36px rgba(40,42,46,.34)" }}>
    <i style={{ position: "absolute", left: 0, top: 0, width: LE, height: 34, background: "#e3e5e7", borderBottom: "1px solid #d3d5d8" }} />{["Fichier", "Édition", "Affichage", "Achats", "Comptabilité", "Aide"].map((t, k) => <T key={t} x={[20, 84, 152, 236, 302, 402][k]} y={17} t={12.6} c="#55585c">{t}</T>)}{[0, 1, 2].map((k) => <i key={k} style={{ position: "absolute", left: LE - 76 + k * 22, top: 12, width: 10, height: 10, borderRadius: 2, boxShadow: "inset 0 0 0 1.3px #9a9da1" }} />)}
    <T x={28} y={72} t={21} g={600} e={-0.02}>Factures fournisseurs</T><T x={256} y={73.5} t={13.6} c="#85888c">Maison Laurent SAS</T><span style={{ position: "absolute", left: LE - 268, top: 56, width: 240, height: 33, borderRadius: 4, background: "#fff", boxShadow: "inset 0 0 0 1px #d3d5d8" }}><Search size={13} color="#9a9da1" style={{ position: "absolute", left: 11, top: 10 }} /><T x={32} y={16.5} t={12.8} c="#9a9da1">Chercher une facture</T></span>
    <i style={{ position: "absolute", left: 0, top: 110, width: LE, height: 42, background: "#e7e9eb", borderTop: "1px solid #d8dadd" }} />{["Date", "Fournisseur", "Numéro", "Échéance", "Montant", "État"].map((t, k) => <T key={t} x={k === 4 ? 790 : X[k]} y={131} t={12.8} g={600} c="#63666a" a={k === 4 ? "d" : "g"}>{t}</T>)}
    <i style={{ position: "absolute", left: 0, top: HAUTE, width: LE, height: HE - HAUTE - 24, background: "#fff" }} />
    {LISTE.map((L, r) => { const y = HAUTE + H * r, neuf = r === 0; return <React.Fragment key={r}>
      {neuf && <i style={{ position: "absolute", left: 0, top: y, width: LE, height: H, background: "#fff1e8", opacity: ligne }} />}
      <div style={{ opacity: neuf ? ligne : 1 }}>{L.map((v, k) => <T key={k} x={k === 4 ? 790 : X[k]} y={y + H / 2} t={14.6} g={neuf ? 550 : k === 1 ? 450 : 400} c={neuf ? "#1d1e20" : k === 1 ? "#3a3c40" : "#717478"} a={k === 4 ? "d" : "g"}>{v}</T>)}</div>
      <T x={X[5]} y={y + H / 2} t={14.6} g={neuf ? 650 : 400} c={neuf ? "#e2622a" : "#8d9094"} style={{ opacity: neuf ? suite : 1 }}>À traiter</T>
      <i style={{ position: "absolute", left: 0, top: y + H - 1, width: LE, height: 1, background: "#eceef0" }} /></React.Fragment>; })}
    <i style={{ position: "absolute", left: 0, top: HE - 24, width: LE, height: 24, background: "#e7e9eb", borderTop: "1px solid #d8dadd" }} /><T x={28} y={HE - 12} t={11.4} c="#85888c">Factures enregistrées</T>
  </div>);
/** Où se range le papier : au début de la première ligne. */
const ERP = { x: 150, y: 132 }, BUT: [number, number] = [ERP.x + 214, ERP.y + HAUTE + H / 2];
/** Une facture arrive : le papier monte du bas, se pose, puis se réduit et entre dans la liste. */
export const Arrive: React.FC = () => {
  const t = useI(), A = F.arrive, R = F.range, Z = F.suite; if (t >= Z) return null;
  const p = glisse(t, R), s = Math.pow(0.06, p), zoom = 1 + 0.3 * entre(t, R + 8), by = ERP.y + (BUT[1] - ERP.y) * zoom, vu = borne((t - R - 8) / 3.4), dans = borne((t - R - 16) / 4);
  return <PlanI de={A} a={Z}><Recul s={1} dy={monte(t, Z)}>
    {vu > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: LE, height: HE, opacity: vu, transformOrigin: `${BUT[0] - ERP.x}px 0`, transform: `translate(${ERP.x}px,${ERP.y}px) scale(${zoom})` }}><Erp ligne={dans} suite={borne((t - R - 40) / 1.6)} /></div>}
    <Pose p="dumas" x={640 + (BUT[0] - 640) * p} y={398 + (by - 398) * p + 3 * vient(t, A + 1)} s={s} o={1 - borne((t - R - 14.5) / 1.5)} />
    <Haut de={A + 4} a={R - 1} mots={[["Une", 0], ["facture", 3.4], ["arrive.", 8]]} /><Haut de={R + 9} a={Z + 20} mots={[["Votre", 0], ["ERP", 3.6], ["la", 7], ["range.", 9.6]]} />
  </Recul></PlanI>;
};
export const Suite: React.FC = () => <Dit de={F.suite} a={F.roue} mots={[["Et", F.suite + 1], ["la", F.suite + 3.6], ["suite,", F.suite + 6.4]]} cle="c’est vous." q={F.suite + 14} t={66} vientBas />;

/* ── « Vous cherchez la commande. Vous comparez les montants… » : la liste roule, un geste après l'autre ── */
const GESTES: [string, number][] = [["ouvrez la facture.", 0.709], ["cherchez la commande.", 0.9865], ["comparez les montants.", 0.9945], ["tapez l’écriture.", 0.6313], ["classez la pièce.", 0.6705], ["notez l’échéance.", 0.7203], ["ouvrez la suivante.", 0.7607], ["cherchez la commande.", 0.9865], ["comparez les montants.", 0.9945]];
const TV = 60, TG = 53, X0 = 282, XG = X0 + 2.115 * TV + 17, MARGE = 21, PAS = 92, TOURS = [40, 58, 75, 91, 106, 120];
export const Roue: React.FC = () => {
  const t = useI(), A = F.roue, Z = F.pile; if (t < A || t >= Z) return null;
  const q = TOURS.reduce((v, d) => v + pas(t, A + d), 0), k = Math.min(GESTES.length - 2, Math.floor(q)), f = q - k, d = GESTES[k + 1][1] - GESTES[k][1], l = 10 * TG * (GESTES[k][1] + d * (d > 0 ? borne(f * 1.7) : borne(f * 1.7 - 0.7))) + 2 * MARGE, h = 78, e = arrive(t, A + 5, 9);
  const liste = (c: string, blanc: boolean) => GESTES.map(([g], i) => { const d = Math.abs(i - q), o = blanc ? 1 : d < 1 ? 0.2 : Math.max(0, 0.2 - 0.09 * (d - 1)); return o <= 0 || (blanc && d > 1.2) ? null : <div key={i} style={{ position: "absolute", left: 0, top: 360, fontSize: TG, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: c, opacity: o, transform: `translate(${XG + MARGE}px,calc(-50% + ${(i - q) * PAS}px))` }}>{g}</div>; });
  return <PlanI de={A} a={Z}><Recul s={1} dy={0.6 * vient(t, A) + monte(t, Z)}>
    <div style={{ position: "absolute", left: 0, top: 360, fontSize: TV, ...TITRE, lineHeight: 1.2, color: "#111214", transform: `translate(${X0}px,-50%)` }}><M de={A + 1} dy={24}>Vous</M></div>
    <div style={{ position: "absolute", inset: 0, opacity: borne((t - A - 4.6) / 3), transform: `translateX(${(1 - e) * 26}px)` }}>{liste("#111214", false)}
      <Forme x={XG + l / 2} y={360} l={l} h={h} r={10} fond={BLOC} /><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: `inset(${360 - h / 2}px ${1280 - XG - l}px ${360 - h / 2}px ${XG}px round 10px)` }}>{liste("#fffaf0", true)}</div></div>
  </Recul></PlanI>;
};

/* ── « Et il en arrive tous les jours. » : les papiers tombent l'un sur l'autre, pour trois sociétés ── */
const TAS = [["vidal", 250, 410, -1.8], ["dumas", 445, 396, 1.2], ["morel", 640, 412, -1], ["route", 835, 396, 1.6], ["net", 1030, 410, -1.3]] as const;
export const Pile: React.FC = () => {
  const t = useI(), A = F.pile, Z = F.erp; if (t < A || t >= Z) return null;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {TAS.map(([p, x, y, a], k) => { const d = A + 2 + k * 8; return t < d ? null : <Pose key={p} p={p} x={x} y={y + 2.7 * vient(t, d)} s={0.82} a={a} />; })}
    <Haut de={A + 3} a={Z + 20} mots={[["Et", 0], ["il", 2.6], ["en", 5], ["arrive", 7.6]]} cle="tous les jours." q={15} />
  </Recul></PlanI>;
};
