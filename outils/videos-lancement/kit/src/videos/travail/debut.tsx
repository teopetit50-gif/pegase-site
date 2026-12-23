import { Search, User } from "lucide-react";
import React from "react";
import { arrive, borne, Cles, ENCRE, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { MONO } from "../../kit/theme";
import { Aube, Devis, Etiquette, HB, LB, PLEIN, Quel, RB } from "../film/debut";
import { Forme, M, mele, PlanI, Recul, useI } from "../film/pieces";
import { piste, tient } from "../film/suit";
import { entre, F, fuit, glisse, Horloge, monte, useT, vient } from "./base";

/* ── « Vous payez un logiciel. » ── */
const PHRASE: React.CSSProperties = { fontSize: 66, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#111214" };
export const Payez: React.FC = () => { const t = useI(); return <PlanI de={F.payez} a={F.faites} fond="#fff"><Recul s={1 + 0.42 * entre(t, 0)} dy={monte(t, F.faites)}>
  <div style={{ position: "absolute", left: 0, width: 1280, top: 300, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, ...PHRASE }}><M de={1} dy={26}>Vous</M><M de={5} dy={26}>payez</M><M de={9} dy={26}>un</M><M de={12.4} dy={26}>logiciel.</M></div></Recul></PlanI>; };

/* ── « Et vous faites son travail. » : l'étiquette orange grandit et devient la scène ── */
const L0 = 251, FAITES = 379.6, JEU = 17, X0 = 640 - (FAITES + JEU + L0) / 2, XB = X0 + FAITES + JEU + L0 / 2;
const LARGE: Cles = [[30, L0], [44, L0], [48, L0 + 2], [50, L0 + 5], [52, L0 + 11], [54, L0 + 22], [56, L0 + 44], [57, L0 + 63], [58, L0 + 92], [59, L0 + 138], [60, L0 + 212], [61, 590], [62, 742], [63, 868], ...LB.filter(([t]) => t >= 64)];
const HAUTE: Cles = [[30, 73], [44, 73], ...HB.filter(([t]) => t >= 48)];
const ROND: Cles = [[30, 10], [48, 10], ...RB.filter(([t]) => t >= 56)];
/** L’image du plan « titre géant » de l’exemple à l’instant `t`. */
const DEC = F.retapez - 61, ici = (t: number) => t - DEC;
export const Faites: React.FC = () => {
  const t = useI(), i = ici(t), e = arrive(t, F.faites + 16, 9), s = piste(i, [[30, 1], [44, 1], [48, 1.017], [50, 1.027], [52, 1.042], [54, 1.065], [56, 1.1], [57, 1.128], [58, 1.168], [59, 1.229], [60, 1.33], [61, 1.5]]), nuit = piste(i, [[48, 0], [54, 0.2], [57, 0.5], [60, 1]]), centre = piste(i, [[44, 0], [48, 0], [50, 0.03], [53, 0.12], [55, 0.27], [57, 0.5], [59, 0.78], [60, 0.9], [61, 1]]);
  const xb = XB + (640 - XB) * centre, dy = 0.6 * vient(t, F.faites), vu = borne((t - F.faites - 15.6) / 1.8), part = borne((i - 53) / 5);
  return <PlanI de={F.faites} a={F.retapez} fond="#fff">
    <Recul s={s} dy={dy} dx={(xb - XB) * 1.6}><div style={{ position: "absolute", left: X0, top: 360, transform: "translateY(-50%)", display: "flex", gap: 14, ...PHRASE, opacity: 1 - borne((i - 57) / 3.6) }}><M de={F.faites + 0.6} dy={26}>Et</M><M de={F.faites + 4} dy={26}>vous</M><M de={F.faites + 8} dy={26}>faites</M></div></Recul>
    <div style={{ position: "absolute", inset: 0, opacity: vu, transformOrigin: `${XB - L0 / 2}px 360px`, transform: `translate(${(1 - e) * 30}px,${dy}px) scale(${0.84 + 0.16 * e})` }}>
      <Forme x={xb} y={360} l={piste(i, LARGE)} h={piste(i, HAUTE)} r={piste(i, ROND)} fond="url(#nuit2)"><defs><linearGradient id="nuit2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f77332" /><stop offset={0.62 - 0.4 * nuit} stopColor="#f47032" /><stop offset={1 - 0.42 * nuit} stopColor={mele("#f47032", "#f9a67c", nuit * 1.5)} /><stop offset={1 - 0.2 * nuit} stopColor={mele("#f47032", "#fde2d2", nuit * 1.25)} /><stop offset="1" stopColor={mele("#f47032", "#ffffff", nuit * 1.1)} /></linearGradient></defs></Forme>
      <div style={{ position: "absolute", left: 0, top: 360, fontSize: 44, fontWeight: 600, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#fffaf0", opacity: 1 - part, transform: `translate(${xb}px,0) translate(-50%,-50%) translateY(${-1 - 10 * part * part}px) scale(${1 + 0.16 * part})` }}>son travail.</div></div>
  </PlanI>;
};

/* ── « Vous retapez tout » : le même devis, recopié partout, et la matinée qui passe ── */
type Carte = { x: number; y: number; l: number; k: number; de: number; I: string; t: string; s: string; m: keyof typeof HABIT; q: string };
/** Tout en clair : une carte orange, les autres blanches ; la tuile est orange ou grise. fond, titre, mention, heure, tuile, pictogramme, filet */
const BLANC = ["#fff", "#141312", "#77736f", "#a5a19d"], HABIT = { orange: ["#f47a3e", "#1d0c03", "rgba(35,12,2,.68)", "rgba(35,12,2,.55)", "#fff", "#141312", "rgba(160,70,20,.12)"], orangee: [...BLANC, "#f47a3e", "#fff", "rgba(60,40,25,.09)"], grise: [...BLANC, "#f4efea", "#141312", "rgba(60,40,25,.09)"] };
const TACHES: Carte[] = [
  { x: 84, y: 332, l: 338, k: 0.78, de: 61, I: "panier", t: "Bon de commande", s: "Roux Conseil, 18 articles", m: "orange", q: "9 h 04" },
  { x: 845, y: 264, l: 379, k: 1, de: 64.5, I: "boite", t: "Sortie de stock", s: "18 articles, Roux Conseil", m: "grise", q: "9 h 22" },
  { x: 16, y: 446, l: 396, k: 1, de: 69, I: "camion", t: "Bon de livraison", s: "Roux Conseil, 18 articles", m: "orangee", q: "9 h 47" },
  { x: 890, y: 434, l: 304, k: 0.75, de: 73.5, I: "bulle", t: "Fichier de suivi", s: "Roux Conseil, devis signé", m: "grise", q: "10 h 15" },
  { x: 296, y: 554, l: 379, k: 1, de: 78, I: "facture", t: "Facture client", s: "Roux Conseil, 5\u00a0450,00 €", m: "grise", q: "10 h 38" },
  { x: 776, y: 556, l: 350, k: 0.87, de: 83, I: "livre", t: "Écriture de vente", s: "Roux Conseil, 5\u00a0450,00 €", m: "orangee", q: "11 h 05" },
];
/** Ce qu'on tape : lettre par lettre, avec la barre qui attend. */
const Saisie: React.FC<{ x: number; y: number; t: number; c: string; de: number; v: string; pas?: number; barre?: string; g?: number }> = ({ x, y, t: c, c: teinte, de, v, pas = 0.8, barre = "#f07a42", g = 400 }) => {
  const t = useT(), n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), ecrit = t > de - 3 && t < de + (v.length + 4) * pas;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translateY(-50%)", fontSize: c, fontWeight: g, letterSpacing: "-.02em", lineHeight: 1.25, whiteSpace: "pre", color: teinte, display: "flex", alignItems: "center" }}>{v.slice(0, n)}{ecrit && <i style={{ width: Math.max(1.2, c * 0.11), height: c * 1.16, marginLeft: c * 0.12, borderRadius: 1, background: barre }} />}</div>;
};
const Tache: React.FC<Carte> = ({ x, y, l, k, de, I, t, s, m, q }) => { const i = useI(), [f, c, c2, c3, b, p, bord] = HABIT[m], h = 138 * k, e = arrive(i, de, 20); return (
  <div style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: 11 * k, background: f, boxShadow: `0 0 0 1px ${bord}, 0 2px 5px rgba(70,45,25,.05), 0 26px 50px -24px rgba(70,45,25,.34)`, opacity: borne((i - de + 0.4) / 2.2), transform: `translateY(${(1 - e) * 74}px) scale(${0.94 + 0.06 * e})` }}>
    <span style={{ position: "absolute", left: 33 * k, top: h / 2 - 36 * k, width: 72 * k, height: 72 * k, borderRadius: 5 * k, background: b, display: "grid", placeItems: "center" }}><svg width={31 * k} height={31 * k} viewBox="0 0 24 24" fill={p}>{PLEIN[I]}</svg></span>
    <T x={126 * k} y={h / 2 - 15 * k} t={20.6 * k} g={500} c={c} e={-0.05}>{t}</T><Saisie x={126 * k} y={h / 2 + 13.5 * k} t={15 * k} c={c2} de={de + DEC + 7} v={s} barre={m === "orange" ? "#1d0c03" : undefined} />
    <T x={l - 28 * k} y={h / 2 - 15 * k} t={16.5 * k} c={c3} a="d" e={-0.04}>{q}</T>
  </div>); };
const TITRE3 = "Vous retapez tout", ORDRE = [9, 2, 12, 6, 0, 11, 4, 13, 7, 3, 8, 5, 0, 10, 1, 8, 14];
const S_SCENE: Cles = tient([[61, 0.34], [62, 0.5], [63, 0.6], [64, 0.692], [65, 0.757], [66, 0.802], [67, 0.838], [68, 0.864], [70, 0.904], [72, 0.934], [74, 0.953], [77, 0.972], [80, 0.983], [84, 0.992], [90, 0.999], [94, 1], [96, 0.998], [98, 0.993], [100, 0.985], [102, 0.973], [103, 0.9646], [104, 0.953], [105, 0.938], [106, 0.914], [107, 0.886], [108, 0.84], [109, 0.761], [110, 0.614], [111, 0.42]], 82, 97);
const LSCENE = tient(LARGE, 78, 99), HSCENE = tient(HAUTE, 78, 99);
/** Le plan tient deux secondes de plus que chez l'exemple : le temps de lire les cartes se remplir. */
export const Retapez: React.FC = () => <Horloge i={(t) => { const i = ici(t); return i < 95 ? i : i < 129 ? 95 : i - 34; }}><Scene /></Horloge>;
const Scene: React.FC = () => {
  const i = useI(); if (i < 61 || i >= 111) return null;
  const s = piste(i, S_SCENE), l = piste(i, LSCENE), h = piste(i, HSCENE), braise = piste(i, [[61, 1], [63, 0.93], [66, 0.68], [70, 0.36], [74, 0.14], [79, 0.03], [84, 0]]), e = arrive(i, 61.5, 20), feu = piste(i, [[109, 0], [109.5, 0.1], [110, 0.34], [110.5, 0.76], [111, 1]]);
  return <PlanI de={61} a={111} fond="#fff"><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: `inset(${360 - h / 2}px ${640 - l / 2}px round ${Math.min(piste(i, ROND), l / 2, h / 2)}px)` }}>
    <i style={{ position: "absolute", left: -40, top: -90, width: 1360, height: 900, background: "radial-gradient(44% 58% at 1% 4%,rgba(252,205,176,.75),rgba(253,226,208,.4) 45%,transparent 78%),radial-gradient(44% 62% at 99% 3%,rgba(252,205,176,.75),rgba(253,226,208,.4) 45%,transparent 78%),linear-gradient(180deg,#fff6ef,#fffaf6 40%,#fff 78%)" }} />
    <i style={{ position: "absolute", left: -40, top: 360 - h / 2, width: 1360, height: 720, opacity: braise, background: "linear-gradient(180deg,#f77332 0,#f6824a 13%,#f8a279 26%,#fac0a2 40%,#fcd9c6 54%,#feeee5 67%,transparent 80%)", transformOrigin: "50% 0", transform: `scaleY(${h / 720})` }} />
    <Recul s={s}>
      <div style={{ position: "absolute", left: 0, width: 1280, top: 122, textAlign: "center", fontSize: 150, fontWeight: 400, letterSpacing: "-.052em", lineHeight: 1, whiteSpace: "pre", color: "#111214", transform: "translateY(-50%)" }}>{[...TITRE3].map((c, k) => { const d = 61.2 + ORDRE[k] * 0.86; return <span key={k} style={{ display: "inline-block", opacity: borne((i - d + 0.3) / 3), transform: `translateY(${(1 - arrive(i, d, 12)) * 78}px)` }}>{c}</span>; })}</div>
      <div style={{ position: "absolute", left: 470, top: 214, width: 330, height: 462, opacity: borne((i - 61.4) / 4), transformOrigin: "165px 231px", transform: `translateY(${(1 - e) * 90}px) perspective(1500px) rotateY(-9deg) rotateX(5deg) rotateZ(-2.6deg)`, WebkitMaskImage: "linear-gradient(180deg,#000 62%,transparent 80.5%)" }}><Devis pour="Roux Conseil" /></div>
      {TACHES.map((c) => <Tache key={c.t} {...c} />)}
    </Recul>
    <i style={{ position: "absolute", inset: 0, opacity: feu, background: "linear-gradient(150deg,#f17432 42%,#f59a65 62%,#fac99e 82%)" }} />
  </div></PlanI>;
};

