import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Ombre } from "../../kit/ombre";
import { borne, Clair, Curseur, Depart, ENCRE } from "../extrait/base";
import { GEIST } from "../../kit/theme";
import { mele, RETARD, useI } from "../film/pieces";
import { clic, main } from "../travail/base";
import { AN, BARRE, Barre, CHOIX, COL, colonne, Commande, COMMANDE, COURRIEL, Courriel, jourDe, JOINTE, LIGNE_Y, Logiciel, longue, LU, MENU_ACHATS, OmbreL, Papier, PAPIER, POLICE } from "./logiciel";
import { B, COLONNE, COTE, Dit, doux, ENTIERE, F, Guide, H0, HA, L0, LA, LIGNE, MENU, MINI, MX, OA, OB, OC, PLEIN, pose, PRES, Regard, SO, suit, V, va, VC } from "./base";
import { Fenetre, Gros, Vue, Zone } from "./ecrans";
import { CLIC_APPEL, FinV, Y_LOGO } from "./fin";

/** LE FILM « Gardez votre logiciel. », en hauteur : le même logiciel, un an de plus, et une ligne que personne n'a recopiée. Ce qui était à gauche et à droite est ici dessus et dessous. */
export const IMAGES = F.fin;
const L = 452, H = 504.5, DEHORS = -760, DROITE = 800;
/** Un point du logiciel, à l'écran. */
const sur = (v: V, x: number, y: number): [number, number] => [v.x + x * v.s, v.y + y * v.s];
/** Le repère d'Omega se range au bord droit du logiciel, un peu dehors : il ne cache aucun montant. */
const quai = (v: V) => sur(v, L0 + 6.5, LIGNE_Y);
const Blanc: React.FC<{ b: { x: number; y: number; l: number; h: number }; m?: number; o?: number }> = ({ b, m = 0, o = 1 }) => o <= 0 ? null : <i style={{ position: "absolute", left: b.x - m, top: b.y, width: b.l + 2 * m, height: b.h, background: "#fff", opacity: o }} />;
/** Une feuille blanche dont la taille change, pendant un passage. */
const Feuille: React.FC<{ x: number; y: number; l: number; h: number; r?: number; fond?: string; bord?: string; children?: React.ReactNode }> = ({ x, y, l, h, r = 12, fond = "#fff", bord = "rgba(20,18,16,.09)", children }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h }}><Ombre l={l} h={h} dy={24} flou={48} retrait={Math.min(22, l / 4, h / 4)} c="48,40,32" o={0.26} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: fond, boxShadow: `0 0 0 1px ${bord}`, overflow: "hidden" }}>{children}</div></div>;
type R = { x: number; y: number; l: number; h: number };
const rect = (v: V, b: R): R => ({ x: v.x + b.x * v.s, y: v.y + b.y * v.s, l: b.l * v.s, h: b.h * v.s });

/* ── Le logiciel : où il est, ce qui s'y passe ── */
const DESCEND = 32, DEPLIE = F.arrive + 26, CLIC1 = F.coeur + 15, CLIC2 = F.coeur + 29, COURT = F.coeur + 36, ICONE: VC = { x: MX - L0 * 0.13, y: 616, s: 0.26, l: L0, h: H0 };
const placeL = (t: number): VC => suit<VC>(t, PLEIN, [[F.coeur - 5, MENU], [CLIC2, PLEIN], [F.gardez - 6, MINI], [F.cote - 10, COTE], [DEPLIE - 5, { ...COTE, x: DEHORS }], [F.recopie - 5, COTE], [F.lit - 5, { ...COTE, x: DEHORS }], [F.attend, { ...LIGNE, x: DROITE }, 100], [F.dedans - 7, LIGNE], [F.personne - 6, PLEIN], [F.demain - 5, ICONE], [F.demain + 42, PLEIN]]);
const FACTURE = ["2417", "12/11/26", "PAPETERIES DUMAS", "BC-0418", "12/12/26", "1 284,00"];
/** Alice recopie : [case, départ, images]. La première se remplit seule. */
const RECOPIE: [number, number, number][] = [[1, F.recopie + 15, 10], [2, F.recopie + 28, 16], [3, F.recopie + 47, 8], [4, F.recopie + 58, 9], [5, F.recopie + 70, 7]], EFFACE = F.lit - 8;
/** Omega écrit : son guide court le long de la ligne. */
const ECRIT = F.dedans + 18, ECRITURE = 58, FIN_LIGNE = ECRIT + ECRITURE;
const avance = (t: number) => { let x = 0; const d = [5, 8, 15, 10, 10, 10]; let q = ECRIT; for (let k = 0; k < 6; k++) { x += COL[k][1] * doux(t, q, q + d[k]); q += d[k]; } return x; };
const DEFILE = F.quatorze + 9, ARRET = F.quinze + 27, pieces = (u: number) => { const t = 2 * Math.floor(u / 2), p = borne((t - DEFILE) / (ARRET - DEFILE)); return 2 * Math.round((AN * (1 - Math.pow(1 - (p < 0.12 ? (p * p) / 0.24 : p - 0.06) / 0.94, 1.9))) / 2); };
const dateDe = (t: number) => (t < F.demain + 25 ? "12/11/2026" : t < DEFILE ? "13/11/2026" : longue(jourDe(2417 + Math.max(1, pieces(t)))));

