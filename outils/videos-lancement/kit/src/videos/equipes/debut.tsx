import React from "react";
import { arrive, borne, Cles, ENCRE, T } from "../extrait/base";
import { Aube, Etiquette, HB, LB, PLEIN, Quel, RB } from "../film/debut";
import { Forme, M, mele, PlanI, Recul, useI } from "../film/pieces";
import { piste, tient } from "../film/suit";
import { entre, fuit, glisse, Horloge, monte, vient } from "../travail/base";
import { Courriel, F, Ombre, Saisie } from "./base";

const PHRASE: React.CSSProperties = { fontSize: 66, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#111214" };

/* ── « Un client vous écrit. » ── */
export const Ecrit: React.FC = () => { const t = useI(); return <PlanI de={F.ecrit} a={F.message} fond="#fff"><Recul s={1 + 0.42 * entre(t, 0)} dy={monte(t, F.message)}>
  <div style={{ position: "absolute", left: 0, width: 1280, top: 300, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, ...PHRASE }}><M de={1} dy={26}>Un</M><M de={4} dy={26}>client</M><M de={8} dy={26}>vous</M><M de={11.4} dy={26}>écrit.</M></div></Recul></PlanI>; };

/* ── Son message, posé seul : ce qu'il demande se marque de couleur ── */
export const Message: React.FC = () => { const t = useI(), A = F.message; return <PlanI de={A} a={F.cherche} fond="#fff"><Recul s={1} dy={vient(t, A) + monte(t, F.cherche)}>
  <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 420, transformOrigin: "0 0", transform: "translate(289px,76px) scale(1.35)" }}><Courriel marque={piste(t, [[A + 30, 0], [A + 32, 0.1], [A + 34, 0.4], [A + 37, 0.78], [A + 41, 0.96], [A + 45, 1], [A + 52, 1]])} /></div></Recul></PlanI>; };

/* ── « Adam est pris. Paul est en congé. Maya est libre. » : trois agendas, trois outils ── */
const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
const BLOCS: [number, number, string, string][] = [[0, 3, "Livraison", "Cabinet Vasseur, 8 h"], [3, 2, "Montage", "Hôtel du Parc, 11 h"], [5, 2.6, "Pose", "Studio Nadal, 13 h"]];
/** Le téléphone d'Adam : on touche « Lun », la journée s'affiche, elle est pleine. */
const Telephone: React.FC<{ de: number }> = ({ de }) => { const t = useI(), vu = t >= de; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 327, height: 580, background: "linear-gradient(180deg,#fbeee5,#f8f5f2 34%,#f6f3f0)", color: ENCRE }}>
    <T x={21} y={32} t={12.6} c="#94755f" g={500}>Maison Laurent SAS</T><T x={20} y={58} t={26} g={650} e={-0.035}>Agenda d’Adam</T>
    {JOURS.map((j, k) => { const s = vu && k === 0; return <span key={j} style={{ position: "absolute", left: 20 + k * 58.6, top: 88, width: 52.6, height: 58, borderRadius: 13, background: s ? "#f47435" : "#fff", boxShadow: s ? undefined : "inset 0 0 0 1px rgba(120,90,70,.09)" }}><T x={26.3} y={19} t={11.6} a="c" c={s ? "#fff1e6" : "#9b938c"}>{j}</T><T x={26.3} y={38} t={17} g={600} a="c" c={s ? "#fff" : "#2a2622"}>{23 + k}</T></span>; })}
    <span style={{ position: "absolute", left: 20, top: 162, width: 287, height: 398, borderRadius: 16, background: "#fff", boxShadow: "inset 0 0 0 1px rgba(120,90,70,.08)" }} />
    {Array.from({ length: 8 }, (_, h) => <React.Fragment key={h}><T x={34} y={186 + h * 48} t={11.6} c="#a8a19a">{`${8 + h} h`}</T><i style={{ position: "absolute", left: 72, top: 186 + h * 48, width: 222, height: 1, background: "#f0ebe6" }} /></React.Fragment>)}
    {vu && BLOCS.map(([d, l, a, b]) => <span key={b} style={{ position: "absolute", left: 74, top: 187.5 + d * 48, width: 218, height: l * 48 - 4, borderRadius: 9, background: "#f6eee8", boxShadow: "inset 3.5px 0 0 #dcc8ba", overflow: "hidden" }}><T x={15} y={19} t={14} g={600}>{a}</T><T x={15} y={37} t={12.4} c="#7d736b">{b}</T></span>)}
  </div>); };
