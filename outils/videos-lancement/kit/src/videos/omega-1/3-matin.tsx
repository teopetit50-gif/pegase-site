import { ArrowRight, BookOpen, Boxes, Check, FileText, Inbox, Landmark, ReceiptEuro, Reply, Send, ShoppingCart, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { base, Bouton, Courbe, Etat, Fantome, MENTION, Montant, Niveau, OMBRE, Puce, TITRE as TC, Ton, Verre } from "../../kit/Cartes";
import { Fenetre } from "../../kit/Logiciel";
import { Tuile } from "../../kit/Objets";
import { Papier } from "../../kit/Scene";
import { C, useCharte } from "../../kit/theme";
import { Arriere, Bureau, cadre, ECRAN } from "./bureau";
import { ombreCiel } from "./1-soir";
import { boitePapier } from "./2-nuit";
import { alpha, E, entre, flou, flouV, lin, melange, mesure, mix, Phrase, Pointeur, pr, puis, Roule, sort, useT } from "./commun";
import { T } from "./temps";

const GT = { graisse: 620, chasse: -0.05 } as const, ENCRE = "#101012", BUREAU: [number, number] = [0.485, 0.66];

/* ═══ LE PLAN CLÉ ═══ */
const TC1 = 158, Y1 = 432, Y2 = 640, WE = 430, HE = 178;
const poussee = (t: number) => 1 + (t - T.cle) * 0.0125;
const l2 = () => { const a = mesure("Un", GT).w * TC1, b = mesure("exécute.", GT).w * TC1, g = 38, tot = a + b + WE + 2 * g, x = 960 - tot / 2; return { a: x, p: x + a + g, b: x + a + g + WE + g }; };
/** La pastille ERX devient la fenêtre du matin : rectangle à l'écran. */
const fenetreErx = (t: number) => { const k = poussee(Math.min(t, T.ouvre)), l = l2(), u = pr(t, T.ouvre, T.ouvre + 0.48, (x) => x ** 2.4 * 0.7 + (x * x * (3 - 2 * x)) * 0.3), x0 = 960 + (l.p - 960) * k, y0 = 540 + (Y2 - HE / 2 - 540) * k; return { u, x: mix(x0, -20, u), y: mix(y0, -20, u), w: mix(WE * k, 1960, u), h: mix(HE * k, 1120, u), r: mix((HE / 2) * k, 0, u ** 3) }; };
export const Cle: React.FC = () => {
  const t = useT(), l = l2(), k = poussee(t), n = pr(t, T.erx, T.erx + 0.42), f = fenetreErx(t), ec = f.u, a = useCharte();
  const an = (de: number, cad = 0.022) => entre(t, de, { cad, d: 0.5, dy: 0.42, fl: 0.11 });
  const bp = boitePapier(t);
  return (<AbsoluteFill style={{ clipPath: bp.u < 1 ? `inset(${Math.max(0, bp.y)}px ${Math.max(0, 1920 - bp.x - bp.w)}px ${Math.max(0, 1080 - bp.y - bp.h)}px ${Math.max(0, bp.x)}px round ${bp.r}px)` : undefined }}><AbsoluteFill style={{ opacity: pr(t, T.blanc, T.blanc + 0.12, lin) }}><Papier /></AbsoluteFill>
    <AbsoluteFill style={{ transform: `scale(${k})`, filter: flou(ec * 22) }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-ec * 460}px)` }}><Phrase txt="Un ERP range." x={960} ancre="c" y={Y1} taille={TC1} {...GT} couleur={ENCRE} anim={an(T.cle)} /></div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-ec * 700}px)` }}><Phrase txt="Un" x={l.a} y={Y2} taille={TC1} {...GT} couleur={ENCRE} anim={an(T.erx - 0.14)} /></div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${ec * 700}px)` }}><Phrase txt="exécute." x={l.b} y={Y2} taille={TC1} {...GT} couleur={ENCRE} anim={an(T.erx + 0.2)} /></div>
      {ec <= 0 && n > 0 ? <div style={{ position: "absolute", left: l.p, top: Y2 - HE / 2, width: WE, height: HE, borderRadius: HE / 2, background: `linear-gradient(180deg,${melange(a.accent, "#ffffff", 0.12)},${a.accent})`, boxShadow: `inset 0 3px 0 rgba(255,255,255,.28), 0 26px 50px -16px ${alpha(a.accent, 0.55)}`, opacity: Math.min(1, n * 2), transform: `scale(${mix(0.72, 1, n)})`, filter: flou((1 - n) * 9) }}><Phrase txt="ERX" x={WE / 2} ancre="c" y={HE / 2} taille={TC1 * 0.82} {...GT} couleur="#fff" anim={entre(t, T.erx + 0.06, { cad: 0.03, d: 0.4, dy: 0.4 })} /></div> : null}
    </AbsoluteFill></AbsoluteFill>);
};

/* ═══ LE MATIN ═══ */
const vueMatin = (t: number) => cadre(t, [{ t: T.ouvre, s: 1.42, f: BUREAU, p: [955, 700] }, { t: T.ouvre + 0.85, s: 1.07, f: BUREAU, p: [949, 746], e: E.arrivee }, { t: T.revele, s: 1.03, f: BUREAU, p: [944, 742] }]);
const N0 = 29;
const CASES: [string, number, string][] = [["Factures lues", 12, "#3f82f0"], ["Réponses", 3, "#f0a63c"], ["Messages", 8, "#22a06b"], ["Relances", 6, "#ee3d33"]];
const FILE: { type: string; objet: string; m?: string; mention?: string; ic: React.ReactNode; ton: Ton }[] = [
  { type: "Réponse", objet: "Demande de devis, 40 prises", mention: "Rédigée à 04:12", ic: <Reply size={32} strokeWidth={2.4} />, ton: "ambre" },
  { type: "Facture fournisseur", objet: "Sté Électra · 8841", m: "1 032,48", ic: <FileText size={30} strokeWidth={2.2} />, ton: "bleu" },
  { type: "Client inactif", objet: "Menuiserie Roux", mention: "Message rédigé", ic: <UserRoundCheck size={31} strokeWidth={2.2} />, ton: "vert" },
  { type: "Relance", objet: "F-2031 · Garage Lemaire", m: "2 150,00", ic: <Send size={29} strokeWidth={2.2} />, ton: "rouge" },
];
/** Le tableau « À valider », seul dans son cadre de verre, puis tel quel dans la fenêtre. */
const TW = 1240, TH = 742, TL0 = 288, TLH = 108;
const Tableau: React.FC = () => {
  const t = useT(), a = useCharte().accent, de = T.tableau, ok = pr(t, T.clic + 0.05, T.clic + 0.4), appui = t < T.clic ? pr(t, T.clic - 0.09, T.clic, lin) : 1 - pr(t, T.clic, T.clic + 0.16), n = (q: number) => N0 * pr(q, de, de + 0.75, (x) => 1 - (1 - x) ** 3) - pr(q, T.clic + 0.12, T.clic + 0.42, E.doux), surv = pr(t, T.clic - 0.4, T.clic - 0.2);
  return (<div style={{ ...base, position: "absolute", left: 0, top: 0, width: TW, height: TH }}>
    <div style={{ position: "absolute", left: 40, right: 40, top: 32, height: 72, display: "flex", alignItems: "center", gap: 22 }}><span style={{ ...TC, fontSize: 54 }}>À valider</span><span style={{ height: 60, padding: "0 22px", borderRadius: 60, background: `linear-gradient(180deg,${melange(a, "#ffffff", 0.1)},${a})`, color: "#fff", display: "inline-flex", alignItems: "center", boxShadow: `0 10px 20px -8px ${alpha(a, 0.6)}` }}><Roule v={n} n={2} taille={40} couleur="#fff" police="'Fira Sans', sans-serif" /></span><span style={{ marginLeft: "auto", fontSize: 28, color: C.gris }}>Préparé cette nuit</span></div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 128, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18 }}>{CASES.map(([nom, v, c], i) => { const u = pr(t, de + 0.05 + i * 0.05, de + 0.42 + i * 0.05); return <div key={nom} style={{ position: "relative", height: 124, borderRadius: 22, background: "linear-gradient(180deg,#fff,#fafafb)", boxShadow: OMBRE.case, padding: "0 24px", display: "flex", flexDirection: "column", justifyContent: "center", opacity: Math.min(1, 0.55 + u), transform: `translateY(${(1 - u) * 26}px)` }}><span style={{ fontSize: 48, fontWeight: 600, lineHeight: 1.05 }}><Roule v={(q) => v * pr(q, de + 0.1 + i * 0.05, de + 0.7 + i * 0.05, (x) => 1 - (1 - x) ** 3) - (i === 1 ? pr(q, T.clic + 0.12, T.clic + 0.42, E.doux) : 0)} n={v > 9 ? 2 : 1} taille={48} police="'Fira Sans', sans-serif" /></span><span style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 25, fontWeight: 500, color: C.gris2, marginTop: 4 }}><i style={{ width: 13, height: 13, borderRadius: 13, background: c }} />{nom}</span></div>; })}</div>
    {FILE.map((l, i) => { const u = pr(t, de + 0.14 + i * 0.06, de + 0.54 + i * 0.06); return u < 1 ? <div key={`f${i}`} style={{ position: "absolute", left: 40, right: 40, top: TL0 + i * TLH, height: TLH, boxShadow: "inset 0 1.5px 0 #efeff2" }}><Fantome t={u} formes={[[0, 23, 62, 62], [84, 28, 210 - (i % 2) * 40, 24], [84, 64, 280 - i * 22, 17], [-1, 23, 300, 62]]} /></div> : null; })}
    {FILE.map((l, i) => { const u = pr(t, de + 0.14 + i * 0.06, de + 0.54 + i * 0.06), moi = i === 0, k = moi ? ok : 0; return (<div key={l.type} style={{ position: "absolute", left: 0, right: 0, top: TL0 + i * TLH, height: TLH, padding: "0 40px", display: "flex", alignItems: "center", gap: 22, boxShadow: "inset 0 1.5px 0 #efeff2", background: moi ? (k > 0 ? `rgba(226,244,234,${0.85 * k})` : `rgba(246,246,249,${surv})`) : undefined, opacity: Math.min(1, u * 1.5), transform: `translateY(${(1 - u) * 30}px)`, filter: flou((1 - u) * 5) }}>
      <Puce taille={62} ton={l.ton}>{l.ic}</Puce><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 31, fontWeight: 600, letterSpacing: "-0.024em", lineHeight: 1.18 }}>{l.type}</span><span style={{ fontSize: 25, color: C.gris }}>{l.objet}</span></span>
      {l.m ? <Montant valeur={l.m} unite="€" taille={33} /> : <span style={{ fontSize: 25, color: C.gris }}>{l.mention}</span>}
      <span style={{ position: "relative", width: 300, height: 62, marginLeft: 34 }}><span style={{ position: "absolute", right: 0, top: 0, display: "flex", gap: 12, opacity: 1 - Math.min(1, k * 2.2), transform: `scale(${1 - 0.1 * k})`, transformOrigin: "100% 50%" }}><Bouton h={62} style={{ fontSize: 26 }}>Corriger</Bouton><Bouton h={62} principal appui={moi ? appui : 0} style={{ fontSize: 26 }}><Check size={26} strokeWidth={3.2} />Valider</Bouton></span>
        {k > 0 ? <span style={{ position: "absolute", right: 0, top: 6, opacity: Math.min(1, k * 1.8), transform: `scale(${mix(0.7, 1, k)})`, transformOrigin: "100% 50%" }}><Etat ton="vert" taille={29}>Validée par vous</Etat></span> : null}</span></div>); })}
  </div>);
};
/* La fenêtre entière : le tableau en est une partie. */
const FW = 1720, FHH = 1052, TX = 352 + 64, TY = 14;
const MENU = [["À valider", <Inbox key="i" size={24} />], ["Ventes", <ReceiptEuro key="i" size={24} />], ["Achats", <ShoppingCart key="i" size={24} />], ["Stock", <Boxes key="i" size={24} />], ["Banque", <Landmark key="i" size={24} />], ["Comptabilité", <BookOpen key="i" size={24} />]] as [string, React.ReactNode][];
const Mini: React.FC<{ x: number; w: number; titre: string; children: React.ReactNode }> = ({ x, w, titre, children }) => <div style={{ ...base, position: "absolute", left: x, top: TY + TH + 24, width: w, height: 226, borderRadius: 24, background: "#fff", boxShadow: OMBRE.case, padding: "24px 28px", boxSizing: "border-box" }}><div style={{ fontSize: 21, ...MENTION }}>{titre}</div>{children}</div>;
const Logiciel: React.FC = () => { const de = (T.revele + 0.2) * 30, n = 28; return (<div style={{ position: "relative", width: FW, height: FHH }}>
  <Fenetre w={FW} h={FHH} menu={MENU.map(([nom, icone], i) => ({ nom, icone, n: i ? undefined : n }))} actif={0} />
  <div style={{ position: "absolute", left: TX, top: TY, width: TW, height: TH, background: "#fff", borderRadius: "0 0 24px 24px" }}><Tableau /></div>
  <Mini x={TX} w={400} titre="Ventes du mois"><div style={{ marginTop: 10 }}><Montant valeur="128 400" unite="€" taille={46} /></div><div style={{ marginTop: 10 }}><Courbe w={344} h={76} points={[48.8, 82.2, 84.7, 128.4]} de={de} duree={24} epais={5} /></div></Mini>
  <Mini x={TX + 420} w={400} titre="En banque"><div style={{ marginTop: 10 }}><Montant valeur="54 210,36" unite="€" taille={46} /></div><div style={{ marginTop: 34 }}><Niveau w={344} v={0.75} h={14} de={de} couleurs={["#3a9e6e", "#157a49"]} /></div><div style={{ marginTop: 12, fontSize: 24, color: C.gris2 }}>9 lignes sur 12 rapprochées</div></Mini>
  <Mini x={TX + 840} w={400} titre="Stock"><div style={{ marginTop: 14, fontSize: 32, fontWeight: 600, letterSpacing: "-0.024em" }}>Disjoncteur 16 A</div><div style={{ marginTop: 28 }}><Niveau w={344} v={0.18} h={14} de={de + 3} couleurs={["#f7b04e", "#e27d10"]} seuil={0.25} /></div><div style={{ marginTop: 12, fontSize: 24, color: "#99590a" }}>Commande préparée</div></Mini>
</div>); };

/** Où est le tableau à l'écran : il monte, on s'approche de la ligne, puis on recule jusqu'à la fenêtre. */
const vueTab = (t: number) => {
  const m = pr(t, T.tableau, T.tableau + 0.62), z = pr(t, T.macro, T.macro + 0.6, E.milieu), r = pr(t, T.revele, T.revele + 0.78, E.recul), s0 = 1.06 + (t - T.tableau) * 0.008, s1 = 1.565 + (t - T.macro) * 0.008, s2 = 0.645 - Math.max(0, t - T.revele - 0.7) * 0.002, ly = TL0 + 1.5 * TLH;
  const s = z < 1 ? s0 * (s1 / s0) ** z : s1 * (s2 / s1) ** r, w = r > 0 ? (s1 - s) / (s1 - s2) : 0, xa = 960 - (TW / 2) * s0, ya = mix(1190, 540 - (TH / 2) * s0 + 6, m), xm = 960 - (TW / 2) * s1, ym = 681 - ly * s1, xf = 1322 - (FW / 2 - TX) * s2, yf = 540 - (FHH / 2 - TY) * s2, zw = z < 1 ? (s - s0) / (s1 - s0) : 1;
  return { s, x: r > 0 ? mix(xm, xf, w) : mix(xa, xm, zw), y: r > 0 ? mix(ym, yf, w) : mix(ya, ym, zw), m, z, r };
};
/** La fenêtre entière, à l'écran, une fois le recul fini. */
const boiteFenetre = (t: number) => { const v = vueTab(t); return { x: v.x - TX * v.s, y: v.y - TY * v.s, w: FW * v.s, h: FHH * v.s }; };
const versEcranPt = (t: number, x: number, y: number) => { const v = vueTab(t); return [v.x + x * v.s, v.y + y * v.s]; };
export const Matin: React.FC = () => {
  const t = useT(), f = fenetreErx(t), rouge = 1 - pr(t, T.ouvre + 0.04, T.ouvre + 0.3, lin), fl = pr(t, T.tableau - 0.02, T.tableau + 0.4, E.doux), v = vueTab(t), vit = vueTab(t + 0.008).y - vueTab(t - 0.008).y, ligne = TL0 + 0.5 * TLH, a = useCharte().accent, lettres = pr(t, T.ouvre, T.ouvre + 0.2, E.sortie), bascule = (1 - v.m) * 14;
  const clic = versEcranPt(T.clic, TW - 40 - 78, ligne + 8);
  return (<AbsoluteFill style={{ clipPath: f.u < 1 ? `inset(${f.y}px ${1920 - f.x - f.w}px ${1080 - f.y - f.h}px ${f.x}px round ${f.r}px)` : undefined }}>
    {fl < 1 ? <Bureau t={t} vue={vueMatin} heures={[["aube", 1]]} derive={20 - (t - T.ouvre) * 8} /> : null}
    <Arriere heures={[["aube", 1]]} o={fl} zoom={1.12 + (t - T.tableau) * 0.004} voile={0.1} />
    <Phrase txt="8 h. Tout est prêt." x={150} y={232} taille={138} {...GT} couleur="#14181f" anim={puis(entre(t, T.huit, { cad: 0.02, d: 0.46, dy: 0.55 }), sort(t, T.tableau - 0.06, { cad: 0.005, d: 0.2 }))} />
    {rouge > 0 ? <AbsoluteFill style={{ background: a, opacity: rouge }} /> : null}
    {lettres < 1 ? <Phrase txt="ERX" x={f.x + f.w / 2} ancre="c" y={f.y + f.h / 2} taille={TC1 * 0.82 * poussee(T.ouvre) * (1 + lettres * 0.8)} {...GT} couleur="#fff" anim={(i) => ({ o: 1 - lettres, x: (i - 1) * lettres * 0.5, flou: lettres * 0.12 })} /> : null}
    {t >= T.tableau ? <div style={{ position: "absolute", inset: 0, perspective: 2200 }}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s}) rotateX(${bascule}deg)`, filter: flouV(Math.min(6, vit * 0.11)) }}>
      {t < T.revele ? <div style={{ position: "absolute", left: -18, top: -18 }}><Verre w={TW + 36} h={TH + 36} bord={18} r={30}><Tableau /></Verre></div> : <div style={{ position: "absolute", left: -TX, top: -TY }}><Logiciel /></div>}</div></div> : null}
    <Pointeur cles={[[T.macro + 0.02, 1500, 1130], [T.macro + 0.62, clic[0] + 40, clic[1] + 60], [T.clic - 0.12, clic[0], clic[1]], [T.clic + 0.2, clic[0] + 1, clic[1] + 2], [T.revele - 0.02, 2010, clic[1] + 150]]} de={T.macro + 0.02} a={T.revele} clics={[T.clic]} taille={74} rAnneau={60} />
    <Regle />
  </AbsoluteFill>);
};