const LeLogiciel: React.FC<{ t: number }> = ({ t }) => {
  const p = pli(t), w = etire(t), b = placeB(t), v: VC = p < 1 ? { x: b.x - BARRE.x * b.s, y: b.y - BARRE.y * b.s, s: b.s, l: L0, h: H0 } : placeL(t); if (p < 1 ? p <= 0 && w <= 0 : v.x <= DEHORS + 1 || v.x >= DROITE - 1) return null; if (t > F.demain + 8 && t < F.demain + 42) return null;
  const e: React.ComponentProps<typeof Logiciel> = { date: dateDe(t) };
  if (t < F.coeur + 30) e.choisie = 1 + Math.max(0, Math.min(6, Math.floor((t - DESCEND) / 5)));
  if (t >= CLIC1 + 1 && t < CLIC2 + 2) e.menu = t < CLIC1 + 5 ? 0.5 : t < CLIC1 + 8 ? 1 : 2;
  if (t >= CLIC2 + 2 && t < FIN_LIGNE + 7) {
    let val = ["", "", "", "", "", ""], act: number | undefined = 0, trait = false;
    if (t < F.gardez - 6) act = Math.min(5, Math.max(0, Math.floor((t - COURT) / 3.4)));
    else if (t >= F.recopie && t < F.lit) {
      val = FACTURE.map((s, k) => (k === 0 ? (t >= F.recopie + 11 ? s : "") : s.slice(0, Math.max(0, Math.round((s.length * (t - (RECOPIE[k - 1]?.[1] ?? 1e9))) / (RECOPIE[k - 1]?.[2] ?? 1)))))); act = RECOPIE.reduce((a, [k, d]) => (t >= d - 3 ? k : a), 0); trait = true;
      if (t >= EFFACE) { const q = 1 - borne((t - EFFACE) / 5), n = Math.round(6 * q); val = val.map((s, k) => (k < n ? s : "")); act = undefined; trait = false; }
    } else if (t >= F.dedans - 7) { const x = avance(t); let g = 0; val = FACTURE.map((s, k) => { const n = Math.round(s.length * borne((x - g) / (COL[k][1] * 0.86))); g += COL[k][1]; return k === 5 ? (x > g - 6 ? s : "") : s.slice(0, n); }); act = x > 0 && x < 385 ? COL.reduce((a, c, k) => (x >= colonne(k) - 8 ? k : a), 0) : undefined; }
    else act = undefined;
    e.saisie = { v: val, active: act, trait };
  }
  if (t >= FIN_LIGNE + 7) { e.haut = t < DEFILE ? 2417 : 2417 + pieces(t); e.choisie = 0; e.fiche = t < F.personne ? 0 : Math.floor((t - F.personne - 9) / 6.5); e.note = t > F.personne + 48 && t < F.demain ? "Pièce 2417 enregistrée" : undefined; if (e.fiche > 6) e.fiche = 6; if (t > F.demain + 58 && t < DEFILE) e.choisie = Math.min(3, Math.floor((t - F.demain - 58) / 5)); }
  if (t >= FIN_LIGNE + 7 && t < F.personne) e.fiche = 6 * 0;
  const q = 1 - w, g = BARRE.x * q, d = (L0 - BARRE.x - BARRE.l) * q, h = BARRE.y * (1 - p), coupe = v.l < L0 - 0.5 || v.h < H0 - 0.5;
  return <><div style={{ position: "absolute", left: v.x + g * v.s, top: v.y + h * v.s }}><OmbreL l={(v.l - g - d) * v.s} h={(v.h - h) * v.s} o={p < 1 ? Math.max(w, grossie(v.s)) : 1} /></div><div style={{ ...pose(v), width: L0, height: H0, clipPath: p < 1 ? `inset(${h}px ${d}px 0 ${g}px round 3px)` : coupe ? `inset(0 ${L0 - v.l}px ${H0 - v.h}px 0 round ${7 / v.s}px)` : undefined }}><Logiciel {...e} /></div>{coupe && <i style={{ position: "absolute", left: v.x, top: v.y, width: v.l * v.s, height: v.h * v.s, borderRadius: 7, boxShadow: "inset 0 0 0 1.5px #a9afb6" }} />}</>;
};

/* ── La barre du bas, seule : au début et à la fin ── */
const KB = 624 / BARRE.l, GRANDE: V = { x: MX - (BARRE.l * KB) / 2, y: Y_LOGO - (BARRE.h * KB) / 2, s: KB }, RANGEE: V = { x: PLEIN.x + BARRE.x * PLEIN.s, y: PLEIN.y + BARRE.y * PLEIN.s, s: PLEIN.s };
/** La barre reste en bas : la fenêtre se déplie à partir d'elle, vers le haut, et se replie dans elle un an plus tard. De 0 à 1. */
const pli = (t: number) => (t < 40 ? doux(t, 18, 29) : 1 - doux(t, F.quinze - 16, F.quinze - 8));
/** Sa largeur : la barre s'étire avant de monter, et ne se resserre qu'une fois la fenêtre repliée. */
const etire = (t: number) => (t < 40 ? doux(t, 14, 21) : 1 - doux(t, F.quinze - 10.5, F.quinze - 4));
const grossie = (s: number) => borne((s - PLEIN.s) / (GRANDE.s - PLEIN.s));
const placeB = (t: number): V => (t < 40 ? suit<V>(t, GRANDE, [[8, RANGEE, 1.3]]) : suit<V>(t, RANGEE, [[F.quinze - 10, GRANDE]]));
const LaBarre: React.FC<{ t: number }> = ({ t }) => {
  if (pli(t) > 0 || etire(t) > 0 || t >= F.logo) return null;
  const v = placeB(t), k = grossie(v.s), q = t < 40 ? 0 : borne((t - F.logo + 9) / 9), e = q * q * (3 - 2 * q);
  if (q > 0) { const l = BARRE.l * KB + (340 - BARRE.l * KB) * e, h = BARRE.h * KB + (340 - BARRE.h * KB) * e; return <div style={{ position: "absolute", left: MX - l / 2, top: Y_LOGO - h / 2, width: l, height: h, borderRadius: Math.min(h / 2, 8 + 162 * e), background: mele("#e6e9ec", "#f37433", e * 1.6), overflow: "hidden", ...POLICE }}>{q < 0.4 && <div style={{ position: "absolute", left: (l - BARRE.l * KB) / 2, top: (h - BARRE.h * KB) / 2, width: BARRE.l, height: BARRE.h, transformOrigin: "0 0", transform: `scale(${KB})`, overflow: "hidden", opacity: 1 - q / 0.4 }}><div style={{ position: "absolute", left: -BARRE.x, top: 0 }}><Barre date={dateDe(t)} nu /></div></div>}</div>; }
  return <div style={{ position: "absolute", left: v.x, top: v.y, ...POLICE }}><Ombre l={BARRE.l * v.s} h={BARRE.h * v.s} dy={18} flou={40} retrait={8} c="48,44,40" o={0.26 * k} /><div style={{ position: "absolute", left: 0, top: 0, width: BARRE.l, height: BARRE.h, transformOrigin: "0 0", transform: `scale(${v.s})`, overflow: "hidden", borderRadius: 2.2 * k, boxShadow: `0 0 0 ${0.3 * k}px #a9afb6` }}><div style={{ position: "absolute", left: -BARRE.x, top: 0 }}><Barre date={dateDe(t)} /></div></div></div>;
};