const GENS: [string, ...string[]][] = [["Adam", "Livraison", "Montage", "Libre", "Livraison", "Libre"], ["Nadia", "Dépôt", "Dépôt", "Dépôt", "Libre", "Dépôt"], ["Hugo", "Tournée", "Tournée", "Tournée", "Tournée", "Libre"], ["Inès", "Magasin", "Magasin", "Libre", "Magasin", "Magasin"], ["Karim", "Atelier", "Atelier", "Atelier", "Atelier", "Atelier"], ["Paul", "Congé", "Congé", "Congé", "Congé", "Congé"], ["Sofia", "Magasin", "Libre", "Magasin", "Magasin", "Magasin"], ["Théo", "Tournée", "Tournée", "Dépôt", "Dépôt", "Libre"], ["Julie", "Bureau", "Bureau", "Bureau", "Libre", "Bureau"], ["Rémi", "Chantier", "Chantier", "Chantier", "Chantier", "Libre"], ["Léa", "Libre", "Magasin", "Magasin", "Magasin", "Magasin"]];
const GX = [40, 214, 372, 530, 688, 846, 1003];
/** Le tableur de l'équipe : la ligne choisie descend jusqu'à Paul. */
const Feuille: React.FC<{ de: number }> = ({ de }) => { const t = useI(), H = 34, r = Math.max(0, Math.min(5, Math.floor((t - de) / 1.7))), Y = (k: number) => 86 + H * k; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, background: "#fbf9f7", color: ENCRE, overflow: "hidden" }}>
    <T x={24} y={29} t={18} g={600}>Planning de l’équipe</T><T x={206} y={29.5} t={14} c="#94755f" g={500}>Alpes Distribution</T>{["Fichier", "Édition", "Insertion", "Données"].map((m, k) => <T key={m} x={694 + k * 74} y={29} t={13} c="#6f6b67">{m}</T>)}
    <span style={{ position: "absolute", left: 0, top: 58, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #ece7e1" }}>{GX.slice(0, 6).map((x, k) => <T key={k} x={(x + GX[k + 1]) / 2} y={14} t={11.5} c="#8f8983" a="c">{"ABCDEF"[k]}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 86, width: 40, height: 457, background: "#f4f0eb" }} /><span style={{ position: "absolute", left: 40, top: 86, width: 963, height: 457, background: "#fff" }} />
    <span style={{ position: "absolute", left: 40, top: Y(r + 1), width: 963, height: H, background: "#fff4ec", boxShadow: "inset 0 0 0 1.6px #f0905a" }} />
    {Array.from({ length: 14 }, (_, k) => <React.Fragment key={k}><i style={{ position: "absolute", left: 0, top: Y(k), width: 1003, height: 1, background: "#ece7e1" }} />{k < 13 && <T x={20} y={Y(k) + H / 2} t={11.4} c="#a29d97" a="c">{k + 1}</T>}</React.Fragment>)}
    {GX.slice(0, 6).map((x) => <i key={x} style={{ position: "absolute", left: x, top: 58, width: 1, height: 485, background: "#ece7e1" }} />)}
    {["Nom", ...JOURS.map((j, k) => `${j}. ${23 + k}`)].map((m, k) => <T key={m} x={GX[k] + 13} y={Y(0) + H / 2} t={14} g={650}>{m}</T>)}
    {GENS.map((L, k) => L.map((v, c) => <T key={`${k}${c}`} x={GX[c] + 13} y={Y(k + 1) + H / 2} t={14} c={c === 0 ? "#2c2a28" : v === "Congé" ? "#b4572a" : v === "Libre" ? "#b3ada6" : "#5b5854"} g={c === 0 || v === "Congé" ? 500 : 400}>{v}</T>))}
    <span style={{ position: "absolute", left: 0, top: 543, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #e6e0d9" }}>{["Semaine", "Congés", "Véhicules"].map((m, k) => <React.Fragment key={m}>{!k && <i style={{ position: "absolute", left: 40, top: 0, width: 104, height: 28, background: "#fff" }} />}<T x={92 + k * 96} y={14} t={12} a="c" g={k ? 450 : 600} c={k ? "#8f8983" : ENCRE}>{m}</T></React.Fragment>)}</span>
  </div>); };
const RDV: [number, number, number, string][] = [[1, 0, 2.6, "Showroom"], [1, 3.4, 2.4, "Visite, Lemaire SAS"], [2, 0.5, 2, "Showroom"], [2, 3, 2.8, "Pose, Garage Perrin"], [4, 0, 3, "Visite, Atelier Bertin"], [4, 3.6, 2, "Showroom"]];
/** L'agenda en ligne de Maya : lundi est vide, Alice y pose le rendez-vous à la main. */
const Semaine: React.FC<{ de: number }> = ({ de }) => { const t = useI(), X = (k: number) => 92 + k * 177.4, H = 66, Y0 = 156; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, background: "#fff", color: ENCRE, overflow: "hidden" }}>
    <T x={28} y={38} t={23} g={650} e={-0.03}>Agenda de Maya</T><T x={218} y={39.5} t={14.4} c="#94755f" g={500}>Maison Laurent SAS</T><T x={848} y={38.5} t={14.4} c="#6f6b67" a="d">Novembre 2026</T><span style={{ position: "absolute", left: 868, top: 21, width: 108, height: 36, borderRadius: 9, background: "#f7f3ef" }}><T x={54} y={18} t={13.4} a="c" g={500} c="#5d5751">Semaine</T></span>
    <span style={{ position: "absolute", left: 0, top: 76, width: 1003, height: 58, background: "#fbf8f5", borderTop: "1px solid #f0ebe5", borderBottom: "1px solid #f0ebe5" }} />
    {JOURS.map((j, k) => <React.Fragment key={j}><T x={X(k) + 16} y={105} t={15} g={600}>{`${j}. ${23 + k}`}</T><i style={{ position: "absolute", left: X(k), top: 76, width: 1, height: 495, background: "#f0ebe5" }} /></React.Fragment>)}
    {Array.from({ length: 7 }, (_, h) => <React.Fragment key={h}><T x={74} y={Y0 + h * H} t={12.4} c="#a8a19a" a="d">{`${9 + h} h`}</T><i style={{ position: "absolute", left: 92, top: Y0 + h * H, width: 911, height: 1, background: "#f3eeea" }} /></React.Fragment>)}
    {RDV.map(([k, d, l, m]) => <span key={`${k}${d}`} style={{ position: "absolute", left: X(k) + 7, top: Y0 + d * H + 3, width: 163, height: l * H - 6, borderRadius: 9, background: "#f6eee8", boxShadow: "inset 3.5px 0 0 #dcc8ba" }}><T x={16} y={20} t={13.6} g={500} c="#5d5751">{m}</T></span>)}
    {t >= de - 3 && <span style={{ position: "absolute", left: X(0) + 7, top: Y0 + H + 3, width: 163, height: H - 6, borderRadius: 9, background: "#fff4ec", boxShadow: "inset 0 0 0 1.8px #f0905a" }}><Saisie x={14} y={30} t={14.6} c="#2a1f18" g={600} de={de} v="Roux Conseil" pas={0.9} /></span>}
  </div>); };