/* ═══ LA RÈGLE ═══ */
const Regle: React.FC = () => {
  const t = useT(), P = 90, x = 92, y1 = 476, y2 = 596, a = useCharte().accent, h = 112, w = mesure("Vous", GT).w * P * 0.86 + 74, n = pr(t, T.regle + 0.42, T.regle + 0.82); if (t < T.regle) return null;
  const s = sort(t, T.range - 0.3, { cad: 0.005, d: 0.2 }), so = pr(t, T.range - 0.28, T.range - 0.08, E.sortie);
  return (<><Phrase txt="Omega prépare." x={x} y={y1} taille={P} {...GT} couleur="#14181f" anim={puis(entre(t, T.regle, { cad: 0.018, d: 0.46, dy: 0.55 }), s)} />
    <div style={{ position: "absolute", left: x - 6, top: y2 - h / 2 + 2, width: w, height: h, borderRadius: h / 2, background: `linear-gradient(180deg,${melange(a, "#ffffff", 0.12)},${a})`, boxShadow: `inset 0 2px 0 rgba(255,255,255,.28), 0 20px 40px -14px ${alpha(a, 0.6)}`, opacity: Math.min(1, n * 2) * (1 - so), transform: `translateY(${-so * 60}px) scale(${mix(0.7, 1, n)})`, filter: flou((1 - n) * 8 + so * 8) }}><Phrase txt="Vous" x={w / 2} ancre="c" y={h / 2} taille={P * 0.86} {...GT} couleur="#fff" /></div>
    <Phrase txt="décidez." x={x + w + 16} y={y2} taille={P} {...GT} couleur="#14181f" anim={puis(entre(t, T.regle + 0.6, { cad: 0.018, d: 0.46, dy: 0.55 }), s)} /></>);
};