/* ── « Gardez-le. » : un trait orange fait le tour de la miniature ── */
const Garde: React.FC<{ t: number }> = ({ t }) => { const p = doux(t, F.gardez + 28, F.gardez + 44), o = 1 - borne((t - F.cote + 14) / 4), l = L0 * MINI.s + 20, h = H0 * MINI.s + 20; return p <= 0 || o <= 0 ? null : <svg width={l} height={h} style={{ position: "absolute", left: MINI.x - 10, top: MINI.y - 10, overflow: "visible", opacity: o }}><rect width={l} height={h} rx={12} fill="none" stroke="#f37433" strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} /></svg>; };

/* ── Omega peut le remplacer : à la même place, le logiciel devient Omega. Et si Alice préfère garder le sien, il revient. ── */
const ONGLETS = [1, 2, 3, 4, 5, 6].map((k) => { const b = B("onglet" + k); return { c: b.x + b.l / 2, l: b.l, y: b.y + b.h / 2 }; }), VISITE = F.remplace + 16, PAS = 4.6;
const Remplace: React.FC<{ t: number; dessous: React.ReactNode }> = ({ t, dessous }) => {
  const p = doux(t, F.remplace - 5, F.remplace + 12) - doux(t, F.gardez - 6, F.gardez + 8); if (t < F.remplace - 5 || t > F.gardez + 8 || p <= 0) return <>{dessous}</>;
  const v = placeL(t), h = H0 * v.s, w: V = { s: (L0 * v.s) / 416, y: v.y, x: v.x }, X = v.x - 40 + (L0 * v.s + 80) * p, k = Math.max(0, Math.min(5, (t - VISITE) / PAS)), n = Math.floor(k), q = doux(k - n, 0.25, 1), O1 = ONGLETS[n], O2 = ONGLETS[Math.min(5, n + 1)], ox = O1.c + (O2.c - O1.c) * q, ol = O1.l + (O2.l - O1.l) * q + 14, g = va(t, VISITE - 7, 7) * (1 - doux(t, F.gardez - 13, F.gardez - 8)), trait = borne(p * 12) * borne((1 - p) * 12), feu = borne((t - VISITE + 2) / 3) * (1 - borne((t - F.gardez + 14) / 4));
  return <><div style={{ position: "absolute", inset: 0, clipPath: `inset(-200px -300px -200px ${X}px)` }}>{p < 1 && dessous}</div><div style={{ position: "absolute", inset: 0, clipPath: `inset(-200px ${LA - X}px -200px -300px)` }}><Fenetre nom="groupe" {...w}>{feu > 0 && <i style={{ position: "absolute", left: ox - ol / 2, top: O1.y - 13, width: ol, height: 26, borderRadius: 6, background: "#fde0d0", mixBlendMode: "multiply", opacity: feu }} />}</Fenetre></div>
    {trait > 0 && <i style={{ position: "absolute", left: X - 2, top: v.y - 9, width: 4, height: h + 18, borderRadius: 2, background: "#f37433", opacity: trait }} />}
    <Guide x={w.x + ox * w.s} y={w.y - 1} k={0.72 * g} /></>;
};