/** Écarts entre les écrans : à l'arrêt, un seul est visible. */
const D1 = 830, D2 = 1170;
export const Agendas: React.FC = () => {
  const t = useI(), T0 = F.agendas; if (t < T0 || t >= F.recopie) return null;
  const A = T0 + 40, C = T0 + 90, fin = F.recopie, s = (1 + 0.44 * entre(t, T0)) * fuit(t, fin), monde = -D1 * glisse(t, A) - D2 * glisse(t, C);
  const mot = (d: number) => ({ k: piste(t, [[d, 0.2], [d + 2, 0.34], [d + 3.5, 0.6], [d + 5, 0.85], [d + 7, 0.97], [d + 10, 1], [d + 14, 1]]), o: borne((t - d - 0.5) / 2) });
  const Ecran = ({ x, l, h, d, children, mot: m, aube }: { x: number; l: number; h: number; d: number; children: React.ReactNode; mot: string; aube: [number, number, number] }) => <div style={{ position: "absolute", left: x - l / 2, top: 360 - h / 2, width: l, height: h }}><Ombre l={l} h={h} /><i style={{ position: "absolute", inset: 0, borderRadius: 24, boxShadow: "0 0 0 1px rgba(60,40,25,.1), 0 2px 6px rgba(70,45,25,.05)" }} /><div style={{ position: "absolute", inset: 0, clipPath: "inset(0 round 24px)" }}>{children}<Aube de={aube[0]} cx={aube[1]} cy={aube[2]} duree={10} /></div><Etiquette x={l / 2} y={h / 2} t={36} {...mot(d)}>{m}</Etiquette></div>;
  return <PlanI de={T0} a={fin} fond="#fff"><Recul s={s}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateX(${monde}px)` }}>
    {Ecran({ x: 640, l: 327, h: 580, d: T0 + 12, mot: "Adam est pris.", aube: [T0, 8, 4], children: <Telephone de={T0 + 9} /> })}
    {t > A + 3 && Ecran({ x: 640 + D1, l: 1003, h: 571, d: A + 19, mot: "Paul est en congé.", aube: [A + 5, 26, 66], children: <Feuille de={A + 12} /> })}
    {t > C + 3 && Ecran({ x: 640 + D1 + D2, l: 1003, h: 571, d: C + 12, mot: "Maya est libre.", aube: [C + 5, 26, 66], children: <Semaine de={C + 17} /> })}
  </div></Recul></PlanI>;
};

/* ── « Puis Alice recopie tout. » : l'étiquette orange grandit et devient la matinée ── */
const L0 = 284, DIT = 273, JEU = 17, X0 = 640 - (DIT + JEU + L0) / 2, XB = X0 + DIT + JEU + L0 / 2;
const LARGE: Cles = [[30, L0], [44, L0], [48, L0 + 2], [50, L0 + 5], [52, L0 + 11], [54, L0 + 22], [56, L0 + 44], [57, L0 + 63], [58, L0 + 92], [59, L0 + 138], [60, L0 + 212], [61, 606], [62, 742], [63, 868], ...LB.filter(([t]) => t >= 64)];
const HAUTE: Cles = [[30, 73], [44, 73], ...HB.filter(([t]) => t >= 48)];
const ROND: Cles = [[30, 10], [48, 10], ...RB.filter(([t]) => t >= 56)];
const DEC = F.matinee - 61, ici = (t: number) => t - DEC;
export const Recopie: React.FC = () => {
  const t = useI(), A = F.recopie, i = ici(t), e = arrive(t, A + 13, 9), s = piste(i, [[30, 1], [44, 1], [48, 1.017], [50, 1.027], [52, 1.042], [54, 1.065], [56, 1.1], [57, 1.128], [58, 1.168], [59, 1.229], [60, 1.33], [61, 1.5]]), nuit = piste(i, [[48, 0], [54, 0.2], [57, 0.5], [60, 1]]), centre = piste(i, [[44, 0], [48, 0], [50, 0.03], [53, 0.12], [55, 0.27], [57, 0.5], [59, 0.78], [60, 0.9], [61, 1]]);
  const xb = XB + (640 - XB) * centre, vu = borne((t - A - 12.6) / 1.8), part = borne((i - 53) / 5);
  return <PlanI de={A} a={F.matinee} fond="#fff"><Recul s={1 + 0.42 * entre(t, A)}>
    <Recul s={s} dx={(xb - XB) * 1.6}><div style={{ position: "absolute", left: X0, top: 360, transform: "translateY(-50%)", display: "flex", gap: 14, ...PHRASE, opacity: 1 - borne((i - 57) / 3.6) }}><M de={A + 0.6} dy={26}>Puis</M><M de={A + 4.6} dy={26}>Alice</M></div></Recul>
    <div style={{ position: "absolute", inset: 0, opacity: vu, transformOrigin: `${XB - L0 / 2}px 360px`, transform: `translate(${(1 - e) * 30}px,0) scale(${0.84 + 0.16 * e})` }}>
      <Forme x={xb} y={360} l={piste(i, LARGE)} h={piste(i, HAUTE)} r={piste(i, ROND)} fond="url(#jour)"><defs><linearGradient id="jour" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f77332" /><stop offset={0.62 - 0.4 * nuit} stopColor="#f47032" /><stop offset={1 - 0.42 * nuit} stopColor={mele("#f47032", "#f9a67c", nuit * 1.5)} /><stop offset={1 - 0.2 * nuit} stopColor={mele("#f47032", "#fde2d2", nuit * 1.25)} /><stop offset="1" stopColor={mele("#f47032", "#ffffff", nuit * 1.1)} /></linearGradient></defs></Forme>
      <div style={{ position: "absolute", left: 0, top: 360, fontSize: 44, fontWeight: 600, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#fffaf0", opacity: 1 - part, transform: `translate(${xb}px,0) translate(-50%,-50%) translateY(${-1 - 10 * part * part}px) scale(${1 + 0.16 * part})` }}>recopie tout.</div></div>
  </Recul></PlanI>;
};

/* ── « Toute la matinée » : le même rendez-vous, retapé partout, et les heures qui passent ── */
type Carte = { x: number; y: number; l: number; k: number; de: number; I: string; t: string; s: string; m: keyof typeof HABIT; q: string };
const BLANC = ["#fff", "#141312", "#77736f", "#a5a19d"], HABIT = { orange: ["#f47a3e", "#1d0c03", "rgba(35,12,2,.68)", "rgba(35,12,2,.55)", "#fff", "#141312", "rgba(160,70,20,.12)"], orangee: [...BLANC, "#f47a3e", "#fff", "rgba(60,40,25,.09)"], grise: [...BLANC, "#f4efea", "#141312", "rgba(60,40,25,.09)"] };
/** Trois pictogrammes pleins de plus, dessinés ici, dans le style de film/debut.tsx. */
const SIGNES: Record<string, React.ReactNode> = { ...PLEIN,
  agenda: <><path fillRule="evenodd" d="M4.2 4.2H6V2h2.4v2.2h7.2V2H18v2.2h1.8A1.9 1.9 0 0 1 21.7 6v13.6a1.9 1.9 0 0 1-1.9 1.9H4.2a1.9 1.9 0 0 1-1.9-1.9V6a1.9 1.9 0 0 1 1.9-1.8zM4.7 9.6v9.5h14.6V9.6z" /><rect x="7" y="11.8" width="4.4" height="4.4" rx=".6" /></>,
  personne: <><circle cx="12" cy="7" r="4.9" /><path d="M2.8 21.6c.4-5 4.200-8 9.200-8s8.800 3 9.200 8z" /></>,
  grille: <path fillRule="evenodd" d="M3.900 2.600h16.200a1.700 1.700 0 0 1 1.700 1.700v15.400a1.700 1.700 0 0 1-1.700 1.700H3.900a1.700 1.700 0 0 1-1.700-1.700V4.300a1.700 1.700 0 0 1 1.700-1.700zM4.700 9.300v3.900h6V9.300zm8.500 0v3.900h6.100V9.300zM4.700 15.600v3.300h6v-3.300zm8.500 0v3.300h6.100v-3.300z" /> };
const TACHES: Carte[] = [
  { x: 84, y: 332, l: 338, k: 0.78, de: 61, I: "bulle", t: "Réponse au client", s: "Lundi 23 novembre, 10 h", m: "orange", q: "9 h 22" },
  { x: 845, y: 264, l: 379, k: 1, de: 64.5, I: "agenda", t: "Agenda de Maya", s: "Roux Conseil, lundi 10 h", m: "grise", q: "9 h 41" },
  { x: 16, y: 446, l: 396, k: 1, de: 69, I: "personne", t: "Fiche du client", s: "Rendez-vous lundi, 10 h", m: "orangee", q: "9 h 58" },
  { x: 890, y: 434, l: 304, k: 0.75, de: 73.5, I: "grille", t: "Planning d’équipe", s: "Maya, lundi 10 h", m: "grise", q: "10 h 15" },
  { x: 296, y: 554, l: 379, k: 1, de: 78, I: "camion", t: "Véhicule", s: "Maya, lundi 23, 10 h", m: "grise", q: "10 h 38" },
  { x: 776, y: 556, l: 350, k: 0.87, de: 83, I: "livre", t: "Cahier de suivi", s: "Roux Conseil, lundi 10 h", m: "orangee", q: "11 h 05" },
];
const Tache: React.FC<Carte> = ({ x, y, l, k, de, I, t, s, m, q }) => { const i = useI(), [f, c, c2, c3, b, p, bord] = HABIT[m], h = 138 * k, e = arrive(i, de, 20); return (
  <div style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: 11 * k, background: f, boxShadow: `0 0 0 1px ${bord}, 0 2px 5px rgba(70,45,25,.05), 0 26px 50px -24px rgba(70,45,25,.34)`, opacity: borne((i - de + 0.4) / 2.2), transform: `translateY(${(1 - e) * 74}px) scale(${0.94 + 0.06 * e})` }}>
    <span style={{ position: "absolute", left: 33 * k, top: h / 2 - 36 * k, width: 72 * k, height: 72 * k, borderRadius: 5 * k, background: b, display: "grid", placeItems: "center" }}><svg width={31 * k} height={31 * k} viewBox="0 0 24 24" fill={p}>{SIGNES[I]}</svg></span>
    <T x={126 * k} y={h / 2 - 15 * k} t={20.6 * k} g={500} c={c} e={-0.05}>{t}</T><Saisie x={126 * k} y={h / 2 + 13.5 * k} t={15 * k} c={c2} de={de + DEC + 7} v={s} barre={m === "orange" ? "#1d0c03" : undefined} />
    <T x={l - 28 * k} y={h / 2 - 15 * k} t={16.5 * k} c={c3} a="d" e={-0.04}>{q}</T>
  </div>); };
const TITRE3 = "Toute la matinée", ORDRE = [9, 2, 12, 6, 4, 0, 11, 8, 0, 13, 7, 3, 10, 5, 1, 12];
const S_SCENE: Cles = tient([[61, 0.34], [62, 0.5], [63, 0.6], [64, 0.692], [65, 0.757], [66, 0.802], [67, 0.838], [68, 0.864], [70, 0.904], [72, 0.934], [74, 0.953], [77, 0.972], [80, 0.983], [84, 0.992], [90, 0.999], [94, 1], [96, 0.998], [98, 0.993], [100, 0.985], [102, 0.973], [103, 0.9646], [104, 0.953], [105, 0.938], [106, 0.914], [107, 0.886], [108, 0.84], [109, 0.761], [110, 0.614], [111, 0.42]], 82, 97);
const LSCENE = tient(LARGE, 78, 99), HSCENE = tient(HAUTE, 78, 99);
export const Matinee: React.FC = () => <Horloge i={(t) => { const i = ici(t); return i < 95 ? i : i < 129 ? 95 : i - 34; }}><Scene /></Horloge>;
const Scene: React.FC = () => {
  const i = useI(); if (i < 61 || i >= 111) return null;
  const s = piste(i, S_SCENE), l = piste(i, LSCENE), h = piste(i, HSCENE), braise = piste(i, [[61, 1], [63, 0.93], [66, 0.68], [70, 0.36], [74, 0.14], [79, 0.03], [84, 0]]), e = arrive(i, 61.5, 20), feu = piste(i, [[109, 0], [109.5, 0.1], [110, 0.34], [110.5, 0.76], [111, 1]]);
  return <PlanI de={61} a={111} fond="#fff"><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: `inset(${360 - h / 2}px ${640 - l / 2}px round ${Math.min(piste(i, ROND), l / 2, h / 2)}px)` }}>
    <i style={{ position: "absolute", left: -40, top: -90, width: 1360, height: 900, background: "radial-gradient(44% 58% at 1% 4%,rgba(252,205,176,.75),rgba(253,226,208,.4) 45%,transparent 78%),radial-gradient(44% 62% at 99% 3%,rgba(252,205,176,.75),rgba(253,226,208,.4) 45%,transparent 78%),linear-gradient(180deg,#fff6ef,#fffaf6 40%,#fff 78%)" }} />
    <i style={{ position: "absolute", left: -40, top: 360 - h / 2, width: 1360, height: 720, opacity: braise, background: "linear-gradient(180deg,#f77332 0,#f6824a 13%,#f8a279 26%,#fac0a2 40%,#fcd9c6 54%,#feeee5 67%,transparent 80%)", transformOrigin: "50% 0", transform: `scaleY(${h / 720})` }} />
    <Recul s={s}>
      <div style={{ position: "absolute", left: 0, width: 1280, top: 122, textAlign: "center", fontSize: 150, fontWeight: 400, letterSpacing: "-.052em", lineHeight: 1, whiteSpace: "pre", color: "#111214", transform: "translateY(-50%)" }}>{[...TITRE3].map((c, k) => { const d = 61.2 + ORDRE[k] * 0.86; return <span key={k} style={{ display: "inline-block", opacity: borne((i - d + 0.3) / 3), transform: `translateY(${(1 - arrive(i, d, 12)) * 78}px)` }}>{c}</span>; })}</div>
      <div style={{ position: "absolute", left: 446, top: 226, width: 384, height: 311, opacity: borne((i - 61.4) / 4), transformOrigin: "192px 155px", transform: `translateY(${(1 - e) * 90}px) perspective(1500px) rotateY(-9deg) rotateX(5deg) rotateZ(-2.6deg)` }}><div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 420, transformOrigin: "0 0", transform: "scale(.74)" }}><Courriel marque={1} /></div></div>
      {TACHES.map((c) => <Tache key={c.t} {...c} />)}
    </Recul>
    <i style={{ position: "absolute", inset: 0, opacity: feu, background: "linear-gradient(150deg,#f17432 42%,#f59a65 62%,#fac99e 82%)" }} />
  </div></PlanI>;
};

/* ── « Tout ça pour un rendez-vous. » : la phrase se tape ── */
const LETTRES = [49.7, 93.5, 144.5, 175.4, 194.9, 244, 294, 313.5, 367.5, 418.3, 469.3, 501.7], FRAPPE = LETTRES.map((_, k) => 114.4 + k * 2.5 + 0.6 * Math.sin(k * 2.1));
export const Tout: React.FC = () => <Horloge i={(t) => { const i = t - F.tout + 111; return i < 168 ? i : i < 189 ? 168 : i - 21; }}><Quel phrase="Tout ça pour" larg={LETTRES} quand={FRAPPE} suite="un rendez-vous." l3={344} /></Horloge>;
