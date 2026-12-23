import { Check } from "lucide-react";
import React from "react";
import { arrive, borne, O, Rond, T } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { fuit, glisse, monte, vient, voyage } from "../travail/base";
import { CLIENTS, Commande, COURT, HC, Initiales, KC, LC, LEMAIRE, Ligne, Mois, OMBRE } from "./pieces";
import { F, MOIS, RECULE, SAIT, TEMPS, TROU } from "./temps";

/* ── Le mur de commandes : la phrase au centre, les commandes autour. Au changement de mois, elles reviennent toutes, sauf une. ── */
const ORDRE = [3, 6, 0, 8, 4, 9, 1, 7, 2, 5];
const Cartes: React.FC<{ pose?: boolean; part?: number }> = ({ pose, part }) => { const t = useI(); return <>{CLIENTS.map((c, k) => {
  const r = ORDRE.indexOf(k), q = (part ?? 1e9) + (r % 5) * 0.9, s = borne((t - q) / 6), sort = { o: 1 - s, y: 14 * s * s };
  const vue = (m: number, o: number, y: number) => o <= 0 ? null : <div key={`${k}-${m}`} style={{ position: "absolute", left: c.x, top: c.y, width: LC, height: HC, opacity: o, transformOrigin: "0 0", transform: `translateY(${y}px) scale(${KC})` }}><Commande k={k} m={m} /></div>;
  if (pose) return k === LEMAIRE ? null : vue(3, sort.o, sort.y);
  return <React.Fragment key={k}>{MOIS.map(([, d], m) => { const de = m ? d + (r % 6) * 1.1 : 5 + r * 1.7, fin = MOIS[m + 1] ? MOIS[m + 1][1] + (r % 6) * 1.1 : 1e9; if (!c.m[m]) return null; const e = arrive(t, de + (m ? 2.5 : 0), 10), o = borne((t - de - (m ? 2.5 : 0)) / 2.6) * (1 - borne((t - fin) / 2.4)); return vue(m, o * sort.o, (1 - e) * (m ? 16 : 34) - 9 * borne((t - fin) / 2.4) + sort.y); })}</React.Fragment>; })}</>; };
export const Mur: React.FC = () => { const t = useI(), Z = F.previent, s = borne((t - Z) / 5); return <PlanI de={F.mur} a={F.recues} fond="#fff"><Cartes part={Z} />
  <Ligne de={3} a={F.manque - 3} y={320} t={60} mots="Vos clients commandent chaque mois." pas={3.2} /><Ligne de={F.manque} a={F.vu - 3} y={320} t={60} mots="Il en manque un." /><Ligne de={F.vu} a={Z} y={320} t={60} mots="Vous l’avez vu ?" />
  <div style={{ opacity: borne((t - 14) / 5) * (1 - s), transform: `translateY(${-14 * s * s}px)` }}><Mois y={394} t={38} L={MOIS} /></div>
</PlanI>; };

/** Le retour : on repart de la place vide, la caméra recule, et tout le mur est là. */
const LA = CLIENTS[LEMAIRE], CX = LA.x + (LC * KC) / 2, CY = LA.y + (HC * KC) / 2;
export const Retour: React.FC = () => { const t = useI(), A = F.retour, Z = F.logo; if (t < A || t >= Z) return null; const p = glisse(t, RECULE), v = voyage(p, { s: 2.3, x: 640 - 2.3 * CX, y: 360 - 2.3 * CY }, { s: 1, x: 0, y: 0 }); return <PlanI de={A} a={Z} fond="#fff"><Recul s={fuit(t, Z)} dy={vient(t, A)}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
  <Cartes pose /><div style={{ position: "absolute", left: LA.x, top: LA.y, width: LC, height: HC, transformOrigin: "0 0", transform: `scale(${KC})`, borderRadius: 18, background: "#fff4ec", boxShadow: "inset 0 0 0 2px #f58a50" }}><Initiales x={16} y={24} d={44} i="LS" fond={O} c="#fff" /><T x={74} y={35} t={17} g={600} e={-0.015}>Lemaire SAS</T><T x={74} y={59} t={15.6} c="#c75f1f">Message à valider</T></div>
  <Ligne de={RECULE + 13} a={SAIT - 3} y={320} t={60} mots="Il en manque un." /><Ligne de={SAIT} a={Z + 20} y={320} t={60} mots="Cette fois, vous" cle="le savez." /><div style={{ opacity: borne((t - RECULE - 12) / 4) }}><Mois y={394} t={38} L={[["Novembre", 0]]} /></div>
</div></Recul></PlanI>; };

