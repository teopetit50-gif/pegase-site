import React from "react";
import { CalendarCheck, FileSignature, Hammer, Mail, MailCheck, Package, PackageCheck, Truck } from "lucide-react";
import { BOITES, Vue } from "../../kit/omega";
import { arrive, borne, Curseur, O, T } from "../extrait/base";
import { useI } from "../film/pieces";
import { main, Vue as Camera, voyage } from "../travail/base";
import { mele, passe } from "../../kit/Suite";
import { Cle5, F, leve, NOIR, PECHE } from "./base";
import { Pose, VUE } from "./debut";
import { Feuille } from "./papiers";

/* ── 11 : la ligne « Préparer l'écriture » s'ouvre : le même panneau, avec l'écriture à valider ── */
const E = BOITES["attend-ecriture-1"], SE = 2.2, CARTE = { x: 123, y: 136, l: E.l * SE, h: E.h * SE }, OUVRE = F.compta - 2;
export const RANGS = [584, 592, 600, 611];
const eb = (k: number) => BOITES["attend-e" + k], Y4 = VUE.y + 342 * VUE.s, RG4 = { x: VUE.x + 17 * VUE.s, y: Y4, l: 807 * VUE.s, h: 51 * VUE.s };
/** La carte : la ligne de la fenêtre s'agrandit, puis elle s'aplatit et devient le trait du seuil, puis le trait se rouvre et devient le journal. */
const TRAIT = (y: number) => ({ x: 86, y: y - 1.5, l: 1108, h: 3 });
export const Carte: React.FC = () => {
  const t = useI(); if (t < OUVRE || t >= F.logo) return null;
  const e = passe(t, F.seuil - 1), r = passe(t, RETIRE), a = passe(t, APPROCHE), v = voyage(a, LISTE, LIGNE), k = v.s / LISTE.s;
  let f = mele(RG4, CARTE, passe(t, OUVRE)); f = mele(f, TRAIT(vuY(t, niveau(t))), e); f = mele(f, CARTE, r); const noir = borne((26 - f.h) / 14) * (t > F.seuil ? 1 : 0);
  return <><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${v.x + (f.x - LISTE.x) * k}px,${v.y + (f.y - LISTE.y) * k}px) scale(${k})`, opacity: borne((t - OUVRE + 1) / 2) * (1 - noir) * (1 - borne((a - 0.15) / 0.75)) }}><Feuille l={f.l} h={f.h} r={Math.min(14, f.h / 2)} /></div>
    {noir > 0 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: noir }}><rect width={f.l} height={3} rx={1.5} fill={NOIR} transform={`translate(${f.x},${f.y + f.h / 2 - 1.5})`} /></svg>}</>;
};
export const Compta: React.FC = () => {
  const t = useI(), Z = F.seuil; if (t < OUVRE || t >= Z + 6) return null;
  const p = passe(t, OUVRE), m = (a: number, b: number) => a + (b - a) * p, x = m(RG4.x, CARTE.x), y = m(RG4.y, CARTE.y), sort = borne((t - Z + 0.5) / 3);
  return <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: CARTE.h, opacity: borne((p - 0.55) / 0.3) * (1 - sort), clipPath: `inset(${Math.max(0, y - CARTE.y)}px ${Math.max(0, CARTE.x + CARTE.l - x - m(RG4.l, CARTE.l))}px ${Math.max(0, CARTE.y + CARTE.h - y - m(RG4.h, CARTE.h))}px ${Math.max(0, x - CARTE.x)}px)` }}><div style={{ position: "absolute", left: 0, top: 0, width: E.l, height: E.h, transformOrigin: "0 0", transform: `scale(${SE})` }}>
    <Vue nom="attend-ecriture-0" style={{ clipPath: "inset(1px round 11px)" }} />{RANGS.map((d, k) => { const b = eb(k + 1), q = leve(t, d, 9); return q <= 0 ? null : <Vue key={k} nom="attend-ecriture-1" style={{ clipPath: `inset(${b.y - 3}px ${E.l - b.x - b.l - 3 + (1 - q) * (b.l + 6)}px ${E.h - b.y - b.h - 3}px ${b.x - 3}px)` }} />; })}</div></div>;
};
const yE = (k: number) => CARTE.y + (eb(k).y + 9) * SE;
export const GUIDE_COMPTA: Cle5[] = [[OUVRE + 2, OUVRE + 15, CARTE.x, yE(1), 17], [588, 592, CARTE.x, yE(2), 17], [596, 600, CARTE.x, yE(3), 17], [604, 614, CARTE.x + (18 + 138 + 17) * SE, CARTE.y + (eb(4).y + 18) * SE, 20]];

/* ── 12, 13, 14 : un trait, un point, des étiquettes. Ce qui est sous le trait part seul, ce qui est au-dessus attend. Aucun montant : la hauteur suffit ── */
const BAS = 684, YS = 412, PRISE = F.seuil + 24, LACHE = F.seuil + 41, XP = 1122;
/** La hauteur du trait : tirée par le curseur. */
const niveau = (t: number) => { const n = borne((t - PRISE - 1) / (LACHE - PRISE - 2)); return BAS + (YS - BAS) * n * n * n * (10 - 15 * n + 6 * n * n); };
/** Le cadre suit la phrase : il descend sur ce qui part, puis remonte sur ce qui attend. Le trait change de hauteur à l'écran, les étiquettes avec lui, et les rangs s'écartent. */
const DESCEND = F.dessous - 2, REMONTE = F.dessus - 2;
const vuY = (t: number, y: number) => { const a = passe(t, DESCEND), b = passe(t, REMONTE), e = y < YS ? 1 + 0.75 * a : 1 + 0.75 * (a - b); return YS + (200 - YS) * a + (560 - 200) * b + (y - YS) * e; };
/** Le guide travaille sur le même tableau : le cadre l'emporte aussi. */
export const suitLeSeuil = (t: number, g: { x: number; y: number; r: number }) => (t < DESCEND || t >= F.vous ? g : { ...g, y: g.y + (vuY(t, Math.min(g.y, 690)) - Math.min(g.y, 690)) * (1 - passe(t, RETIRE)) });
type Envoi = { i: typeof Mail; n: string; x: number; y: number; l: number; h: number };
const HAUTS: Envoi[] = [{ i: Hammer, n: "Devis de chantier", x: 98, y: 176, l: 312, h: 88 }, { i: Package, n: "Commande de mobilier", x: 446, y: 268, l: 356, h: 88 }, { i: FileSignature, n: "Contrat fournisseur", x: 846, y: 158, l: 336, h: 88 }];
const PETITS: Envoi[] = [{ i: Mail, n: "Réponse au client", x: 98, y: 452, l: 322, h: 78 }, { i: Truck, n: "Confirmation de livraison", x: 444, y: 484, l: 384, h: 78 }, { i: CalendarCheck, n: "Rendez-vous confirmé", x: 852, y: 448, l: 342, h: 78 }, { i: MailCheck, n: "Accusé de réception", x: 170, y: 592, l: 340, h: 78 }, { i: PackageCheck, n: "Commande de papier", x: 598, y: 598, l: 346, h: 78 }];
export const PARTS = [728, 735.5, 743, 750.5, 758], ATTENTES = [790, 800, 810];
/** Une étiquette : grise tant qu'elle attend, pêche une fois sous le trait, orange et cochée quand elle est partie. */
const Bloc: React.FC<{ e: Envoi; de: number; sous?: number; fait?: number; attend?: number; range?: [number, number]; sort: number }> = ({ e, de, sous = 0, fait = 0, attend = 0, range, sort }) => {
  const t = useI(), a = leve(t, de, 10), I = e.i, m = e.y + e.h / 2, dy = vuY(t, m) - m, haut = e.h > 80, q = range ? sort : 0, k = 1 - 0.55 * q, encre = fait > 0.4 ? "#fff" : NOIR; if (a <= 0) return null;
  return <div style={{ position: "absolute", left: e.x, top: e.y, width: e.l, height: e.h, transformOrigin: "0 50%", opacity: borne(a * 2) * (range ? 1 - borne((sort - 0.55) / 0.3) : 1 - borne(sort * 3)), transform: `translate(${range ? (range[0] - e.x) * q : 0}px,${range ? (range[1] - m - dy) * q + dy : dy}px) scale(${(0.86 + 0.14 * a) * k})` }}>
    <svg width={e.l} height={e.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect width={e.l} height={e.h} rx={16} fill="#f1f1f3" />{sous > 0 && <rect width={e.l} height={e.h} rx={16} fill={PECHE} opacity={sous} />}{fait > 0 && <rect width={e.l} height={e.h} rx={16} fill={O} style={{ clipPath: `inset(0 ${(1 - fait) * 100}% 0 0 round 16px)` }} />}</svg>
    <I size={haut ? 28 : 24} color={encre} strokeWidth={1.7} style={{ position: "absolute", left: 22, top: e.h / 2 - (haut ? 28 : 12) }} />
    <T x={haut ? 64 : 60} y={e.h / 2 - (haut ? 14 : 0)} t={haut ? 22 : 20} g={550} c={encre} e={-0.02}>{e.n}</T>
    {haut && <><T x={64} y={e.h / 2 + 17} t={16} c="#8b8d91" style={{ opacity: 1 - borne(attend * 3) }}>Prêt à partir</T>{attend > 0 && <span style={{ position: "absolute", left: 56, top: e.h / 2 + 4, height: 27, padding: "0 10px", borderRadius: 8, background: "#fff", fontSize: 16, fontWeight: 550, letterSpacing: "-.01em", lineHeight: "27px", color: NOIR, clipPath: `inset(0 ${(1 - attend) * 100}% 0 0 round 8px)` }}>À valider</span>}</>}
    {fait > 0 && !haut && <svg width={30} height={30} viewBox="-15 -15 30 30" style={{ position: "absolute", left: e.l - 47, top: e.h / 2 - 15, overflow: "visible" }}><g transform={`scale(${0.3 + 0.7 * fait})`}><circle r={13.5} fill="#fff" /><path d="M-5.4 .4L-1.7 4.1L5.6-3.9" fill="none" stroke={O} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></g></svg>}
  </div>;
};
const LISTE: Camera = { s: 2.12, x: 166, y: CARTE.y + 12 }, RANG_J = (k: number) => LISTE.y + (51.844 * k + 24) * LISTE.s;
const RETIRE = F.journal - 1;
export const Seuil: React.FC = () => {
  const t = useI(), A = F.seuil; if (t < A || t >= RETIRE + 22) return null;
  const sort = passe(t, RETIRE), tenu = arrive(t, PRISE, 5) - arrive(t, LACHE, 7), y = niveau(t), point = arrive(t, A + 11, 8) * (1 - borne(sort * 5));
  const m0 = main(t, [[0, 0, 1220, 800], [A + 8, PRISE - 1, XP + 5, BAS + 5], [LACHE + 4, LACHE + 22, 1236, 800]]), pris = t > PRISE - 1 && t < LACHE + 4, my = pris ? y + 5 : t >= LACHE + 4 ? m0.y + (YS - BAS) * (1 - borne((t - LACHE - 4) / 18)) : m0.y;
  const sous = (e: Envoi) => borne((e.y + e.h / 2 - y) / 60 + 0.5) * (t > PRISE ? 1 : 0);
  return <>{HAUTS.map((e, k) => <Bloc key={e.n} e={e} de={A + 4 + 1.5 * k} attend={leve(t, ATTENTES[k], 7)} sort={sort} range={[LISTE.x, RANG_J(k)]} />)}
    {PETITS.map((e, k) => <Bloc key={e.n} e={e} de={A + 8 + 1.2 * k} sous={sous(e)} fait={leve(t, PARTS[k], 8)} sort={sort} range={k > 2 ? [LISTE.x, RANG_J(k)] : undefined} />)}
    {point > 0 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><circle r={15} fill={NOIR} stroke="#fff" strokeWidth={5} transform={`translate(${XP},${vuY(t, y)}) scale(${point * (1 + 0.16 * tenu)})`} /></svg>}
    {t > A + 7 && t < LACHE + 23 && <Curseur x={pris ? XP + 5 : m0.x} y={my} k={0.62 - 0.05 * tenu} />}</>;
};
const poste = (e: Envoi): [number, number] => [e.x + e.l - 32, e.y + e.h / 2];
export const GUIDE_SEUIL: Cle5[] = [[F.seuil + 1, F.seuil + 15, 86, BAS, 17], [PRISE + 1, LACHE - 1, 86, YS, 17], ...PETITS.map((e, k) => [PARTS[k] - (k ? 5 : 9), PARTS[k] - 0.5, ...poste(e), 16] as Cle5), ...HAUTS.map((e, k) => [ATTENTES[k] - (k ? 7 : 11), ATTENTES[k] - 0.5, e.x + e.l - 38, e.y + e.h / 2, 18] as Cle5)];

/* ── 15, 16 : les cartes se rangent dans le journal, on s'approche de la ligne d'Adam, et son nom devient « vous » ── */
const J = BOITES["attend-activite"], jb = (k: number) => BOITES["attend-j" + k], SJ = 4.9, LIGNE: Camera = { s: SJ, x: 152, y: 372 - (jb(3).y + 19) * SJ }, APPROCHE = 899, CHANGE = 953;
export const PASSE = [847, 853.5, 860, 866.5, 873];
export const Journal: React.FC = () => {
  const t = useI(); if (t < RETIRE + 5 || t >= F.logo) return null;
  const p = passe(t, APPROCHE), v = voyage(p, LISTE, LIGNE), autres = 1 - borne((p - 0.15) / 0.75), sort = borne((t - F.logo + 14) / 7), q = BOITES["attend-q3"], c = arrive(t, CHANGE, 9);
  return <div style={{ position: "absolute", inset: 0, opacity: 1 - sort }}>
    <Pose v={v} l={J.l} h={J.h}>
      {[1, 2, 3, 4, 5].map((n) => { const b = jb(n), a = leve(t, PASSE[n - 1] + 2, 9); return a <= 0 ? null : <Vue key={n} nom={n === 3 ? "attend-activite-0" : "attend-activite"} o={borne(a * 2) * (n === 3 ? 1 : autres)} style={{ clipPath: `inset(${b.y}px 0 ${J.h - b.y - b.h}px 0)`, transform: `translateX(${(1 - a) * 26}px)` }} />; })}
      {p > 0 && [[-1, 10.3], [34.4, 18]].map(([y, h]) => <i key={y} style={{ position: "absolute", left: 9, top: jb(3).y + y, width: 7, height: h, background: "#fff", opacity: 1 - autres }} />)}
      {t > CHANGE - 9 && <i style={{ position: "absolute", left: q.x - 2, top: q.y - 2.2, width: q.l + 3.4, height: 18.4, borderRadius: 4, background: PECHE, clipPath: `inset(0 calc(${(1 - leve(t, CHANGE - 8, 8)) * 100}% + ${c * 6.2}px) 0 0 round 4px)` }} />}
      <div style={{ position: "absolute", left: 0, top: q.y - 1.6, width: J.l, height: q.h + 3.2, overflow: "hidden", opacity: borne(leve(t, PASSE[2] + 2, 9) * 2) }}><div style={{ position: "absolute", left: (1 - leve(t, PASSE[2] + 2, 9)) * 26, top: 1.6 - q.y }}>{[0, 1].map((n) => (n ? c > 0 : c < 1) && <Vue key={n} nom={"attend-qui-" + n} style={{ clipPath: "none", transform: `translateY(${n ? (1 - c) * 18 : -c * 18}px)` }} />)}</div></div>
    </Pose></div>;
};
const xi = LISTE.x + 12 * LISTE.s, yi = (k: number) => LISTE.y + (51.844 * k + 22) * LISTE.s;
export const GUIDE_JOURNAL: Cle5[] = [[F.journal - 1, PASSE[0] - 0.5, xi, yi(0), 25], ...[1, 2, 3, 4].map((k) => [PASSE[k] - 5, PASSE[k] - 0.5, xi, yi(k), 25] as Cle5), [PASSE[4] + 4, PASSE[4] + 16, LISTE.x + 187 * LISTE.s + 38, LISTE.y + (jb(3).y + 19) * LISTE.s, 19], [APPROCHE + 19.9, APPROCHE + 19.95, LIGNE.x + (187 + 38 / LISTE.s) * SJ, 372, (19 / LISTE.s) * SJ]];
/** Pendant l'approche, la caméra emporte le guide avec la ligne : il reste au bout du nom. */
export const suitLaLigne = (t: number, g: { x: number; y: number; r: number }) => { if (t < APPROCHE || t >= APPROCHE + 19.9) return g; const v = voyage(passe(t, APPROCHE), LISTE, LIGNE), k = v.s / LISTE.s; return { x: v.x + (g.x - LISTE.x) * k, y: v.y + (g.y - LISTE.y) * k, r: g.r * k }; };
export { APPROCHE, CHANGE, LACHE, PRISE };