/* ── « Et dans chaque société, on recommence. » ── */
const LETTRES = [54.8, 84.5, 104, 158, 206.6, 258.8, 304.1, 323.6, 372.7, 424.3, 473, 526.3, 578.3, 628, 647.5, 694, 744.8, 792.9, 810.8, 860.4, 891.1, 940.1, 954.7], FRAPPE = LETTRES.map((_, k) => 114.4 + k * 1.52 + 0.5 * Math.sin(k * 2.1));
export const Chaque: React.FC = () => <Horloge i={(t) => { const i = t - F.societes + 111; return i < 168 ? i : i < 182 ? 168 : i - 14; }}><Quel phrase="Et dans chaque société," larg={LETTRES} quand={FRAPPE} suite="on recommence." l3={356} /></Horloge>;

/* ── « Ici. Et ici. Et encore ici. » : trois sociétés, trois outils, la même saisie ── */
const Forfait: React.FC<{ y: number; nom: string; v: string; de: number; m?: boolean }> = ({ y, nom, v, de, m }) => <><T x={20} y={y} t={12.4} c="#8b8580">{nom}</T><span style={{ position: "absolute", left: 20, top: y + 12, width: 287, height: 44, borderRadius: 11, background: "#fff", boxShadow: "inset 0 0 0 1px rgba(120,90,70,.1)", fontFamily: m ? MONO : undefined }}><Saisie x={14} y={22} t={16} c="#1a1816" de={de} v={v} pas={0.62} g={500} /></span></>;
const Telephone: React.FC<{ de: number }> = ({ de }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 327, height: 580, background: "linear-gradient(180deg,#fbeee5,#f8f5f2 34%,#f6f3f0)", color: ENCRE }}>
    <T x={21} y={32} t={12.6} c="#94755f" g={500}>Maison Laurent SAS</T><T x={20} y={58} t={26} g={650} e={-0.035}>Nouvelle vente</T><span style={{ position: "absolute", right: 20, top: 32, width: 32, height: 32, borderRadius: 16, background: "#fff", display: "grid", placeItems: "center" }}><User size={16} color="#6d6a67" /></span>
    <Forfait y={98} nom="Client" v="Roux Conseil" de={de} /><Forfait y={182} nom="Articles" v="18" de={de + 9} /><Forfait y={350} nom="Montant" v={"5\u00a0450,00 €"} de={de + 13} /><Forfait y={434} nom="Livraison" v="26 novembre" de={de + 18} />
    <span style={{ position: "absolute", left: 20, top: 512, width: 287, height: 48, borderRadius: 13, background: "#1c1a18", color: "#fff", fontSize: 15.5, fontWeight: 550, display: "grid", placeItems: "center" }}>Enregistrer</span>
  </div>
);
const COLS: [string, number][] = [["Client", 214], ["Devis", 118], ["Articles", 108], ["Montant", 150], ["Livraison", 138], ["Facture", 124], ["Réglé", 111]];
const LIGNES: (string | 0)[][] = [
  ["Lemaire SAS", "A-0188", "12", "1\u00a0920,00 €", "18 nov.", "F-0961", "oui"], ["Atelier Bertin", "A-0187", "60", "1\u00a0240,00 €", "17 nov.", "F-0960", 0], ["Garage Perrin", "A-0185", "8", "412,50 €", 0, 0, 0], ["Cabinet Vasseur", "A-0184", "24", "760,00 €", "13 nov.", 0, 0], ["Imprimerie Colin", "A-0182", "90", "2\u00a0304,00 €", "12 nov.", "F-0957", "oui"], ["Maison Leroux", "A-0181", 0, 0, 0, 0, 0], ["Fleurs Dumont", "A-0178", "6", "148,00 €", "10 nov.", "F-0955", 0], ["Transports Girard", "A-0176", "140", "3\u00a0118,00 €", "9 nov.", "F-0954", "oui"], ["Studio Nadal", "A-0175", "6", "390,00 €", "9 nov.", "F-0953", 0], ["Boulangerie Petit", "A-0170", "15", "284,40 €", "5 nov.", 0, 0], ["Hôtel du Parc", "A-0168", "48", "1\u00a0632,00 €", "4 nov.", "F-0947", "oui"]];
