import { ArrowRight, Bell, Boxes, CalendarClock, ChevronsUpDown, CircleCheck, CirclePlus, Clock, Droplet, FileCheck, FileInput, FileText, Folder, Funnel, LucideIcon, Mail, Package, PenLine, Plus, Send, ShoppingCart, Truck, Wallet, X } from "lucide-react";
import React from "react";
import { arrive, borne, Cles, CREME, Curseur, ENCRE, GRIS, O, Rond, T, TRAIT } from "../extrait/base";
import { piste } from "./suit";
import { Camera, TITRE } from "../extrait/Extrait";
import { B, Barre, Bord, BOUTON, Cadre, Case, CREME2, HF, Ic, LF, Menu, trace, Vignette } from "../extrait/logiciel";
import * as D from "./mesures";
import { M, PlanI, Recul, useI } from "./pieces";
import { MONO } from "../../kit/theme";

/** Le mot orange d’un titre : même graisse que le reste. */
export const OR: React.CSSProperties = { color: "#ef7f42" };
/** L'étiquette orange d'une phrase. Hauteur et corps relevés sur la référence : 55 et 32 à côté d'un titre de 42 ; 62 et 42 à côté d'un titre de 64. */
export const Cle: React.FC<{ de: number; t: number; children: React.ReactNode }> = ({ de, t, children }) => { const i = useI(), e = arrive(i, de, 9), h = 55 + (t - 41.7) * 0.31, c = 32 + (t - 41.7) * 0.45; return <span style={{ display: "inline-flex", alignItems: "center", height: h, padding: `0 ${c * 0.62}px`, borderRadius: 9.5, background: O, color: CREME2, fontSize: c, fontWeight: 600, letterSpacing: "-.045em", opacity: borne((i - de + 0.4) / 1.8), transform: `translateX(${(1 - e) * 30}px) scale(${0.84 + 0.16 * e})`, transformOrigin: "0 50%" }}>{children}</span>; };
/** Une phrase seule au centre, qui s'approche, tient, puis part vers le haut. */
export const Phrase: React.FC<{ s: number; y: number; t: number; mots: [string, number][]; cle: string; q: number; noir?: boolean }> = ({ s, y, t, mots, cle, q }) => (
  <Recul s={s} dy={y}><div style={{ position: "absolute", left: 0, width: 1280, top: 360 - t, height: 2 * t, display: "flex", alignItems: "center", justifyContent: "center", gap: t * 0.27, fontSize: t, ...TITRE, color: "#111214" }}><span style={{ display: "flex", gap: t * 0.2 }}>{mots.map(([m, d]) => <M key={m} de={d} dy={t * 0.42}>{m}</M>)}</span><Cle de={q} t={t}>{cle}</Cle></div></Recul>
);
export const NeSaisissez: React.FC = () => { const i = useI(); return <PlanI de={634} a={705}><Phrase s={piste(i, D.STOP_S)} y={piste(i, [[688, 0], [690, 0], [691, -0.5], [692, -1.3], [693, -2.3], [694, -3.5], [695, -4.9], [696, -6.8], [697, -9.3], [698, -12.2], [699, -16.1], [700, -21.2], [701, -28.2], [702, -37.8], [703, -52.7], [704, -77.4], [705, -116]])} t={64} mots={[["Ne", 633.4], ["saisissez", 641], ["plus", 651], ["rien", 660]]} cle="deux fois." q={672} /></PlanI>; };

/* ── Pièces des écrans ── */
export const Fond: React.FC = () => <i style={{ position: "absolute", left: 193, top: 38, width: 825, height: HF - 46, background: CREME }} />;
/** La page défile tout entière, barre du haut comprise. */
const Zone: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, clipPath: "inset(38px 1px 1px 193px round 0 0 19px 0)" }}><div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, transform: `translateY(${-y}px)` }}><Barre titre="Votre entreprise" />{children}</div></div>;
/** Une étiquette de tableau : fond teinté, filet, coins peu arrondis (`rond` : la gélule des titres). */
export const Puce: React.FC<{ x?: number; y?: number; vif?: boolean; rond?: boolean; t?: number; children: string }> = ({ x, y, vif, rond, t = 10.3, children }) => { const h = Math.round(t * 1.8 * 2) / 2; return <span style={{ position: x === undefined ? "relative" : "absolute", left: x, top: y === undefined ? undefined : y - h / 2 + 0.9, display: "inline-block", boxSizing: "border-box", height: h, padding: `0 ${t * (rond ? 0.72 : 0.78)}px`, borderRadius: rond ? h / 2 : 6, background: vif ? "#fdf0e5" : "#f5f5f3", border: `1px solid ${vif ? "#f4cfb2" : "#e4e4e1"}`, color: vif ? "#dc7434" : "#85878a", fontSize: t, fontWeight: rond ? 500 : 600, lineHeight: `${h - 1.2}px`, whiteSpace: "nowrap" }}>{children}</span>; };
/** Le titre d'une colonne et son tri, ou son filtre posé devant. */
const Tete: React.FC<{ x: number; y: number; filtre?: boolean; children: string }> = ({ x, y, filtre, children }) => <div style={{ position: "absolute", left: x, top: y, transform: "translateY(calc(-50% + .8px))", display: "flex", alignItems: "center", gap: filtre ? 7.5 : 13, fontSize: 11.9, fontWeight: 500, lineHeight: 1.25, color: "#2b2d31", whiteSpace: "nowrap" }}>{filtre && <Funnel size={13} strokeWidth={1.7} color="#2b2d31" />}{children}{!filtre && <ChevronsUpDown size={12} strokeWidth={2} color="#3a3d41" />}</div>;
export const Titre: React.FC<{ y?: number; t?: number; sous?: string; children: string }> = ({ y = 118, t = 28.4, sous, children }) => <><T x={218} y={y} t={t} g={700} e={-0.02}>{children}</T>{sous && <T x={218} y={145} t={11.35} c={GRIS}>{sous}</T>}</>;
const Champ: React.FC<{ y: number; children: string }> = ({ y, children }) => <B x={218.5} y={y} l={174.5} h={28.5} r={6} f="#fffefa" b="#e8e8e5"><T x={9.5} y={13.2} t={11.35} c="#8f9193">{children}</T></B>;
export const FILET = "#e8e8e6";