/* ── Omega à côté du logiciel : l'onglet s'ouvre en fenêtre, puis le courriel ── */
const OUVRE = F.cote + 15, TOMBE = F.arrive - 5, CHARGE = F.arrive + 8, COUR: V = { x: MX - (COURRIEL.l * 1.7) / 2, y: 726, s: 1.7 };
const ACote: React.FC<{ t: number }> = ({ t }) => {
  if (t < OUVRE || t > DEPLIE + 16) return null; const [gx, gy] = quai(COTE), f = rect(OA, { x: 0, y: 0, ...COLONNE }), p = va(t, OUVRE, 10), dx = suit(t, { x: 0 }, [[DEPLIE - 2, { x: 760 }]]).x, m = (a: number, b: number) => a + (b - a) * p, l = m(16, f.l);
  return <Feuille x={m(gx, f.x) + dx} y={m(gy - 12, f.y)} l={l} h={m(24, f.h)} r={m(8, 11)}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${l / COLONNE.l})`, opacity: borne((t - OUVRE - 1) / 3) }}><Vue nom="attente" style={{ clipPath: "inset(1px)" }} />{t > TOMBE - 4 && [1, 2, 3, 4].map((k) => <Blanc key={k} b={{ x: 22, y: B("r" + k).y + 4, l: 260, h: 44 }} o={borne((t - TOMBE + 4) / 3)} />)}</div></Feuille>;
};
/** Les places de la feuille de papier : dépliée, sous la ligne (repliée sur son en-tête, tout ce qu'Alice recopie), sous les yeux d'Omega. */
const P1 = { x: 48, y: 286, s: 1.3, h: PAPIER.h }, P2 = { x: 48, y: 612, s: 1.3, h: 300 }, P3 = { x: 48, y: 286, s: 1.3, h: 192 };
const PASSE = F.compare - 6, LIT = [0, 1, 2, 3, 4].map((k) => F.lit + 19 + k * 9), VOL = 8;
const Courrier: React.FC<{ t: number }> = ({ t }) => { if (t < TOMBE || t > DEPLIE + 14) return null; const e = va(t, TOMBE, 11), dx = suit(t, { x: 0 }, [[DEPLIE - 2, { x: 760 }]]).x; return <div style={{ position: "absolute", left: COUR.x + dx, top: COUR.y, transform: `translateX(${(1 - e) * 760}px)`, opacity: borne((t - TOMBE) / 2) }}><Ombre l={COURRIEL.l * COUR.s} h={COURRIEL.h * COUR.s} dy={16} flou={34} retrait={12} c="58,46,34" o={0.3} /><div style={{ position: "absolute", left: 0, top: 0, width: COURRIEL.l, height: COURRIEL.h, transformOrigin: "0 0", transform: `scale(${COUR.s})`, borderRadius: 12, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.09), 0 2px 5px rgba(40,34,28,.06)", overflow: "hidden" }}><Courriel charge={doux(t, CHARGE, CHARGE + 13)} /></div></div>; };
const placeP = (t: number) => suit<VC | typeof P1>(t, P1, [[F.recopie - 5, P2], [F.lit - 5, P3]]);
const LePapier: React.FC<{ t: number }> = ({ t }) => {
  if (t < DEPLIE || t >= PASSE + 12) return null; const p = doux(t, DEPLIE, DEPLIE + 9), v = placeP(t);
  if (p < 1) { const a = rect({ ...COUR }, JOINTE), b = rect(P1, { x: 0, y: 0, ...PAPIER }), m = (k: "x" | "y" | "l" | "h") => a[k] + (b[k] - a[k]) * p; return <Feuille x={m("x")} y={m("y")} l={m("l")} h={m("h")} r={8 - 2 * p} bord="rgba(30,30,30,.12)"><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${m("l") / PAPIER.l})` }}><Papier n={Math.floor((t - DEPLIE) / 1.9)} vif={[0, 0, 0, 0, 0]} /></div></Feuille>; }
  const n = Math.floor((t - DEPLIE) / 1.9), q = borne((t - PASSE) / 9), lu = (k: number) => t < F.lit ? (RECOPIE[[1, 0, 2, 3, 4][k]] ? borne((t - RECOPIE[[1, 0, 2, 3, 4][k]][1] + 5) / 2) * (1 - borne((t - RECOPIE[[1, 0, 2, 3, 4][k]][1] - RECOPIE[[1, 0, 2, 3, 4][k]][2]) / 3)) : 0) : borne((t - LIT[k] + 3) / 2);
  return <Feuille x={v.x} y={v.y} l={PAPIER.l * v.s} h={v.h * v.s + (COMMANDE.h * kE - v.h * v.s) * q} r={6} bord="rgba(30,30,30,.12)"><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${v.s})`, width: PAPIER.l, height: v.h, overflow: "hidden" }}><Papier n={n} vif={[0, 1, 2, 3, 4].map(lu)} ton={t < F.lit ? "120,132,146" : undefined} /></div></Feuille>;
};

/* ── Omega lit ── */
const kE = 1.5, C0: V = { x: 48, y: 286, s: kE }, ext = B("extrait"), E0 = { x: 48, y: 286 + COMMANDE.h * kE + 28, s: 624 / ext.l }, RETOUR = F.attend - 8;
const surE = (v: V): V => ({ x: v.x + ext.x * v.s, y: v.y + ext.y * v.s, s: v.s });
const Lecture: React.FC<{ t: number }> = ({ t }) => {
  if (t < F.lit - 5 || t > PASSE + 14) return null; const dx = suit(t, { x: 760 }, [[F.lit - 5, { x: 0 }], [PASSE - 1, { x: 760 }]]).x, coche = borne((t - LIT[4] - VOL - 5) / 1.6), nomme = borne((t - LIT[0] - VOL) / 1.6), sorti = t >= PASSE - 1;
  return <div style={{ transform: `translateX(${dx}px)` }}><Fenetre nom="lu" {...OB}>{coche < 1 && <Zone nom="attente" z={[256, 10, 176, 36]} o={1 - coche} />}{nomme < 1 && <Zone nom="attente" z={[52, 10, 200, 36]} o={1 - nomme} />}
    {sorti ? <Blanc b={{ x: ext.x - 2, y: ext.y - 2, l: ext.l + 4, h: ext.h + 4 }} /> : [1, 2, 3, 4, 5].map((k) => <Blanc key={k} b={B("v" + k)} m={3} o={t < LIT[k - 1] + VOL ? 1 : 0} />)}</Fenetre></div>;
};
const Trait: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number }> = ({ x1, y1, x2, y2, p }) => {
  if (p <= 0) return null; const m = Math.max(x1, x2) + 34, P = Array.from({ length: 61 }, (_, i) => { const k = i / 60, u = 1 - k; return [u ** 3 * x1 + 3 * u * k * m + k ** 3 * x2, (u ** 3 + 3 * u * u * k) * y1 + (3 * u * k * k + k ** 3) * y2]; }), D = [0]; for (let i = 1; i < 61; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const c = p * D[60], i = Math.max(1, D.findIndex((d) => d >= c - 1e-6)), f = (c - D[i - 1]) / (D[i] - D[i - 1]), z = [0, 1].map((a) => P[i - 1][a] + (P[i][a] - P[i - 1][a]) * f);
  return <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={"M" + [...P.slice(0, i), z].map((q) => q.join(",")).join("L")} fill="none" stroke="#f3a27a" strokeWidth={2} strokeLinecap="round" />{p < 1 && <circle cx={z[0]} cy={z[1]} r={5} fill="#f37433" />}</svg>;
};
/** Un fil part du bord de la facture, à la hauteur de ce qui est lu, fait le tour par la marge et rejoint l'extrait ; la valeur s'y allume. Il ne traverse que du blanc. */
const Fils: React.FC<{ t: number }> = ({ t }) => <>{LIT.map((d, k) => { if (t < d || t > d + VOL + 8) return null; const a = rect(P3, LU[k]), b = rect(OB, B("v" + (k + 1))), o = 1 - borne((t - d - VOL - 1) / 4), l = 1 - borne((t - d - VOL - 2) / 6); return <React.Fragment key={k}><div style={{ opacity: o }}><Trait x1={P3.x + PAPIER.l * P3.s} y1={a.y + a.h / 2} x2={OB.x + L * OB.s} y2={b.y + b.h / 2} p={doux(t, d, d + VOL - 1)} /></div>{t >= d + VOL && <i style={{ position: "absolute", left: b.x - 7, top: b.y - 2, width: b.l + 14, height: b.h + 4, borderRadius: 6, background: "#ffe6d8", mixBlendMode: "multiply", opacity: l }} />}</React.Fragment>; })}</>;

/* ── La comparaison : la commande prend la place de la facture ── */
const LIENS = [0, 2, 4].map((l, k) => ({ l, d: F.compare + 17 + k * 13 })), PAREIL = F.compare + 58, yC = (l: number) => C0.y + (82 + 26 * l) * kE, yE = (l: number) => E0.y + (B("v" + (l + 1)).y + 9 - ext.y) * E0.s, XG = 28;
/** Entre les deux feuilles, à gauche : un crochet relie la ligne de la commande à la même ligne de l'extrait. Il part du guide et pousse des deux côtés. */
const lien = (t: number) => { const n = LIENS.reduce((a, { d }, k) => (t >= d - 7 ? k : a), 0), u = n ? doux(t, LIENS[n].d - 7, LIENS[n].d) : 1, a = LIENS[Math.max(0, n - 1)].l, z = LIENS[n].l, m = (f: (l: number) => number) => f(a) + (f(z) - f(a)) * u; return { haut: m(yC), bas: m(yE) }; };
const Crochet: React.FC<{ t: number; o: number }> = ({ t, o }) => { const { haut, bas } = lien(t), m = (haut + bas) / 2, p = doux(t, LIENS[0].d - 6, LIENS[0].d + 2), r = 12, bras = (y: number) => { const s = Math.sign(m - y); return `M${XG},${m}V${y + r * s}Q${XG},${y} ${XG + r},${y}H58`; }; return p <= 0 || o <= 0 ? null : <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>{[haut, bas].map((y, k) => <path key={k} d={bras(y)} fill="none" stroke="#f3a27a" strokeWidth={2.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1.2`} />)}</svg>; };
const Comparaison: React.FC<{ t: number }> = ({ t }) => {
  if (t < PASSE - 1 || t > RETOUR + 16) return null; const e = suit<V>(t, surE(OB), [[PASSE - 1, E0]]), dx = suit(t, { x: 0 }, [[RETOUR - 1, { x: -760 }]]).x, q = doux(t, PASSE, PASSE + 10), part = 1 - borne((t - RETOUR + 6) / 4), l = COMMANDE.l * kE, h = COMMANDE.h * kE;
  return <><div style={{ transform: `translateX(${dx}px)` }}>{q > 0 && <div style={{ position: "absolute", left: C0.x, top: C0.y, width: l, height: h }}>{q >= 1 && <Ombre l={l} h={h} dy={24} flou={48} retrait={22} c="48,44,40" o={0.26} />}<div style={{ position: "absolute", left: 0, top: 0, width: l, height: q >= 1 ? h : h * q, overflow: "hidden", borderRadius: 7, background: "#fbfbfc", boxShadow: "0 0 0 1px #a9afb6" }}><div style={{ transformOrigin: "0 0", transform: `scale(${kE})` }}><Commande /></div></div></div>}</div>
    {t < RETOUR && <div style={{ position: "absolute", left: e.x, top: e.y }}><Ombre l={ext.l * e.s} h={ext.h * e.s} dy={24} flou={48} retrait={22} c="48,38,28" o={0.26} /><LExtrait t={t} s={e.s} /></div>}
    {part > 0 && <><Crochet t={t} o={part} />{LIENS.map(({ l: n, d }) => { const g = va(t, d, 9); return g <= 0 ? null : [yC(n), yE(n)].map((y, k) => <i key={n + "-" + k} style={{ position: "absolute", left: 58, width: 604 * g, top: y - 17, height: 34, borderRadius: 8, background: "#fde7dc", mixBlendMode: "multiply", opacity: part }} />); })}</>}</>;
};
/** L'extrait de la facture, seul, sorti de sa fenêtre. */
const LExtrait: React.FC<{ t: number; s: number }> = ({ t, s }) => <div style={{ position: "absolute", left: 0, top: 0, width: ext.l, height: ext.h, transformOrigin: "0 0", transform: `scale(${s})`, overflow: "hidden", borderRadius: 7, background: "#fff" }}><div style={{ position: "absolute", left: -ext.x, top: -ext.y }}><Vue nom="lu" />{t >= PAREIL && <Vue nom="pareil" o={borne((t - PAREIL) / 1.6)} />}</div></div>;

