import { Boxes, CalendarDays, FileText, Landmark, Mail, ReceiptEuro, ShoppingCart, Sheet, TrendingUp, Truck } from "lucide-react";
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { base, Batonnets, MENTION, Montant, Niveau, Puce, TITRE, Ton } from "../../kit/Cartes";
import { Mots } from "../../kit/Mots";
import { Papier } from "../../kit/Scene";
import { C, E, GEANT, INTER, mix } from "../../kit/theme";
import { CleVue, Flou, im, q, Souris, useT, vueA } from "./outils";
import { Morceau, VueFond } from "./Vallee";

/**
 * L'OUVERTURE. Une même vallée, découpée en morceaux : chaque logiciel n'en montre qu'un bout. Six morceaux, puis huit, puis dix, puis un seul paysage.
 * Le monde est en pixels ; le centre (0, 0) est le milieu de l'image finale.
 */
export const REUNION: [number, number] = [10.4, 11.55];
export const vueDebut = (t: number): VueFond => ({ px: mix(-26, 0, q(t, 0, 11.4, E.doux)), py: 0, zoom: 1.02 + 0.02 * q(t, 11.4, 15.4, (x) => x) });
const pose = Easing.bezier(0.52, 0.02, 0.14, 1);
const T1 = [-1230, -560], T2 = [0, -842], T3 = [1300, -540], B1 = [-1290, 610], B2 = [30, 806], B3 = [1310, 640];
const CAM: CleVue[] = [
  [0, T1[0] - 246, T1[1] - 25, 1.47], [1.3, T1[0] - 232, T1[1] - 25, 1.51, (x) => x], [2.06, B3[0] + 262, B3[1] + 2, 1.45, pose], [2.6, B3[0] + 252, B3[1] + 2, 1.48, (x) => x], [3.3, T3[0], T3[1] + 170, 1.72, pose], [4.0, T3[0], T3[1] + 166, 1.76, (x) => x],
  [4.95, 0, 0, 0.5, E.milieu], [7.2, 0, 0, 0.512, (x) => x], [REUNION[0], 0, 0, 0.5, E.doux], [REUNION[1], 0, 0, 1, E.milieu],
];
/** Flou de mouvement, contenu : au milieu du trajet on reconnaît encore les deux morceaux du même paysage. */
const file = (d: number) => 7 * (1 - Math.exp((-d * 0.12) / 7));
/** Entre deux logiciels la caméra prend du recul puis replonge : l'un est encore à l'écran quand l'autre arrive. */
const creux = (t: number, a: number, b: number, d: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return 1 - d * Math.sin(Math.PI * (u + 0.7 * u * (1 - u))) ** 2; };
export const camOuverture = (t: number) => { const v = vueA(t, CAM); return { ...v, s: v.s * creux(t, 1.3, 2.06, 0.54) * creux(t, 2.6, 3.32, 0.42) }; };