/* ── La place vide : un seul objet, du mur jusqu'au premier point du rythme ── */
type Pose = { x: number; y: number; l: number; h: number };
const CHEMIN: [number, Pose][] = [[0, { x: CX, y: CY, l: LC * KC, h: HC * KC }], [F.previent + 1, { x: 936, y: 360, l: 430, h: 157 }], [F.recues - 7, { x: 259, y: 486, l: 350, h: 128 }], [F.personne - 6, { x: 640, y: 446, l: 350, h: 128 }], [F.omega - 6, { x: 432, y: 360, l: 136, h: 136 }], [F.rythme - 3, { x: 172, y: 412, l: 84, h: 84 }]];
export const Trou: React.FC = () => {
  const t = useI(); if (t < TROU || t >= F.fiche - 11) return null;
  let P = CHEMIN[0][1]; for (const [d, q] of CHEMIN.slice(1)) { const p = glisse(t, d); if (p > 0) P = { x: P.x + (q.x - P.x) * p, y: P.y + (q.y - P.y) * p, l: P.l * Math.pow(q.l / P.l, p), h: P.h * Math.pow(q.h / P.h, p) }; }
  const e = arrive(t, TROU, 9), vu = borne((t - TROU) / 3), s = P.h / HC, rond = glisse(t, F.omega - 6), r = 18 * s + (P.h / 2 - 18 * s) * rond, nom = 1 - borne((t - F.omega + 2) / 4), plein = arrive(t, F.omega + 7, 12), signe = 1 - borne((t - TEMPS[0]) / 1.5);
  return <PlanI de={TROU} a={F.fiche - 11} fond="transparent"><div style={{ position: "absolute", inset: 0, opacity: vu, transformOrigin: `${P.x}px ${P.y}px`, transform: `scale(${1.12 - 0.12 * e})` }}>
    {plein < 1 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={P.x - P.l / 2} y={P.y - P.h / 2} width={P.l} height={P.h} rx={r} fill="#fff" stroke="#8d867f" strokeWidth={1.6 + 0.5 * (s - 1)} strokeDasharray={`${7 * Math.sqrt(s)} ${6 * Math.sqrt(s)}`} strokeLinecap="round" /></svg>}
    {nom > 0 && <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${P.x - P.l / 2}px,${P.y - P.h / 2}px) scale(${s})`, opacity: nom }}><Initiales x={16} y={24} d={44} i="LS" fond="#f3f0ec" c="#8d867f" /><T x={74} y={35} t={17} g={600} e={-0.015} c="#5f5b56">Lemaire SAS</T><T x={74} y={59} t={15.6} c="#a39d96">Aucune commande</T></div>}
    {plein > 0 && t < TEMPS[0] + 1.5 && <div style={{ position: "absolute", left: 0, top: 0, opacity: signe, transform: `translate(${P.x - 68}px,${P.y - 68}px) scale(${(P.h / 136) * plein})` }}><Rond r={68} signe="#fff" fond={O} /></div>}
  </div></PlanI>; };

/** Le client s'en va sans prévenir : la phrase à gauche, sa place vide à droite. */
export const Previent: React.FC = () => <PlanI de={F.previent} a={F.recues + 6} fond="transparent"><Ligne de={F.previent + 5} a={F.recues - 5} y={326} x={84} gauche t={60} mots="Un client qui s’en va" /><Ligne de={F.previent + 17} a={F.recues - 5} y={394} x={84} gauche t={60} mots="ne prévient pas." /></PlanI>;

/* ── Les commandes reçues : la même liste que le mur, bien rangée. Elle est juste, et c'est tout le problème. ── */
export const Recues: React.FC = () => {
  const t = useI(), A = F.recues, B = F.pas, Z = F.personne; if (t < A - 4 || t >= Z) return null;
  const L = CLIENTS.filter((_, k) => k !== LEMAIRE).sort((a, b) => a.m[3][0] - b.m[3][0]), H = 54, R = t < B + 4 ? -1 : Math.min(9, Math.floor((t - B - 4) / 3));
  return <PlanI de={A - 4} a={Z} fond="transparent"><Recul s={1} dy={monte(t, Z)}>
    <Ligne de={A + 2} a={B - 3} y={250} x={84} gauche t={54} mots="Votre logiciel montre" /><Ligne de={A + 11} a={B - 3} y={312} x={84} gauche t={54} mots="les commandes reçues." /><Ligne de={B} a={Z + 20} y={312} x={84} gauche t={54} mots="Pas celle qui manque." />
    <div style={{ position: "absolute", left: 704, top: 62, width: 500, height: 596, borderRadius: 24, background: "#fff", boxShadow: "0 0 0 1px rgba(40,30,20,.08), 0 2px 5px rgba(60,40,25,.04), 0 44px 90px -42px rgba(70,45,25,.34)", transform: `translateY(${vient(t, A + 2) * 3}px)`, opacity: borne((t - A - 2) / 3) }}>
      <T x={28} y={40} t={21} g={650} e={-0.03}>Commandes reçues</T><T x={472} y={41} t={16} c="#8d867f" a="d">Novembre</T><i style={{ position: "absolute", left: 0, top: 78, width: 500, height: 1, background: "#eee9e4" }} />
      {R >= 0 && R < 9 && <i style={{ position: "absolute", left: 12, top: 89 + R * H, width: 476, height: H - 4, borderRadius: 11, background: "#f3f0ec" }} />}
      {L.map((c, k) => <React.Fragment key={c.n}><Initiales x={26} y={96.5 + k * H} d={35} i={c.i} fond={c.f} /><T x={76} y={114 + k * H} t={16.6} g={550} e={-0.012}>{c.n}</T><T x={330} y={114 + k * H} t={14.6} c="#a39d96" a="d">{`${c.m[3][0]} ${COURT[3]}`}</T><T x={436} y={114 + k * H} t={16} c="#3d3a37" a="d">{c.m[3][1]} €</T><Check size={17} strokeWidth={2.4} color="#8d867f" style={{ position: "absolute", left: 455, top: 105.5 + k * H }} /></React.Fragment>)}
    </div></Recul></PlanI>; };
export const Personne: React.FC = () => <PlanI de={F.personne - 2} a={F.omega + 6} fond="transparent"><Ligne de={F.personne} a={F.omega - 4} y={300} t={66} mots="Personne ne l’a vu." /></PlanI>;
export const Omega: React.FC = () => <PlanI de={F.omega} a={F.rythme + 6} fond="transparent"><Ligne de={F.omega + 10} a={F.rythme - 5} y={360} x={534} gauche t={96} mots="Omega, si." pas={6} /></PlanI>;

/* ── Le rythme : une commande par temps, puis trois silences ── */
const NOMS: [string, string][] = [["mai", "902,00 €"], ["juin", "861,50 €"], ["juillet", "894,00 €"], ["août", "880,00 €"], ["septembre", ""], ["octobre", ""], ["novembre", ""]];
export const Rythme: React.FC = () => {
  const t = useI(), A = F.rythme, Z = F.fiche; if (t < A || t >= Z + 12) return null; const X = (k: number) => 172 + k * 156, Y = 412, y = -780 * glisse(t, Z - 10), D = 42;
  return <PlanI de={A} a={Z + 12} fond="transparent"><Recul s={1} dy={y}><Ligne de={A + 4} a={Z + 30} y={152} t={58} mots="Il connaît le rythme" cle="de chaque client." />
    <div style={{ position: "absolute", left: 70, top: 256, width: 1140, height: 326, borderRadius: 28, background: "#fff", boxShadow: OMBRE.replace("22px 44px -26px", "44px 90px -42px"), opacity: borne((t - A - 3) / 4), transform: `translateY(${vient(t, A + 1) * 0.6}px)` }} />
    <div style={{ opacity: borne((t - A - 14) / 4) }}><Initiales x={106} y={284} d={42} i="LS" fond="#ece6e8" /><T x={162} y={306} t={20} g={600} e={-0.02}>Lemaire SAS</T><T x={1174} y={306} t={17} c="#8d867f" a="d">Une commande par mois</T></div>
    {NOMS.map(([n, v], k) => { const d = TEMPS[k], recue = k < 4, e = arrive(t, d, 9), o = borne((t - d) / 1.6), fil = arrive(t, d - 8, 8); return <React.Fragment key={n}>
      {k > 0 && fil > 0 && (recue ? <i style={{ position: "absolute", left: X(k - 1) + D + 8, top: Y - 1.5, width: (156 - 2 * D - 16) * fil, height: 3, borderRadius: 2, background: "#f8b894" }} /> : <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0 }}><line x1={X(k - 1) + D + 10} x2={X(k - 1) + D + 10 + (156 - 2 * D - 20) * fil} y1={Y} y2={Y} stroke="#c9c2ba" strokeWidth={2.4} strokeDasharray="5 6" strokeLinecap="round" /></svg>)}
      {o > 0 && (recue ? <span style={{ position: "absolute", left: X(k) - D, top: Y - D, width: 2 * D, height: 2 * D, borderRadius: D, background: O, display: "grid", placeItems: "center", opacity: k ? o : 1, transform: `scale(${k ? 0.5 + 0.5 * e : 1})` }}><Check size={38} strokeWidth={3} color="#fff" /></span>
        : <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, opacity: o, transformOrigin: `${X(k)}px ${Y}px`, transform: `scale(${1.14 - 0.14 * e})` }}><circle cx={X(k)} cy={Y} r={D - 1.2} fill="#fff" stroke="#8d867f" strokeWidth={2.4} strokeDasharray="8.4 7.6" strokeLinecap="round" /></svg>)}
      <div style={{ opacity: o }}><T x={X(k)} y={488} t={19} g={550} a="c" c={recue ? "#1d1b19" : "#8d867f"}>{n}</T>{v && <T x={X(k)} y={516} t={16} a="c" c="#8d867f">{v}</T>}{k === 4 && <T x={X(k)} y={517} t={18} g={600} a="c" c="#d9651f">attendue</T>}</div></React.Fragment>; })}
  </Recul></PlanI>; };
