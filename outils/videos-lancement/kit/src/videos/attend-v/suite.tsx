import React from "react";
import { CalendarCheck, FileSignature, FileText, Hammer, Mail, MailCheck, Package, PackageCheck, Truck } from "lucide-react";
import { BOITES, Vue } from "../../kit/omega";
import { arrive, borne, Curseur, O, T } from "../extrait/base";
import { useI } from "../film/pieces";
import { main, Vue as Camera, voyage } from "../travail/base";
import { Ombre } from "../../kit/ombre";
import { mele, passe } from "../../kit/Suite";
import { Cle5, F, FILET, HA, LA, LARGEUR, leve, MARGE, MX, NOIR, PECHE, HAUT_OBJET } from "./base";
import { Pose, VUE } from "./debut";
import { BV, VueV } from "./ecrans";
import { Feuille } from "./papiers";

/* ── 11 : la ligne « Préparer l'écriture » s'ouvre : le même panneau, avec l'écriture à valider ── */
const E = BV["ecriture-1"], SE = LARGEUR / E.l, CARTE = { x: MARGE, y: 392, l: LARGEUR, h: E.h * SE }, FEUILLE = { x: MARGE, y: HAUT_OBJET, l: LARGEUR, h: 555 }, OUVRE = F.compta - 2;
export const RANGS = [584, 592, 600, 611];
const eb = (k: number) => BV["e" + k], R4 = BV["rang-4"], RG4 = { x: VUE.x + R4.x * VUE.s, y: VUE.y + R4.y * VUE.s, l: R4.l * VUE.s, h: R4.h * VUE.s };
const TRAIT = (y: number) => ({ x: MARGE, y: y - 1.5, l: LARGEUR, h: 3 });
/** Le journal et sa feuille s'effacent ensemble, à la fin. */
const sortie = (t: number) => borne((t - F.logo + 15) / 5);
/** L'instant où la feuille aplatie est devenue le trait : ensuite, il passe devant les étiquettes, avec son point. */
const POSE_TRAIT = F.seuil + 15;
/** La feuille : la ligne de la fenêtre s'agrandit, puis s'aplatit et devient le trait du seuil. Le trait s'efface sur place ; l'étiquette où se tient Omega s'ouvre et devient le journal. */
export const Carte: React.FC = () => {
  const t = useI(); if (t < OUVRE || t >= F.logo) return null;
  if (t >= RETIRE) { const r = passe(t, RETIRE), f = mele({ x: MARGE, y: vuY(t, RG[0]) - HB / 2, l: LARGEUR, h: HB }, FEUILLE, r);
    return <><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)`, opacity: 1 - sortie(t) }}><Feuille l={f.l} h={f.h} r={16 - 2 * r} /></div></>; }
  const f = mele(mele(RG4, CARTE, passe(t, OUVRE)), TRAIT(vuY(t, niveau(t))), passe(t, F.seuil - 1)), noir = borne((26 - f.h) / 14) * (t > F.seuil ? 1 : 0);
  return <><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)`, opacity: borne((t - OUVRE + 1) / 2) * (1 - noir) }}><Feuille l={f.l} h={f.h} r={Math.min(14, f.h / 2)} /></div>{noir > 0 && t < POSE_TRAIT && <Trait y={f.y + f.h / 2} x={f.x} l={f.l} o={noir} />}</>;
};
const Trait: React.FC<{ y: number; x?: number; l?: number; o: number }> = ({ y, x = MARGE, l = LARGEUR, o }) => (o <= 0 ? null : <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}><rect width={l} height={3} rx={1.5} fill={NOIR} transform={`translate(${x},${y - 1.5})`} /></svg>);
export const Compta: React.FC = () => {
  const t = useI(), Z = F.seuil; if (t < OUVRE || t >= Z + 6) return null;
  const p = passe(t, OUVRE), m = (a: number, b: number) => a + (b - a) * p, x = m(RG4.x, CARTE.x), y = m(RG4.y, CARTE.y), sort = borne((t - Z + 0.5) / 3);
  return <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: CARTE.h, opacity: borne((t - OUVRE - 10) / 3) * (1 - sort), clipPath: `inset(${Math.max(0, y - CARTE.y)}px ${Math.max(0, CARTE.x + CARTE.l - x - m(RG4.l, CARTE.l))}px ${Math.max(0, CARTE.y + CARTE.h - y - m(RG4.h, CARTE.h))}px ${Math.max(0, x - CARTE.x)}px)` }}><div style={{ position: "absolute", left: 0, top: 0, width: E.l, height: E.h, transformOrigin: "0 0", transform: `scale(${SE})` }}>
    <VueV nom="ecriture-0" style={{ clipPath: "inset(3px round 9px)" }} />{RANGS.map((d, k) => { const b = eb(k + 1), q = leve(t, d, 9); return q <= 0 ? null : <VueV key={k} nom="ecriture-1" style={{ clipPath: `inset(${b.y - 3}px ${E.l - b.x - b.l - 3 + (1 - q) * (b.l + 6)}px ${E.h - b.y - b.h - 3}px ${b.x - 3}px)` }} />; })}</div></div>;
};
const yE = (k: number) => CARTE.y + (eb(k).y + 9) * SE, yB = CARTE.y + (eb(4).y + 18) * SE;
export const GUIDE_COMPTA: Cle5[] = [[OUVRE + 2, OUVRE + 15, CARTE.x, yE(1), 17], [588, 592, CARTE.x, yE(2), 17], [596, 600, CARTE.x, yE(3), 17], [603, 613, CARTE.x + (18 + eb(4).l + 20) * SE, yB, 20, [[CARTE.x, yB]]]];