/* ── Ventes : la ligne du devis signé se remplit toute seule ── */
const XV = [218.5, 423, 519, 624, 727, 820, 903, 1010], TV = ["Devis", "Dépôt", "Montant", "Livraison", "Facture", "Stock", "Écriture"];
type Vente = { l: string[]; e: string; d: string; m: string; p: string; h: number; s: number; suite?: [string, string, string, string] };
const VENTES: Vente[] = [
  { l: ["Devis D-0312", "38 articles pour", "Lemaire SAS"], e: "Signé", d: "Nord", m: "2\u00a0150,00 €", p: "1,7 % des ventes", h: 85.5, s: 0, suite: ["BL-0871", "F-2054", "−38", "Passée"] },
  { l: ["Devis D-0314", "24 articles pour", "Bertin & Cie"], e: "Brouillon", d: "Nord", m: "1\u00a0384,32 €", p: "1,1 % des ventes", h: 85.5, s: 1 },
  { l: ["Devis D-0311", "pour Roux Conseil"], e: "Signé", d: "Sud", m: "1\u00a0920,00 €", p: "1,5 % des ventes", h: 70.5, s: 2, suite: ["BL-0870", "F-2053", "−12", "Passée"] },
  { l: ["Devis D-0310", "60 articles pour", "Plomberie Garnier"], e: "Signé", d: "Nord", m: "940,00 €", p: "0,7 % des ventes", h: 85.5, s: 3, suite: ["BL-0869", "F-2052", "−60", "Passée"] },
  { l: ["Devis D-0309", "16 articles pour", "Menuiserie Roux"], e: "Signé", d: "Sud", m: "3\u00a0860,40 €", p: "3 % des ventes", h: 85.5, s: 4, suite: ["BL-0868", "F-2049", "−16", "Passée"] },
];
const QV = [751, 756, 764, 770];
const LigneVente: React.FC<{ v: Vente; k: number; leve?: number }> = ({ v, k, leve = 0 }) => {
  const i = useI(), c = v.h / 2, n = v.l.length, haut = c - (n * 15.3 + 19) / 2;
  return <div style={{ position: "absolute", left: 0, top: 0, width: XV[7] - 218.5, height: v.h }}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: leve ? `translateX(${-5 * leve}px)` : undefined }}><Vignette s={v.s} x={13.5} y={c} l={64.5} h={38} />{v.l.map((t, j) => <T key={t} x={88} y={haut + 7.6 + j * 15.3} t={11.35} g={500}>{t}</T>)}<Puce x={88} y={haut + n * 15.3 + 11.4} t={9.4} rond vif={v.e === "Signé"}>{v.e}</Puce></div>
    <T x={XV[1] - 218.5 + 13.5} y={c} t={11.6} c={GRIS}>{v.d}</T><T m x={XV[2] - 218.5 + 13.5} y={c - 7.5} t={11.7} g={600} c="#ee8447">{v.m}</T><T x={XV[2] - 218.5 + 13.5} y={c + 9} t={9.2} c={GRIS}>{v.p}</T>
    {[0, 1, 2, 3].map((j) => { const x = XV[3 + j] - 218.5 + 13.5, p = k ? (v.suite ? 1 : 0) : arrive(i, QV[j], 7), o = k ? p : borne((i - QV[j]) / 2.4); return <React.Fragment key={j}>{o < 1 && <T m x={x} y={c} t={11.7} c="#b9bbbd" style={{ opacity: 1 - o }}>—</T>}{v.suite && o > 0 && <div style={{ opacity: o, transform: `translateY(${(1 - p) * 9}px)` }}><T m x={x} y={c} t={11.7} c="#1b1c1f">{v.suite[j]}</T></div>}</React.Fragment>; })}
    {XV.slice(1, 7).map((x) => <i key={x} style={{ position: "absolute", left: x - 218.5, top: 0, width: 1, height: v.h, background: FILET }} />)}
  </div>; };
