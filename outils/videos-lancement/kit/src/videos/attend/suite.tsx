import React from "react";
import { CalendarCheck, FileSignature, Hammer, Mail, MailCheck, Package, PackageCheck, Truck } from "lucide-react";
import { BOITES, Morceau, Vue } from "../../kit/omega";
import { arrive, borne, Curseur, O, T } from "../extrait/base";
import { useI } from "../film/pieces";
import { glisse, main, Vue as Camera, voyage } from "../travail/base";
import { Cle5, F, FILET, leve, NOIR, PECHE } from "./base";
import { Pose, VUE } from "./debut";
import { Feuille } from "./papiers";

/* ── 11 : la ligne « Préparer l'écriture » s'ouvre : le même panneau, avec l'écriture à valider ── */
const E = BOITES["attend-ecriture-1"], SE = 2.2, CARTE = { x: 123, y: 136, l: E.l * SE, h: E.h * SE }, OUVRE = F.compta - 2;
export const RANGS = [605, 613, 621, 633];
const eb = (k: number) => BOITES["attend-e" + k], Y4 = VUE.y + 342 * VUE.s, RG4 = { x: VUE.x + 17 * VUE.s, y: Y4, l: 807 * VUE.s, h: 51 * VUE.s };
/** La carte où tout se passe ensuite : la ligne s'agrandit, puis la carte garde sa place et change de contenu, jusqu'à ce qu'on s'approche du journal. */
export const Carte: React.FC = () => {
  const t = useI(); if (t < OUVRE || t >= F.logo) return null;
  const p = glisse(t, OUVRE), m = (a: number, b: number) => a + (b - a) * p, a = glisse(t, APPROCHE), v = voyage(a, LISTE, LIGNE), k = v.s / LISTE.s, x = m(RG4.x, CARTE.x), y = m(RG4.y, CARTE.y);
  return <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${v.x + (x - LISTE.x) * k}px,${v.y + (y - LISTE.y) * k}px) scale(${k})`, opacity: borne((t - OUVRE + 1) / 2) * (1 - borne((a - 0.05) / 0.5)) }}><Feuille l={m(RG4.l, CARTE.l)} h={m(RG4.h, CARTE.h)} r={14} /></div>;
};
export const Compta: React.FC = () => {
  const t = useI(), Z = F.seuil; if (t < OUVRE || t >= Z + 6) return null;
  const p = glisse(t, OUVRE), m = (a: number, b: number) => a + (b - a) * p, x = m(RG4.x, CARTE.x), y = m(RG4.y, CARTE.y), sort = borne((t - Z) / 6);
  return <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: CARTE.h, opacity: borne((p - 0.55) / 0.3) * (1 - sort), clipPath: `inset(${Math.max(0, y - CARTE.y)}px ${Math.max(0, CARTE.x + CARTE.l - x - m(RG4.l, CARTE.l))}px ${Math.max(0, CARTE.y + CARTE.h - y - m(RG4.h, CARTE.h))}px ${Math.max(0, x - CARTE.x)}px)` }}><div style={{ position: "absolute", left: 0, top: 0, width: E.l, height: E.h, transformOrigin: "0 0", transform: `translateY(${-40 * sort * sort}px) scale(${SE})` }}>
    <Vue nom="attend-ecriture-0" style={{ clipPath: "inset(1px round 11px)" }} />{RANGS.map((d, k) => { const b = eb(k + 1), q = leve(t, d, 9); return q <= 0 ? null : <Vue key={k} nom="attend-ecriture-1" style={{ clipPath: `inset(${b.y - 3}px ${E.l - b.x - b.l - 3 + (1 - q) * (b.l + 6)}px ${E.h - b.y - b.h - 3}px ${b.x - 3}px)` }} />; })}</div></div>;
};
const yE = (k: number) => CARTE.y + (eb(k).y + 9) * SE;
export const GUIDE_COMPTA: Cle5[] = [[OUVRE + 2, OUVRE + 16, CARTE.x, yE(1), 17], [609, 613, CARTE.x, yE(2), 17], [617, 621, CARTE.x, yE(3), 17], [625, 635, CARTE.x + (18 + 138 + 17) * SE, CARTE.y + (eb(4).y + 18) * SE, 20]];

/* ── 12, 13, 14 : la carte garde sa place. On règle le seuil : ce qui est sous la ligne part seul, ce qui est au-dessus attend. Aucun montant : la hauteur suffit ── */
const BAS = CARTE.y + CARTE.h, YS = 412, PRISE = F.seuil + 20, LACHE = F.seuil + 46;
type Envoi = { i: typeof Mail; n: string; x: number; y: number; l: number; h: number };
const HAUTS: Envoi[] = [{ i: Hammer, n: "Devis de chantier", x: 172, y: 206, l: 296, h: 78 }, { i: Package, n: "Commande de mobilier", x: 494, y: 270, l: 318, h: 78 }, { i: FileSignature, n: "Contrat fournisseur", x: 838, y: 186, l: 290, h: 78 }];
const PETITS: Envoi[] = [{ i: Mail, n: "Réponse au client", x: 172, y: 454, l: 270, h: 60 }, { i: Truck, n: "Confirmation de livraison", x: 476, y: 494, l: 318, h: 60 }, { i: CalendarCheck, n: "Rendez-vous confirmé", x: 828, y: 446, l: 296, h: 60 }, { i: MailCheck, n: "Accusé de réception", x: 262, y: 590, l: 292, h: 60 }, { i: PackageCheck, n: "Commande de papier", x: 628, y: 604, l: 292, h: 60 }];
export const PARTS = [743, 750.5, 758, 765.5, 773], ATTENTES = [806, 813.5, 821];
const Bloc: React.FC<{ e: Envoi; de: number; fait?: number; attend?: number; range?: [number, number]; sort: number }> = ({ e, de, fait = 0, attend = 0, range, sort }) => {
  const a = leve(useI(), de, 10), I = e.i, haut = e.h > 70, q = range ? sort : 0, k = 1 - 0.55 * q; if (a <= 0) return null;
  return <div style={{ position: "absolute", left: e.x, top: e.y, width: e.l, height: e.h, transformOrigin: "0 50%", opacity: borne(a * 2) * (range ? 1 - borne((sort - 0.72) / 0.25) : 1 - borne(sort * 3)), transform: `translate(${range ? (range[0] - e.x) * q : 0}px,${range ? (range[1] - e.y - e.h / 2) * q : 0}px) scale(${(0.86 + 0.14 * a) * k})` }}>
    <svg width={e.l} height={e.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect y={5} x={2} width={e.l - 4} height={e.h} rx={14} fill="rgba(60,35,15,.07)" /><rect width={e.l} height={e.h} rx={13} fill="#fff" stroke={FILET} /></svg>
    <I size={haut ? 25 : 21} color={NOIR} strokeWidth={1.7} style={{ position: "absolute", left: 20, top: e.h / 2 - (haut ? 12.5 : 10.5) - (haut ? 12 : 0) + (haut ? 0 : 0) }} />
    <T x={haut ? 58 : 54} y={e.h / 2 - (haut ? 12 : 0)} t={haut ? 19 : 17} g={550} c={NOIR} e={-0.015}>{e.n}</T>
    {haut && <><T x={58} y={e.h / 2 + 15} t={14.5} c="#8b8d91" style={{ opacity: 1 - borne(attend * 3) }}>Prêt à partir</T>{attend > 0 && <span style={{ position: "absolute", left: 50, top: e.h / 2 + 3, height: 24, padding: "0 9px", borderRadius: 7, background: "#ececee", fontSize: 14.5, fontWeight: 500, lineHeight: "24px", color: "#3c3e42", clipPath: `inset(0 ${(1 - attend) * 100}% 0 0 round 7px)` }}>À valider</span>}</>}
    {!haut && <svg width={26} height={26} viewBox="-13 -13 26 26" style={{ position: "absolute", left: e.l - 42, top: e.h / 2 - 13, overflow: "visible" }}><circle r={10.5} fill="none" stroke="#d3d4d8" strokeWidth={1.8} />{fait > 0 && <g transform={`scale(${0.3 + 0.7 * fait})`}><circle r={12.5} fill={O} /><path d="M-5 .4L-1.6 3.8L5.2-3.6" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></g>}</svg>}
  </div>;
};
const LISTE: Camera = { s: 2.12, x: 166, y: CARTE.y + 12 }, RANG_J = (k: number) => LISTE.y + (51.844 * k + 24) * LISTE.s;
const RETIRE = F.journal - 1;
export const Seuil: React.FC = () => {
  const t = useI(), A = F.seuil; if (t < A || t >= RETIRE + 22) return null;
  const n = borne((t - PRISE - 1) / (LACHE - PRISE - 2)), q = n * n * n * (10 - 15 * n + 6 * n * n), sort = glisse(t, RETIRE), tenu = arrive(t, PRISE, 5) - arrive(t, LACHE, 7), y = BAS - 26 + (YS - BAS + 26) * q, niveau = y + (BAS - y) * sort, ligne = leve(t, A + 5, 12) * (1 - borne(sort * 3));
  const m0 = main(t, [[0, 0, 1236, 790], [A + 7, PRISE - 1, CARTE.x + CARTE.l + 4, BAS - 22], [LACHE + 5, LACHE + 23, 1236, 800]]), my = t > PRISE - 1 && t < LACHE + 5 ? y + 4 : t >= LACHE + 5 ? m0.y + (YS + 4 - (BAS - 22)) * (1 - borne((t - LACHE - 5) / 18)) : m0.y;
  return <><svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><clipPath id="carte"><rect x={CARTE.x} y={CARTE.y} width={CARTE.l} height={CARTE.h} rx={13.5} /></clipPath></defs>
    <g clipPath="url(#carte)"><rect x={CARTE.x} y={0} width={CARTE.l} height={600} fill={PECHE} transform={`translate(0,${niveau + (1 - leve(t, A + 5, 10)) * 30})`} /><rect x={CARTE.x} y={-1.5} width={CARTE.l} height={3} fill={O} transform={`translate(0,${niveau})`} style={{ opacity: ligne > 0 ? 1 - borne(sort * 3) : 0, clipPath: `inset(0 0 0 ${(1 - ligne) * 100}%)` }} /></g></svg>
    {HAUTS.map((e, k) => <Bloc key={e.n} e={e} de={A + 7 + 3 * k} attend={leve(t, ATTENTES[k], 7)} sort={sort} range={k < 3 ? [LISTE.x, RANG_J(k)] : undefined} />)}
    {PETITS.map((e, k) => <Bloc key={e.n} e={e} de={A + 9 + 2.5 * k} fait={leve(t, PARTS[k], 7)} sort={sort} range={k > 2 ? [LISTE.x, RANG_J(k)] : undefined} />)}
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: borne((t - A - 5) / 3) * (1 - borne(sort * 4)) }}><g transform={`translate(${CARTE.x + CARTE.l},${y}) scale(${1 + 0.14 * tenu})`}><circle r={19} cy={3.5} fill="rgba(30,25,20,.09)" /><circle r={17} fill="#fff" stroke={NOIR} strokeWidth={4} /><path d="M-4.5 -2.6L0 -7L4.5 -2.6M-4.5 2.6L0 7L4.5 2.6" fill="none" stroke={NOIR} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></g></svg>
    {t > A + 6 && t < LACHE + 24 && <Curseur x={t < LACHE + 5 && t > PRISE - 1 ? CARTE.x + CARTE.l + 4 : m0.x} y={my} k={0.6 - 0.05 * tenu} />}</>;
};
const poste = (e: Envoi): [number, number] => [e.x + e.l - 29, e.y + e.h / 2];
export const GUIDE_SEUIL: Cle5[] = [[F.seuil + 2, F.seuil + 16, CARTE.x, BAS - 26, 17], [PRISE + 1, LACHE - 1, CARTE.x, YS, 17], ...PETITS.map((e, k) => [PARTS[k] - (k ? 5 : 9), PARTS[k] - 0.5, ...poste(e), 16] as Cle5), [F.dessus - 1, F.dessus + 9, HAUTS[1].x + HAUTS[1].l + 2, HAUTS[1].y + 39, 17]];

/* ── 15, 16 : les cartes se rangent dans le journal, on s'approche de la ligne d'Adam, et son nom devient « vous » ── */
const J = BOITES["attend-activite"], jb = (k: number) => BOITES["attend-j" + k], SJ = 4.9, LIGNE: Camera = { s: SJ, x: 152, y: 372 - (jb(3).y + 19) * SJ }, APPROCHE = 914, CHANGE = 968;
export const PASSE = [862, 869, 876, 883, 890];
export const Journal: React.FC = () => {
  const t = useI(); if (t < RETIRE + 5 || t >= F.logo) return null;
  const p = glisse(t, APPROCHE), v = voyage(p, LISTE, LIGNE), autres = 1 - borne((p - 0.05) / 0.5), sort = borne((t - F.logo + 14) / 7), q = BOITES["attend-qui-0"], c = arrive(t, CHANGE, 9);
  return <div style={{ position: "absolute", inset: 0, opacity: 1 - sort }}>
    <Pose v={v} l={J.l} h={J.h}>
      {[1, 2, 3, 4, 5].map((n) => { const b = jb(n), a = leve(t, PASSE[n - 1] + 2, 9); return a <= 0 ? null : <Vue key={n} nom={n === 3 ? "attend-activite-0" : "attend-activite"} o={borne(a * 2) * (n === 3 ? 1 : autres)} style={{ clipPath: `inset(${b.y}px 0 ${J.h - b.y - b.h}px 0)`, transform: `translateX(${(1 - a) * 26}px)` }} />; })}
      {p > 0 && <i style={{ position: "absolute", left: 9, top: jb(3).y + 25.5, width: 7, height: 27, background: "#fff", opacity: 1 - autres }} />}
      {t > CHANGE - 9 && <i style={{ position: "absolute", left: q.x - 3.4, top: q.y - 1.2, width: 32, height: 18.6, borderRadius: 4, background: PECHE, clipPath: `inset(0 ${(1 - leve(t, CHANGE - 8, 8)) * 100}% 0 0 round 4px)` }} />}
      <div style={{ position: "absolute", left: 0, top: q.y - 0.6, width: J.l, height: q.h + 1.4, overflow: "hidden", opacity: borne(leve(t, PASSE[2] + 2, 9) * 2) }}><div style={{ position: "absolute", left: (1 - leve(t, PASSE[2] + 2, 9)) * 26, top: 0.6 - q.y }}>{c < 1 && <Morceau nom="attend-qui-0" dy={-c * 18} />}{c > 0 && <Morceau nom="attend-qui-1" dy={(1 - c) * 18} />}</div></div>
    </Pose></div>;
};
const xi = LISTE.x + 12 * LISTE.s, yi = (k: number) => LISTE.y + (51.844 * k + 22) * LISTE.s;
export const GUIDE_JOURNAL: Cle5[] = [[F.journal - 1, PASSE[0] - 0.5, xi, yi(0), 25], ...[1, 2, 3, 4].map((k) => [PASSE[k] - 5, PASSE[k] - 0.5, xi, yi(k), 25] as Cle5), [PASSE[4] + 4, PASSE[4] + 16, LISTE.x + 187 * LISTE.s + 38, LISTE.y + (jb(3).y + 19) * LISTE.s, 19], [APPROCHE + 2, APPROCHE + 20, LIGNE.x + 187 * SJ + 56, 372, 38]];
export { APPROCHE, CHANGE, LACHE, PRISE };
