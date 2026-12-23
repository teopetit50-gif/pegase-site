import React from "react";
import { Img, staticFile } from "remotion";
import { BOITES } from "../../kit/omega";
import { Forme, passe, Pose } from "../../kit/Suite";
import { arrive, borne, O, Rond } from "../extrait/base";

/**
 * « VOTRE ÉQUIPE EST PRÊTE. » Une seule horloge, `t`, en images à 30 i/s depuis le début du film. Le découpage : decoupages/3-dynamique.md.
 * Une seule carte tient sa place et change de contenu ; ce que l'équipe valide en sort, attend à droite tant que les envois sont fermés, puis part.
 */
export const F = (x: number, y: number, l: number, h: number, r: number): Forme => ({ x, y, l, h, r });
/** Les instants : chaque nom est un passage. */
export const T = {
  message: 78, ecrit: 90, question: 184, ferme: 244, ouvre: 262, dossiers: 322, plonge: 398, clic: 424, sort: 444, rien: 458, erreur: 550, autres: 576, corrige: 594, valide: 656, alice: 674, confirme: 708, paul: 770, paie: 806, prets: 864, envois: 926, ouvrir: 952, part: 976, reponse: 1017, replie: 1065, logo: 1085, appel: 1179, fin: 1275,
};
export const ENCRE = "#1b1d20", GRIS = "#8b8d90";
/** Les formes que prend la carte. */
const L = 790;
export const INSTALLE = F(190, 132, 900, 512, 18), MESSAGE = F(190, 132, 900, 452, 18), BULLE = F(230, 292, 820, 136, 68), ROND = F(586, 338, 108, 108, 54), ROND2 = F(586, 306, 108, 108, 54), GRANDE = F(178, 130, 924, 559.9, 12), GAUCHE = F(40, 130, L, (509 * L) / 840, 11), PRES = F(-16, -57, 1975, 0, 0), PAUL = F(40, 130, L, (706 * L) / 1080, 11);
/** Un point de la fenêtre de Rémi, dans la scène. */
export const pt = (f: Forme, x: number, y: number, l = 840): [number, number] => [f.x + (x * f.l) / l, f.y + (y * f.l) / l];