const HAUT_V = 424, YV = VENTES.map((_, k) => VENTES.slice(0, k).reduce((a, v) => a + v.h, HAUT_V));
const PageVentes: React.FC<{ y: number; actif: number }> = ({ y, actif }) => (
  <Cadre><Menu actif={actif} /><Fond /><Zone y={y}>
    <Titre sous="De chaque devis à son écriture comptable">Ventes</Titre>
    {([[218, 236, "128\u00a0400 €", "Ventes du mois"], [466, 164, "22", "Devis signés"], [642, 164, "42", "Factures"], [818, 177, "38", "Articles livrés"]] as const).map(([x, l, v, nom]) => <Case key={nom} x={x} l={l} v={v} nom={nom} />)}
    <T x={606.5} y={306} t={11.35} c="#808285" a="c"><b style={{ fontWeight: 600, color: ENCRE }}>22</b> devis signés et <b style={{ fontWeight: 600, color: ENCRE }}>42</b> factures ce mois-ci, sans rien ressaisir.</T>
    <Champ y={336.7}>Chercher un client…</Champ>
    <div style={{ position: "absolute", left: 218.5, top: 384.5, width: 776.5, height: 452, borderRadius: 8, overflow: "hidden", background: "#fffefa", boxShadow: `inset 0 0 0 1px ${FILET}` }}><div style={{ position: "absolute", left: -218.5, top: -384.5 }}>
      {TV.map((t, k) => <Tete key={t} x={XV[k] + 21} y={404.5}>{t}</Tete>)}
      {VENTES.map((v, k) => <div key={v.m} style={{ position: "absolute", left: 218.5, top: YV[k] }}><i style={{ position: "absolute", left: 0, top: 0, width: 777, height: 1, background: FILET }} /><LigneVente v={v} k={k} /></div>)}</div></div>
  </Zone></Cadre>
);
/** Les mots posés à gauche de la fenêtre appartiennent au même décor : la caméra les emporte. */
const Cote: React.FC<{ x: number; y: number; t: number; children: React.ReactNode }> = ({ x, y, t, children }) => <div style={{ position: "absolute", left: x, top: y, fontSize: t, ...TITRE, color: "#1d1f22" }}>{children}</div>;
const L: React.CSSProperties = { display: "flex", gap: ".2em" };
/** Trajectoires de la pointe du curseur, à l'écran. */
const CURV: Cles = [[704, 639], [706, 628], [708, 620], [710, 616], [712, 610], [714, 606], [716, 603], [718, 600], [720, 599], [722, 598], [726, 597], [730, 585], [732, 573], [734, 551], [736, 513], [737, 481], [738, 437], [740, 290], [741, 197], [742, 127], [743, 58], [744, -25], [745, -123]], CURY: Cles = [[704, 780], [706, 718], [708, 675], [710, 639], [712, 610], [714, 591], [716, 576], [718, 567], [720, 559], [722, 555], [726, 550], [730, 547], [732, 545], [734, 544], [736, 544], [737, 542], [738, 540], [740, 535], [741, 530], [742, 518], [743, 499], [744, 468], [745, 426]], CURK: Cles = [[704, 1.18], [706, 1.18], [708, 1.18], [710, 1.18], [712, 1.18], [714, 1.17], [716, 1.17], [718, 1.15], [720, 1.05], [722, 0.97], [726, 0.96], [730, 1.05], [732, 1.13], [734, 1.15], [736, 1.15], [737, 1.14], [738, 1.13], [740, 1.1], [741, 1.07], [742, 1.04], [743, 1.02], [744, 1], [745, 1]];
/** Défilement de la page, relevé sur la référence. */
const DV: Cles = [[725, 0], [728, 1], [730, 2.8], [733, 8], [735, 14], [736, 17.8], [737, 22.8], [738, 29], [739, 36.4], [740, 45.4], [741, 57], [742, 73.4], [743, 97], [744, 126.5], [745, 155], [746, 176.5], [747, 192.2], [748, 203.4], [750, 220], [753, 235.4], [757, 244.6], [762, 248.4], [770, 249.8]];
export const FilmVentes: React.FC = () => {
  const i = useI(); if (i < 705 || i >= 797) return null;
  const s = piste(i, D.VS), x = piste(i, D.VX), y = piste(i, D.VY), page = borne((i - 721) / 8), d = piste(i, DV), ligne = piste(i, [[717, 0], [719, 0.02], [720, 0.06], [721, 0.12], [722, 0.22], [723, 0.35], [724, 0.57], [725, 0.98], [726, 1.4], [727, 1.62], [728, 1.76], [729, 1.85], [730, 1.91], [732, 1.97], [735, 2]]), leve = piste(i, [[745, 0], [747, 0.03], [748, 0.07], [750, 0.16], [752, 0.32], [754, 0.52], [756, 0.73], [758, 0.85], [760, 0.91], [764, 0.97], [770, 1]]), presse = arrive(i, 720.6, 2) - arrive(i, 723, 4);
  return <PlanI de={705} a={797}><Camera s={s} x={x} y={y}>
    {i < 730 && <Bord m={300} trait={1} actif={ligne} />}{page > 0 && <div style={{ opacity: page }}><PageVentes y={d} actif={ligne} /></div>}
    {i < 750 && <Cote x={-177} y={102.4} t={22}><div style={L}><M de={705.4} dy={7}>Un</M><M de={709.4} dy={7}>devis</M><M de={714} dy={7}>signé</M></div><div style={{ ...L, ...OR }}><M de={720.6} dy={7}>devient</M><M de={725.6} dy={7}>facture,</M></div></Cote>}
    {i > 743 && <div style={{ position: "absolute", left: 0, width: 1150, top: -72, height: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 7.6, fontSize: 37.7, ...TITRE, color: "#1d1f22" }}><M de={744.4}>et</M><M de={747.4}>le</M><M de={750.4}>stock</M><M de={754.6} style={OR}>se</M><M de={757.6} style={OR}>met</M><M de={760.6} style={OR}>à</M><M de={763.6} style={OR}>jour.</M></div>}
    {leve > 0.005 && <div style={{ position: "absolute", left: 218.5, top: HAUT_V - d, width: XV[7] - 218.5, height: VENTES[0].h, transformOrigin: "374px 42.75px", transform: `scale(${1 + 0.2 * leve},${1 + 0.17 * leve})`, borderRadius: 11, background: "#fffefa", boxShadow: `0 0 15px 5px rgba(247,146,78,${0.62 * leve}), 0 0 40px 13px rgba(249,170,106,${0.46 * leve})` }}><LigneVente v={VENTES[0]} k={0} leve={leve} /></div>}
  </Camera>{i < 746 && <Curseur x={piste(i, CURV)} y={piste(i, CURY)} a={piste(i, [[730, 0], [732, 2], [734, 5], [736, 10], [738, 20], [740, 34], [741, 42], [743, 58], [745, 70]])} k={piste(i, CURK)} />}</PlanI>;
};

/* ── Stock : l'article qui va manquer se voit d'un coup d'œil ── */
/** Une chaîne : un nombre, son nom, puis la flèche et ce qui la fait avancer. */
type Maillon = [string, string, string?];
type Art = { I: LucideIcon; n: string; q: string; pil: string; v: number[]; c: Maillon[][] };
/** Relevé jour après jour : de petites secousses, jamais une courbe lisse. */
const secousse = (n: number, f: (t: number) => number, a: number, g: number) => Array.from({ length: n }, (_, k) => Math.max(4, f(k / (n - 1)) + a * (0.5 * Math.sin(k * 1.9 + g) + 0.34 * Math.sin(k * 3.7 + g * 2.3) + 0.3 * Math.sin(k * 0.83 + g * 4.1))));
const ARTICLES: Art[] = [
  { I: Droplet, n: "Cartouche d’encre noire", q: "12", pil: "Bientôt épuisé", v: secousse(64, (t) => (t < 0.38 ? 66 + 26 * Math.sin((t / 0.38) * 1.62) : t < 0.46 ? 91 - ((t - 0.38) / 0.08) * 86 : 0), 2.4, 0.4).map((v, k) => (k > 29 ? 5 : v)), c: [[["24", "Demandées"], ["12", "En stock", "50 %"], ["200", "En route", "auto"]], [["212", "À l’arrivée", "26 nov."]]] },
  { I: Folder, n: "Classeur à levier", q: "264", pil: "Suffisant", v: secousse(56, (t) => 82 - 38 * t + 9 * Math.sin(t * 7), 9, 1.7), c: [[["120", "Demandés"], ["264", "En stock", "100 %"], ["150", "En route", "auto"]], [["414", "À l’arrivée", "26 nov."]]] },
  { I: FileText, n: "Ramette A4", q: "118", pil: "Suffisant", v: secousse(56, (t) => (t < 0.42 ? 62 - 60 * t : 92 - 34 * (t - 0.42)), 8, 3.2), c: [[["6", "Demandées"], ["118", "En stock", "100 %"], ["10", "En route", "auto"]], [["128", "À l’arrivée", "26 nov."]]] },
  { I: Mail, n: "Enveloppes C4", q: "86", pil: "Suffisant", v: secousse(56, (t) => 70 - 12 * t + 6 * Math.sin(t * 5 + 1), 11, 5.1), c: [[["4", "Demandées"], ["86", "En stock", "100 %"], ["0", "En route", "—"]]] },
];
const Article: React.FC<{ a: Art; k: number }> = ({ a, k }) => { const i = useI(), d = trace(a.v, 338, 46, 100), p = piste(i, [[816 + k, 0], [822 + k, 0.22], [830 + k, 0.62], [838 + k, 0.92], [844 + k, 1]]), vif = !k, c = vif ? "#ee7a3a" : "#a7a6a3"; return (
  <B x={218 + (k % 2) * 398} y={218 + (k >> 1) * 260.6} l={379} h={a.c.length > 1 ? 240.5 : 208} r={11} b="#e7e8e7">
    <B x={20.5} y={20} l={21.5} h={21.5} r={5} f={vif ? "#fdece0" : "#f5f4f2"} /><Ic I={a.I} x={31.2} y={30.7} t={13} e={1.9} c={vif ? "#e8743a" : "#8f8e8b"} /><T x={50} y={30.4} t={12.6} g={600}>{a.n}</T>
    <span style={{ position: "absolute", right: 19, top: 22, height: 17, padding: "0 7px", borderRadius: 9, background: vif ? "#fdf0e6" : "#f5f5f4", color: vif ? "#dc7434" : "#7d7f82", fontSize: 9.95, lineHeight: "17px", whiteSpace: "nowrap" }}>{a.pil}</span>
    <T x={20} y={60.5} t={26} g={300} e={-0.04}>{a.q} en stock</T>
    <svg width={338} height={46} style={{ position: "absolute", left: 20.5, top: 106.5, overflow: "visible" }}><defs><linearGradient id={`s${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".2" /><stop offset="1" stopColor={c} stopOpacity=".02" /></linearGradient><clipPath id={`c${k}`}><rect x={-4} y={-20} width={4 + 346 * p} height={90} /></clipPath></defs>
      <g clipPath={`url(#c${k})`}><path d={`${d}L338,46L0,46Z`} fill={`url(#s${k})`} /><path d={d} fill="none" stroke={c} strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round" /></g></svg>
    {a.c.map((L, r) => <div key={r} style={{ position: "absolute", left: 20, top: 162 + r * 31.8, height: 28, display: "flex", alignItems: "center", gap: 9.5, fontSize: 11.1, whiteSpace: "nowrap" }}>{L.map(([v, t, q]) => <React.Fragment key={t}>
      {q && <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }}><ArrowRight size={10} strokeWidth={1.8} color="#6f7174" /><span style={{ padding: "0 5px", height: 11.5, borderRadius: 6, background: "#f5f5f4", color: "#6d6f72", fontSize: 7.9, lineHeight: "11.5px" }}>{q}</span></span>}
      <span style={{ color: "#85878a", lineHeight: "28px" }}><b style={{ fontWeight: 600, color: ENCRE, marginRight: 5.5 }}>{v}</b>{t}</span></React.Fragment>)}</div>)}
  </B>); };
