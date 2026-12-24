import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Fenetre, Vue } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { borne, Clair, Curseur, Depart, ENCRE } from "../extrait/base";
import { GEIST } from "../../kit/theme";
import { Appel, Promesse } from "../film/final";
import { mele, PlanI, RETARD, useI } from "../film/pieces";
import { clic, Horloge, main } from "../travail/base";
import { AN, BARRE, Barre, CHOIX, COL, colonne, Commande, COURRIEL, Courriel, jourDe, JOINTE, LIGNE_Y, Logiciel, longue, LU, MENU_ACHATS, OmbreL, Papier, PAPIER, POLICE } from "./logiciel";
import { B, COLONNE, COTE, Dit, doux, ENTIERE, F, Guide, H0, L0, LIGNE, LOIN, MENU, MINI, OA, OB, OC, PLEIN, pose, PRES, Regard, suit, V, va, VC } from "./base";

/** LE FILM « Gardez votre logiciel. », version 3 : le même logiciel, un an de plus, et une ligne que personne n'a recopiée. */
export const IMAGES = F.fin;
const L = 840, H = 510.5, DEHORS = -1420, DROITE = 1600;
/** Un point du logiciel, à l'écran. */
const sur = (v: V, x: number, y: number): [number, number] => [v.x + x * v.s, v.y + y * v.s];
/** Un morceau d'un autre état de la fenêtre d'Omega, à sa place exacte. */
const Zone: React.FC<{ nom: string; z: [number, number, number, number]; o?: number; dy?: number }> = ({ nom, z: [x, y, l, h], o = 1, dy = 0 }) => <Vue nom={nom} o={o} style={{ clipPath: `inset(${y}px ${L - x - l}px ${H - y - h}px ${x}px)`, transform: dy ? `translateY(${dy}px)` : undefined }} />;
const Blanc: React.FC<{ b: { x: number; y: number; l: number; h: number }; m?: number; o?: number }> = ({ b, m = 0, o = 1 }) => o <= 0 ? null : <i style={{ position: "absolute", left: b.x - m, top: b.y, width: b.l + 2 * m, height: b.h, background: "#fff", opacity: o }} />;
/** Une feuille blanche dont la taille change, pendant un passage. */
const Feuille: React.FC<{ x: number; y: number; l: number; h: number; r?: number; fond?: string; bord?: string; children?: React.ReactNode }> = ({ x, y, l, h, r = 12, fond = "#fff", bord = "rgba(20,18,16,.09)", children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h }}><Ombre l={l} h={h} dy={26} flou={56} retrait={Math.min(26, l / 4, h / 4)} c="48,40,32" o={0.26} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: fond, boxShadow: `0 0 0 1px ${bord}`, overflow: "hidden" }}>{children}</div></div>;
type R = { x: number; y: number; l: number; h: number };
const rect = (v: V, b: R): R => ({ x: v.x + b.x * v.s, y: v.y + b.y * v.s, l: b.l * v.s, h: b.h * v.s });

/* ── Le logiciel : où il est, ce qui s'y passe ── */
const DESCEND = 32, DEPLIE = F.arrive + 26, CLIC1 = F.coeur + 15, CLIC2 = F.coeur + 29, COURT = F.coeur + 36, ICONE: VC = { x: 640 - L0 * 0.1, y: 330, s: 0.2, l: L0, h: H0 };
const placeL = (t: number): VC => suit<VC>(t, PLEIN, [[F.coeur - 5, MENU], [CLIC2, PLEIN], [F.gardez - 6, MINI], [F.cote - 10, COTE], [DEPLIE - 5, { ...COTE, x: -1010 }], [F.recopie - 5, LIGNE], [F.lit - 5, { ...LIGNE, x: DEHORS }], [F.attend, { ...LIGNE, x: DROITE }, 100], [F.dedans - 7, LIGNE], [F.personne - 6, PLEIN], [F.demain - 5, ICONE], [F.demain + 42, PLEIN]]);
const FACTURE = ["2417", "12/11/26", "PAPETERIES DUMAS", "BC-0418", "12/12/26", "1 284,00", "À payer"];
/** Alice recopie : [case, départ, images]. La première se remplit seule. */
const RECOPIE: [number, number, number][] = [[1, F.recopie + 15, 10], [2, F.recopie + 28, 16], [3, F.recopie + 47, 8], [4, F.recopie + 58, 9], [5, F.recopie + 70, 7]], EFFACE = F.lit - 8;
/** Omega écrit : son guide court le long de la ligne. */
const ECRIT = F.dedans + 18, ECRITURE = 58, FIN_LIGNE = ECRIT + ECRITURE;
const avance = (t: number) => { let x = 0; const d = [5, 8, 14, 8, 8, 8, 7]; let q = ECRIT; for (let k = 0; k < 7; k++) { x += COL[k][1] * doux(t, q, q + d[k]); q += d[k]; } return x; };
const DEFILE = F.quatorze + 9, ARRET = F.quinze + 27, pieces = (u: number) => { const t = 2 * Math.floor(u / 2), p = borne((t - DEFILE) / (ARRET - DEFILE)); return 2 * Math.round((AN * (1 - Math.pow(1 - (p < 0.12 ? (p * p) / 0.24 : p - 0.06) / 0.94, 1.9))) / 2); };
const dateDe = (t: number) => (t < F.demain + 25 ? "12/11/2026" : t < DEFILE ? "13/11/2026" : longue(jourDe(2417 + Math.max(1, pieces(t)))));

