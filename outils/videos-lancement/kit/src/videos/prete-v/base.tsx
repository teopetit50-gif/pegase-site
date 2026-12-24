import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/prete-v/boites.json";
import { Ombre } from "../../kit/ombre";
import { Forme, passe, Pose } from "../../kit/Suite";
import { arrive, borne, O, Rond } from "../extrait/base";
import { EQUIPE, T } from "../prete/base";

/**
 * « VOTRE ÉQUIPE EST PRÊTE. », EN HAUTEUR (REGLES.md, § 10). Les instants, les phrases et les trajets sont ceux de la version large (`../prete/base.tsx`) ; ici, la place et la taille des choses.
 * La scène fait 720 × 1280, agrandie 1,5 fois. Une seule disposition : la phrase, la fenêtre, qui travaille et l'état des envois, puis ce qui attend, empilé.
 */
export { EQUIPE, T };
export { Coche, En, Ini, Mot, Tape } from "../prete/base";
export const F = (x: number, y: number, l: number, h: number, r: number): Forme => ({ x, y, l, h, r });
export const LS = 720, HS = 1280, MX = 360, X = 48, Y = 286, L = 624;
export const ENCRE = "#1b1d20", GRIS = "#85878b";
type Boite = { x: number; y: number; l: number; h: number };
export const BOITES = boites as Record<string, Boite>;
const src = (nom: string) => staticFile(`ecrans/prete-v/${nom}.webp`);

/** Une fenêtre d'Omega, version téléphone : 452 de large sur le site, 624 ici. */
export const LF = 452, E = L / LF, RAYON = 16.5;
/** Un point de la fenêtre, dans la scène. `dy` : de combien elle a défilé. */
export const pt = (x: number, y: number, dy = 0): [number, number] => [X + x * E, Y + (y - dy) * E];
/** Les formes que prend la carte. */
export const INSTALLE = F(X, Y, L, 556, 24), BULLE = F(X, 474, L, 212, 64), ROND = F(MX - 58, 522, 116, 116, 58), GRANDE = F(X, Y, L, 421 * E, RAYON);
/** Alice : l'en-tête reste, la liste défile dessous. D'abord le contrôle et son bouton, puis les trois dernières étapes. */
export const TETE = 87, LISTE = 233.5, DEFILE = [101, 225], ALICE = F(X, Y, L, (TETE + LISTE) * E, RAYON), PAUL = F(X, Y, L, 296.5 * E, RAYON);
/** Le bouton « Valider la réponse » de près : il fait 476 de large, avec le même blanc des quatre côtés. */
const BTN = 3.4, B0 = BOITES["va-bouton"];
export const BARRE = F(MX - 84 * BTN, 520, 168 * BTN, 61 * BTN, 52), VISE = F(BARRE.x - (B0.x - 14) * BTN, BARRE.y - (B0.y - 13) * BTN, LF * BTN, 0, 0);
/** La ligne sous la fenêtre, puis la pile de ce qui attend. */
export const LIGNE = 44, DH = 80, PAS = DH + 8;
/** La fin : le signe et le nom. */
export const SIGNE = { x: 176, y: 480 };

/** Les ombres se dessinent toutes d'abord, les feuilles ensuite : aucune fenêtre ne grise la carte posée dessous. */
export const Couche = React.createContext<"ombres" | "feuilles">("feuilles");
/** Le support blanc qui change de forme (celui de kit/Suite, dans une scène en hauteur). */
export const Carte: React.FC<{ f: Forme; fond?: string; o?: number; ombre?: number; children?: React.ReactNode }> = ({ f, fond = "#fff", o = 1, ombre = 1, children }) => { const couche = React.useContext(Couche), r = Math.min(f.r, f.h / 2); return o <= 0 ? null : couche === "ombres" ? <div style={{ position: "absolute", left: 0, top: 0, opacity: ombre * borne((o - 0.45) / 0.55), transform: `translate(${f.x}px,${f.y}px)` }}><Ombre l={f.l} h={f.h} dy={Math.min(34, 10 + f.h * 0.06)} flou={Math.min(76, 26 + f.h * 0.11)} retrait={Math.min(34, f.h * 0.1)} c="48,38,28" o={0.27} /></div> : (
  <div style={{ position: "absolute", left: 0, top: 0, width: LS, height: HS, opacity: borne(o / 0.55) }}>
    <svg width={LS} height={HS} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={f.x} y={f.y} width={f.l} height={f.h} rx={r} fill={fond} stroke="rgba(20,18,16,.11)" strokeWidth={1.2} /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: LS, height: HS, clipPath: `inset(${f.y + 0.5}px ${LS - f.x - f.l + 0.5}px ${HS - f.y - f.h + 0.5}px ${f.x + 0.5}px round ${r}px)` }}>{children}</div>
  </div>); };