const FRAIS: [string, number, number][] = [["Cabinet Vasseur", 0, 0], ["A-0189", 1, 10], ["12", 2, 14.5], ["380,00 €", 3, 17], ["26 nov.", 4, 23]];
const Feuille: React.FC<{ de: number }> = ({ de }) => { const X = COLS.reduce<number[]>((a, [, l], k) => [...a, a[k] + l], [40]), H = 34; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, background: "#fbf9f7", color: ENCRE, overflow: "hidden" }}>
    <T x={24} y={29} t={18} g={600}>Suivi des ventes</T><T x={174} y={29.5} t={14} c="#94755f" g={500}>Alpes Distribution</T>{["Fichier", "Édition", "Insertion", "Données"].map((t, k) => <T key={t} x={694 + k * 74} y={29} t={13} c="#6f6b67">{t}</T>)}
    <span style={{ position: "absolute", left: 0, top: 58, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #ece7e1" }}>{COLS.map((_, k) => <T key={k} x={(X[k] + X[k + 1]) / 2} y={14} t={11.5} c="#8f8983" a="c">{"ABCDEFG"[k]}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 86, width: 40, height: 457, background: "#f4f0eb" }} /><span style={{ position: "absolute", left: 40, top: 86, width: 963, height: 457, background: "#fff" }} />
    <span style={{ position: "absolute", left: 40, top: 86 + H, width: 963, height: H, background: "#fff4ec", boxShadow: "inset 0 0 0 1.6px #f0905a" }} />
    {Array.from({ length: 14 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 86 + r * H, width: 1003, height: 1, background: "#ece7e1" }} />{r < 13 && <T x={20} y={86 + H / 2 + r * H} t={11.4} c="#a29d97" a="c">{r + 1}</T>}</React.Fragment>)}
    {X.map((x, k) => <i key={k} style={{ position: "absolute", left: x, top: 58, width: 1, height: 485, background: "#ece7e1" }} />)}
    {COLS.map(([t], k) => <T key={t} x={X[k] + 12} y={86 + H / 2} t={14} g={650}>{t}</T>)}
    {FRAIS.map(([v, k, d]) => <Saisie key={k} x={X[k] + 12} y={86 + H * 1.5} t={14.4} c="#2a1f18" de={de + d} v={v} pas={0.62} g={500} />)}
    {LIGNES.map((L, r) => L.map((v, k) => v ? <T key={`${r}${k}`} x={X[k] + 12} y={86 + H * (2.5 + r)} t={14} c={k ? "#5b5854" : "#2c2a28"} g={k ? 400 : 450}>{v}</T> : null))}
    <span style={{ position: "absolute", left: 0, top: 543, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #e6e0d9" }}>{["Ventes", "Stock", "Factures"].map((t, k) => <React.Fragment key={t}>{!k && <i style={{ position: "absolute", left: 40, top: 0, width: 104, height: 28, background: "#fff" }} />}<T x={92 + k * 92} y={14} t={12} a="c" g={k ? 450 : 600} c={k ? "#8f8983" : ENCRE}>{t}</T></React.Fragment>)}</span>
  </div>); };
const COMPTES: [string, string, string, string, string][] = [["23 nov.", "Loca Pro", "Véhicules", "2\u00a0140,00", ""], ["20 nov.", "Net Service", "Entretien", "318,00", ""], ["19 nov.", "Axelia", "Assurance", "546,20", ""], ["16 nov.", "Papeteries Dumas", "Fournitures", "2\u00a0496,00", ""], ["12 nov.", "Maison Laurent SAS", "Loyer de novembre", "", "1\u00a0850,00"], ["12 nov.", "Alpes Distribution", "Loyer de novembre", "", "2\u00a0400,00"], ["9 nov.", "Net Service", "Entretien", "318,00", ""]];
const Journal: React.FC<{ de: number }> = ({ de }) => { const X = [28, 150, 420, 700, 860], H = 48; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, background: "#fdfbf9", color: ENCRE, overflow: "hidden" }}>
    <T x={28} y={38} t={23} g={650} e={-0.03}>Journal comptable</T><T x={235} y={39.5} t={14.4} c="#94755f" g={500}>SCI des Quais</T><span style={{ position: "absolute", left: 726, top: 20, width: 250, height: 36, borderRadius: 9, background: "#f5f1ec" }}><Search size={14} color="#9a9691" style={{ position: "absolute", left: 13, top: 11 }} /><T x={36} y={18} t={13.4} c="#9a9691">Chercher une écriture</T></span>
    <span style={{ position: "absolute", left: 0, top: 76, width: 1003, height: 40, background: "#f6f2ed" }}>{["Date", "Tiers", "Libellé", "Débit", "Crédit"].map((t, k) => <T key={t} x={X[k]} y={20} t={13} g={600} c="#6f6a65">{t}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 116, width: 1003, height: H, background: "#fff4ec", boxShadow: "inset 0 0 0 1.6px #f0905a" }} />
    {([["26 nov.", 0, 0], ["Maison Laurent SAS", 1, 4], ["Loyer de décembre", 2, 14], ["1\u00a0850,00", 4, 23.5]] as [string, number, number][]).map(([v, k, d]) => <Saisie key={k} x={X[k]} y={116 + H / 2} t={15} c="#2a1f18" de={de + d} v={v} pas={0.62} g={500} />)}
    {COMPTES.map((L, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 116 + H * (r + 1), width: 1003, height: 1, background: "#efeae4" }} />{L.map((v, k) => v ? <T key={k} x={X[k]} y={116 + H * (r + 1.5)} t={14.4} c={k === 1 ? "#2c2a28" : "#6a6661"} g={k === 1 ? 450 : 400}>{v}</T> : null)}</React.Fragment>)}
    <span style={{ position: "absolute", left: 0, top: 527, width: 1003, height: 44, background: "#f6f2ed", borderTop: "1px solid #ebe5de" }}><T x={28} y={22} t={13} c={GRIS}>Écriture en cours de saisie</T></span>
  </div>); };
