import { Search } from "lucide-react";
import React from "react";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, ENCRE, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, PlanI, useI } from "../film/pieces";
import { glisse } from "../travail/base";
import { Heure, J, LETTRES, NOIR, ORANGE, Phrase, Question } from "./base";

/* ── 1 · La question, seule, en grand ── */
const PAS = 0.82;
export const Pose: React.FC = () => { const t = useI(), o = 1 - borne((t - J.lettres + 5) / 4), n = Math.floor((t + 4) / PAS); return <PlanI de={J.question} a={J.lettres}><Heure o={o}>Lundi, 8 h 42</Heure><Question n={n} barre={n < LETTRES + 14} o={o} /></PlanI>; };

/* ── 2 et 3 · « La réponse tient en trois lettres. Elle arrive jeudi. » ── */
export const Lettres: React.FC = () => { const A = J.lettres, B = J.jeudi; return <PlanI de={A} a={J.quelquun}>
  <Phrase de={A} a={B} mots={[["La", A + 1], ["réponse", A + 3], ["tient", A + 7], ["en", A + 10], ["trois", A + 12], ["lettres.", A + 15]]} />
  <Phrase de={B} a={J.quelquun} mots={[["Elle", B + 1], ["arrive", B + 4], ["jeudi.", B + 10, ORANGE]]} /></PlanI>; };

/* ── 4 · « Quelqu'un » reste, le verbe change, la colonne avance d'un cran ── */
const L = 640, H = 396, CRAN = 660;
const Feuille: React.FC<{ n: number; jour: string; children: React.ReactNode }> = ({ n, jour, children }) => <div style={{ position: "absolute", left: 72, top: 178 + n * CRAN, width: L, height: H }}>
  <T x={2} y={-34} t={25} c={GRIS} g={450} e={-0.02}>{jour}</T>
  <Ombre l={L} h={H} dy={26} flou={56} retrait={26} c="60,46,34" o={0.2} /><div style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden", background: "#fff", color: ENCRE }}>{children}</div><i style={{ position: "absolute", inset: 0, borderRadius: 18, boxShadow: "inset 0 0 0 1px rgba(40,30,20,.11)" }} />