const LeLogiciel: React.FC<{ t: number }> = ({ t }) => {
  const p = pli(t), w = etire(t), b = placeB(t), v: VC = p < 1 ? { x: b.x - BARRE.x * b.s, y: b.y - BARRE.y * b.s, s: b.s, l: L0, h: H0 } : placeL(t); if (p < 1 ? p <= 0 && w <= 0 : (v.x < -1000 && v.s < 1.2) || v.x <= DEHORS + 1 || v.x >= DROITE - 1) return null; if (t > F.demain + 8 && t < F.demain + 42) return null;
  const e: React.ComponentProps<typeof Logiciel> = { date: dateDe(t) };
  if (t < F.coeur + 30) e.choisie = 1 + Math.max(0, Math.min(6, Math.floor((t - DESCEND) / 5)));
  if (t >= CLIC1 + 1 && t < CLIC2 + 2) e.menu = t < CLIC1 + 5 ? 0.5 : t < CLIC1 + 8 ? 1 : 2;
  if (t >= CLIC2 + 2 && t < FIN_LIGNE + 7) {
    let val = ["", "", "", "", "", "", ""], act: number | undefined = 0, trait = false;
    if (t < F.gardez - 6) act = Math.min(6, Math.max(0, Math.floor((t - COURT) / 3.4)));
    else if (t >= F.recopie && t < F.lit) {
      val = FACTURE.map((s, k) => (k === 0 ? (t >= F.recopie + 11 ? s : "") : s.slice(0, Math.max(0, Math.round((s.length * (t - (RECOPIE[k - 1]?.[1] ?? 1e9))) / (RECOPIE[k - 1]?.[2] ?? 1)))))); act = RECOPIE.reduce((a, [k, d]) => (t >= d - 3 ? k : a), 0); trait = true;
      if (t >= EFFACE) { const q = 1 - borne((t - EFFACE) / 5), n = Math.round(6 * q); val = val.map((s, k) => (k < n ? s : "")); act = undefined; trait = false; }
    } else if (t >= F.dedans - 7) { const x = avance(t); let g = 0; val = FACTURE.map((s, k) => { const n = Math.round(s.length * borne((x - g) / (COL[k][1] * 0.86))); g += COL[k][1]; return k === 5 ? (x > g - 6 ? s : "") : s.slice(0, n); }); act = x > 0 && x < 685 ? COL.reduce((a, c, k) => (x >= colonne(k) - 8 ? k : a), 0) : undefined; }
    else act = undefined;
    e.saisie = { v: val, active: act, trait };
  }
  if (t >= FIN_LIGNE + 7) { e.haut = t < DEFILE ? 2417 : 2417 + pieces(t); e.choisie = 0; e.fiche = t < F.personne ? 0 : Math.floor((t - F.personne - 9) / 6.5); e.note = t > F.personne + 48 && t < F.demain ? "Pièce 2417 enregistrée" : undefined; if (e.fiche > 6) e.fiche = 6; if (t > F.demain + 58 && t < DEFILE) e.choisie = Math.min(3, Math.floor((t - F.demain - 58) / 5)); }
  if (t >= FIN_LIGNE + 7 && t < F.personne) e.fiche = 6 * 0;
  const q = 1 - w, g = BARRE.x * q, d = (L0 - BARRE.x - BARRE.l) * q, h = BARRE.y * (1 - p), coupe = v.l < L0 - 0.5 || v.h < H0 - 0.5;
  return <><div style={{ position: "absolute", left: v.x + g * v.s, top: v.y + h * v.s }}><OmbreL l={(v.l - g - d) * v.s} h={(v.h - h) * v.s} o={p < 1 ? Math.max(w, grossie(v.s)) : 1} /></div><div style={{ ...pose(v), width: L0, height: H0, clipPath: p < 1 ? `inset(${h}px ${d}px 0 ${g}px round 3px)` : coupe ? `inset(0 ${L0 - v.l}px ${H0 - v.h}px 0 round ${7 / v.s}px)` : undefined }}><Logiciel {...e} /></div>{coupe && <i style={{ position: "absolute", left: v.x, top: v.y, width: v.l * v.s, height: v.h * v.s, borderRadius: 7, boxShadow: "inset 0 0 0 1.5px #a9afb6" }} />}</>;
};

/* ── La barre du bas, seule : au début et à la fin ── */
const KB = 2.95, GRANDE: V = { x: 640 - (BARRE.l * KB) / 2, y: 360 - (BARRE.h * KB) / 2, s: KB }, RANGEE: V = { x: PLEIN.x + BARRE.x * PLEIN.s, y: PLEIN.y + BARRE.y * PLEIN.s, s: PLEIN.s };
/** La barre reste en bas : la fenêtre se déplie à partir d'elle, vers le haut, et se replie dans elle un an plus tard. De 0 à 1. */
const pli = (t: number) => (t < 40 ? doux(t, 18, 29) : 1 - doux(t, F.quinze - 16, F.quinze - 8));
/** Sa largeur : la barre s'étire avant de monter, et ne se resserre qu'une fois la fenêtre repliée. */
const etire = (t: number) => (t < 40 ? doux(t, 14, 21) : 1 - doux(t, F.quinze - 10.5, F.quinze - 4));
const grossie = (s: number) => borne((s - PLEIN.s) / (GRANDE.s - PLEIN.s));
const placeB = (t: number): V => (t < 40 ? suit<V>(t, GRANDE, [[8, RANGEE, 1.3]]) : suit<V>(t, RANGEE, [[F.quinze - 10, GRANDE]]));
const LaBarre: React.FC<{ t: number }> = ({ t }) => {
  if (pli(t) > 0 || etire(t) > 0 || t >= F.logo) return null;
  const v = placeB(t), k = grossie(v.s), q = t < 40 ? 0 : borne((t - F.logo + 9) / 9), e = q * q * (3 - 2 * q);
  if (q > 0) { const l = BARRE.l * KB + (392 - BARRE.l * KB) * e, h = BARRE.h * KB + (392 - BARRE.h * KB) * e; return <div style={{ position: "absolute", left: 640 - l / 2, top: 360 - h / 2, width: l, height: h, borderRadius: Math.min(h / 2, 8 + 188 * e), background: mele("#e6e9ec", "#f37433", e * 1.6), overflow: "hidden", ...POLICE }}>{q < 0.4 && <div style={{ position: "absolute", left: (l - BARRE.l * KB) / 2, top: (h - BARRE.h * KB) / 2, width: BARRE.l, height: BARRE.h, transformOrigin: "0 0", transform: `scale(${KB})`, overflow: "hidden", opacity: 1 - q / 0.4 }}><div style={{ position: "absolute", left: -BARRE.x, top: 0 }}><Barre date={dateDe(t)} nu /></div></div>}</div>; }
  return <div style={{ position: "absolute", left: v.x, top: v.y, ...POLICE }}><Ombre l={BARRE.l * v.s} h={BARRE.h * v.s} dy={18} flou={40} retrait={8} c="48,44,40" o={0.26 * k} /><div style={{ position: "absolute", left: 0, top: 0, width: BARRE.l, height: BARRE.h, transformOrigin: "0 0", transform: `scale(${v.s})`, overflow: "hidden", borderRadius: 2.2 * k, boxShadow: `0 0 0 ${0.3 * k}px #a9afb6` }}><div style={{ position: "absolute", left: -BARRE.x, top: 0 }}><Barre date={dateDe(t)} /></div></div></div>;
};