/** Écarts entre les écrans : à l'arrêt, un seul est visible. */
const D1 = 830, D2 = 1170;
/** Trois écrans côte à côte sur une même table ; la caméra passe de l'un à l'autre et s'arrête net sur chacun. */
export const Trois: React.FC = () => {
  const t = useI(), T0 = F.trois; if (t < T0 || t >= F.lui) return null;
  const A = T0 + 26, C = T0 + 66, fin = F.lui, s = (1 + 0.44 * entre(t, T0)) * fuit(t, fin), p1 = glisse(t, A), p2 = glisse(t, C), monde = -D1 * p1 - D2 * p2;
  const mot = (d: number) => ({ k: piste(t, [[d, 0.2], [d + 2, 0.34], [d + 3.5, 0.6], [d + 5, 0.85], [d + 7, 0.97], [d + 10, 1], [d + 14, 1]]), o: borne((t - d - 0.5) / 2) });
  const Ecran = ({ x, l, h, d, children, mot: m, c, aube }: { x: number; l: number; h: number; d: number; children: React.ReactNode; mot: string; c: number; aube: [number, number, number] }) => <div style={{ position: "absolute", left: x - l / 2, top: 360 - h / 2, width: l, height: h }}><i style={{ position: "absolute", inset: 0, borderRadius: 24, boxShadow: "0 0 0 1px rgba(60,40,25,.1), 0 2px 6px rgba(70,45,25,.05), 0 44px 90px -40px rgba(70,45,25,.36)" }} /><div style={{ position: "absolute", inset: 0, clipPath: "inset(0 round 24px)" }}>{children}<Aube de={aube[0]} cx={aube[1]} cy={aube[2]} duree={10} /></div><Etiquette x={l / 2} y={h / 2} t={c} {...mot(d)}>{m}</Etiquette></div>;
  return <PlanI de={T0} a={fin} fond="#fff"><Recul s={s}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateX(${monde}px)` }}>
    {Ecran({ x: 640, l: 327, h: 580, d: T0, mot: "Ici.", c: 36, aube: [T0, 8, 4], children: <Telephone de={T0 + 3} /> })}
    {t > A + 3 && Ecran({ x: 640 + D1, l: 1003, h: 571, d: A + 8, mot: "Et ici.", c: 36, aube: [A + 5, 26, 66], children: <Feuille de={A + 11} /> })}
    {t > C + 3 && Ecran({ x: 640 + D1 + D2, l: 1003, h: 571, d: C + 8, mot: "Et encore ici.", c: 36, aube: [C + 5, 26, 66], children: <Journal de={C + 11} /> })}
  </div></Recul></PlanI>;
};

/* ── « Et si c'était lui qui travaillait ? » ── */
export const Lui: React.FC = () => { const t = useI(), a = F.lui; return <PlanI de={a} a={F.voici} fond="#fff"><Recul s={(1 + 0.42 * entre(t, a)) * fuit(t, F.voici)}>
  <div style={{ position: "absolute", left: 0, width: 1280, top: 300, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, ...PHRASE, ...TITRE, fontWeight: 500 }}><span style={{ display: "flex", gap: 13 }}>{(["Et", "si", "c’était", "lui", "qui"] as const).map((m, k) => <M key={m} de={a + 1 + k * 3.8} dy={26}>{m}</M>)}</span><Question de={a + 22} /></div></Recul></PlanI>; };
const Question: React.FC<{ de: number }> = ({ de }) => { const t = useI(), e = arrive(t, de, 9); return <span style={{ display: "inline-flex", alignItems: "center", height: 73, padding: "0 25px", borderRadius: 10, background: "#f77332", color: "#fffaf0", fontSize: 44, fontWeight: 600, letterSpacing: "-.055em", opacity: borne((t - de + 0.4) / 1.8), transform: `translateX(${(1 - e) * 30}px) scale(${0.84 + 0.16 * e})`, transformOrigin: "0 50%" }}>travaillait ?</span>; };