/* ═══ LA FIN ═══ */
const vueJour = (t: number) => cadre(t, [{ t: T.range, s: 2.5, f: BUREAU, p: [1240, 640] }, { t: T.range + 0.95, s: 1.44, f: BUREAU, p: [1322, 752], e: E.recul }, { t: T.fin, s: 1.385, f: BUREAU, p: [1284, 742] }]);
export const Fin: React.FC = () => {
  const t = useT(), a = useCharte(), net = pr(t, T.range, T.range + 0.42, E.doux), u = pr(t, T.range, T.range + 0.82, E.milieu), b = boiteFenetre(T.range), c = vueJour(t), e = ECRAN.A, d = { x: c.x + e.x * 1920 * c.s, y: c.y + e.y * 1080 * c.s, w: e.w * 1920 * c.s, h: e.h * 1080 * c.s }, k = (p: "x" | "y" | "w" | "h") => mix(b[p], d[p], u), arc = Math.sin(Math.PI * u) * -70;
  const n = pr(t, T.bouton, T.bouton + 0.45), P = 122, XG = 140, an = (de: number) => puis(entre(t, de, { cad: 0.015, d: 0.44, dy: 0.55 }), sort(t, T.clicFin + 0.04, { cad: 0.003, d: 0.2 }));
  // le bouton rouge se referme sur la tuile rouge, puis l'adresse sort de derrière elle
  const g = pr(t, T.clicFin + 0.06, T.clicFin + 0.45, E.milieu), WB = 500, HB = 108, TA = 148, YS = 330, xt = XG, tx = pr(t, T.clicFin + 0.34, T.clicFin + 0.86, E.recul), x = mix(XG, xt, tx), w = mix(WB, TA, g), y = mix(566 - HB / 2, YS - TA / 2, g), h = mix(HB, TA, g), r = mix(HB / 2, TA * 0.225, g), appui = t < T.clicFin ? pr(t, T.clicFin - 0.09, T.clicFin, lin) : 1 - pr(t, T.clicFin, T.clicFin + 0.14);
  return (<AbsoluteFill>
    <Arriere heures={[["aube", 1]]} zoom={1.12 + (T.range - T.tableau) * 0.004} voile={0.1} />
    <AbsoluteFill style={{ opacity: net }}><Bureau t={t} vue={vueJour} heures={[["jour", 1]]} derive={26 - (t - T.range) * 9} /></AbsoluteFill>
    {u < 1 ? <div style={{ position: "absolute", left: 0, top: 0, width: FW, height: FHH, transformOrigin: "0 0", transform: `translate(${k("x")}px,${k("y") + arc}px) scale(${k("w") / FW},${k("h") / FHH})` }}><Logiciel /></div> : <div style={{ position: "absolute", left: 0, top: 0, width: FW, height: FHH, overflow: "hidden", borderRadius: 18, transformOrigin: "0 0", transform: `translate(${d.x}px,${d.y}px) scale(${d.w / FW},${d.h / FHH})` }}><Logiciel /></div>}
    <Phrase txt="Parlons de" x={XG} y={168} taille={P} {...GT} couleur="#fff" ombre={ombreCiel} anim={an(T.parlons)} />
    <Phrase txt="votre entreprise." x={XG} y={304} taille={P} {...GT} couleur="#fff" ombre={ombreCiel} anim={an(T.parlons + 0.16)} />
    <Phrase txt="Une heure, offerte." x={XG + 4} y={424} taille={62} graisse={560} chasse={-0.04} couleur="#fff" ombre={ombreCiel} anim={puis(entre(t, T.parlons + 0.62, { cad: 0.015, d: 0.44, dy: 0.55 }), sort(t, T.clicFin, { cad: 0.002, d: 0.13 }))} />
    {tx > 0 ? <div style={{ position: "absolute", left: x + TA + 8, top: YS - 100, width: 900, height: 200, overflow: "hidden" }}><div style={{ transform: `translateX(${(1 - tx) * -300}px)`, opacity: Math.min(1, tx * 1.6) }}><Phrase txt="omegaai.fr" x={30} y={96} taille={128} {...GT} couleur="#fff" ombre={ombreCiel} /></div></div> : null}
    {n > 0 ? <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, background: `linear-gradient(180deg,rgba(255,255,255,${0.14 * (1 - g * 0.6)}),rgba(255,255,255,0) ${mix(100, 60, g)}%), ${melange(a.accent, a.tuile, g)}`, boxShadow: `inset 0 2px 0 rgba(255,255,255,${0.28 * (1 - g)}), 0 26px 54px -14px rgba(20,40,70,.55), 0 4px 12px rgba(20,40,70,.2)`, opacity: Math.min(1, n * 2), transform: `translateY(${(1 - n) * 40}px) scale(${mix(0.8, 1, n) * (1 - 0.05 * appui)})`, filter: flou((1 - n) * 6), overflow: "hidden" }}>
      <div style={{ position: "absolute", left: w / 2 - WB / 2, top: 0, width: WB, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: 44, letterSpacing: "-0.04em", color: "#fff", whiteSpace: "nowrap", opacity: 1 - Math.min(1, g * 7) }}>Prendre rendez-vous<ArrowRight size={42} strokeWidth={2.6} /></div>
      <div style={{ position: "absolute", left: w / 2 - TA / 2, top: h / 2 - TA / 2, opacity: Math.max(0, Math.min(1, g * 3 - 0.7)), transform: `scale(${mix(0.6, 1, g)})` }}><Tuile taille={TA} eclat={0} style={{ background: "none", boxShadow: "none" }} /></div></div> : null}
    <Pointeur cles={[[T.bouton + 0.3, 900, 1120], [T.clicFin - 0.25, 556, 604], [T.clicFin - 0.05, 540, 588], [T.clicFin + 0.3, 544, 596], [T.clicFin + 0.8, 700, 760]]} de={T.bouton + 0.3} a={T.clicFin + 0.34} clics={[T.clicFin]} taille={68} anneau="#ffffff" rAnneau={58} />
  </AbsoluteFill>);
};