type Cel = { r: readonly [number, number, number, number]; c: number[]; soude?: "d" | "g" | "b" | "h"; quand?: number; /** apparaît avec la division */ tard?: boolean; nom: string; ton: Ton; ic: React.ReactNode };
const HUIT = 5.65, DIX = 6.5, I = (X: typeof Mail) => <X size={46} strokeWidth={2.2} />;
const CELS: Cel[] = [
  { r: [0, 0, 372, 516], c: T1, soude: "d", quand: HUIT, nom: "Ventes", ton: "bleu", ic: I(TrendingUp) }, { r: [372, 0, 348, 516], c: T1, soude: "g", quand: HUIT, tard: true, nom: "Agenda", ton: "rouge", ic: I(CalendarDays) },
  { r: [720, 0, 660, 252], c: T2, soude: "b", quand: DIX, tard: true, nom: "Tableur", ton: "vert", ic: I(Sheet) }, { r: [720, 252, 660, 264], c: T2, soude: "h", quand: DIX, nom: "Devis", ton: "noir", ic: I(FileText) },
  { r: [1380, 0, 540, 516], c: T3, nom: "Banque", ton: "violet", ic: I(Landmark) },
  { r: [0, 516, 540, 288], c: B1, soude: "b", quand: DIX, nom: "Achats", ton: "ciel", ic: I(ShoppingCart) }, { r: [0, 804, 540, 276], c: B1, soude: "h", quand: DIX, tard: true, nom: "Messagerie", ton: "gris", ic: I(Mail) },
  { r: [540, 516, 744, 564], c: B2, nom: "Factures", ton: "vert", ic: I(ReceiptEuro) },
  { r: [1284, 516, 636, 276], c: B3, soude: "b", quand: HUIT, nom: "Stock", ton: "ambre", ic: I(Boxes) }, { r: [1284, 792, 636, 288], c: B3, soude: "h", quand: HUIT, tard: true, nom: "Livraisons", ton: "bleu", ic: I(Truck) },
];
/** Place d'une cellule dans le monde : en couronne, séparée de sa voisine, puis à sa place dans le paysage. */
const place = (k: Cel, t: number) => {
  const [x, y, w, h] = k.r, s = k.quand === undefined ? 1 : q(t, k.quand, k.quand + 0.62), u = q(t, REUNION[0], REUNION[1], E.milieu), v = CELS.find((o) => o !== k && o.c === k.c), bx = v ? Math.min(x, v.r[0]) : x, by = v ? Math.min(y, v.r[1]) : y, bw = v && (k.soude === "d" || k.soude === "g") ? w + v.r[2] : w, bh = v && (k.soude === "b" || k.soude === "h") ? h + v.r[3] : h, d = 34 * s;
  const ecart = { d: [-d, 0], g: [d, 0], b: [0, -d], h: [0, d] }[k.soude ?? "d"], a = k.soude ? ecart : [0, 0], cx = k.c[0] - bw / 2 + (x - bx) + w / 2 + a[0], cy = k.c[1] - bh / 2 + (y - by) + h / 2 + a[1];
  return { x: mix(cx, x + w / 2 - 960, u), y: mix(cy, y + h / 2 - 540, u), w, h, s, u };
};
const Piece: React.FC<{ k: Cel; ombre: boolean }> = ({ k, ombre }) => {
  const t = useT(), p = place(k, t), v = k.soude ? CELS.find((o) => o !== k && o.c === k.c)! : undefined, uni = v && p.s <= 0; if (uni && (k.soude === "g" || k.soude === "h")) return null;
  const w = uni && k.soude === "d" ? p.w + v.r[2] : p.w, h = uni && k.soude === "b" ? p.h + v.r[3] : p.h, r = [k.r[0], k.r[1], w, h] as const, R = 36 * (1 - p.u), B = 9 * (1 - p.u), m = (cote: string[]) => (k.soude && !uni && cote.includes(k.soude) ? p.s : 1), hg = R * m(["g", "h"]), hd = R * m(["d", "h"]), bd = R * m(["d", "b"]), bg = R * m(["g", "b"]), f = 1 - p.u;
  const b = { t: B * m(["h"]), r: B * m(["d"]), b: B * m(["b"]), l: B * m(["g"]) }, coins = (x: number) => `${hg * x}px ${hd * x}px ${bd * x}px ${bg * x}px`, boite: React.CSSProperties = { position: "absolute", left: p.x - p.w / 2 - b.l, top: p.y - p.h / 2 - b.t, borderRadius: coins(1) };
  if (ombre) return f < 0.02 ? null : <div style={{ ...boite, width: w + b.l + b.r, height: h + b.t + b.b, boxShadow: `0 0 0 1px rgba(28,36,48,${0.05 * f}), 0 4px 10px rgba(28,44,56,${0.06 * f}), 0 54px 80px -30px rgba(28,44,56,${0.34 * f})` }} />;
  return <div style={{ ...boite, padding: `${b.t}px ${b.r}px ${b.b}px ${b.l}px`, background: B > 0.05 ? "#fff" : undefined }}><Morceau r={r} vue={vueDebut(t)} style={{ borderRadius: coins(0.8) }} /></div>;
};
/** L'étiquette du logiciel, à cheval sur le bas de son morceau. Pour les trois premiers, c'est leur fenêtre qui se replie dedans. */
const Etiquette: React.FC<{ k: Cel }> = ({ k }) => {
  const t = useT(), p = place(k, t), de = k.tard ? k.quand! + 0.14 : ["Ventes", "Stock", "Banque"].includes(k.nom) ? 4.32 : 3.4, v = CELS.find((o) => o !== k && o.c === k.c), cachee = ["Ventes", "Agenda", "Factures", "Banque"].includes(k.nom) ? q(t, 7.35, 7.6, E.doux) : 0, u = q(t, de, de + 0.5) * (1 - q(t, REUNION[0] - 0.1, REUNION[0] + 0.16, E.doux)) * (1 - cachee);
  if (u < 0.01) return null; const dx = v && k.soude === "d" ? (1 - p.s) * v.r[2] * 0.5 : 0, dy = v && k.soude === "b" ? (1 - p.s) * v.r[3] : 0, haut = k.nom === "Factures";
  return <div style={{ ...base, position: "absolute", left: p.x + dx, top: haut ? p.y - p.h / 2 : p.y + p.h / 2 + dy - 6, transform: `translate(-50%,-50%) translateY(${(1 - u) * 24}px) scale(${mix(0.9, 1, u)})`, opacity: Math.min(1, u * 1.6), height: 104, padding: "0 40px 0 16px", borderRadius: 60, background: "#fff", display: "flex", alignItems: "center", gap: 22, fontSize: 46, fontWeight: 600, letterSpacing: "-0.03em", whiteSpace: "nowrap", boxShadow: "0 0 0 1.5px rgba(28,36,48,.05), 0 30px 46px -18px rgba(28,44,56,.36)" }}><Puce taille={74} ton={k.ton} rond>{k.ic}</Puce>{k.nom}</div>;
};
/* Trois logiciels, trois fenêtres qui ne se connaissent pas. */
const Appli: React.FC<{ x: number; y: number; w: number; h: number; ton: Ton; ic: React.ReactNode; nom: string; droite: string; children: React.ReactNode; vers: Cel }> = ({ x, y, w, h, ton, ic, nom, droite, children, vers }) => {
  const t = useT(), u = q(t, 4.05, 4.6, E.milieu), p = place(vers, t); if (t > 4.62) return null;
  return <div style={{ ...base, position: "absolute", left: mix(x, p.x, u) - w / 2, top: mix(y, p.y + p.h / 2, u) - h / 2, width: w, height: h, borderRadius: 24, background: "#fff", overflow: "hidden", opacity: 1 - q(t, 4.3, 4.6, E.doux), transform: `scale(${mix(1, 0.5, u)})`, boxShadow: "0 0 0 1px rgba(28,36,48,.06), 0 3px 8px rgba(28,44,56,.07), 0 40px 60px -22px rgba(28,44,56,.42), inset 0 1px 0 #fff" }}>
    <div style={{ height: 58, padding: "0 22px 0 18px", display: "flex", alignItems: "center", gap: 13, background: "#fafafb", boxShadow: "inset 0 -1px 0 #ececef" }}><Puce taille={34} ton={ton}>{ic}</Puce><span style={{ ...TITRE, fontSize: 24 }}>{nom}</span><span style={{ marginLeft: "auto", fontSize: 17, color: C.gris2 }}>{droite}</span></div>{children}</div>;
};
const Ecrans: React.FC<{ t: number }> = ({ t }) => (<>
  <Appli x={T1[0] - 312} y={T1[1] + 146} w={430} h={262} ton="bleu" ic={<TrendingUp size={21} strokeWidth={2.4} />} nom="Ventes" droite="Novembre" vers={CELS[0]}><div style={{ padding: "20px 24px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}><div><div style={{ fontSize: 15, ...MENTION }}>Facturé</div><Montant valeur="128 400" unite="€" taille={56} de={-12} style={{ marginTop: 3 }} /><div style={{ fontSize: 20, color: C.gris2, marginTop: 10 }}>42 factures ce mois</div></div><Batonnets h={112} valeurs={[38, 64, 66, 100]} de={9} couleur="#2f6fe0" large={19} /></div></Appli>
  <Appli x={B3[0] + 212} y={B3[1] + 118} w={440} h={278} ton="ambre" ic={<Boxes size={21} strokeWidth={2.4} />} nom="Stock" droite="2 dépôts" vers={CELS[8]}><div style={{ padding: "20px 24px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }}>Cartouche d’encre noire</span><span style={{ fontSize: 18, color: C.gris }}>CE-N01</span></div><div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 12px" }}><Montant valeur="12" taille={56} /><span style={{ fontSize: 23, color: C.gris2, marginTop: 14 }}>en stock</span></div><Niveau w={392} h={12} v={0.18} seuil={0.6} de={44} couleurs={["#f7b04e", "#e27d10"]} /><div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 19, color: C.gris2 }}><span>Nord 8 · Sud 4</span><span>Seuil 40</span></div></div></Appli>
  {t > 2.35 ? <Appli x={T3[0]} y={T3[1] + 88} w={440} h={272} ton="violet" ic={<Landmark size={21} strokeWidth={2.3} />} nom="Banque" droite="Compte courant" vers={CELS[4]}><div style={{ padding: "14px 24px" }}><Montant valeur="54 210,36" unite="€" taille={50} />{[["VIR ROUX CONSEIL", "+3 860,40"], ["VIR BERTIN ET CIE", "+1 240,00"], ["PRLV PAPETERIES DUMAS", "−1 032,48"]].map(([n, v]) => <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 41, fontSize: 19, boxShadow: "inset 0 1px 0 #efeff2" }}><span style={{ fontWeight: 500 }}>{n}</span><b style={{ fontWeight: 600, color: v[0] === "+" ? "#177a4b" : C.gris2 }}>{v}</b></div>)}</div></Appli> : null}