</div>;
const Avatar: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <span style={{ position: "absolute", left: x, top: y, width: 2 * r, height: 2 * r, borderRadius: r, background: "#eceae7", color: "#66615c", display: "grid", placeItems: "center", fontSize: r * 0.72, fontWeight: 600, letterSpacing: "-.02em" }}>PG</span>;
const Points: React.FC<{ x: number; y: number; k: number; de: number; a: number }> = ({ x, y, k, de, a }) => { const t = useI(); return t < de || t >= a ? null : <>{[0, 1, 2].map((n) => <i key={n} style={{ position: "absolute", left: x + n * 15 * k, top: y, width: 8 * k, height: 8 * k, borderRadius: 4 * k, background: "#98928c", opacity: 0.35 + 0.65 * Math.max(0, Math.sin((t - de) * 0.42 - n * 0.9)) }} />)}</>; };
/** Le message : la question est partie, quelqu'un la prend. */
const Message: React.FC<{ de: number }> = ({ de }) => { const t = useI(), e = arrive(t, de, 9), o = borne((t - de + 0.4) / 2); return <>
  <Avatar x={28} y={20} r={22} /><T x={86} y={42} t={19} g={600} e={-0.02}>Paul Girard</T><i style={{ position: "absolute", left: 0, top: 84, width: L, height: 1, background: "#efedea" }} />
  <div style={{ position: "absolute", right: 28, top: 124, padding: "15px 22px", borderRadius: 22, borderBottomRightRadius: 6, background: "#f3f1ee", fontSize: 21, lineHeight: 1.32, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>Peut-on payer les charges de novembre<br />sans toucher à la réserve ?</div>
  <div style={{ position: "absolute", left: 28, top: 268, opacity: o, transform: `translateY(${(1 - e) * 14}px)`, padding: "17px 26px", borderRadius: 24, borderBottomLeftRadius: 6, background: "#fdeee4", fontSize: 29, fontWeight: 500, lineHeight: 1.3, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>Je regarde et je vous dis.</div></>; };
/** Le relevé de la banque, exporté : il y cherche les acomptes. */
const RELEVE: [string, string, string][] = [["03/11", "VIR RECU ACOMPTE", "12 000,00"], ["05/11", "VIR RECU FACTURE", "14 600,00"], ["09/11", "ABONNEMENTS NOVEMBRE", "12 000,00"], ["12/11", "VIR RECU ACOMPTE", "20 000,00"], ["17/11", "VIR RECU FACTURE", "9 800,00"]];
const Releve: React.FC<{ de: number }> = ({ de }) => { const t = useI(), v = "acompte", n = Math.max(0, Math.min(v.length, Math.floor((t - de) / 1.6) + 1)), vu = t >= de + v.length * 1.6 + 2; return <>
  <i style={{ position: "absolute", left: 0, top: 0, width: L, height: 74, background: "#faf9f8", borderBottom: "1px solid #ebe8e5" }} /><T x={26} y={37} t={20} g={600} e={-0.02}>Relevé de novembre</T>
  <span style={{ position: "absolute", left: 402, top: 17, width: 212, height: 40, borderRadius: 10, background: "#fff", boxShadow: "inset 0 0 0 1px #dfdbd7" }}><Search size={16} color="#8f8a85" style={{ position: "absolute", left: 13, top: 12 }} /><T x={39} y={20} t={18} g={450}>{v.slice(0, n)}</T></span>
  {RELEVE.map(([d, l, m], k) => { const la = vu && l.endsWith("ACOMPTE"); return <div key={k} style={{ position: "absolute", left: 0, top: 75 + k * 64, width: L, height: 64, background: la ? "#fdeee4" : "#fff", borderBottom: k < 4 ? "1px solid #f1eeeb" : undefined, opacity: vu && !la ? 0.45 : 1 }}><T x={26} y={32} t={18} c={GRIS}>{d}</T><T x={116} y={32} t={18} g={la ? 600 : 450} e={-0.01}>{l}</T><T x={L - 26} y={32} t={19} a="d" g={la ? 600 : 450}>{m}</T></div>; })}</>; };
/** Le tableur : il additionne à la main. */
const TABLE: [string, string][] = [["Acomptes", "32 000"], ["Factures", "24 400"], ["Abonnements", "12 000"], ["Loyers", "− 7 800"], ["Salaires", "− 48 000"], ["Fournisseurs", "− 12 600"]];
const Tableur: React.FC<{ de: number }> = ({ de }) => { const t = useI(), v = "=SOMME(B1:B6)", n = Math.max(0, Math.min(v.length, Math.floor((t - de) / 1.5) + 1)), h = 46; return <>
  <i style={{ position: "absolute", left: 0, top: 0, width: L, height: 34, background: "#f5f3f1", borderBottom: "1px solid #e4e0dc" }} /><i style={{ position: "absolute", left: 0, top: 0, width: 54, height: H, background: "#f5f3f1" }} />
  {["A", "B", "C"].map((c, k) => <T key={c} x={[179, 414, 584][k]} y={17} t={14} a="c" c="#8f8983">{c}</T>)}{[54, 304, 524].map((x) => <i key={x} style={{ position: "absolute", left: x, top: 0, width: 1, height: H, background: "#e4e0dc" }} />)}
  {Array.from({ length: 8 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 34 + (r + 1) * h, width: L, height: 1, background: "#e9e6e2" }} /><T x={27} y={34 + (r + 0.5) * h} t={14} a="c" c="#8f8983">{r + 1}</T></React.Fragment>)}
  {TABLE.map(([a, b], r) => <React.Fragment key={a}><T x={74} y={34 + (r + 0.5) * h} t={19} g={450}>{a}</T><T x={506} y={34 + (r + 0.5) * h} t={19} a="d" g={450}>{b}</T></React.Fragment>)}
  <T x={74} y={34 + 6.5 * h} t={19} g={650}>Reste</T><span style={{ position: "absolute", left: 304, top: 34 + 6 * h, width: 221, height: h + 1, background: "#fff", boxShadow: `inset 0 0 0 2.4px ${ORANGE}` }}><T x={14} y={h / 2} t={19} g={500}>{v.slice(0, n)}</T></span></>; };

const VERBES = ["s’arrête.", "cherche.", "additionne."];
export const Quelquun: React.FC = () => {
  const t = useI(), A = J.quelquun, Z = J.crois, K = [A + 11, A + 62, A + 114], C = [A + 52, A + 104]; if (t < A || t >= Z) return null;
  const o = 1 - borne((t - Z + 5) / 4), y = -CRAN * (glisse(t, C[0]) + glisse(t, C[1])), e = arrive(t, A, 11);
  return <PlanI de={A} a={Z}><div style={{ position: "absolute", inset: 0, opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: borne((t - A + 0.6) / 4), transform: `translateY(${y + (1 - e) * 18}px)` }}>
      {t < C[0] + 22 && <Feuille n={0} jour="Lundi, 8 h 51"><Message de={A + 24} /></Feuille>}{t > C[0] && t < C[1] + 22 && <Feuille n={1} jour="Mardi, 15 h 20"><Releve de={A + 74} /></Feuille>}{t > C[1] && <Feuille n={2} jour="Mercredi, 18 h 05"><Tableur de={A + 124} /></Feuille>}</div>
    <div style={{ position: "absolute", right: 78, top: 304, textAlign: "right", fontSize: 66, ...TITRE, lineHeight: 1.14, color: NOIR }}><M de={A + 3} dy={15}>Quelqu’un</M></div>
    {VERBES.map((v, k) => { const f = K[k + 1] ? 1 - borne((t - K[k + 1] + 6) / 4) : 1; return t < K[k] - 1 || f <= 0 ? null : <div key={v} style={{ position: "absolute", right: 78, top: 380, textAlign: "right", fontSize: 66, ...TITRE, lineHeight: 1.14, color: NOIR, opacity: f }}><M de={K[k]} dy={15}>{v}</M></div>; })}
  </div></PlanI>;
};

/* ── 5 · Jeudi : « Oui, je crois. » ── */
export const Crois: React.FC = () => {
  const t = useI(), A = J.crois, Z = J.meme, D = A + 21, o = (1 - borne((t - Z + 5) / 4)) * borne((t - A + 0.4) / 3), vu = t >= D;
  return <PlanI de={A} a={Z}><div style={{ position: "absolute", inset: 0, opacity: o }}><Heure>Jeudi, 11 h 58</Heure><Avatar x={400} y={352} r={33} />
    <div style={{ position: "absolute", left: 486, top: 312, width: vu ? 394 : 132, height: 116, borderRadius: 40, borderBottomLeftRadius: 9, background: "#f3f1ee" }}><Points x={40} y={52} k={1.5} de={A} a={D} />{vu && <div style={{ position: "absolute", left: 44, top: 0, height: 116, display: "flex", alignItems: "center", gap: 13, fontSize: 62, ...TITRE, color: NOIR }}><span>Oui,</span><span>je</span><span>crois.</span></div>}</div>
  </div></PlanI>;
};
