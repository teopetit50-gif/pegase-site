import { Search } from "lucide-react";
import React from "react";
import { TITRE } from "../extrait/Extrait";
import { arrive, borne, Cles, ENCRE, GRIS, T } from "../extrait/base";
import { Ombre } from "../../kit/ombre";
import { Aube, Etiquette, Quel } from "../film/debut";
import { Forme, M, mele, PlanI, Recul, useI } from "../film/pieces";
import { piste } from "../film/suit";
import { clic, Deux, entre, fuit, glisse, Horloge, monte, vient } from "../travail/base";
import { F, Saisie } from "./base";

const E = "\u00a0", OMBRE = "0 0 0 1px rgba(60,40,25,.09), 0 2px 6px rgba(70,45,25,.05)", LARGE = { dy: 36, flou: 70, retrait: 36, c: "70,45,25", o: 0.34 };

/* ── « Vous dirigez trois sociétés. » : l'étiquette se dresse et devient la barre qui tape la question ── */
const L0 = 309, MOTS = 335.5, JEU = 17, X0 = 640 - (MOTS + JEU + L0) / 2, XB = X0 + MOTS + JEU + L0 / 2;
export const Dirigez: React.FC = () => {
  const t = useI(), Z = F.question, e = arrive(t, 13, 9), s = 1 + 0.42 * entre(t, F.dirigez), K = (v: number[]): Cles => [[0, v[0]], [Z - 12, v[0]], [Z - 9, v[1]], [Z - 7, v[2]], [Z - 5, v[3]], [Z - 3, v[4]], [Z - 2, v[5]], [Z - 1, v[6]], [Z, v[7]]];
  const l = piste(t, K([L0, L0 - 1, L0 - 5, L0 - 16, 262, 238, 206, 171])), h = piste(t, K([73, 75, 81, 96, 134, 170, 226, 317])), x = piste(t, K([XB, XB - 1, XB - 4, XB - 13, XB - 34, XB - 54, XB - 74, 684])), p = borne((t - Z + 10) / 8), o = 1 - p * p, vu = borne((t - 12.6) / 1.8);
  return <PlanI de={F.dirigez} a={Z}><Recul s={s}>
    <div style={{ position: "absolute", left: X0, top: 360, display: "flex", gap: 14, fontSize: 66, ...TITRE, lineHeight: 1.2, opacity: o, transform: `translate(${-120 * p * p * p}px,-50%)` }}><M de={1} dy={26}>Vous</M><M de={5} dy={26}>dirigez</M></div>
    <div style={{ position: "absolute", inset: 0, opacity: vu, transformOrigin: `${XB - L0 / 2}px 360px`, transform: `translateX(${(1 - e) * 30}px) scale(${0.84 + 0.16 * e})` }}><Forme x={x} y={360} l={l} h={h} r={piste(t, K([10, 10, 11, 14, 24, 40, 70, 85]))} fond="url(#dresse)"><defs><linearGradient id="dresse" x1="0.1" y1="0" x2="0.75" y2="1"><stop offset="0.35" stopColor={mele("#f77332", "#e9702f", p)} /><stop offset="1" stopColor={mele("#f77332", "#e8b68e", p)} /></linearGradient></defs></Forme>
      <div style={{ position: "absolute", left: 0, top: 360, fontSize: 44, fontWeight: 600, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#fffaf0", opacity: 1 - borne((t - Z + 9) / 4), transform: `translate(${x}px,-1px) translate(-50%,-50%)` }}>trois sociétés.</div></div>
  </Recul></PlanI>;
};

/* ── La question, tapée : « Combien doit-on payer ce mois-ci ? » ── */
const LETTRES = [64, 114.8, 196.4, 249.4, 267.3, 316.9, 369.5, 389, 442, 492.8, 507.7, 538.4, 574.8, 625.6, 678.2, 697.7, 752.1, 799.3, 844.9, 894.5, 926.9], FRAPPE = LETTRES.map((_, k) => 114.4 + k * 1.66 + 0.5 * Math.sin(k * 2.1));
export const Question: React.FC = () => <Horloge i={(t) => { const i = t - F.question + 113; return i < 112.9 ? 0 : i < 168 ? i : i < 184 ? 168 : i - 16; }}><Quel phrase="Combien doit-on payer" larg={LETTRES} quand={FRAPPE} suite="ce mois-ci ?" l3={268} /></Horloge>;

/* ── « Vous demandez à trois personnes. » : la même question part trois fois, les réponses arrivent quand elles peuvent ── */
const GENS: { i: string; n: string; s: string; r: string; h: string; d: number }[] = [
  { i: "AM", n: "Alice", s: "Maison Laurent SAS", r: "Je regarde dans le logiciel.", h: "9 h 26", d: 46 },
  { i: "PG", n: "Paul", s: "Alpes Distribution", r: "C’est dans mon tableur, je rentre à midi.", h: "11 h 50", d: 62 },
  { i: "RL", n: "Rémi", s: "SCI des Quais", r: "Les factures sont dans mon bureau.", h: "17 h 42", d: 80 },
];
const Bulle: React.FC<{ y: number; d?: boolean; o: number; k: number; h: string; children: React.ReactNode }> = ({ y, d, o, k, h, children }) => (
  <div style={{ position: "absolute", top: y, [d ? "right" : "left"]: d ? 24 : 84, display: "flex", flexDirection: d ? "row-reverse" : "row", alignItems: "center", gap: 12, opacity: o, transform: `translateY(${(1 - k) * 16}px)` }}>
    <span style={{ height: 41, padding: "0 17px", borderRadius: 15, [d ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: 4, background: d ? "#fdeadd" : "#f3f1ee", fontSize: 17, letterSpacing: "-.015em", lineHeight: "40px", whiteSpace: "nowrap", color: d ? "#5a2c12" : "#201e1c" }}>{children}</span><span style={{ fontSize: 13, color: "#a5a19d" }}>{h}</span></div>
);
export const Demandez: React.FC = () => {
  const t = useI(), A = F.demandez, Z = F.outils; if (t < A || t >= Z) return null;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {GENS.map((g, k) => { const q = A + 20 + k * 5, r = A + g.d, ecrit = t > q + 9 && t < r; return (
      <div key={g.i} style={{ position: "absolute", left: 640, top: 65 + k * 200, width: 572, height: 182, opacity: borne((t - A - k * 2 + 1.4) / 2.2), transform: `translateY(${vient(t, A + k * 2) * 0.8}px)` }}>
        <Ombre l={572} h={182} {...LARGE} /><i style={{ position: "absolute", inset: 0, borderRadius: 20, background: "#fff", boxShadow: OMBRE }} />
        <span style={{ position: "absolute", left: 24, top: 19, width: 44, height: 44, borderRadius: 22, background: "#f4ece5", color: "#8a5a3b", fontSize: 15, fontWeight: 600, display: "grid", placeItems: "center" }}>{g.i}</span>
        <T x={84} y={32} t={17.4} g={600} e={-0.02}>{g.n}</T><T x={84} y={53} t={14} c="#8b8783">{g.s}</T>
        <Bulle y={72} d o={borne((t - q + 0.4) / 2)} k={arrive(t, q, 10)} h="9 h 10">Combien doit-on payer ce mois-ci ?</Bulle>
        {ecrit && <span style={{ position: "absolute", left: 84, top: 124, width: 62, height: 41, borderRadius: 15, borderBottomLeftRadius: 4, background: "#f3f1ee", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>{[0, 1, 2].map((j) => <i key={j} style={{ width: 7, height: 7, borderRadius: 4, background: "#8f8a85", opacity: 0.35 + 0.5 * (Math.floor((t - q) / 5) % 3 === j ? 1 : 0) }} />)}</span>}
        {t >= r && <Bulle y={124} o={borne((t - r + 0.6) / 1.6)} k={arrive(t, r, 9)} h={g.h}>{g.r}</Bulle>}
      </div>); })}
    <Deux de={A} a={Z + 20} x={76} y={290} t={61} un="Vous demandez" deux="à trois personnes." retard={8} />
  </Recul></PlanI>;
};

/* ── « Un logiciel. Un tableur. Et du papier. » : chacun va chercher son chiffre dans le sien ── */
const CADRE = "inset 0 0 0 2px #f0905a";
const POSTES: [string, string, string, string, string][] = [["7 déc.", "SCI des Quais", "Loyer", "L-1207", "1 850,00"], ["7 déc.", "Papeteries Dumas", "Fournitures", "F-2918", "2 496,00"], ["10 déc.", "Atelier Bertin", "Mobilier", "F-0341", "4 320,00"], ["15 déc.", "Contrat annuel", "Téléphonie", "F-7702", "286,00"], ["18 déc.", "Route Express", "Livraison", "F-1184", "412,00"], ["22 déc.", "Net Service", "Entretien", "F-0673", "318,00"], ["28 déc.", "Axelia", "Assurance", "P-5520", "546,20"], ["31 déc.", "Salaires", "Paie de décembre", "S-0012", "21 771,80"]];
const Logiciel: React.FC<{ de: number }> = ({ de }) => { const t = useI(), X = [30, 160, 414, 660, 972], H = 42, v = borne((t - de - 13) / 1.5); return (
  <div style={{ position: "absolute", inset: 0, background: "#fdfbf9", color: ENCRE }}>
    <T x={30} y={37} t={22} g={650} e={-0.03}>Échéancier</T><T x={157} y={38.5} t={14.4} c="#94755f" g={500}>Maison Laurent SAS</T>
    <span style={{ position: "absolute", left: 722, top: 19, width: 251, height: 37, borderRadius: 9, background: "#f5f1ec" }}><Search size={14} color="#9a9691" style={{ position: "absolute", left: 13, top: 11.5 }} />{t < de - 2 ? <T x={36} y={18.5} t={13.6} c="#9a9691">Choisir un mois</T> : <Saisie x={36} y={18.5} t={14} de={de} v="Décembre" pas={0.9} />}</span>
    <span style={{ position: "absolute", left: 0, top: 74, width: 1003, height: 38, background: "#f6f2ed" }}>{["Échéance", "Tiers", "Libellé", "Pièce", "Montant"].map((c, k) => <T key={c} x={X[k]} y={19} t={13} g={600} c="#6f6a65" a={k === 4 ? "d" : "g"}>{c}</T>)}</span>
    {POSTES.map((L, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 112 + H * (r + 1), width: 1003, height: 1, background: "#efeae4" }} />{L.map((c, k) => <T key={k} x={X[k]} y={112 + H * (r + 0.5)} t={14.4} c={k === 1 ? "#2c2a28" : k === 4 ? "#3a3734" : "#6a6661"} g={k === 1 || k === 4 ? 450 : 400} a={k === 4 ? "d" : "g"}>{c}</T>)}</React.Fragment>)}
    <span style={{ position: "absolute", left: 0, top: 449, width: 1003, height: 122, background: "#f6f2ed" }}><T x={30} y={61} t={15} c="#6f6a65">8 échéances</T></span>
    <span style={{ position: "absolute", left: 566, top: 474, width: 418, height: 72, borderRadius: 10, background: "#fff", boxShadow: v > 0.5 ? CADRE : "inset 0 0 0 1px #e9e2da" }}><T x={20} y={36} t={15.4} c="#5d5853">Total de décembre</T><T x={398} y={36} t={27} g={650} e={-0.035} a="d">{`32${E}000,00 €`}</T></span>
  </div>); };
const COLS: [string, number][] = [["Date", 116], ["Fournisseur", 244], ["Objet", 214], ["Réglé par", 178], ["Montant", 211]];
const LIGNES = [["9 déc.", "Cartons Vidal", "Emballages", "Virement", "1 240,00 €"], ["11 déc.", "Contrat annuel", "Énergie", "Prélèvement", "8 400,00 €"], ["15 déc.", "Loca Pro", "Véhicules", "Virement", "2 140,00 €"], ["18 déc.", "Route Express", "Livraison", "Virement", "388,00 €"], ["21 déc.", "Papeteries Dumas", "Fournitures", "Virement", "640,00 €"], ["22 déc.", "Net Service", "Entretien", "Prélèvement", "318,00 €"], ["28 déc.", "Axelia", "Assurance", "Prélèvement", "454,00 €"], ["31 déc.", "Salaires", "Paie de décembre", "Virement", "10 820,00 €"]];
const Tableur: React.FC<{ de: number }> = ({ de }) => { const X = COLS.reduce<number[]>((a, [, l], k) => [...a, a[k] + l], [40]), H = 38; return (
  <div style={{ position: "absolute", inset: 0, background: "#fbf9f7", color: ENCRE }}>
    <T x={24} y={30} t={18} g={600}>Dépenses de décembre</T><T x={236} y={30.5} t={14} c="#94755f" g={500}>Alpes Distribution</T>{["Fichier", "Édition", "Insertion", "Données"].map((c, k) => <T key={c} x={694 + k * 74} y={30} t={13} c="#6f6b67">{c}</T>)}
    <span style={{ position: "absolute", left: 0, top: 60, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #ece7e1" }}>{COLS.map((_, k) => <T key={k} x={(X[k] + X[k + 1]) / 2} y={14} t={11.5} c="#8f8983" a="c">{"ABCDE"[k]}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 88, width: 40, height: 456, background: "#f4f0eb" }} /><span style={{ position: "absolute", left: 40, top: 88, width: 963, height: 456, background: "#fff" }} />
    {Array.from({ length: 13 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 88 + r * H, width: 1003, height: 1, background: "#ece7e1" }} />{r < 12 && <T x={20} y={88 + H / 2 + r * H} t={11.4} c="#a29d97" a="c">{r + 1}</T>}</React.Fragment>)}
    {X.map((x, k) => <i key={k} style={{ position: "absolute", left: x, top: 60, width: 1, height: 484, background: "#ece7e1" }} />)}
    {COLS.map(([c], k) => <T key={c} x={k === 4 ? X[5] - 14 : X[k] + 12} y={88 + H / 2} t={14} g={650} a={k === 4 ? "d" : "g"}>{c}</T>)}
    {LIGNES.map((L, r) => L.map((c, k) => <T key={`${r}${k}`} x={k === 4 ? X[5] - 14 : X[k] + 12} y={88 + H * (1.5 + r)} t={14.4} a={k === 4 ? "d" : "g"} c={k === 1 || k === 4 ? "#2c2a28" : "#5b5854"} g={k === 1 ? 450 : 400}>{c}</T>))}
    <T x={X[3] + 12} y={88 + H * 10.5} t={15} g={650}>Total</T>
    <span style={{ position: "absolute", left: X[4], top: 88 + H * 9.5, width: 211, height: H * 2, background: "#fff", boxShadow: CADRE }} /><Saisie x={X[5] - 16} y={88 + H * 10.5} t={17} g={600} a="d" de={de} v="=SOMME(E2:E9)" pas={0.8} fin={de + 14} /><Somme de={de + 14} x={X[5] - 16} y={88 + H * 10.5} />
    <span style={{ position: "absolute", left: 0, top: 544, width: 1003, height: 27, background: "#f4f0eb", borderTop: "1px solid #e6e0d9" }}><i style={{ position: "absolute", left: 40, top: 0, width: 116, height: 27, background: "#fff" }} />{["Décembre", "Novembre", "Octobre"].map((c, k) => <T key={c} x={98 + k * 104} y={13.5} t={12} a="c" g={k ? 450 : 600} c={k ? "#8f8983" : ENCRE}>{c}</T>)}</span>
  </div>); };
const Somme: React.FC<{ de: number; x: number; y: number }> = ({ de, x, y }) => useI() < de ? null : <T x={x} y={y} t={25} g={650} e={-0.035} a="d">{`24${E}400,00 €`}</T>;
/** Un cercle au stylo, tracé à la main. */
const Cercle: React.FC<{ x: number; y: number; l: number; h: number; p: number }> = ({ x, y, l, h, p }) => <svg width={l} height={h} viewBox="0 0 200 80" preserveAspectRatio="none" style={{ position: "absolute", left: x, top: y, overflow: "visible" }}><path d="M150,8C96,-4 22,4 8,34C-4,62 58,78 112,75C164,72 200,56 194,34C188,12 134,2 78,9" fill="none" stroke="#1c2a5e" strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0 ? 1 : 0} vectorEffect="non-scaling-stroke" /></svg>;
const Papier: React.FC<{ x: number; y: number; a: number; tete: string; sous: string; titre: string; ref: string; texte: string[]; L: [string, string][]; total: string; p: number }> = ({ x, y, a, tete, sous, titre, ref: r, texte, L, total, p }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 436, height: 556, transform: `rotate(${a}deg)`, color: ENCRE }}>
    <Ombre l={436} h={556} {...LARGE} /><i style={{ position: "absolute", inset: 0, borderRadius: 4, background: "#fffefc", boxShadow: OMBRE }} />
    <T x={34} y={47} t={19} g={650} e={-0.03}>{tete}</T><T x={34} y={70} t={13} c={GRIS}>{sous}</T><T x={402} y={47} t={13.6} g={500} a="d">{r}</T><T x={402} y={70} t={13} c={GRIS} a="d">SCI des Quais</T>
    <i style={{ position: "absolute", left: 34, top: 96, width: 368, height: 1, background: "#e8e2db" }} /><T x={34} y={132} t={23} g={600} e={-0.035}>{titre}</T>{texte.map((c, k) => <T key={c} x={34} y={166 + k * 23} t={14.6} c="#5b5854">{c}</T>)}
    <i style={{ position: "absolute", left: 34, top: 226, width: 368, height: 32, borderRadius: 5, background: "#f7f3ee" }} /><T x={48} y={242} t={12.6} g={500} c="#7d7a76">Désignation</T><T x={388} y={242} t={12.6} g={500} c="#7d7a76" a="d">Montant</T>
    {L.map(([n, v], k) => <React.Fragment key={n}><T x={48} y={282 + k * 42} t={14.6}>{n}</T><T x={388} y={282 + k * 42} t={14.6} a="d">{v}</T><i style={{ position: "absolute", left: 34, top: 303 + k * 42, width: 368, height: 1, background: "#f0ebe5" }} /></React.Fragment>)}
    <T x={48} y={452} t={15.4} g={500} c="#4a4743">À payer</T><T x={388} y={452} t={27} g={650} e={-0.035} a="d">{total}</T><Cercle x={222} y={418} l={188} h={68} p={p} />
    <T x={a < 0 ? 34 : 402} y={524} t={12} c="#a09b96" a={a < 0 ? "g" : "d"}>Document à conserver.</T>
  </div>
);
const trace = (t: number, d: number) => piste(t, [[d, 0], [d + 2, 0.06], [d + 5, 0.34], [d + 8, 0.7], [d + 10, 0.9], [d + 12, 1], [d + 13, 1]]);
const ECART = 1180;
export const Outils: React.FC = () => {
  const t = useI(), T0 = F.outils, fin = F.somme; if (t < T0 || t >= fin) return null;
  const B = T0 + 36, C = T0 + 80, s = (1 + 0.24 * entre(t, T0)) * fuit(t, fin), monde = -ECART * (glisse(t, B) + glisse(t, C));
  const mot = (d: number) => ({ k: piste(t, [[d, 0.2], [d + 2, 0.34], [d + 3.5, 0.6], [d + 5, 0.85], [d + 7, 0.97], [d + 10, 1], [d + 14, 1]]), o: borne((t - d - 0.5) / 2) });
  const Ecran = ({ n, d, ici, aube, mot: m, children }: { n: number; d: number; ici: [number, number]; aube: [number, number, number]; mot: string; children: React.ReactNode }) => <div style={{ position: "absolute", left: 138.5 + n * ECART, top: 74.5, width: 1003, height: 571 }}><Ombre l={1003} h={571} {...LARGE} /><i style={{ position: "absolute", inset: 0, borderRadius: 22, boxShadow: OMBRE }} /><div style={{ position: "absolute", inset: 0, clipPath: "inset(0 round 22px)" }}>{children}<Aube de={aube[0]} cx={aube[1]} cy={aube[2]} duree={10} /></div><Etiquette x={ici[0]} y={ici[1]} t={36} {...mot(d)}>{m}</Etiquette></div>;
  return <PlanI de={T0} a={fin}><Recul s={s}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateX(${monde}px)` }}>
    {t < B + 24 && Ecran({ n: 0, d: T0, ici: [330, 510], mot: "Un logiciel.", aube: [T0, 8, 4], children: <Logiciel de={T0 + 6} /> })}
    {t > B + 3 && t < C + 24 && Ecran({ n: 1, d: B + 8, ici: [330, 487], mot: "Un tableur.", aube: [B + 5, 26, 66], children: <Tableur de={B + 13} /> })}
    {t > C + 3 && <div style={{ position: "absolute", left: 2 * ECART, top: 0, width: 1280, height: 720 }}>
      <Papier x={180} y={86} a={-2.2} tete="Votre banque" sous="Service des prêts" ref="Avis d’échéance" titre="Échéance de décembre" texte={["Le montant ci-dessous sera prélevé", "sur votre compte le 5 décembre."]} L={[["Capital", "6 310,00 €"], ["Intérêts", "1 402,00 €"], ["Assurance", "88,00 €"]]} total={`7${E}800,00 €`} p={trace(t, C + 18)} />
      <Papier x={662} y={78} a={1.8} tete="Étanchéité Morel" sous="Travaux de toiture" ref="Facture F-2211" titre="Toiture du bâtiment B" texte={["Travaux terminés le 24 novembre.", "Règlement attendu le 11 décembre."]} L={[["Réfection de la toiture", "3 500,00 €"], ["TVA à 20 %", "700,00 €"]]} total={`4${E}200,00 €`} p={trace(t, C + 29)} />
      <Etiquette x={640} y={606} t={36} {...mot(C + 8)}>Et du papier.</Etiquette></div>}
  </div></Recul></PlanI>;
};

/* ── « Puis vous additionnez vous-même. » ── */
const TOUCHES = ["C", "(", ")", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", "00", ",", "="];
/** La suite des touches : la touche, puis ce que l'écran montre une fois enfoncée (opération, nombre en cours). */
export const TAPE: [string, string, string][] = [["3", "", "3"], ["2", "", "32"], ["0", "", "320"], ["00", "", `32${E}000`], ["+", `32${E}000 +`, `32${E}000`], ["2", `32${E}000 +`, "2"], ["4", `32${E}000 +`, "24"], ["4", `32${E}000 +`, "244"], ["00", `32${E}000 +`, `24${E}400`], ["+", `32${E}000 + 24${E}400 +`, `56${E}400`], ["1", `32${E}000 + 24${E}400 +`, "1"], ["2", `32${E}000 + 24${E}400 +`, "12"], ["0", `32${E}000 + 24${E}400 +`, "120"], ["00", `32${E}000 + 24${E}400 +`, `12${E}000`], ["=", `32${E}000 + 24${E}400 + 12${E}000 =`, `68${E}400`]];
/** L'instant de chaque touche : plus lent après un « + », comme une main qui relit son papier. */
export const QUAND = TAPE.map((_, k) => F.somme + 20 + k * 2.9 + Math.floor(k / 5) * 3.4 + (k === 14 ? 2 : 0));
export const Additionnez: React.FC = () => {
  const t = useI(), A = F.somme, Z = F.mois; if (t < A || t >= Z) return null;
  const n = QUAND.reduce((r, q, k) => (t >= q ? k : r), -1), [, ligne, gros] = n < 0 ? ["", "", "0"] : TAPE[n];
  return <PlanI de={A} a={Z}><Recul s={1 + 0.24 * entre(t, A)} dy={monte(t, Z)}>
    <div style={{ position: "absolute", left: 738, top: 66, width: 412, height: 588, opacity: borne((t - A + 1.4) / 2.2) }}>
      <Ombre l={412} h={588} {...LARGE} /><i style={{ position: "absolute", inset: 0, borderRadius: 30, background: "linear-gradient(180deg,#fbf7f3,#f3eee8)", boxShadow: `${OMBRE}, inset 0 1px 0 #fff` }} />
      <div style={{ position: "absolute", left: 24, top: 24, width: 364, height: 128, borderRadius: 16, background: "#fff", boxShadow: "inset 0 0 0 1px #ece5dd" }}><T x={344} y={36} t={17} c="#96908a" a="d">{ligne}</T><T x={344} y={84} t={54} g={550} e={-0.045} a="d">{gros}</T></div>
      {TOUCHES.map((c, k) => { const appui = TAPE.reduce((r, [q], j) => (q === c ? r + clic(t, QUAND[j]) : r), 0), signe = k % 4 === 3, egal = c === "="; return <span key={c} style={{ position: "absolute", left: 24 + (k % 4) * 93, top: 172 + Math.floor(k / 4) * 79, width: 85, height: 71, borderRadius: 16, background: egal ? "#f77332" : signe ? "#fdeadd" : "#fff", color: egal ? "#fffaf0" : signe ? "#c65f25" : "#1d1b19", boxShadow: "0 1px 2px rgba(70,45,25,.1), inset 0 0 0 1px rgba(90,60,35,.07)", fontSize: 25, fontWeight: 500, display: "grid", placeItems: "center", transform: `scale(${1 - 0.07 * appui})` }}><i style={{ position: "absolute", inset: 0, borderRadius: 16, background: "#7a4a2a", opacity: 0.16 * appui }} />{c}</span>; })}
    </div>
    <Deux de={A + 1} a={Z + 20} x={92} y={290} t={61} un="Puis vous additionnez" deux="vous-même." retard={7} />
  </Recul></PlanI>;
};