/* ── 12, 13, 14 : un trait, un point, neuf étiquettes. Ce qui est sous le trait part seul, ce qui est au-dessus attend. Aucun montant : la hauteur suffit.
   En hauteur, ce qui est au-dessus tient toute la largeur, une étiquette par rang ; ce qui est dessous est sur deux colonnes ── */
const BAS = 938, YS = 594, PRISE = F.seuil + 24, LACHE = F.seuil + 41, XP = 618;
/** Les rangs : trois au-dessus du seuil, trois au-dessous. Omega descend d'un intervalle à l'autre, au milieu, puis remonte le long du bord. */
const LB = 302, HB = 80, RG = [330, 424, 518, 670, 764, 858], COL = (c: number) => MARGE + (LB + 20) * c, ENTRE = (RG[4] + RG[5]) / 2;
/** La hauteur du trait : tirée par le curseur. */
const niveau = (t: number) => { const n = borne((t - PRISE - 1) / (LACHE - PRISE - 2)); return BAS + (YS - BAS) * n * n * n * (10 - 15 * n + 6 * n * n); };
/** Le cadre suit la phrase : il descend sur ce qui part, puis remonte sur ce qui attend. Le trait change de hauteur à l'écran, les étiquettes avec lui, et les rangs s'écartent. */
const DESCEND = F.dessous - 2, REMONTE = F.dessus - 2, RETIRE = F.journal - 1;
/** Où se pose le trait : tout en haut quand on regarde ce qui part, plus bas quand on regarde ce qui attend. */
const T1 = 352, T2 = 716;
export const vuY = (t: number, y: number) => { const a = passe(t, DESCEND), b = passe(t, REMONTE), e = y < YS ? 1 + 0.9 * a - 0.5 * b : 1 + 0.65 * a - 0.7 * b; return YS + (T1 - YS) * a + (T2 - T1) * b + (y - YS) * e; };
/** Le guide travaille sur le même tableau : le cadre l'emporte aussi. */
export const suitLeSeuil = (t: number, g: { x: number; y: number; r: number }) => (t < DESCEND || t >= F.vous ? g : { ...g, y: g.y + (vuY(t, g.y) - g.y) * (1 - passe(t, RETIRE)) });
/** Tout ce qui ne devient pas le journal s'efface sur place, en cinq images. */
const reste = (t: number) => 1 - borne((t - RETIRE) / 2.5);
type Envoi = { i: typeof Mail; n: string; c: number; r: number };
const HAUTS: Envoi[] = [{ i: Hammer, n: "Devis de chantier", c: 0, r: 0 }, { i: Package, n: "Commande de mobilier", c: 0, r: 1 }, { i: FileSignature, n: "Contrat fournisseur", c: 0, r: 2 }];
const PETITS: Envoi[] = [{ i: Mail, n: "Réponse au client", c: 0, r: 3 }, { i: MailCheck, n: "Accusé de réception", c: 1, r: 3 }, { i: Truck, n: "Livraison confirmée", c: 0, r: 4 }, { i: PackageCheck, n: "Commande de papier", c: 1, r: 4 }, { i: CalendarCheck, n: "Rendez-vous confirmé", c: 0, r: 5 }, { i: FileText, n: "Compte rendu envoyé", c: 1, r: 5 }];
/** Il part rang par rang, de haut en bas ; il attend de bas en haut. */
export const PARTS = [728, 735.5, 743, 750.5, 758, 765.5], ATTENTES = [810, 800, 790];
/* Le fond de « À valider » finit par « fe » : opaque à 99,6 %, il ne crée pas de calque à part (voir Amorce, dans AttendV). */
/** Une étiquette : blanche tant qu'elle attend, pêche une fois sous le trait, orange et cochée quand elle est partie. */
const Bloc: React.FC<{ e: Envoi; de: number; sous?: number; fait?: number; attend?: number }> = ({ e, de, sous = 0, fait = 0, attend = 0 }) => {
  const t = useI(), a = leve(t, de, 10), I = e.i, haut = e.r < 3, l = haut ? LARGEUR : LB, c = haut ? 23 : 18.6, ic = haut ? 28 : 25; if (a <= 0) return null;
  const nom = (encre: string) => <><I size={ic} color={encre} strokeWidth={1.7} style={{ position: "absolute", left: haut ? 26 : 19, top: (HB - ic) / 2 }} /><T x={haut ? 70 : 53} y={HB / 2} t={c} g={550} c={encre} e={-0.025}>{e.n}</T></>;
  return <div style={{ position: "absolute", left: COL(e.c), top: -HB / 2, width: l, height: HB, opacity: borne(a * 2) * reste(t), transform: `translate(0px,${vuY(t, RG[e.r])}px) scale(${0.86 + 0.14 * a})` }}>
    <Ombre l={l} h={HB} dy={10} flou={26} retrait={14} c="48,38,28" o={0.13 * (1 - sous)} /><svg width={l} height={HB} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-0.5} y={-0.5} width={l + 1} height={HB + 1} rx={16} fill="#fff" stroke={FILET} />{sous > 0 && <rect width={l} height={HB} rx={16} fill={PECHE} opacity={sous} />}</svg>
    {nom(NOIR)}
    {fait > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: l, height: HB, clipPath: `inset(0 ${(1 - fait) * 100}% 0 0 round 16px)` }}><i style={{ position: "absolute", left: 0, top: 0, width: l, height: HB, background: O }} />{nom("#fff")}</div>}
    {haut && <><T x={l - 38} y={HB / 2} t={19} c="#8b8d91" a="d" style={{ opacity: 1 - borne(attend * 3) }}>Prêt à partir</T>{attend > 0 && <span style={{ position: "absolute", right: 24, top: HB / 2 - 18, height: 36, padding: "0 14px", borderRadius: 10, background: "#ececeffe", fontSize: 19, fontWeight: 550, letterSpacing: "-.01em", lineHeight: "36px", color: NOIR, clipPath: `inset(0 ${(1 - attend) * 100}% 0 0 round 10px)` }}>À valider</span>}</>}
    {fait > 0 && !haut && <svg width={30} height={30} viewBox="-15 -15 30 30" style={{ position: "absolute", left: l - 43, top: HB / 2 - 15, overflow: "visible" }}><g transform={`scale(${0.3 + 0.7 * fait})`}><circle r={13.5} fill="#fff" /><path d="M-5.4 .4L-1.7 4.1L5.6-3.9" fill="none" stroke={O} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></g></svg>}
  </div>;
};
const LISTE: Camera = { s: 2.05, x: 72, y: FEUILLE.y + 12 };
export const Seuil: React.FC = () => {
  const t = useI(), A = F.seuil; if (t < A || t >= RETIRE + 4) return null;
  const tenu = arrive(t, PRISE, 5) - arrive(t, LACHE, 7), y = niveau(t), point = arrive(t, A + 11, 8), pose = 1 - passe(t, A - 1), yt = vuY(t, y) + (CARTE.y + CARTE.h / 2 - BAS) * pose;
  const m0 = main(t, [[0, 0, 760, 1330], [A + 8, PRISE - 1, XP + 5, BAS + 5], [LACHE + 4, LACHE + 22, 770, 1330]]), pris = t > PRISE - 1 && t < LACHE + 4, my = pris ? y + 5 : t >= LACHE + 4 ? m0.y + (YS - BAS) * (1 - borne((t - LACHE - 4) / 18)) : m0.y;
  const sous = (e: Envoi) => borne((RG[e.r] - y) / 60 + 0.5) * (t > PRISE ? 1 : 0);
  return <>{HAUTS.map((e, k) => <Bloc key={e.n} e={e} de={A + 4 + 1.5 * k} attend={leve(t, ATTENTES[k], 7)} />)}
    {PETITS.map((e, k) => <Bloc key={e.n} e={e} de={A + 7 + 1.5 * e.c + 1.5 * (e.r - 3)} sous={sous(e)} fait={leve(t, PARTS[k], 8)} />)}
    {t >= POSE_TRAIT && <Trait y={yt} o={reste(t)} />}
    {point > 0 && <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: reste(t) }}><circle r={15} fill={NOIR} stroke="#fff" strokeWidth={5} transform={`translate(${XP},${yt}) scale(${point * (1 + 0.16 * tenu)})`} /></svg>}
    {t > A + 7 && t < LACHE + 23 && <Curseur x={pris ? XP + 5 : m0.x} y={my} k={0.62 - 0.05 * tenu} />}</>;
};
/** Le guide : au bout du trait, puis au-dessus de chaque rang qui part, puis le long du bord, d'une étiquette à l'autre ; la dernière devient le journal. */
export const GUIDE_SEUIL: Cle5[] = [[F.seuil + 1, F.seuil + 15, MARGE, BAS, 17, [[MARGE, yB]]], [PRISE + 1, LACHE - 1, MARGE, YS, 17], [PARTS[0] - 9, PARTS[0] - 0.5, MX, RG[3] - 50, 19, [[MX, YS]]], [PARTS[2] - 6.5, PARTS[2] - 0.5, MX, ENTRE - 94, 19], [PARTS[4] - 6.5, PARTS[4] - 0.5, MX, ENTRE, 19],
  [ATTENTES[2] - 14, ATTENTES[2] - 0.5, MARGE, RG[2], 17, [[MARGE, ENTRE]]], [ATTENTES[1] - 7, ATTENTES[1] - 0.5, MARGE, RG[1], 17], [ATTENTES[0] - 7.5, ATTENTES[0] - 0.5, MARGE, RG[0], 17]];