const RAYONS: [LucideIcon, string][] = [[Droplet, "Encre"], [FileText, "Papier"], [Folder, "Classement"], [Mail, "Enveloppes"], [PenLine, "Écriture"], [Boxes, "Divers"]];
const PageStock: React.FC<{ y: number; actif: number }> = ({ y, actif }) => (
  <Cadre><Menu actif={actif} /><Fond /><Zone y={y}><Titre sous="Chaque article par dépôt, avec ce qui est en route">Stock</Titre>
    <i style={{ position: "absolute", left: 218, top: 200.5, width: 777, height: 1, background: FILET }} />
    <div style={{ position: "absolute", left: 218, top: 167, height: 34, display: "flex", gap: 23, fontSize: 11.3, fontWeight: 500, lineHeight: "33px", color: "#8b8d90", whiteSpace: "nowrap" }}><span style={{ color: ENCRE, padding: "0 3px", boxShadow: "inset 0 -1.6px 0 #ee7a3a", marginRight: -3 }}>Tous les articles</span>{RAYONS.map(([I, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 5 }}><I size={13} strokeWidth={1.8} color="#e3a988" />{t}</span>)}</div>
    {ARTICLES.map((a, k) => <Article key={a.n} a={a} k={k} />)}</Zone></Cadre>
);
const CUSX: Cles = [[797, 669], [798, 664], [799, 659], [800, 655], [802, 650], [804, 646], [806, 643], [808, 641], [810, 639], [812, 637], [815, 632], [818, 623], [820, 608], [822, 583], [824, 527], [825, 475], [826, 385], [827, 205], [828, 92], [829, -52], [830, -202]], CUSY: Cles = [[797, 698], [798, 632], [799, 580], [800, 544], [802, 498], [804, 468], [806, 449], [808, 436], [810, 427], [812, 420], [815, 413], [818, 409], [820, 407], [822, 403], [824, 396], [825, 391], [826, 384], [827, 364], [828, 353], [829, 335], [830, 315]], CUSK: Cles = [[797, 1.18], [798, 1.18], [799, 1.18], [800, 1.18], [802, 1.18], [804, 1.18], [806, 1.18], [808, 1.18], [810, 1.14], [812, 1.05], [815, 0.96], [818, 0.96], [820, 0.98], [822, 1.03], [824, 1.07], [825, 1.05], [826, 0.98], [827, 0.88], [828, 0.81], [829, 0.76], [830, 0.74]];
export const FilmStock: React.FC = () => {
  const i = useI(); if (i < 797 || i >= 864) return null;
  const page = borne((i - 814) / 8.5), ligne = piste(i, [[809, 0], [811, 0.05], [812, 0.11], [813, 0.21], [814, 0.34], [815, 0.53], [816, 0.87], [817, 1.5], [818, 2.13], [819, 2.48], [820, 2.68], [821, 2.79], [822, 2.88], [823, 2.94], [824, 2.98], [826, 3]]), d = piste(i, [[819, 0], [822, 1], [826, 4.6], [828, 7.2], [830, 10.6], [831, 13], [832, 16.4], [833, 20.8], [834, 26.4], [835, 34.2], [836, 45.4], [837, 59.4], [838, 73], [839, 84], [840, 92], [842, 102], [844, 108.4], [847, 114], [850, 117.4], [856, 119.2], [864, 119.6]]), presse = arrive(i, 812.6, 2) - arrive(i, 815, 4);
  return <PlanI de={797} a={864}><Camera s={piste(i, D.KS)} x={piste(i, D.KX)} y={piste(i, D.KY)}>
    {i < 823 && <Bord m={300} trait={1} actif={ligne} />}{page > 0 && <div style={{ opacity: page }}><PageStock y={d} actif={ligne} /></div>}
    {i < 834 && <Cote x={-177} y={186} t={22}><div style={L}><M de={797.4} dy={7}>Et</M><M de={802.4} dy={7}>sachez</M></div><div style={{ ...L, ...OR }}><M de={807} dy={7}>quels</M><M de={812.6} dy={7}>articles</M></div></Cote>}
    {i > 828 && <Cote x={1062} y={213} t={55.8}><div style={L}><M de={829.6} dy={20}>vont</M><M de={833.6} dy={20}>bientôt</M></div><div style={{ ...L, ...OR }}><M de={839} dy={20}>manquer.</M></div></Cote>}
  </Camera>{i < 831 && <Curseur x={piste(i, CUSX)} y={piste(i, CUSY)} a={piste(i, [[820, 0], [822, 2], [824, 4.5], [826, 8], [828, 14], [830, 20]])} k={piste(i, CUSK)} />}</PlanI>;
};