/** La phrase : un rang à y = 224, deux à 174 et 231 (`|` sépare les rangs). Les mots montent un à un derrière un bord invisible. `*mot*` : en orange. */
export const Phrase: React.FC<{ t: number; de: number; a: number; texte: string; y?: number; c?: number }> = ({ t, de, a, texte, y = 224, c = 44 }) => {
  if (t < de - 1 || t > a + 7) return null; const rangs = texte.split("|"), n0 = rangs.map((_, k) => rangs.slice(0, k).join(" ").split(" ").filter(Boolean).length);
  return <>{rangs.map((r, k) => { const Y0 = rangs.length > 1 ? 174 + 57 * k : y; return <div key={k} style={{ position: "absolute", left: 0, width: LS, top: Y0 - c * 0.72, height: c * 1.44, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.235, fontSize: c, fontWeight: 520, letterSpacing: "-.045em", whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>{r.split(" ").map((m, j) => {
    const i = j + n0[k], e = arrive(t, de + i * 2, 9), q = borne((t - a + 5 - i * 0.5) / 6), s = q * q; return <span key={j} style={{ display: "inline-block", color: m.startsWith("*") ? "#ee6f26" : undefined, transform: `translateY(${((1 - e) * 1.25 - s * 1.35) * c}px) rotate(${(1 - e) * 5}deg)`, opacity: Math.min(borne((t - de - i * 2 + 0.5) / 2), 1 - borne((q - 0.55) / 0.45)) }}>{m.replace(/\*/g, "")}</span>; })}</div>; })}</>; };

/** Une zone d'une photo, à sa place dans la fenêtre : on ne photographie que des fenêtres entières, et on n'en découvre qu'un rectangle. */
export const Zone: React.FC<{ nom: string; x: number; y: number; l: number; h: number; o?: number }> = ({ nom, x, y, l, h, o = 1 }) => { const b = BOITES[nom]; return l <= 0.2 || o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, opacity: o, clipPath: `inset(${y}px ${b.l - x - l}px ${b.h - y - h}px ${x}px)` }} />; };
const Bout: React.FC<{ nom: string }> = ({ nom }) => { const b = BOITES[nom]; return <Img src={src(nom)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h }} />; };
/** La fenêtre change d'un coup, comme un vrai logiciel : la photo de l'instant t. */
export const etat = (t: number, E: [number, string][]) => E.filter(([de], k) => k === 0 || t >= de).pop()![1];