/* ── 15, 16 : l'étiquette s'ouvre en journal, la ligne d'Adam grossit dans la feuille, et son nom devient « vous » ── */
const J = BOITES["attend-activite"], jb = (k: number) => BOITES["attend-j" + k], SJ = LISTE.s * 1.24, MILIEU = FEUILLE.y + FEUILLE.h / 2, LIGNE: Camera = { s: SJ, x: LISTE.x, y: MILIEU - (jb(3).y + 19) * SJ }, APPROCHE = 899, CHANGE = 953;
export const PASSE = [847, 853.5, 860, 866.5, 873];
export const Journal: React.FC = () => {
  const t = useI(); if (t < RETIRE + 5 || t >= F.logo) return null;
  const p = passe(t, APPROCHE), v = voyage(p, LISTE, LIGNE), autres = 1 - borne((p - 0.15) / 0.75), q = BOITES["attend-q3"], c = arrive(t, CHANGE, 9);
  const voile = (n: number) => (n === 3 ? 1 : 1 - (n === 2 || n === 4 ? 0.7 : 1) * (1 - autres));
  return <div style={{ position: "absolute", inset: 0, opacity: 1 - sortie(t), clipPath: `inset(${FEUILLE.y}px ${LA - FEUILLE.x - FEUILLE.l}px ${HA - FEUILLE.y - FEUILLE.h}px ${FEUILLE.x}px round 14px)` }}>
    <Pose v={v} l={J.l} h={J.h}>
      {[1, 2, 3, 4, 5].map((n) => { const b = jb(n), a = leve(t, PASSE[n - 1] + 2, 9); return a <= 0 ? null : <Vue key={n} nom={n === 3 ? "attend-activite-0" : "attend-activite"} o={borne(a * 2) * voile(n)} style={{ clipPath: `inset(${b.y}px 0 ${J.h - b.y - b.h}px 0)`, transform: `translateX(${(1 - a) * 26}px)` }} />; })}
      {t > CHANGE - 9 && <i style={{ position: "absolute", left: q.x - 2, top: q.y - 2.2, width: q.l + 4.4, height: 18.4, borderRadius: 4, background: PECHE, clipPath: `inset(0 calc(${(1 - leve(t, CHANGE - 8, 8)) * 100}% + ${c * 7.2}px) 0 0 round 4px)` }} />}
      <div style={{ position: "absolute", left: 0, top: q.y - 1.6, width: J.l, height: q.h + 3.2, overflow: "hidden", opacity: borne(leve(t, PASSE[2] + 2, 9) * 2) }}><div style={{ position: "absolute", left: (1 - leve(t, PASSE[2] + 2, 9)) * 26, top: 1.6 - q.y }}>{[0, 1].map((n) => (n ? c > 0 : c < 1) && <Vue key={n} nom={"attend-qui-" + n} style={{ clipPath: "none", transform: `translateY(${n ? (1 - c) * 18 : -c * 18}px)` }} />)}</div></div>
    </Pose></div>;
};
const xi = LISTE.x + 12 * LISTE.s, yi = (k: number) => LISTE.y + (51.844 * k + 22) * LISTE.s;
export const GUIDE_JOURNAL: Cle5[] = [[RETIRE + 2, PASSE[0] - 0.5, xi, yi(0), 25], ...[1, 2, 3, 4].map((k) => [PASSE[k] - 5, PASSE[k] - 0.5, xi, yi(k), 25] as Cle5), [PASSE[4] + 1.5, PASSE[4] + 6, xi, yi(4), 15], [PASSE[4] + 1.5, PASSE[4] + 17, LISTE.x + 187 * LISTE.s + 38, LISTE.y + (jb(3).y + 19) * LISTE.s, 19, [[xi, FEUILLE.y + FEUILLE.h - 11], [LISTE.x + 187 * LISTE.s + 38, FEUILLE.y + FEUILLE.h - 11]]], [APPROCHE + 19.9, APPROCHE + 19.95, LIGNE.x + (187 + 38 / LISTE.s) * SJ, MILIEU, (19 / LISTE.s) * SJ]];
/** Pendant que la ligne grossit, elle emporte le guide : il reste au bout du nom. */
export const suitLaLigne = (t: number, g: { x: number; y: number; r: number }) => { if (t < APPROCHE || t >= APPROCHE + 19.9) return g; const v = voyage(passe(t, APPROCHE), LISTE, LIGNE), k = v.s / LISTE.s; return { x: v.x + (g.x - LISTE.x) * k, y: v.y + (g.y - LISTE.y) * k, r: g.r * k }; };
export { APPROCHE, BAS, CHANGE, LACHE, niveau, PRISE, YS };