/* ── « Gardez-le. » : un trait orange fait le tour de la miniature ── */
const Garde: React.FC<{ t: number }> = ({ t }) => { const p = doux(t, F.gardez + 28, F.gardez + 44), o = 1 - borne((t - F.cote + 14) / 4), l = L0 * MINI.s + 20, h = H0 * MINI.s + 20; return p <= 0 || o <= 0 ? null : <svg width={l} height={h} style={{ position: "absolute", left: MINI.x - 10, top: MINI.y - 10, overflow: "visible", opacity: o }}><rect width={l} height={h} rx={12} fill="none" stroke="#f37433" strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} /></svg>; };

/* ── Omega peut le remplacer : à la même place, le logiciel devient Omega. Et si Alice préfère garder le sien, il revient. ── */
const RAIL = [284.7, 316.7, 348.5, 380.5, 412.5, 444.5], VISITE = F.remplace + 16, PAS = 4.6;
const Remplace: React.FC<{ t: number; dessous: React.ReactNode }> = ({ t, dessous }) => {
  const p = doux(t, F.remplace - 5, F.remplace + 12) - doux(t, F.gardez - 6, F.gardez + 8); if (t < F.remplace - 5 || t > F.gardez + 8 || p <= 0) return <>{dessous}</>;
  const v = placeL(t), h = H0 * v.s, w: V = { s: h / 706, y: v.y, x: v.x + (L0 * v.s - (1080 * h) / 706) / 2 }, X = v.x - 60 + (L0 * v.s + 120) * p, k = Math.max(0, Math.min(5, (t - VISITE) / PAS)), n = Math.floor(k), y = RAIL[n] + (RAIL[Math.min(5, n + 1)] - RAIL[n]) * doux(k - n, 0.25, 1), g = va(t, VISITE - 7, 7) * (1 - doux(t, F.gardez - 13, F.gardez - 8)), trait = borne(p * 12) * borne((1 - p) * 12), feu = borne((t - VISITE + 2) / 3) * (1 - borne((t - F.gardez + 14) / 4));
  return <><div style={{ position: "absolute", inset: 0, clipPath: `inset(-200px -300px -200px ${X}px)` }}>{p < 1 && dessous}</div><div style={{ position: "absolute", inset: 0, clipPath: `inset(-200px ${1280 - X}px -200px -300px)` }}><Fenetre nom="groupe-tous" {...w}>{feu > 0 && <i style={{ position: "absolute", left: 9.5, top: y - 16, width: 174, height: 32, borderRadius: 6, background: "#fde0d0", mixBlendMode: "multiply", opacity: feu }} />}</Fenetre></div>
    {trait > 0 && <i style={{ position: "absolute", left: X - 2, top: v.y - 9, width: 4, height: h + 18, borderRadius: 2, background: "#f37433", opacity: trait }} />}
    <Guide x={w.x - 3} y={w.y + y * w.s} k={0.72 * g} /></>;
};