/* ── La fenêtre « Demande client » de Rémi : le créneau se pose, la réponse s'écrit, puis tout se corrige. ── */
const C1 = BOITES["va-lundi"], C2 = BOITES["va-jeudi"], DATE = BOITES["va-la-date"].x - 1;
const lettres = (p: number, n: number) => Math.ceil(borne(p) * n) / n;
export const RYTHME = { creneau: 298, lignes: [[312, 6, 20], [320, 17, 49], [338, 16, 48], [355, 6, 12]] as [number, number, number][] };
export const Remi: React.FC<{ f: Forme; t: number }> = ({ f, t }) => {
  const lundi = borne((t - RYTHME.creneau) / 4) * (1 - borne((t - T.autres - 4) / 4)), jeudi = borne((t - T.autres - 11) / 4), efface = borne((t - T.corrige - 9) / 7), ecrit = lettres((t - T.corrige - 18) / 19, 25), voile = borne((t - T.plonge - 4) / 3) * (1 - borne((t - T.sort - 3) / 3));
  const valide = (t >= T.clic + 1 && t < T.autres + 2) || t >= T.valide + 1 ? "va-validee" : "va-bouton";
  return <Pose f={f} l={LF}><Zone nom="va-0" x={0.7} y={0.7} l={LF - 1.4} h={419.6} />
    <Zone nom="va-a" {...C1} o={lundi} /><Zone nom="va-b" {...C2} o={jeudi} />
    {RYTHME.lignes.map(([de, d, n], k) => { const b = BOITES[`va-la${k + 1}`], l = (b.l + 2) * lettres((t - de) / d, n), y = b.y - 2, h = 22; if (k !== 1 || efface <= 0) return <Zone key={k} nom="va-a" x={b.x - 1} y={y} l={l} h={h} />;
      const w = b.x + b.l + 1 - DATE; return <React.Fragment key={k}><Zone nom="va-a" x={b.x - 1} y={y} l={DATE - b.x + 1 + (ecrit > 0 ? 0 : w * (1 - lettres(efface, 25)))} h={h} /><Zone nom="va-b" x={DATE} y={y} l={w * ecrit} h={h} /></React.Fragment>; })}
    {voile > 0 && <i style={{ position: "absolute", left: 200, top: 290, width: 251, height: 69, background: "#fff", opacity: voile }} />}
    <Bout nom={valide} /></Pose>;
};
/** La facture d'Alice : l'en-tête et son compteur restent, les étapes défilent dessous. */
export const Alice: React.FC<{ nom: string; dy: number }> = ({ nom, dy }) => { const v = TETE + dy; return <Pose f={ALICE} l={LF}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-dy}px)` }}><Zone nom={nom} x={0.7} y={v - 1} l={LF - 1.4} h={Math.min(LISTE + 1, 540 - v + 1)} /></div><Zone nom={nom} x={0.7} y={0.7} l={LF - 1.4} h={TETE - 1.7} /><i style={{ position: "absolute", left: 0, top: TETE - 1, width: LF, height: 1, background: "#e9eaec" }} /></Pose>; };
/** Les paiements de Paul. */
export const Paul: React.FC<{ nom: string }> = ({ nom }) => <Pose f={PAUL} l={LF}><Zone nom={nom} x={0.7} y={0.7} l={LF - 1.4} h={295.1} /></Pose>;

/* ── Ce que l'équipe valide : une carte de toute la largeur, une par personne, l'une sous l'autre. ── */
/** `nom` et `detail` : 0 à 1. La carte voyage vide ; la date et le rond d'attente ne se lisent qu'à l'arrêt. */
export const Doc: React.FC<{ f: Forme; t: number; k: number; nom: number; detail: number; dates?: number }> = ({ f, t, k, nom, detail, dates = 0 }) => { const q = EQUIPE[k], s = passe(t, dates), H = 24, sous = k === 0 ? ["Lundi 23 novembre, 10\u00a0h", q.sous] : [q.sous], y = (f.h - DH) / 2;
  return <div style={{ position: "absolute", left: 0, top: 0, width: L, height: DH, transform: `translate(${f.x}px,${f.y + y}px)`, letterSpacing: "-.025em", color: ENCRE, opacity: nom }}>
    <span style={{ position: "absolute", left: 18, top: DH / 2 - 25, width: 50, height: 50, borderRadius: 25, background: q.teinte, color: "#fff", fontSize: 19.5, fontWeight: 600, letterSpacing: "-.01em", display: "grid", placeItems: "center" }}>{q.ini}</span>
    <div style={{ position: "absolute", left: 86, top: 11, height: 32, lineHeight: "32px", fontSize: 24, fontWeight: 560, whiteSpace: "nowrap" }}>{q.doc}</div>
    <div style={{ opacity: detail }}><div style={{ position: "absolute", left: 86, top: 43, height: H, width: 340, overflow: "hidden", fontSize: 18.5, lineHeight: `${H}px`, color: GRIS, whiteSpace: "nowrap" }}><div style={{ transform: `translateY(${-H * s * (sous.length - 1)}px)` }}>{sous.map((x) => <div key={x} style={{ height: H }}>{x}</div>)}</div></div>
      <svg viewBox="0 0 24 24" width={30} height={30} style={{ position: "absolute", right: 36, top: DH / 2 - 15 }}><circle cx={12} cy={12} r={8.6} fill="none" stroke="#e4e5e7" strokeWidth={2.4} /><path d="M12 3.4a8.6 8.6 0 0 1 8.6 8.6" fill="none" stroke="#9a9da2" strokeWidth={2.4} strokeLinecap="round" transform={`rotate(${t * 9} 12 12)`} /></svg></div>
  </div>; };
/** Qui travaille : une étiquette sous la fenêtre. Elle s'ouvre vide, puis le nom arrive ; d'une personne à l'autre, il roule. */
export const QUI = { l: 352, h: LIGNE };
export const Nom: React.FC<{ t: number; x: number; y: number; de: number; a: number; noms: [number, string][] }> = ({ t, x, y, de, a, noms }) => { const { l, h } = QUI, k = passe(t, de) * (1 - passe(t, a - 6)), v = borne((t - de - 11) / 4) * (1 - borne((t - a + 6) / 5)); if (k <= 0.004) return null; const f = F(x, y, h + (l - h) * k, h, h / 2); return <Carte f={f} o={borne(k * 5)}>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)`, width: l, height: h, opacity: v, fontSize: 22, fontWeight: 500, letterSpacing: "-.025em", color: ENCRE, whiteSpace: "nowrap" }}><i style={{ position: "absolute", left: 20, top: h / 2 - 5, width: 10, height: 10, borderRadius: 10, background: O }} />
    <div style={{ position: "absolute", left: 42, top: 6, height: h - 12, width: l - 50, overflow: "hidden", lineHeight: `${h - 12}px` }}><div style={{ transform: `translateY(${-(h - 12) * noms.slice(1).reduce((s, [d]) => s + passe(t, d), 0)}px)` }}>{noms.map(([, n]) => <div key={n} style={{ height: h - 12 }}>{n}</div>)}</div></div></div></Carte>; };