/* ── Achats : suivre une commande, de l'alerte de stock à la comptabilité ── */
const XA = [219, 271, 405.5, 512, 784.5, 875, 995], TA = ["", "Fournisseur", "Commande", "Articles", "Dépôt", "État"], HA = 45;
const ACHATS: [string, string, string, string, string, number][] = [
  ["BC-0121", "Mobilier Carpentier", "6 chaises de bureau", "Sud", "Préparée", 0], ["BC-0120", "Imprimerie Vidal", "4 000 étiquettes adhésives", "Nord", "Envoyée", 0], ["BC-0119", "Papeteries Dumas", "200 cartouches d’encre noire", "Nord", "Reçue", 1], ["BC-0118", "Emballages Roche", "300 cartons doubles", "Nord", "Reçue", 1],
  ["BC-0117", "Fournitures Lebrun", "12 lampes de bureau", "Sud", "Reçue", 1], ["BC-0116", "Papeteries Dumas", "40 boîtes d’archives", "Nord", "Reçue", 1], ["BC-0115", "Éclairage Bonnet", "24 ampoules", "Sud", "Reçue", 1], ["BC-0114", "Imprimerie Vidal", "500 pochettes à rabat", "Nord", "Reçue", 1], ["BC-0113", "Emballages Roche", "20 rouleaux adhésifs", "Nord", "Reçue", 1]];
const LigneAchat: React.FC<{ k: number }> = ({ k }) => { const [a, b, d, e, f, ok] = ACHATS[k], I = ok ? CircleCheck : CirclePlus; return <div style={{ position: "absolute", left: 0, top: 0, width: 776, height: HA }}>
  <I size={16.5} strokeWidth={1.6} color={ok ? "#b9703c" : "#b7b9ba"} style={{ position: "absolute", left: 17.5, top: HA / 2 - 8.2 }} />
  <T x={XA[1] - 205} y={HA / 2} t={11.9} g={500}>{b}</T><T m x={XA[2] - 205} y={HA / 2 + 0.7} t={10.9} c="#86888b">{a}</T><T x={XA[3] - 205} y={HA / 2} t={11.9} c="#808285">{d}</T><Puce x={XA[4] - 205} y={HA / 2}>{e}</Puce><Puce x={XA[5] - 205} y={HA / 2} vif={!!ok}>{f}</Puce>
  {XA.slice(1, 6).map((x) => <i key={x} style={{ position: "absolute", left: x - 219, top: 0, width: 1, height: HA, background: FILET }} />)}</div>; };