/** Les trois personnes, et ce que chacune valide. */
export type Qui = { ini: string; nom: string; metier: string; teinte: string; doc: string; sous: string };
export const EQUIPE: Qui[] = [
  { ini: "RL", nom: "Rémi Lambert", metier: "Commercial", teinte: "#7b4f5c", doc: "Réponse à Anne-Marie Roux", sous: "Jeudi 26 novembre, 14\u00a0h" },
  { ini: "AM", nom: "Alice Morel", metier: "Comptable", teinte: "#7a5c4a", doc: "Paiement à Papeteries Dumas", sous: "Prévu le 12 décembre" },
  { ini: "PG", nom: "Paul Girard", metier: "Dirigeant", teinte: "#6b6b6b", doc: "Trois paiements", sous: "Bertin, Morel et Loca Pro" },
];
export const Ini: React.FC<{ r: number; t: string; c: string; style?: React.CSSProperties }> = ({ r, t, c, style }) => <span style={{ width: 2 * r, height: 2 * r, borderRadius: r, background: c, color: "#fff", fontSize: r * 0.78, fontWeight: 600, letterSpacing: "-.01em", display: "grid", placeItems: "center", flex: "none", ...style }}>{t}</span>;
/** Une coche dans son rond : elle se remplit d'un coup, le trait se trace. */
export const Coche: React.FC<{ t: number; de: number; r: number; c?: string }> = ({ t, de, r, c = O }) => { const e = arrive(t, de, 6), p = arrive(t, de + 1.5, 7); return <span style={{ display: "block", position: "relative", width: 2 * r, height: 2 * r, flex: "none" }}><i style={{ position: "absolute", inset: 0, borderRadius: r, boxShadow: "inset 0 0 0 2px #d9dadc" }} /><i style={{ position: "absolute", inset: 0, borderRadius: r, background: c, opacity: borne(e * 3), transform: `scale(${0.5 + 0.5 * e})` }} /><svg viewBox="0 0 24 24" width={2 * r} height={2 * r} style={{ position: "absolute", inset: 0 }}><path d="M7 12.6l3.5 3.4L17.2 9" fill="none" stroke="#fff" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} /></svg></span>; };
/** Le contenu d'une carte, posé sur son coin. */
export const En: React.FC<{ f: Forme; dy?: number; o?: number; children: React.ReactNode }> = ({ f, dy = 0, o = 1, children }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: f.l, height: f.h, opacity: o, letterSpacing: "-.025em", color: ENCRE, transform: `translate(${f.x}px,${f.y + dy}px)` }}>{children}</div>;
export const Mot: React.FC<{ x: number; y: number; c: number; g?: number; t?: string; children: React.ReactNode }> = ({ x, y, c, g = 400, t = ENCRE, children }) => <div style={{ position: "absolute", left: x, top: y, transform: "translateY(-50%)", fontSize: c, fontWeight: g, color: t, lineHeight: 1.25, whiteSpace: "pre", display: "flex", alignItems: "center" }}>{children}</div>;
/** Un texte frappé : chaque lettre a sa place dès le début, la barre suit. */
export const Tape: React.FC<{ t: number; de: number; pas: number; v: string; barre?: number; reste?: boolean; avant?: number }> = ({ t, de, pas, v, barre = 0, reste, avant = 2 }) => { const n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), la = barre > 0 && t >= de - avant && (n < v.length || (reste && Math.floor((t - de - v.length * pas) / 8) % 2 === 0)); return <span style={{ position: "relative" }}>{v.slice(0, n)}{la && <i style={{ position: "absolute", marginLeft: barre * 1.2, top: "8%", width: barre, height: "86%", borderRadius: 1, background: O }} />}<span style={{ opacity: 0 }}>{v.slice(n)}</span></span>; };

/** Une zone d'une photo, à sa place dans la fenêtre : on ne photographie que des fenêtres entières, et on n'en découvre qu'un rectangle. */
export const Zone: React.FC<{ nom: string; x: number; y: number; l: number; h: number; dx?: number }> = ({ nom, x, y, l, h, dx = 0 }) => { const b = BOITES[nom]; return l <= 0.2 ? null : <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, clipPath: `inset(${y}px ${b.l - x - l}px ${b.h - y - h}px ${x}px)`, transform: dx ? `translateX(${dx}px)` : undefined }} />; };
const Bout: React.FC<{ nom: string }> = ({ nom }) => { const b = BOITES[nom]; return <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h }} />; };

/* ── La fenêtre « Demande client » de Rémi : le créneau se pose, la réponse s'écrit, puis tout se corrige. ── */
const C1 = BOITES["eq-lundi"], C2 = BOITES["eq-jeudi"], DATE = 180;
const lettres = (p: number, n: number) => Math.ceil(borne(p) * n) / n;
export const RYTHME = { creneau: 304, lignes: [[318, 6, 20], [326, 17, 49], [344, 16, 48], [361, 6, 12]] as [number, number, number][] };
export const Remi: React.FC<{ f: Forme; t: number }> = ({ f, t }) => {
  const pose = arrive(t, RYTHME.creneau, 9), va = passe(t, T.autres + 5), dx = (C2.x - C1.x) * va, efface = borne((t - T.corrige - 9) / 7), ecrit = lettres((t - T.corrige - 18) / 19, 25), voile = borne((t - T.plonge - 4) / 3) * (1 - borne((t - T.sort - 3) / 3));
  const etat = (t >= T.clic + 1 && t < T.autres + 2) || t >= T.valide + 1 ? "essai-validee" : "essai-bouton";
  return <Pose f={f} l={840}><Zone nom="eq-0" x={0.7} y={0.7} l={838.6} h={507.6} />
    {va < 0.5 ? <Zone nom="eq-a" {...C1} l={C1.l * pose} dx={dx} /> : <Zone nom="eq-b" {...C2} dx={dx - (C2.x - C1.x)} />}
    {RYTHME.lignes.map(([de, d, n], k) => { const b = BOITES[`eq-la${k + 1}`], l = (b.l + 2) * lettres((t - de) / d, n), y = b.y - 1.5, h = 18; if (k !== 1 || efface <= 0) return <Zone key={k} nom="eq-a" x={b.x - 1} y={y} l={l} h={h} />;
      const w = b.x + b.l + 1 - DATE; return <React.Fragment key={k}><Zone nom="eq-a" x={b.x - 1} y={y} l={DATE - b.x + 1 + (ecrit > 0 ? 0 : w * (1 - lettres(efface, 25)))} h={h} /><Zone nom="eq-b" x={DATE} y={y} l={w * ecrit} h={h} /></React.Fragment>; })}
    {voile > 0 && <i style={{ position: "absolute", left: 560, top: 380, width: 279, height: 64, background: "#fff", opacity: voile }} />}
    <Bout nom={etat} /></Pose>;
};