/* ── L'accord d'Alice ── */
const OUVRE3 = F.attend + 8, PLONGE = F.confirme - 7, C = F.confirme + 15, RESSORT = F.confirme + 25, ETAPES = [C, RESSORT + 13, RESSORT + 20, RESSORT + 27], PLIE = F.dedans - 8, BLOC = B("bloc"), COUPE = PRES.l, HF = B("etapes-2").h, CHUTE = B("o4").y - B("r4").y;
/** Le regard : la fenêtre entière, puis de plus près sur l'accord, dans le même cadre, puis entière. */
const camera = (t: number): Regard => suit<Regard>(t, ENTIERE, [[PLONGE, PRES], [RESSORT, ENTIERE]]), dansF = (r: Regard): V => ({ x: r.x, y: r.y - r.c * r.s, s: r.s });
const Accord: React.FC<{ t: number }> = ({ t }) => {
  if (t < RETOUR || t >= PLIE + 1) return null; const n = ETAPES.reduce((a, d, k) => (t >= d ? k + 3 : a), 0), o = (d: number) => borne((t - d) / 1.6), p = doux(t, OUVRE3, OUVRE3 + 10), v = camera(t), pres = v.s > OC.s * 1.01, e = clic(t, C), vide = borne((t - RETOUR - 2) / 3);
  /* l'extrait s'agrandit : il devient la fenêtre entière, fermée */
  if (t < OUVRE3) { const a = { x: E0.x, y: E0.y, l: ext.l * E0.s, h: ext.h * E0.s }, g = suit(t, a, [[RETOUR, { x: OC.x, y: OC.y, l: L * SO, h: HF * SO }]]); return <><Feuille {...g} r={12}>{t < RETOUR + 5 && <div style={{ opacity: 1 - borne((t - RETOUR - 0.5) / 3) }}><LExtrait t={t} s={E0.s} /></div>}{vide > 0 && <div style={{ position: "absolute", left: 0, top: OC.y - g.y, transformOrigin: "0 0", transform: `scale(${SO})` }}><Vue nom="etapes-2" o={vide} /></div>}</Feuille></>; }
  /* puis la troisième étape s'ouvre */
  if (p < 1) return <Fenetre nom="etapes-2" {...OC} h={HF + (H - HF) * p}><i style={{ position: "absolute", left: 1, top: B("r3").y, width: L - 2, height: HF + (H - HF) * p - B("r3").y - 1, background: "#fff", borderRadius: "0 0 11px 11px" }} /><Zone nom="etapes-2o" z={[0, B("o4").y, L, H - B("o4").y]} dy={-CHUTE * (1 - p)} /><Zone nom="etapes-2o" z={[0, BLOC.y - 1, L, 1 + BLOC.h - CHUTE * (1 - p)]} o={borne((t - OUVRE3 + 0.5) / 3)} /></Fenetre>;
  const cadre = { left: v.x, top: v.y, width: v.l * v.s, height: v.h * v.s, borderRadius: 13 }, nom = n ? (o(ETAPES[n - 3]) >= 1 ? "etapes-" + n : n > 3 ? "etapes-" + (n - 1) : "etapes-2o") : "etapes-2o";
  return <>{pres && <div style={{ position: "absolute", left: v.x, top: v.y }}><Ombre l={cadre.width} h={cadre.height} dy={33} flou={66} retrait={30} c="48,38,28" o={0.28} /></div>}<div style={{ position: "absolute", inset: 0, clipPath: pres ? `inset(${v.y}px ${LA - v.x - cadre.width}px ${HA - v.y - cadre.height}px ${v.x}px round 13px)` : undefined }}><Fenetre nom={nom} {...dansF(v)} etats={n ? [["etapes-" + n, o(ETAPES[n - 3])]] : []}>
    {pres && <div style={{ position: "absolute", left: BLOC.x, top: BLOC.y, width: BLOC.l, height: BLOC.h, overflow: "hidden" }}><Gros nom="gros-0" /><Gros nom="gros-1" o={borne((t - C) / 1.4)} />{e > 0 && <i style={{ position: "absolute", left: 49, top: 134.5, width: 188.8, height: 36, borderRadius: 6, background: `rgba(20,18,16,${0.12 * e})` }} />}</div>}
  </Fenetre></div>{pres && <i style={{ position: "absolute", ...cadre, boxShadow: "inset 0 0 0 1px rgba(20,18,16,.12)" }} />}</>;
};
/** La fenêtre se replie dans le guide. */
const Repli: React.FC<{ t: number }> = ({ t }) => { if (t < PLIE + 1 || t > PLIE + 11) return null; const p = doux(t, PLIE + 1, PLIE + 11), a = rect(OC, { x: 0, y: 0, l: L, h: H }), m = (u: number, w: number) => u + (w - u) * p, [gx, gy] = DEPART_LIGNE; return <Feuille x={m(a.x, gx - 17)} y={m(a.y, gy - 17)} l={m(a.l, 34)} h={m(a.h, 34)} r={m(12, 9)}><div style={{ transformOrigin: "0 0", transform: `scale(${m(a.l, 34) / L})`, opacity: 1 - borne((t - PLIE - 7) / 3) }}><Vue nom="etapes-6" /></div></Feuille>; };
const DEPART_LIGNE = sur(LIGNE, 22, LIGNE_Y);