/* ── Omega à côté du logiciel : l'onglet s'ouvre en fenêtre, puis le courriel ── */
const OUVRE = F.cote + 15, TOMBE = F.arrive - 5, CHARGE = F.arrive + 8, COUR: V = { x: 792, y: 208.4, s: 1.39 };
const ACote: React.FC<{ t: number }> = ({ t }) => {
  if (t < OUVRE || t > DEPLIE + 16) return null; const [gx, gy] = sur(COTE, L0, LIGNE_Y), f = rect(OA, { x: 0, y: 0, ...COLONNE }), p = va(t, OUVRE, 10), dx = suit(t, { x: 0 }, [[DEPLIE - 2, { x: 830 }]]).x, m = (a: number, b: number) => a + (b - a) * p, l = m(16, f.l);
  return <Feuille x={m(gx, f.x) + dx} y={m(gy - 12, f.y)} l={l} h={m(24, f.h)} r={m(8, 11)}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${l / COLONNE.l})`, opacity: borne((t - OUVRE - 1) / 3) }}><Vue nom="saisie-0" style={{ clipPath: `inset(1px ${L - 231}px 1px 1px)` }} /><Vue nom="saisie-0" style={{ clipPath: "inset(1px 1px 1px 646px)", transform: `translateX(${COLONNE.l - L}px)` }} />{t > TOMBE - 4 && [1, 2, 3].map((k) => <Blanc key={k} b={{ x: 24, y: B("r" + k).y + 4, l: 206, h: 44 }} o={borne((t - TOMBE + 4) / 3)} />)}</div></Feuille>;
};
/** Les places de la feuille de papier : dépliée, sous la ligne (repliée sur son en-tête, tout ce qu'Alice recopie), sous les yeux d'Omega. */
const P1 = { x: 330, y: 146, s: 1, h: PAPIER.h }, P2 = { x: 203, y: 337, s: 1.366, h: 151 }, P3 = { x: 51, y: 112, s: 0.94, h: PAPIER.h };
const PASSE = F.compare - 6, LIT = [0, 1, 2, 3, 4].map((k) => F.lit + 19 + k * 9), VOL = 8;
const Courrier: React.FC<{ t: number }> = ({ t }) => { if (t < TOMBE || t > DEPLIE + 14) return null; const e = va(t, TOMBE, 11), dx = suit(t, { x: 0 }, [[DEPLIE - 2, { x: 830 }]]).x; return <div style={{ position: "absolute", left: COUR.x + dx, top: COUR.y, transform: `translateX(${(1 - e) * 760}px)`, opacity: borne((t - TOMBE) / 2) }}><Ombre l={COURRIEL.l * COUR.s} h={COURRIEL.h * COUR.s} dy={16} flou={34} retrait={12} c="58,46,34" o={0.3} /><div style={{ position: "absolute", left: 0, top: 0, width: COURRIEL.l, height: COURRIEL.h, transformOrigin: "0 0", transform: `scale(${COUR.s})`, borderRadius: 12, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.09), 0 2px 5px rgba(40,34,28,.06)", overflow: "hidden" }}><Courriel charge={doux(t, CHARGE, CHARGE + 13)} /></div></div>; };
const placeP = (t: number) => suit<VC | typeof P1>(t, P1, [[F.recopie - 5, P2], [F.lit - 5, P3]]);
const LePapier: React.FC<{ t: number }> = ({ t }) => {
  if (t < DEPLIE || t >= PASSE + 12) return null; const p = doux(t, DEPLIE, DEPLIE + 9), v = placeP(t);
  if (p < 1) { const a = rect({ ...COUR }, JOINTE), b = rect(P1, { x: 0, y: 0, ...PAPIER }), m = (k: "x" | "y" | "l" | "h") => a[k] + (b[k] - a[k]) * p; return <Feuille x={m("x")} y={m("y")} l={m("l")} h={m("h")} r={8 - 2 * p} bord="rgba(30,30,30,.12)"><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${m("l") / PAPIER.l})` }}><Papier n={Math.floor((t - DEPLIE) / 1.9)} vif={[0, 0, 0, 0, 0]} /></div></Feuille>; }
  const n = Math.floor((t - DEPLIE) / 1.9), q = borne((t - PASSE) / 9), lu = (k: number) => t < F.lit ? (RECOPIE[[1, 0, 2, 3, 4][k]] ? borne((t - RECOPIE[[1, 0, 2, 3, 4][k]][1] + 5) / 2) * (1 - borne((t - RECOPIE[[1, 0, 2, 3, 4][k]][1] - RECOPIE[[1, 0, 2, 3, 4][k]][2]) / 3)) : 0) : borne((t - LIT[k] + 3) / 2);
  return <Feuille x={v.x} y={v.y} l={PAPIER.l * v.s + (570 - PAPIER.l * v.s) * q} h={v.h * v.s} r={6} bord="rgba(30,30,30,.12)"><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${v.s})`, opacity: 1 - borne((t - PASSE + 5) / 3.5) }}><Papier n={n} vif={[0, 1, 2, 3, 4].map(lu)} ton={t < F.lit ? "120,132,146" : undefined} /></div></Feuille>;
};

/* ── Omega lit ── */
const kE = 1.9, E0 = { x: 660, y: 112, s: kE }, C0: V = { x: 50, y: 112, s: kE }, RETOUR = F.attend - 8, ext = B("extrait");
const surE = (v: V): V => ({ x: v.x + ext.x * v.s, y: v.y + ext.y * v.s, s: v.s });
const Lecture: React.FC<{ t: number }> = ({ t }) => {
  if (t < F.lit - 5 || t > PASSE + 14) return null; const dx = suit(t, { x: 1330 }, [[F.lit - 5, { x: 0 }], [PASSE - 1, { x: 1330 }]]).x, coche = borne((t - LIT[4] - VOL - 5) / 1.6), sorti = t >= PASSE - 1;
  return <div style={{ transform: `translateX(${dx}px)` }}><Fenetre nom="saisie-1" {...OB}><Blanc b={{ x: 20, y: 10, l: 230, h: 38 }} />{[1, 2, 3, 4, 5, 6].map((k) => <Blanc key={k} b={{ x: 24, y: B("r" + k).y + 4, l: 240, h: 44 }} />)}{coche < 1 && <><Zone nom="saisie-0" z={[640, 10, 142, 36]} o={1 - coche} /></>}
    {sorti ? <Blanc b={{ x: ext.x - 2, y: ext.y - 2, l: ext.l + 3, h: ext.h + 4 }} /> : [1, 2, 3, 4, 5].map((k) => <Blanc key={k} b={B("v" + k)} m={3} o={t < LIT[k - 1] + VOL ? 1 : 0} />)}</Fenetre></div>;
};
const Trait: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number }> = ({ x1, y1, x2, y2, p }) => {
  if (p <= 0) return null; const m = (x1 + x2) / 2, P = Array.from({ length: 61 }, (_, i) => { const k = i / 60, u = 1 - k; return [u ** 3 * x1 + 3 * u * k * m + k ** 3 * x2, (u ** 3 + 3 * u * u * k) * y1 + (3 * u * k * k + k ** 3) * y2]; }), D = [0]; for (let i = 1; i < 61; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const c = p * D[60], i = Math.max(1, D.findIndex((d) => d >= c - 1e-6)), f = (c - D[i - 1]) / (D[i] - D[i - 1]), z = [0, 1].map((a) => P[i - 1][a] + (P[i][a] - P[i - 1][a]) * f);
  return <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0 }}><path d={"M" + [...P.slice(0, i), z].map((q) => q.join(",")).join("L")} fill="none" stroke="#f3a27a" strokeWidth={2} strokeLinecap="round" />{p < 1 && <circle cx={z[0]} cy={z[1]} r={5} fill="#f37433" />}</svg>;
};
/** Un fil part de la facture, à la hauteur de ce qui est lu, et rejoint l'extrait ; la valeur s'y allume. Il ne traverse que du blanc. */
const Fils: React.FC<{ t: number }> = ({ t }) => <>{LIT.map((d, k) => { if (t < d || t > d + VOL + 8) return null; const a = rect(P3, LU[k]), b = rect(OB, B("v" + (k + 1))), o = 1 - borne((t - d - VOL - 1) / 4), l = 1 - borne((t - d - VOL - 2) / 6); return <React.Fragment key={k}><div style={{ opacity: o }}><Trait x1={P3.x + PAPIER.l * P3.s} y1={a.y + a.h / 2} x2={OB.x + ext.x * OB.s} y2={b.y + b.h / 2} p={doux(t, d, d + VOL - 1)} /></div>{t >= d + VOL && <i style={{ position: "absolute", left: b.x - 7, top: b.y - 2, width: b.l + 14, height: b.h + 4, borderRadius: 6, background: "#ffe6d8", mixBlendMode: "multiply", opacity: l }} />}</React.Fragment>; })}</>;

/* ── La comparaison : la commande prend la place de la facture ── */
const LIENS = [0, 2, 4].map((l, k) => ({ l, d: F.compare + 17 + k * 13 })), PAREIL = F.compare + 58, yL = (l: number) => C0.y + (130.6 + 26 * l) * kE;
const Comparaison: React.FC<{ t: number }> = ({ t }) => {
  if (t < PASSE - 1 || t > RETOUR + 16) return null; const e = suit<V>(t, surE(OB), [[PASSE - 1, E0], [RETOUR, surE(OC)]]), dx = suit(t, { x: 0 }, [[RETOUR - 1, { x: -930 }]]).x, q = doux(t, PASSE, PASSE + 10), part = 1 - borne((t - RETOUR + 6) / 4), haut = 527 * q;
  return <><div style={{ transform: `translateX(${dx}px)` }}>{q > 0 && <div style={{ position: "absolute", left: C0.x + -10 * (1 - q), top: C0.y - 16 * (1 - q), width: 570, height: 538 }}>{q >= 1 && <Ombre l={570} h={538} dy={26} flou={56} retrait={26} c="48,44,40" o={0.26} />}<div style={{ position: "absolute", left: 0, top: 0, width: 570, height: q >= 1 ? 538 : haut, overflow: "hidden", borderRadius: 7, background: "#fbfbfc", boxShadow: "0 0 0 1px #a9afb6" }}><div style={{ transformOrigin: "0 0", transform: `scale(${kE})` }}><Commande /></div></div></div>}</div>
    <div style={{ position: "absolute", left: e.x, top: e.y }}><Ombre l={ext.l * e.s} h={ext.h * e.s} dy={26} flou={56} retrait={26} c="48,38,28" o={0.26} /><div style={{ position: "absolute", left: 0, top: 0, width: ext.l, height: ext.h, transformOrigin: "0 0", transform: `scale(${e.s})`, overflow: "hidden", borderRadius: 7, background: "#fff", boxShadow: "0 0 0 .6px rgba(20,18,16,.12)" }}><div style={{ position: "absolute", left: -ext.x, top: -ext.y }}><Vue nom="saisie-1" />{t >= PAREIL && <Vue nom="saisie-2" o={borne((t - PAREIL) / 1.6)} />}</div></div></div>
    {part > 0 && LIENS.map(({ l, d }) => { const g = va(t, d, 9); return g <= 0 ? null : <i key={l} style={{ position: "absolute", left: 640 - 572 * g, width: 1144 * g, top: yL(l) - 21, height: 42, borderRadius: 10, background: "#fde7dc", mixBlendMode: "multiply", opacity: part }} />; })}</>;
};

/* ── L'accord d'Alice ── */
const OUVRE3 = F.attend + 8, PLONGE = F.confirme - 7, C = F.confirme + 15, RESSORT = F.confirme + 25, ETAPES = [C, RESSORT + 13, RESSORT + 20, RESSORT + 27], PLIE = F.dedans - 8, BLOC = B("bloc"), COUPE = 519, CHUTE = B("o4").y - B("r4").y;
/** Le regard : la fenêtre entière, puis de plus près sur l'accord, dans le même cadre, puis entière. */
const camera = (t: number): Regard => suit<Regard>(t, ENTIERE, [[PLONGE, PRES], [RESSORT, ENTIERE]]), dansF = (r: Regard): V => ({ x: r.x, y: r.y - r.c * r.s, s: r.s });
const Accord: React.FC<{ t: number }> = ({ t }) => {
  if (t < RETOUR || t >= PLIE + 1) return null; const n = ETAPES.reduce((a, d, k) => (t >= d ? k + 4 : a), 0), o = (d: number) => borne((t - d) / 1.6), dy = suit(t, { y: 800 }, [[RETOUR - 1, { y: 0 }]]).y, p = doux(t, OUVRE3, OUVRE3 + 10), ouvre = t >= OUVRE3 && p < 1, nom = n ? "saisie-" + (n - (o(ETAPES[n - 4]) < 1 ? 1 : 0)) : t >= OUVRE3 + 10 ? "saisie-3" : "saisie-2", tenu = t < RETOUR + 14, vide = 1 - borne((t - RETOUR - 9) / 3), v = camera(t), pres = v.s > OC.s * 1.02, e = clic(t, C);
  const cadre = { left: v.x, top: v.y, width: v.l * v.s, height: v.h * v.s, borderRadius: 13 };
  return <>{pres && <div style={{ position: "absolute", left: v.x, top: v.y }}><Ombre l={cadre.width} h={cadre.height} dy={40} flou={80} retrait={36} c="48,38,28" o={0.3} /></div>}<div style={{ position: "absolute", inset: 0, clipPath: pres ? `inset(${v.y}px ${1280 - v.x - cadre.width}px ${720 - v.y - cadre.height}px ${v.x}px round 13px)` : undefined }}><div style={{ transform: `translateY(${dy}px)` }}><Fenetre nom={nom} {...dansF(v)} etats={n ? [["saisie-" + n, o(ETAPES[n - 4])]] : []}>
    {tenu && <Blanc b={{ x: ext.x - 2, y: ext.y - 2, l: ext.l + 3, h: ext.h + 4 }} />}{vide > 0 && <Blanc b={{ x: 6, y: 6, l: L - 12, h: H - 16 }} o={vide} />}{t < OUVRE3 + 10 && <Blanc b={{ x: 20, y: B("r3").y + 4, l: 260, h: 44 }} />}
    {ouvre && <><i style={{ position: "absolute", left: 18, top: B("r4").y, width: COUPE - 18, height: 295, background: "#fff" }} /><Zone nom="saisie-3" z={[0, B("o4").y, COUPE, H - B("o4").y]} dy={-CHUTE * (1 - p)} /><Zone nom="saisie-3" z={[0, BLOC.y - 1, COUPE, 1 + BLOC.h - CHUTE * (1 - p)]} o={borne((t - OUVRE3 + 0.5) / 3)} /><Zone nom="saisie-3" z={[COUPE, 58, L - COUPE, H - 60]} o={borne((t - OUVRE3) / 5)} /></>}
    {pres && <div style={{ position: "absolute", left: BLOC.x, top: BLOC.y, width: COUPE - BLOC.x - 1, height: BLOC.h, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: BLOC.l, height: BLOC.h }}><Gros nom="saisie-gros-0" /><Gros nom="saisie-gros-1" o={borne((t - C) / 1.4)} /></div>{e > 0 && <i style={{ position: "absolute", left: 49, top: 134.5, width: 188.8, height: 36, borderRadius: 6, background: `rgba(20,18,16,${0.12 * e})` }} />}</div>}
  </Fenetre></div></div>{pres && <i style={{ position: "absolute", ...cadre, boxShadow: "inset 0 0 0 1px rgba(20,18,16,.12)" }} />}</>;
};
/** Le même bandeau, photographié à huit points par pixel, pour rester net de tout près. */
const Gros: React.FC<{ nom: string; o?: number }> = ({ nom, o = 1 }) => o <= 0 ? null : <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: BLOC.l, height: BLOC.h, opacity: o }} />;
/** La fenêtre se replie dans le guide. */
const Repli: React.FC<{ t: number }> = ({ t }) => { if (t < PLIE + 1 || t > PLIE + 11) return null; const p = doux(t, PLIE + 1, PLIE + 11), a = rect(OC, { x: 0, y: 0, l: L, h: H }), m = (u: number, w: number) => u + (w - u) * p, [gx, gy] = DEPART_LIGNE; return <Feuille x={m(a.x, gx - 17)} y={m(a.y, gy - 17)} l={m(a.l, 34)} h={m(a.h, 34)} r={m(12, 9)}><div style={{ transformOrigin: "0 0", transform: `scale(${m(a.l, 34) / L})`, opacity: 1 - borne((t - PLIE - 7) / 3) }}><Vue nom="saisie-7" /></div></Feuille>; };
const DEPART_LIGNE = sur(LIGNE, 22, LIGNE_Y);

/* ── Le lendemain : le bureau d'Alice, la date qui tourne ── */
const NUIT = F.demain + 14, MATIN = NUIT + 19, DOUBLE = F.demain + 37;
const Bureau: React.FC<{ t: number }> = ({ t }) => {
  if (t < F.demain - 4 || t > F.demain + 58) return null; const min = 17 * 60 + 42 + Math.round((15 * 60 + 13) * doux(t, NUIT, MATIN)), h = Math.floor(min / 60) % 24, jour = min >= 1440 ? "vendredi 13 novembre 2026" : "jeudi 12 novembre 2026", icone = t > F.demain + 5, appui = clic(t, DOUBLE) + clic(t, DOUBLE + 4), nomme = 1 - borne((t - F.demain - 40) / 3);
  return <div style={{ position: "absolute", left: PLEIN.x, top: PLEIN.y, width: L0 * PLEIN.s, height: H0 * PLEIN.s, borderRadius: 7, overflow: "hidden", background: "#e9ecef", boxShadow: "inset 0 0 0 1px #c3c8cd", ...POLICE, lineHeight: "normal" }}>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 46, background: "#dde1e5", borderTop: "1px solid #b9bec4" }}><i style={{ position: "absolute", left: 14, top: 12, width: 22, height: 22, borderRadius: 4, background: "#aeb5bc" }} />{[54, 88, 122].map((x) => <i key={x} style={{ position: "absolute", left: x, top: 12, width: 22, height: 22, borderRadius: 4, background: "#c6cbd0" }} />)}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", color: "#3b4147", fontVariantNumeric: "tabular-nums", opacity: borne((t - F.demain - 7) / 3) * (1 - borne((t - F.demain - 41) / 3)) }}><div style={{ fontSize: 76, letterSpacing: "-.02em", lineHeight: "84px" }}>{String(h).padStart(2, "0")}:{String(min % 60).padStart(2, "0")}</div><div style={{ fontSize: 22, color: "#6a7178", marginTop: 2 }}>{jour}</div></div>
    {icone && <div style={{ position: "absolute", left: L0 * PLEIN.s / 2 - 110, top: 240, width: 220, height: 190, borderRadius: 10, background: `rgba(120,134,148,${0.13 * borne((t - F.demain - 30) / 3) * nomme})` }}>{t < F.demain + 42 && <div style={{ position: "absolute", left: 40, top: -22, transformOrigin: "50% 60%", transform: `scale(${1 - 0.05 * appui})`, width: 140, height: 88 }}><div style={{ position: "absolute", left: 0, top: 40, transformOrigin: "0 0", transform: "scale(.2)" }}><Logiciel haut={2417} choisie={0} /></div></div>}<div style={{ position: "absolute", left: 0, right: 0, top: 124, opacity: nomme, textAlign: "center", fontSize: 19, color: "#2b2f34" }}>Gestion - Achats</div></div>}
  </div>;
};

/* ── Le guide, d'un bout à l'autre ── */
const LeGuide: React.FC<{ t: number }> = ({ t }) => {
  const L1 = placeL(t), quai = (v: V): [number, number] => sur(v, L0, LIGNE_Y);
  if (t < F.cote + 7) return null;
  if (t < DEPLIE + 8) { const [x, y] = quai(L1); return <Guide x={x} y={y} k={va(t, F.cote + 7, 7)} />; }
  if (t < F.lit + 8) return null;
  if (t < PASSE + 2) { const K = LU.map((b) => rect(P3, b)), bas = K[1].y + K[1].h + 15, X = (k: number) => (k ? K[k].x + 13 : P3.x), Y = (k: number) => (k ? bas : K[0].y + K[0].h / 2), n = LIT.reduce((a, d, k) => (t >= d - 6 ? k : a), 0), m = Math.max(0, n - 1), d = LIT[n], uy = n ? doux(t, d - 6, d - 3) : 1, ux = n ? doux(t, n === 1 ? d - 3.5 : d - 6, d - 0.5) : 1;
    return <Guide x={X(m) + (X(n) - X(m)) * ux} y={Y(m) + (Y(n) - Y(m)) * uy} k={0.6 * va(t, F.lit + 8, 6) * (1 - borne((t - LIT[4] - 12) / 4))} />; }
  if (t < RETOUR + 4) { const n = LIENS.reduce((a, { d }, k) => (t >= d - 7 ? k : a), 0), u = n ? doux(t, LIENS[n].d - 7, LIENS[n].d) : 1, a = yL(LIENS[Math.max(0, n - 1)].l), z = yL(LIENS[n].l); return <Guide x={640} y={a + (z - a) * u} k={va(t, F.compare + 9, 6) * (1 - borne((t - RETOUR + 2) / 4))} />; }
  if (t < PLIE + 1) { const d = OUVRE3 + 9, [x, y] = sur(dansF(camera(t)), 0, 250); return x < -40 ? null : <Guide x={x} y={y} k={va(t, d, 7)} arc={t < C ? (t - d) / 26 : undefined} />; }
  if (t < PLIE + 10) return null;
  if (t < F.personne - 6) { const x = avance(t), fin = doux(t, FIN_LIGNE, FIN_LIGNE + 7), [ax, ay] = sur(LIGNE, 8 + x + 14, LIGNE_Y), [qx, qy] = quai(LIGNE), dx = x <= 0 ? DEPART_LIGNE[0] : ax, e = doux(t, PLIE + 10, PLIE + 17); return <Guide x={dx + (qx - dx) * fin} y={ay + 2.5 * e * (1 - fin) + (qy - ay) * fin} k={0.77 - 0.19 * e + (0.23 + 0.19) * fin} />; }
  if (t < F.demain + 7) { const [x, y] = quai(L1); return <Guide x={x} y={y} k={1 - 0.55 * borne((PLEIN.s - L1.s) / 1.1)} />; }
  if (t < F.demain + 42) return <Guide x={712} y={378} k={0.45} />;
  if (t < F.quinze - 8) { const [x, y] = quai(L1); return <Guide x={x} y={y} k={(1 - 0.55 * borne((PLEIN.s - L1.s) / 1.1)) * (1 - doux(t, F.quinze - 17, F.quinze - 12))} />; }
  return null;
};

/* ── Les curseurs ── */
const Curseurs: React.FC<{ t: number }> = ({ t }) => {
  const a = main(t, [[0, 0, 1180, 880], [F.coeur - 3, CLIC1 - 1, ...sur(MENU, ...MENU_ACHATS)], [CLIC1 + 3, CLIC2 - 1, ...sur(MENU, ...CHOIX)], [CLIC2 + 4, CLIC2 + 20, 900, 890]]), [bx, by] = sur(dansF(PRES), 33 + 150, 158 + 156), b = main(t, [[0, 0, 900, 890], [F.confirme - 8, C - 2, bx, by], [C + 7, C + 22, 1000, 890]]), c = main(t, [[0, 0, 980, 890], [F.demain + 20, DOUBLE - 1, 668, 420], [DOUBLE + 9, DOUBLE + 26, 1000, 890]]), d = main(t, [[0, 0, 860, 890], [F.appel + 26, F.appel + 42, 716, 372]]);
  return <>{t > F.coeur - 4 && t < CLIC2 + 21 && <Curseur {...a} k={0.86 - 0.12 * (clic(t, CLIC1) + clic(t, CLIC2))} />}{t > F.confirme - 9 && t < C + 23 && <Curseur {...b} k={1 - 0.14 * clic(t, C)} />}{t > F.demain + 19 && t < DOUBLE + 27 && <Curseur {...c} k={0.8 - 0.12 * (clic(t, DOUBLE) + clic(t, DOUBLE + 4))} />}{t > F.appel + 25 && <Curseur {...d} k={0.86 - 0.13 * clic(t, F.appel + 45)} />}</>;
};

export const Scene: React.FC = () => {
  const t = useI(); if (t < 0) return null;
  return <><Bureau t={t} /><Remplace t={t} dessous={<LeLogiciel t={t} />} />{t < F.lit && <LeGuide t={t} />}<Garde t={t} /><LaBarre t={t} />
    <ACote t={t} /><Lecture t={t} /><Accord t={t} /><Comparaison t={t} />{t < PASSE + 12 && <LePapier t={t} />}{t >= PASSE - 1 && t < PASSE + 12 && <Comparaison t={t} />}<Courrier t={t} /><Fils t={t} />
    <LeGuideSous t={t} /><Repli t={t} /><LeGuideSur t={t} />
    <Dit de={2} a={F.coeur} mots={[["Ce", 0], ["logiciel", 2], ["a", 6, 1], ["quatorze", 8, 1], ["ans.", 11, 1]]} />
    <Dit de={F.coeur + 1} a={F.remplace} mots={[["Alice", 0], ["le", 2], ["connaît", 4], ["par", 8, 1], ["cœur.", 10, 1]]} />
    <Dit de={F.remplace + 1} a={F.gardez - 2} mots={[["Omega", 0], ["peut", 2.4], ["le", 4.4, 1], ["remplacer.", 6, 1]]} />
    <Dit de={F.gardez + 1} a={F.gardez + 30} mots={[["Elle", 0], ["préfère", 1.6], ["le", 3.4], ["garder\u00a0?", 5]]} y={133} />
    <Dit de={F.gardez + 30} a={F.cote - 4} mots={[["C’est", 0, 1], ["possible.", 2.4, 1]]} y={133} />
    <Dit de={F.cote + 1} a={F.arrive} mots={[["Omega", 0], ["s’installe", 2.4], ["à", 7, 1], ["côté.", 9, 1]]} y={100} />
    <Dit de={F.arrive + 1} a={F.recopie} mots={[["Une", 0], ["facture", 2], ["arrive.", 5, 1]]} y={100} />
    <Dit de={F.recopie + 1} a={F.lit} mots={[["D’habitude,", 0], ["Alice", 5], ["la", 8, 1], ["recopie.", 10, 1]]} />
    <Dit de={F.lit + 1} a={F.compare} mots={[["Omega", 0], ["la", 3, 1], ["lit.", 5, 1]]} />
    <Dit de={F.compare + 1} a={F.attend} mots={[["Il", 0], ["la", 1.6], ["compare", 3.2], ["à", 7, 1], ["la", 8.6, 1], ["commande.", 10.2, 1]]} />
    <Dit de={F.attend + 1} a={F.confirme} mots={[["Puis", 0], ["il", 2], ["attend", 4], ["Alice.", 8, 1]]} />
    <Dit de={F.confirme + 1} a={F.dedans} mots={[["Alice", 0], ["confirme.", 3, 1]]} />
    <Dit de={F.dedans + 1} a={F.personne} mots={[["La", 0], ["facture", 1.6], ["est", 4], ["dans", 7, 1], ["son", 8.8, 1], ["logiciel.", 10.6, 1]]} />
    <Dit de={F.personne + 1} a={F.demain} mots={[["Personne", 0], ["ne", 3], ["l’a", 6, 1], ["recopiée.", 8, 1]]} />
    <Dit de={F.demain + 1} a={F.quatorze} mots={[["Demain,", 0], ["Alice", 3], ["ouvrira", 6, 1], ["le", 9, 1], ["même.", 10.6, 1]]} />
    <Dit de={F.quatorze + 1} a={F.quinze - 6} mots={[["Il", 0], ["a", 1.6], ["quatorze", 3.2], ["ans.", 6]]} />
    <Dit de={F.quinze - 4} a={F.logo - 4} mots={[["Il", 0, 1], ["en", 1.6, 1], ["aura", 3.2, 1], ["quinze.", 6, 1]]} t={42} y={282} />
  </>;
};
/** Le guide passe sous la feuille qui s'ouvre ; ailleurs, il est devant. */
const LeGuideSous: React.FC<{ t: number }> = ({ t }) => (t >= RETOUR + 4 && t < PLIE + 1 ? <LeGuide t={t} /> : null);
const LeGuideSur: React.FC<{ t: number }> = ({ t }) => (t < F.lit || (t >= RETOUR + 4 && t < PLIE + 1) ? null : <LeGuide t={t} />);
const Dessus: React.FC = () => <Curseurs t={useI()} />;
/** La scène entière, vue d'un peu plus loin. */
const Loin: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => { const t = useI(), k = 1.5 * LOIN; return t < 0 || t >= a ? null : <div style={{ position: "absolute", left: 960 - 640 * k, top: 540 - 360 * k, width: 1280, height: 720, transformOrigin: "0 0", transform: `scale(${k}) rotate(0.02deg)`, fontFamily: GEIST, color: ENCRE, textRendering: "geometricPrecision" }}>{children}</div>; };

export const Garder: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />
  <Loin a={F.logo}><Scene /></Loin>
  <Horloge i={(t) => (t < F.appel ? t - F.logo + 1396 : 1490 + Math.min(44, t - F.appel))}><Promesse loin={LOIN} lignes={[[["Remplacez", 1416.6], ["votre", 1421.4], ["logiciel,", 1425]], [["ou", 1432], ["gardez-le.", 1435]]]} /><Appel loin={LOIN} /></Horloge>
  <Loin a={F.fin + 1}><Dessus /></Loin>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