/* ── Ce que l'équipe valide : une petite carte qui garde sa taille du début à la fin. ── */
export const DL = 374, DH = 96;
export const Doc: React.FC<{ f: Forme; t: number; k: number; dates?: number }> = ({ f, t, k, dates = 0 }) => { const q = EQUIPE[k], tourne = t * 9, s = passe(t, dates), H = 22;
  const sous = k === 0 ? ["Lundi 23 novembre, 10\u00a0h", q.sous] : [q.sous];
  return <div style={{ position: "absolute", left: 0, top: 0, width: DL, height: DH, transformOrigin: "0 0", transform: `translate(${f.x}px,${f.y}px) scale(${f.l / DL},${f.h / DH})`, letterSpacing: "-.025em", color: ENCRE }}>
    <Ini r={21} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 18, top: DH / 2 - 21 }} />
    <Mot x={74} y={34} c={18.5} g={560}>{q.doc}</Mot>
    <div style={{ position: "absolute", left: 74, top: 51, height: H, width: 220, overflow: "hidden", fontSize: 15.5, lineHeight: `${H}px`, color: GRIS, whiteSpace: "nowrap" }}><div style={{ transform: `translateY(${-H * s * (sous.length - 1)}px)` }}>{sous.map((x) => <div key={x} style={{ height: H }}>{x}</div>)}</div></div>
    <svg viewBox="0 0 24 24" width={24} height={24} style={{ position: "absolute", right: 16, top: DH / 2 - 12 }}><circle cx={12} cy={12} r={8.6} fill="none" stroke="#e4e5e7" strokeWidth={2.4} /><path d="M12 3.4a8.6 8.6 0 0 1 8.6 8.6" fill="none" stroke="#9a9da2" strokeWidth={2.4} strokeLinecap="round" transform={`rotate(${tourne} 12 12)`} /></svg>
  </div>; };
/** La bulle : quelqu'un écrit une phrase. La même pour la peur de Rémi, au début, et pour la réponse de la cliente, à la fin. Elle se referme en rond, le rond prend le signe d'Omega. */
export const Bulle: React.FC<{ f: Forme; t: number; de: number; ferme: number; ini: string; c: string; v: string; pas: number; o?: number }> = ({ f, t, de, ferme, ini, c, v, pas, o = 1 }) => { const g = passe(t, ferme), rond = t >= ferme + 13; return <>
  <En f={f} o={borne((t - de - 6) / 4) * (1 - borne((t - ferme) / 3))}><Mot x={136} y={f.h / 2} c={47} g={540}><span style={{ letterSpacing: "-.045em" }}><Tape t={t} de={de + 13} pas={pas} v={v} barre={4} reste /></span></Mot></En>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${rond ? f.x + f.l / 2 - 54 : f.x + 72 - 18 * g - 54}px,${f.y + f.h / 2 - 54}px) scale(${0.74 + 0.26 * g})`, opacity: borne((t - de - 5) / 4) * o }}>{rond ? <Rond r={54} signe="#fff" fond={O} /> : <Ini r={54} t={ini} c={c} />}</div></>; };