/** La bulle, sur deux rangs : quelqu'un écrit une phrase. La même pour la peur de Rémi et pour la réponse de la cliente. Elle se referme en rond, le rond prend le signe d'Omega. */
export const Bulle: React.FC<{ f: Forme; t: number; de: number; ferme: number; ini: string; c: string; v: [string, string]; pas: number; o?: number }> = ({ f, t, de, ferme, ini, c, v, pas, o = 1 }) => { const g = passe(t, ferme), rond = t >= ferme + 13, R = 58, C = 60, n = v[0].length + 1, d1 = de + 5 + n * pas; return <>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y + f.h / 2}px)`, opacity: borne((t - de - 3) / 3) * (1 - borne((t - ferme) / 3)), fontSize: C, fontWeight: 540, letterSpacing: "-.045em", color: ENCRE, whiteSpace: "pre" }}>
    {v.map((x, k) => <div key={k} style={{ position: "absolute", left: 172, top: (k - 1) * 70, height: 70, lineHeight: "70px" }}><Frappe t={t} de={k ? d1 : de + 5} pas={pas} v={x} avant={k ? 0 : 2} fin={k ? 1e9 : d1} /></div>)}</div>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${rond ? f.x + f.l / 2 - R : f.x + 90 - 32 * g - R}px,${f.y + f.h / 2 - R}px) scale(${0.86 + 0.14 * g})`, opacity: borne((t - de - 3) / 3) * o }}>{rond ? <Rond r={R} signe="#fff" fond={O} /> : <span style={{ width: 2 * R, height: 2 * R, borderRadius: R, background: c, color: "#fff", fontSize: R * 0.78, fontWeight: 600, letterSpacing: "-.01em", display: "grid", placeItems: "center" }}>{ini}</span>}</div></>; };
/** Une ligne frappée ; sa barre s'en va quand la ligne suivante commence. */
const Frappe: React.FC<{ t: number; de: number; pas: number; v: string; avant: number; fin: number }> = ({ t, de, pas, v, avant, fin }) => { const n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), la = t >= de - avant && t < fin && (n < v.length || Math.floor((t - de - v.length * pas) / 8) % 2 === 0); return <span style={{ position: "relative" }}>{v.slice(0, n)}{la && <i style={{ position: "absolute", marginLeft: 5, top: "12%", width: 5, height: "78%", borderRadius: 1, background: O }} />}<span style={{ opacity: 0 }}>{v.slice(n)}</span></span>; };