const PageAchats: React.FC<{ y: number; k: number; vif: number }> = ({ y, k: c, vif }) => (
  <Cadre><Menu actif={4} /><Fond /><Zone y={y}><Titre y={121} t={23.6}>Achats</Titre>
    <B x={844} y={108.5} l={151} h={28.5} r={6} f={BOUTON} /><Plus size={12.5} strokeWidth={2} color={CREME2} style={{ position: "absolute", left: 857, top: 116.5 }} /><T x={876.5} y={122.6} t={11.25} g={500} c={CREME2}>Nouvelle commande</T>
    {([["En cours", Math.round(3 * c) + "", ShoppingCart], ["Livraisons attendues", Math.round(2 * c) + "", CalendarClock], ["Factures reçues", Math.round(9 * c) + "", FileInput], ["Commandé ce mois", `${Math.round(14870 * c).toLocaleString("fr-FR").replace(/\s/g, "\u00a0")} €`, Wallet]] as [string, string, LucideIcon][]).map(([a, b, I], k) => <B key={a} x={218.5 + k * 197} y={157.5} l={184.5} h={105.5} r={11} b="#e7e8e7"><T x={20} y={27.5} t={11.5} c="#7b7d80">{a}</T><T x={20} y={54} t={25} g={500} e={-0.05}>{b}</T><B x={135} y={19.5} l={29} h={29} r={7} f="#fdf1e7" /><Ic I={I} x={149.5} y={34} t={15.5} e={1.8} c="#ea8d52" /></B>)}
    <i style={{ position: "absolute", left: 218.5, top: 309.5, width: 776.5, height: 1, background: FILET }} />
    <div style={{ position: "absolute", left: 218.5, top: 276, height: 34, display: "flex", gap: 22, fontSize: 11.35, fontWeight: 500, lineHeight: "33px", color: "#808285", whiteSpace: "nowrap" }}>{([["Toutes", "24"], ["À envoyer", "1"], ["En route", "2"], ["Reçues", "21"]] as const).map(([a, b], k) => <span key={a} style={k ? undefined : { color: ENCRE, padding: "0 3px", marginRight: -3, boxShadow: "inset 0 -1.6px 0 #ee7a3a" }}>{a}<span style={{ marginLeft: 9.5, fontWeight: 450, color: "#808285" }}>{b}</span></span>)}</div>
    <Champ y={336.5}>Chercher un fournisseur…</Champ>
    <B x={219} y={388} l={776} h={41.5 + HA * 9} r={8} f="#fffefa" b={FILET} />{TA.map((t, k) => t && <Tete key={t} x={XA[k] + 22} y={409} filtre={k > 3}>{t}</Tete>)}
    {ACHATS.map((_, k) => <div key={k} style={{ position: "absolute", left: 219, top: 429.5 + k * HA }}><i style={{ position: "absolute", left: 0, top: 0, width: 776, height: 1, background: FILET }} />{(k !== 2 || vif < 0.003) && <LigneAchat k={k} />}</div>)}
    {vif > 0.003 && <div style={{ position: "absolute", left: 219, top: 429.5 + 2 * HA, width: 776, height: HA, background: "#fffefb", boxShadow: `0 0 0 1px rgba(226,226,223,${vif})`, transformOrigin: "173px 50%", transform: `scale(${1 - 0.024 * vif})` }}><LigneAchat k={2} /></div>}
  </Zone></Cadre>
);
/** Une notification en verre clair. */
export const Avis: React.FC<{ l: number; h: number; titre: string; texte: string[]; quand: string }> = ({ l, h, titre, texte, quand }) => <div style={{ position: "relative", width: l, height: h, borderRadius: 30, background: "linear-gradient(180deg,rgba(252,252,252,.95),rgba(247,247,247,.93))", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.95), inset 0 -8px 18px -10px rgba(255,255,255,1), 0 0 0 1px rgba(30,30,30,.045), 0 26px 52px -20px rgba(40,25,15,.24)" }}>
  <span style={{ position: "absolute", left: 27, top: 25, width: 67, height: 67, borderRadius: 17, background: "linear-gradient(160deg,#fa8a4e,#f06b2b)", display: "grid", placeItems: "center" }}><Rond r={30} signe="#fff" fond="transparent" /></span>
  <T x={121} y={43} t={25.5} g={650} e={-0.032}>{titre}</T>{texte.map((t, k) => <T key={t} x={121} y={76 + k * 33.5} t={25.5} e={-0.032} c="#222427">{t}</T>)}<T x={l - 24} y={41} t={18.5} c="#a6a6a6" a="d">{quand}</T></div>;
const ETAPES: [LucideIcon, string, string, string, string, string, string?][] = [
  [Bell, "Alerte de stock", "Stock", "12 cartouches pour un seuil de 40", "ven. 20 nov.", "9 h 04"], [ShoppingCart, "Commande préparée", "Achats", "200 cartouches, 10 ramettes, 150 classeurs", "ven. 20 nov.", "9 h 05"], [Send, "Commande envoyée", "Achats", "À Papeteries Dumas", "ven. 20 nov.", "10 h 30"], [Truck, "Livraison reçue", "Stock", "Au dépôt nord", "jeu. 26 nov.", "8 h 40"],
  [Package, "Stock mis à jour", "Stock", "212 cartouches d’encre noire", "jeu. 26 nov.", "8 h 40", "+200"], [FileCheck, "Facture rapprochée", "Achats", "Même montant que la commande", "jeu. 26 nov.", "8 h 52", "2\u00a0496,00 €"], [CircleCheck, "Écriture passée", "Comptabilité", "Rien à ressaisir", "jeu. 26 nov.", "8 h 52", "2\u00a0496,00 €"]];
const Panneau: React.FC<{ y: number }> = ({ y }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 534, height: 568, borderRadius: 11, background: "#fffefa", boxShadow: "0 0 0 1px rgba(40,40,40,.09), 0 26px 60px -22px rgba(60,35,18,.24)" }}>
    <span style={{ position: "absolute", left: 18.5, top: 20, width: 41, height: 41, borderRadius: 21, background: "#fdeee1", color: "#ee8143", fontSize: 12.8, fontWeight: 600, display: "grid", placeItems: "center" }}>PD</span><T x={71} y={30.5} t={14.7} g={600}>Papeteries Dumas</T><T x={71} y={51.6} t={13.1} c="#7b7d80">Commande BC-0119, pour le dépôt nord</T>
    <X size={15} strokeWidth={1.6} color="#3b3e41" style={{ position: "absolute", left: 503.5, top: 16.5 }} /><span style={{ position: "absolute", right: 19.5, top: 31 }}><Puce t={11.2} vif>Reçue</Puce></span>
    {([["COMMANDÉ", "200 cartouches"], ["LIVRAISON", "jeu. 26 nov."], ["MONTANT", "2\u00a0496,00 €"]] as const).map(([a, b], k) => <B key={a} x={18.5 + k * 168} y={84} l={160} h={59} r={8} f="#fbfaf8" b="#eae9e6"><T x={11.5} y={15} t={10.2} c="#808285">{a}</T><T x={11.5} y={37.5} t={16.6} g={600}>{b}</T></B>)}
    <i style={{ position: "absolute", left: 0, top: 162.5, width: 534, height: 1, background: FILET }} />
    <div style={{ position: "absolute", left: 0, top: 163.5, width: 534, height: 366.5, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 534, height: 520, transform: `translateY(${-y}px)` }}>
      {ETAPES.map(([I, a, b, c, d, e, q], k) => { const fin = k === 6; return <div key={a} style={{ position: "absolute", left: 0, top: 26 + k * 69 }}>{!fin && <i style={{ position: "absolute", left: 33, top: 22, width: 1, height: 32, background: "#e6e5e2" }} />}<span style={{ position: "absolute", left: 19, top: -7, width: 29, height: 29, boxSizing: "border-box", borderRadius: 15, background: fin ? "#fdeada" : "#faf9f7", border: `${fin ? 1.4 : 1}px solid ${fin ? "#f0a066" : "#e6e4e1"}`, display: "grid", placeItems: "center" }}><I size={15} color={fin ? "#ea8448" : "#2b2d31"} strokeWidth={1.8} /></span>
        <div style={{ position: "absolute", left: 63, top: 2, transform: "translateY(calc(-50% + .9px))", display: "flex", alignItems: "baseline", gap: 8, fontSize: 13, fontWeight: 500, lineHeight: 1.25, whiteSpace: "nowrap", color: fin ? "#ea8448" : ENCRE }}>{a}{q && <span style={{ fontFamily: MONO, fontSize: 10.3, color: "#b4733f" }}>{q}</span>}</div>
        <span style={{ position: "absolute", left: 63, top: 15, display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}><Puce t={11.2} vif>{b}</Puce><span style={{ fontSize: 11.6, color: "#7b7d80", lineHeight: "20px" }}>{c}</span></span>
        <T x={514.5} y={0} t={11.1} g={500} a="d">{d}</T><T x={514.5} y={15} t={10.3} c="#85878a" a="d">{e}</T></div>; })}</div></div>
    <i style={{ position: "absolute", left: 0, top: 530, width: 534, height: 1, background: FILET }} /><Clock size={13} strokeWidth={1.7} color="#808285" style={{ position: "absolute", left: 18.7, top: 543.5 }} /><T x={39} y={549.5} t={11.6} c="#808285">7 étapes, à jour maintenant</T>
  </div>
);
/** La brume orange : teintes relevées de haut en bas, plus dense à droite ; elle monte puis redescend. */
export const Brume: React.FC<{ o: number; y: number }> = ({ o, y }) => { const g = Math.round(24 * (1 - o)); return o > 0.002 ? <i style={{ position: "absolute", left: 0, top: -120, width: 1280, height: 1000, opacity: o, transform: `translateY(${y}px)`, background: `radial-gradient(44% 34% at 80% 71%,rgba(242,${112+g},42,.5),rgba(242,${122+g},48,.26) 48%,transparent),radial-gradient(30% 22% at 47% 70%,rgba(242,${118+g},48,.16),transparent),linear-gradient(180deg,rgba(244,${150+g},58,0) 31%,rgba(244,${146+g},56,.1) 42%,rgba(244,${144+g},55,.22) 48%,rgba(243,${140+g},54,.37) 54%,rgba(243,${131+g},52,.55) 60%,rgba(243,${122+g},50,.71) 66%,rgba(243,${118+g},50,.81) 72%,rgba(243,${118+g},50,.81) 78%,rgba(244,${124+g},56,.76) 83%,rgba(244,${128+g},60,.74))` }} /> : null; };
export const FilmAchats: React.FC = () => {
  const i = useI(); if (i < 864 || i >= 1149) return null;
  const ax = piste(i, D.AX), ay = piste(i, D.AY), as = piste(i, D.AS), d = piste(i, [[930, 0], [934, 2.4], [938, 11], [940, 20], [941, 25.4], [942, 31.4], [943, 38.4], [944, 47], [945, 58.4], [946, 74.4], [947, 97], [948, 119], [950, 145.6], [952, 161.4], [954, 171.4], [957, 180], [962, 185.8], [970, 188.3]]), px = piste(i, D.PX), py = piste(i, D.PY), ps = piste(i, D.PS);
  const brume = piste(i, [[894, 0], [896, 0.05], [898, 0.12], [900, 0.26], [902, 0.5], [904, 0.74], [908, 0.9], [912, 0.96], [918, 1], [935, 1], [940, 0.9], [943, 0.82], [945, 0.64], [947, 0.42], [948, 0.33], [950, 0.17], [953, 0.05], [957, 0]]), bas = piste(i, [[894, 70], [900, 56], [904, 36], [908, 16], [912, 7], [918, 0], [935, 0], [940, 14], [945, 52], [948, 70], [953, 86]]), voile = piste(i, [[899, 0], [901, 0.14], [903, 0.32], [906, 0.42], [912, 0.46], [936, 0.46], [942, 0.36], [945, 0.2], [948, 0.05], [950, 0]]), lueur = piste(i, [[1022, 0], [1026, 0.16], [1030, 0.42], [1034, 0.72], [1038, 0.9], [1044, 1]]);
  const ouvre = borne((i - 976.6) / 2.2), cx = piste(i, [[945, 590], [948, 577], [950, 568], [953, 559], [956, 552], [960, 546], [964, 542], [968, 539], [972, 538], [976, 534], [979, 526], [981, 508], [983, 469], [985, 456], [987, 453], [989, 459], [991, 477], [992, 492], [993, 508], [995, 543]]), cy = piste(i, [[945, 637], [948, 546], [950, 490], [953, 439], [956, 406], [960, 377], [964, 359], [968, 350], [972, 349], [976, 352], [979, 361], [981, 373], [983, 393], [985, 414], [987, 439], [989, 478], [991, 548], [992, 603], [993, 657], [995, 767]]);
  const mot: React.CSSProperties = { fontSize: 41.7, ...TITRE, color: "#111214" }, recul = i > 1118 ? ps : 1;
  return <PlanI de={864} a={1149}>
    <Camera s={as} x={ax} y={ay}><PageAchats y={d} k={piste(i, [[864, 0.3], [866, 0.52], [868, 0.74], [870, 0.88], [873, 0.96], [878, 1]])} vif={piste(i, [[961, 0], [963, 0.2], [965, 0.6], [968, 0.92], [972, 1], [988, 1], [992, 0.6], [997, 0.1], [1000, 0]])} /></Camera>
    {i < 905 && <div style={{ position: "absolute", left: 0, width: 1280, top: 57, height: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 11, ...mot, transform: `translateY(${piste(i, [[864, 46], [865, 28], [866, 16], [868, 10], [870, 7], [874, 3.6], [879, 1.2], [884, 0], [888, -1.6], [891, -4.6], [894, -10.5], [896, -18], [898, -31], [899, -41], [900, -55], [901, -74], [902, -102], [903, -146]])}px)` }}><Cle de={863.4} t={41.7}>Suivez</Cle><span style={{ display: "flex", gap: 9 }}><M de={868}>vos</M><M de={872.6}>commandes.</M></span></div>}
    {voile > 0.002 && <i style={{ position: "absolute", inset: 0, background: "#fff", opacity: voile }} />}
    <Brume o={brume} y={bas} />
    {i > 900 && i < 950 && <div style={{ position: "absolute", left: 339, top: 298.5, width: 602, height: 117, opacity: borne((i - 900.4) / 1.8), transform: `translateY(${piste(i, [[900.4, 150], [901, 118], [902, 82], ...D.APPEL_Y.filter(([t]) => t > 902), [948, -432], [950, -640]])}px) scale(${piste(i, [[900.4, 1.18], [901.4, 1.08], [902.6, 1.01], [904, 1]])})` }}><Avis l={602} h={117} titre="Livraison reçue" texte={["Les 200 cartouches sont au dépôt nord."]} quand="à l’instant" /></div>}
    <Recul s={1}><i style={{ position: "absolute", left: -300, top: -200, width: 1900, height: 1200, opacity: lueur, transformOrigin: "1500px 900px", transform: `scale(${piste(i, [[1022, 0.72], [1036, 0.92], [1050, 1], [1090, 1.04], [1140, 1.05], [1148, 1]])})`, background: "radial-gradient(34% 58% at 84% 77%,rgba(242,110,46,.98) 0,rgba(243,116,54,.95) 30%,rgba(245,142,88,.72) 54%,rgba(249,186,136,.36) 74%,rgba(253,224,196,.12) 89%,transparent),radial-gradient(44% 27% at 66% 84%,rgba(244,124,60,.9) 0,rgba(246,150,92,.62) 34%,rgba(250,192,140,.34) 62%,rgba(253,226,198,.13) 83%,transparent)" }} /></Recul>
    {ouvre > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 534, height: 568, transformOrigin: "0 0", opacity: ouvre, transform: `translate(${px}px,${py}px) scale(${ps})` }}><Panneau y={piste(i, [[1043, 0], [1046, 9], [1048, 26], [1050, 50], [1053, 87], [1056, 112], [1060, 131], [1066, 143], [1074, 148.5], [1084, 150]])} /></div>}
    {i > 946.4 && i < 996 && <Curseur x={cx} y={cy} k={piste(i, [[945, 0.6], [948, 0.6], [950, 0.65], [953, 0.68], [956, 0.69], [960, 0.7], [964, 0.71], [968, 0.7], [972, 0.62], [976, 0.58], [979, 0.58], [981, 0.6], [983, 0.67], [985, 0.7], [987, 0.71], [989, 0.71], [991, 0.71], [992, 0.71], [993, 0.71], [995, 0.71]])} />}
    {i > 1034 && <Recul s={recul}><div style={{ position: "absolute", left: 61, top: 310, ...mot, transform: `translateX(${piste(i, [[1034, -170], [1036, -106], [1037, -83], [1038, -66], [1040, -45], [1042, -31], [1044, -22], [1047, -13], [1051, -7], [1056, -3], [1064, 0]])}px)` }}><div style={L}><M de={1035.4} dy={16}>Voyez</M><M de={1043.4} dy={16} style={OR}>chaque</M><M de={1050} dy={16} style={OR}>étape,</M></div><div style={L}><M de={1060} dy={16}>de</M><M de={1064.6} dy={16}>la</M><M de={1069.4} dy={16}>commande</M><M de={1079.6} dy={16}>à</M><M de={1085} dy={16}>la</M><M de={1091} dy={16}>facture.</M></div></div></Recul>}
  </PlanI>;
};