/* ── Le lendemain : le bureau d'Alice, la date qui tourne ── */
const NUIT = F.demain + 14, MATIN = NUIT + 19, DOUBLE = F.demain + 37;
const Bureau: React.FC<{ t: number }> = ({ t }) => {
  if (t < F.demain - 4 || t > F.demain + 58) return null; const min = 17 * 60 + 42 + Math.round((15 * 60 + 13) * doux(t, NUIT, MATIN)), h = Math.floor(min / 60) % 24, jour = min >= 1440 ? "vendredi 13 novembre 2026" : "jeudi 12 novembre 2026", icone = t > F.demain + 5, appui = clic(t, DOUBLE) + clic(t, DOUBLE + 4), nomme = 1 - borne((t - F.demain - 40) / 3);
  return <div style={{ position: "absolute", left: PLEIN.x, top: PLEIN.y, width: L0 * PLEIN.s, height: H0 * PLEIN.s, borderRadius: 7, overflow: "hidden", background: "#e9ecef", boxShadow: "inset 0 0 0 1px #c3c8cd", ...POLICE, lineHeight: "normal" }}>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 52, background: "#dde1e5", borderTop: "1px solid #cfd4d9" }}><i style={{ position: "absolute", left: 14, top: 14, width: 24, height: 24, borderRadius: 4, background: "#aeb5bc" }} />{[54, 88, 122].map((x) => <i key={x} style={{ position: "absolute", left: x, top: 14, width: 24, height: 24, borderRadius: 4, background: "#c6cbd0" }} />)}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 92, textAlign: "center", color: "#3b4147", fontVariantNumeric: "tabular-nums", opacity: borne((t - F.demain - 7) / 3) * (1 - borne((t - F.demain - 41) / 3)) }}><div style={{ fontSize: 120, letterSpacing: "-.02em", lineHeight: "128px" }}>{String(h).padStart(2, "0")}:{String(min % 60).padStart(2, "0")}</div><div style={{ fontSize: 28, color: "#6a7178", lineHeight: "36px", marginTop: 4 }}>{jour}</div></div>
    {icone && <div style={{ position: "absolute", left: MX - PLEIN.x - 120, top: ICONE.y - PLEIN.y - 20, width: 240, height: 200, borderRadius: 10, background: `rgba(120,134,148,${0.13 * borne((t - F.demain - 30) / 3) * nomme})` }}>{t < F.demain + 42 && <div style={{ position: "absolute", left: 120 - (L0 * ICONE.s) / 2, top: 20, transformOrigin: "50% 50%", transform: `scale(${1 - 0.05 * appui})`, width: L0 * ICONE.s, height: H0 * ICONE.s, borderRadius: 2, boxShadow: "0 0 0 1px #a9afb6, 0 5px 12px rgba(48,44,40,.13)" }}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${ICONE.s})` }}><Logiciel haut={2417} choisie={0} /></div></div>}<div style={{ position: "absolute", left: 0, right: 0, top: 153, opacity: nomme, textAlign: "center", fontSize: 22, color: "#2b2f34" }}>Gestion - Achats</div></div>}
  </div>;
};

/* ── Le guide, d'un bout à l'autre ── */
const LeGuide: React.FC<{ t: number }> = ({ t }) => {
  const L1 = placeL(t);
  if (t < F.cote + 7) return null;
  if (t < DEPLIE + 8) { const [x, y] = quai(L1); return <Guide x={x} y={y} k={va(t, F.cote + 7, 7)} />; }
  if (t < F.lit + 8) return null;
  if (t < PASSE + 2) { const Y = LU.map((b) => { const r = rect(P3, b); return r.y + r.h / 2; }), n = LIT.reduce((a, d, k) => (t >= d - 6 ? k : a), 0), u = n ? doux(t, LIT[n] - 6, LIT[n] - 1) : 1, a = Y[Math.max(0, n - 1)];
    return <Guide x={P3.x} y={a + (Y[n] - a) * u} k={0.72 * va(t, F.lit + 8, 6) * (1 - borne((t - LIT[4] - 12) / 4))} />; }
  if (t < RETOUR + 4) { const { haut, bas } = lien(t); return <Guide x={XG} y={(haut + bas) / 2} k={0.8 * va(t, F.compare + 9, 6) * (1 - borne((t - RETOUR + 2) / 4))} />; }
  if (t < PLIE + 1) { const d = OUVRE3 + 9, [x, y] = sur(dansF(camera(t)), 0, 250); return x < -40 ? null : <Guide x={x} y={y} k={va(t, d, 7)} arc={t < C ? (t - d) / 26 : undefined} />; }
  if (t < PLIE + 10) return null;
  if (t < F.personne - 6) { const x = avance(t), fin = doux(t, FIN_LIGNE, FIN_LIGNE + 7), [ax, ay] = sur(LIGNE, 8 + x + 14, LIGNE_Y), [qx, qy] = quai(LIGNE), dx = x <= 0 ? DEPART_LIGNE[0] : ax, e = doux(t, PLIE + 10, PLIE + 17); return <Guide x={dx + (qx - dx) * fin} y={ay + 2.5 * e * (1 - fin) + (qy - ay) * fin} k={0.77 - 0.19 * e + (0.23 + 0.19) * fin} />; }
  if (t < F.demain + 7) { const [x, y] = quai(L1); return <Guide x={x} y={y} k={1 - 0.55 * borne((PLEIN.s - L1.s) / 1.1)} />; }
  if (t < F.demain + 42) { const [x, y] = quai(ICONE); return <Guide x={x} y={y} k={0.45} />; };
  if (t < F.quinze - 8) { const [x, y] = quai(L1); return <Guide x={x} y={y} k={(1 - 0.55 * borne((PLEIN.s - L1.s) / 1.1)) * (1 - doux(t, F.quinze - 17, F.quinze - 12))} />; }
  return null;
};

/* ── Les curseurs ── */
const Curseurs: React.FC<{ t: number }> = ({ t }) => {
  const a = main(t, [[0, 0, 640, 1340], [F.coeur - 3, CLIC1 - 1, ...sur(MENU, ...MENU_ACHATS)], [CLIC1 + 3, CLIC2 - 1, ...sur(MENU, ...CHOIX)], [CLIC2 + 4, CLIC2 + 20, 600, 1340]]), [bx, by] = sur(dansF(PRES), 262, 314), b = main(t, [[0, 0, 620, 1340], [F.confirme - 8, C - 2, bx, by], [C + 7, C + 22, 640, 1340]]), c = main(t, [[0, 0, 600, 1340], [F.demain + 20, DOUBLE - 1, 382, 676], [DOUBLE + 9, DOUBLE + 26, 620, 1340]]), d = main(t, [[0, 0, 640, 1340], [F.appel + 26, F.appel + 42, ...CLIC_APPEL]]);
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
    <Dit de={F.gardez + 1} a={F.gardez + 30} mots={[["Elle", 0], ["préfère", 1.6], ["le", 3.4], ["garder\u00a0?", 5]]} />
    <Dit de={F.gardez + 30} a={F.cote - 4} mots={[["C’est", 0, 1], ["possible.", 2.4, 1]]} />
    <Dit de={F.cote + 1} a={F.arrive} mots={[["Omega", 0], ["s’installe", 2.4], ["à", 7, 1], ["côté.", 9, 1]]} />
    <Dit de={F.arrive + 1} a={F.recopie} mots={[["Une", 0], ["facture", 2], ["arrive.", 5, 1]]} />
    <Dit de={F.recopie + 1} a={F.lit} mots={[["D’habitude,", 0], ["Alice", 5], ["la", 8, 1], ["recopie.", 10, 1]]} />
    <Dit de={F.lit + 1} a={F.compare} mots={[["Omega", 0], ["la", 3, 1], ["lit.", 5, 1]]} />
    <Dit de={F.compare + 1} a={F.attend} mots={[["Il", 0], ["la", 1.6], ["compare", 3.2], ["à", 7, 1], ["la", 8.6, 1], ["commande.", 10.2, 1]]} />
    <Dit de={F.attend + 1} a={F.confirme} mots={[["Puis", 0], ["il", 2], ["attend", 4], ["Alice.", 8, 1]]} />
    <Dit de={F.confirme + 1} a={F.dedans} mots={[["Alice", 0], ["confirme.", 3, 1]]} />
    <Dit de={F.dedans + 1} a={F.personne} mots={[["La", 0], ["facture", 1.6], ["est", 4], ["dans", 7, 1], ["son", 8.8, 1], ["logiciel.", 10.6, 1]]} />
    <Dit de={F.personne + 1} a={F.demain} mots={[["Personne", 0], ["ne", 3], ["l’a", 6, 1], ["recopiée.", 8, 1]]} />
    <Dit de={F.demain + 1} a={F.quatorze} mots={[["Demain,", 0], ["Alice", 3], ["ouvrira", 6, 1], ["le", 9, 1], ["même.", 10.6, 1]]} />
    <Dit de={F.quatorze + 1} a={F.quinze - 6} mots={[["Il", 0], ["a", 1.6], ["quatorze", 3.2], ["ans.", 6]]} />
    <Dit de={F.quinze - 4} a={F.logo - 4} mots={[["Il", 0, 1], ["en", 1.6, 1], ["aura", 3.2, 1], ["quinze.", 6, 1]]} t={58} y={Y_LOGO - 104} />
  </>;
};
/** Le guide passe sous la feuille qui s'ouvre ; ailleurs, il est devant. */
const LeGuideSous: React.FC<{ t: number }> = ({ t }) => (t >= RETOUR + 4 && t < PLIE + 1 ? <LeGuide t={t} /> : null);
const LeGuideSur: React.FC<{ t: number }> = ({ t }) => (t < F.lit || (t >= RETOUR + 4 && t < PLIE + 1) ? null : <LeGuide t={t} />);
const Dessus: React.FC = () => <Curseurs t={useI()} />;
/** La scène : 720 × 1280, agrandie une fois et demie. */
const Toile: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => { const t = useI(); return t < 0 || t >= a ? null : <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, transformOrigin: "0 0", transform: "scale(1.5) rotate(0.02deg)", fontFamily: GEIST, color: ENCRE, textRendering: "geometricPrecision" }}>{children}</div>; };

export const GarderV: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />
  <Toile a={F.logo}><Scene /></Toile>
  <Toile a={F.fin + 1}><FinV /></Toile>
  <Toile a={F.fin + 1}><Dessus /></Toile>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