</>);
/** Phrase posée dans le monde, à côté de son morceau : la caméra la trouve en arrivant. */
const Dite: React.FC<{ x: number; y: number; taille: number; aligne?: "left" | "center"; a: number; children: string; de?: number }> = ({ x, y, taille, aligne = "left", a, children, de }) => { const t = useT(); if (t > a + 0.4) return null; return <div style={{ position: "absolute", left: x, top: y, transform: aligne === "center" ? "translateX(-50%)" : undefined }}><Mots morceaux={[children]} de={de ?? -60} a={im(a)} sortie="flou" mode="mot" taille={taille} aligne={aligne} interligne={1.08} /></div>; };

/** Les mots roulent : six, huit, dix. */
const Nombre: React.FC = () => {
  const t = useT(), o = q(t, 7.2, 7.4, E.doux); if (t < 4.35 || o >= 1) return null; const T = 292, H = T * 1.12, v = q(t, HUIT - 0.1, HUIT + 0.45, E.milieu) + q(t, DIX - 0.1, DIX + 0.45, E.milieu), vit = Math.abs(q(t + 1 / 120, HUIT - 0.1, HUIT + 0.45, E.milieu) + q(t + 1 / 120, DIX - 0.1, DIX + 0.45, E.milieu) - v) * H;
  const n = q(t, 4.6, 5.15);
  return (<div style={{ position: "absolute", left: 0, right: 0, top: 540 - 232, textAlign: "center", opacity: 1 - o, filter: o > 0 ? `blur(${o * 20}px)` : undefined, transform: `scale(${1 + 0.05 * o})` }}>
    <Mots morceaux={["Une entreprise jongle avec"]} de={im(4.4)} mode="mot" cadence={2.6} taille={52} />
    <div style={{ height: H, overflow: "hidden", margin: "4px 0 -8px", opacity: Math.min(1, n * 1.5), transform: `translateY(${(1 - n) * 60}px)`, filter: n < 0.98 ? `blur(${(1 - n) * 22}px)` : undefined, maskImage: "linear-gradient(180deg,transparent 0,#000 12%,#000 90%,transparent 100%)" }}><Flou sx={0} sy={vit * 0.4} style={{ transform: `translateY(${-v * H}px)` }}>{["six", "huit", "dix"].map((m, i) => <div key={m} style={{ ...GEANT, height: H, lineHeight: `${H * 0.94}px`, fontSize: T, color: i === 2 ? "#dc1230" : C.encre }}>{m}</div>)}</Flou></div>
    <Mots morceaux={["logiciels."]} de={im(4.85)} mode="mot" taille={52} />
  </div>);
};
/* « Et au milieu, il y a vous. » : le curseur recopie le même montant, de fenêtre en fenêtre. */
const CHAMPS = [{ x: 345, y: 318, nom: "Ventes", ton: "bleu" as Ton, ic: <TrendingUp size={23} strokeWidth={2.4} />, lib: "Devis accepté", tape: -1 }, { x: 975, y: 856, nom: "Factures", ton: "vert" as Ton, ic: <ReceiptEuro size={23} strokeWidth={2.3} />, lib: "Montant à facturer", tape: 8.62 }, { x: 1610, y: 330, nom: "Banque", ton: "violet" as Ton, ic: <Landmark size={23} strokeWidth={2.3} />, lib: "Montant attendu", tape: 9.62 }];
const Champs: React.FC = () => {
  const t = useT(), sort = q(t, REUNION[0] - 0.12, REUNION[0] + 0.14, E.doux); if (t < 7.3 || sort >= 1) return null; const V = "2 150,00";
  return (<>{CHAMPS.map((c, i) => { const u = q(t, 7.4 + i * 0.07, 7.95 + i * 0.07), n = c.tape < 0 ? 99 : Math.floor((t - c.tape) / 0.042), actif = i === 0 ? q(t, 7.95, 8.05) * (1 - q(t, 8.25, 8.4)) : q(t, c.tape - 0.12, c.tape - 0.02) * (1 - q(t, c.tape + 0.5, c.tape + 0.65)); return (
    <div key={c.nom} style={{ ...base, position: "absolute", left: c.x - 190, top: c.y - 92, width: 380, height: 184, borderRadius: 26, background: "#fff", opacity: Math.min(1, u * 1.6) * (1 - sort), transform: `translateY(${(1 - u) * 34 + sort * 10}px) scale(${mix(0.94, 1, u) - sort * 0.05})`, filter: sort > 0 ? `blur(${sort * 12}px)` : undefined, boxShadow: "0 0 0 1px rgba(28,36,48,.05), 0 3px 8px rgba(28,44,56,.07), 0 44px 64px -24px rgba(28,44,56,.42)", padding: "20px 24px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 13, fontSize: 25, ...TITRE }}><Puce taille={38} ton={c.ton}>{c.ic}</Puce>{c.nom}</div>
      <div style={{ fontSize: 21, color: C.gris2, margin: "10px 0 5px" }}>{c.lib}</div>
      <div style={{ height: 54, borderRadius: 14, background: i === 0 ? "#f6f6f8" : "#fff", boxShadow: `inset 0 0 0 ${mix(1.5, 2.5, actif)}px ${i === 0 ? (actif > 0.02 ? `rgba(220,18,48,${0.25 + 0.6 * actif})` : "#ececef") : actif > 0.02 ? `rgba(220,18,48,${0.25 + 0.65 * actif})` : "#dfdfe4"}`, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 28, fontWeight: 600 }}>{V.slice(0, Math.max(0, n))}{n >= V.length ? " €" : null}{c.tape > 0 && t > c.tape - 0.1 && n < V.length + 5 ? <span style={{ width: 2.5, height: 32, background: "#dc1230", marginLeft: 3 }} /> : null}</div>
    </div>); })}
    <Souris cles={[[7.45, 940, 610], [8.0, 404, 372], [8.2, 407, 374], [8.55, 1066, 912], [9.14, 1069, 915], [9.55, 1700, 386], [10.1, 1703, 389]]} clics={[8.04, 8.58, 9.58]} a={REUNION[0] - 0.1} />
  </>);
};

export const Ouverture: React.FC = () => {
  const t = useT(); if (t > REUNION[1]) return null; const v = camOuverture(t), a = camOuverture(t - 1 / 120), b = camOuverture(t + 1 / 120), z = (n: number, s: number) => n / s;
  return (<AbsoluteFill>
    <Papier />
    <Flou sx={file(Math.abs(b.x - a.x) * v.s)} sy={file(Math.abs(b.y - a.y) * v.s)} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${960 - v.x * v.s}px,${540 - v.y * v.s}px) scale(${v.s})` }}>
        {[true, false].map((ombre) => CELS.map((k, i) => { const p = place(k, t), X = p.w + 400; return (p.x + X - v.x) * v.s < -1060 || (p.x - p.w / 2 - v.x) * v.s > 1060 || (p.y + p.h + 300 - v.y) * v.s < -700 || (p.y - p.h / 2 - v.y) * v.s > 700 ? null : <Piece key={`${i}${ombre}`} k={k} ombre={ombre} />; }))}
        {t > 3.3 ? CELS.map((k, i) => <Etiquette key={i} k={k} />) : null}
        <Ecrans t={t} />
        <Dite x={T1[0] - 246 - z(850, 1.47)} y={T1[1] - 25 - z(300, 1.47)} taille={z(116, 1.47)} a={1.5} de={2}>{"Vos ventes\nsont ici."}</Dite>
        <Dite x={B3[0] + 262 + z(140, 1.45)} y={B3[1] - z(362, 1.45)} taille={z(116, 1.45)} a={4.0}>{"Votre stock\nest là."}</Dite>
        {t > 2.35 ? <Dite x={T3[0]} y={T3[1] + 170 + z(236, 1.72)} taille={z(100, 1.72)} aligne="center" a={3.95}>{"Votre banque, encore ailleurs."}</Dite> : null}
      </AbsoluteFill>
    </Flou>
    <Nombre />
    <Champs />
    {t > 7.3 && t < 11 ? <div style={{ position: "absolute", left: 0, right: 0, top: 540 - 40, fontFamily: INTER }}><Mots morceaux={["Et au milieu, il y a ", { t: "vous.", accent: true }]} de={im(7.4)} a={im(REUNION[0] - 0.12)} sortie="flou" mode="mot" cadence={2.8} taille={66} /></div> : null}
  </AbsoluteFill>);
};