/* ── 22 devis → 22 commandes → 22 livraisons → 22 factures → Omega ── */
const TT = 57.4, LN = 126, LMOT = [248.1, 571.4, 443.6, 392.3], NOMS = ["devis", "commandes", "livraisons", "factures"], LP = LMOT.map((l) => 38 * 2 + (LN + 34 + l) * TT / 100), JEU = 19, LC = 139;
const XP = LP.map((_, k) => LP.slice(0, k).reduce((a, b) => a + b, 0) + k * (LC + 2 * JEU)), FIN = XP[3] + LP[3];
const NAIT = [1147, 1157, 1170.6, 1180.4], RELIE = [1152, 1161, 1178];
/** La caméra suit la chaîne d’un seul élan : elle s’installe, accélère, puis se pose sur le logo. */
const XCH: Cles = [[1149, 104], [1152, 140], [1156, 158], [1160, 155], [1164, 126], [1168, 58], [1172, -66], [1176, -272], [1180, -545], [1184, -812], [1188, -1000], [1192, -1110], [1196, -1171], [1200, -1202], [1204, -1215], [1210, -1219]];
export const Vingt2: React.FC = () => {
  const i = useI(); if (i < 1149 || i >= 1219) return null;
  const S: Cles = [...D.TUY1_S.filter(([t]) => t <= 1172), [1178, 0.992], [1184, 0.994], [1190, 0.995], [1196, 0.994], [1202, 0.9915]], sc = piste(i, S), g = piste(i, [[1202, 1], [1204, 0.999], [1206, 0.9955], [1208, 0.99], [1210, 0.9825], [1212, 0.9716], [1213, 0.9642], [1214, 0.9546], [1215, 0.9423], [1216, 0.9244], [1217, 0.8996], [1218, 0.8622], [1219, 0.808]]);
  const X = piste(i, XCH);
  return <PlanI de={1149} a={1219}><Recul s={g}><div style={{ position: "absolute", left: 0, top: 0, width: 2800, height: 720, transformOrigin: "0 360px", transform: `translateX(${X}px) scale(${sc})` }}>
    {XP.map((x, k) => { const e = arrive(i, NAIT[k], 9), n = Math.min(22, Math.round(22 * arrive(i, NAIT[k], k ? 13 : 9))); return i > NAIT[k] && <React.Fragment key={k}>
      {k > 0 && (() => { const c = x - JEU - LC / 2, a = arrive(i, RELIE[k - 1], 7), o = borne((i - RELIE[k - 1]) / 1.6); return <svg width={2800} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o * a }}><path d={`M${c - LC / 2 - JEU - 2},344Q${c - LC / 2 - JEU / 2},351 ${c - LC / 2 + 2},344V374Q${c - LC / 2 - JEU / 2},367 ${c - LC / 2 - JEU - 2},374Z`} fill="#f9b48f" />{e > 0.3 && <path d={`M${c + LC / 2 - 2},344Q${c + LC / 2 + JEU / 2},351 ${c + LC / 2 + JEU + 2},344V374Q${c + LC / 2 + JEU / 2},367 ${c + LC / 2 - 2},374Z`} fill="#f9b48f" opacity={borne((e - 0.3) / 0.4)} />}</svg>; })()}
      <div style={{ position: "absolute", left: x, top: 310, width: LP[k], height: 100, borderRadius: 24, background: "#fff", boxShadow: "inset 0 0 0 1.8px #ddd8d2, 0 18px 36px -18px rgba(60,35,18,.34)", opacity: k ? borne((i - NAIT[k]) / 1.8) : 1, transform: `translateX(${k ? (1 - e) * -72 : 0}px)` }}><div style={{ position: "absolute", left: 38, top: 50, fontSize: TT, lineHeight: 1, whiteSpace: "nowrap", transform: "translateY(calc(-50% + 1px))", fontWeight: 500 }}><span style={{ display: "inline-block", width: LN * TT / 100, fontWeight: 500, textAlign: "right" }}>{n}</span><span style={{ marginLeft: 34 * TT / 100, color: "#8b8d90" }}>{NOMS[k]}</span></div></div>
    </React.Fragment>; })}
    {RELIE.map((d, k) => { const x = XP[k] + LP[k] + JEU, e = arrive(i, d, 8); return i > d && <div key={d} style={{ position: "absolute", left: x, top: 268, width: LC, height: 183, borderRadius: 38, background: "linear-gradient(180deg,#f97e3f,#f16a2a)", boxShadow: "0 22px 40px -22px rgba(240,100,40,.7)", opacity: borne((i - d + 0.3) / 1.5), transform: `translateX(${(1 - e) * -44}px) scale(${0.8 + 0.2 * e})` }}><ArrowRight size={62} color="#191a1c" strokeWidth={1.8} style={{ position: "absolute", left: 38.5, top: 41 }} /><span style={{ position: "absolute", left: 11, bottom: 11, width: LC - 22, height: 54, borderRadius: 27, background: "#fff", color: "#1a1b1e", fontSize: 38, fontWeight: 500, letterSpacing: "-.02em", lineHeight: "52px", textAlign: "center" }}>auto</span></div>; })}
    {i > 1188 && (() => { const e = arrive(i, 1188.6, 9); return <div style={{ position: "absolute", left: FIN + 62, top: 360, display: "flex", alignItems: "center", gap: 25, transform: "translateY(-50%)" }}><Rond r={45} signe="#fff" style={{ transform: `scale(${e})` }} /><span style={{ fontSize: 71, fontWeight: 500, letterSpacing: "-.045em", lineHeight: 1, color: "#222427", whiteSpace: "nowrap" }}>{[..."Omega"].map((c, k) => { const q = 1190 + k * 1.7; return <span key={k} style={{ display: "inline-block", opacity: borne((i - q) / 1.6), transform: `translateX(${(1 - arrive(i, q, 6)) * 12}px)` }}>{c}</span>; })}</span></div>; })()}
  </div></Recul></PlanI>;
};
