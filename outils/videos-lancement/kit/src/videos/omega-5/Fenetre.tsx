import React from "react";
import { BookOpen, Boxes, ChevronsUpDown, DraftingCompass, FileText, FolderKanban, Home, Landmark, ReceiptEuro, Search, ShoppingCart, Stamp, Store, UsersRound, Wallet, Warehouse } from "lucide-react";
import { base, Initiales, OMBRE, TITRE } from "../../kit/Cartes";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, melange, mix, q, ROUGE, useT } from "./base5";
import { am, AValider, Banque, Comptes, Dossiers, Honoraires, Planches, Stock, Ventes } from "./Cartes";

/** La fenêtre d'Omega, dans son propre repère : 1640 × 980. Elle naît autour de deux cartes, puis se recompose quand la phrase change. */
export const LF = 1640, HF = 980, BANDE = 132, MARGE = 268;
type R = [number, number, number, number];
/** Les instants qui commandent la fenêtre. */
export const T = { titre: 20.36, comptes: 12.42, stock: 14.98, cadre: 17.12, sansDepots: 21.74, sansNegoce: 22.24, archi: 23.6, plan: 23.6, clic: 28.02, avance: 29.3 };
const Z = T.archi;
/** Une carte : où elle vit (a : négoce, b : cabinet), quand elle arrive, quand elle part. */
const CARTES: { id: string; a?: R; b?: R; de: number; part?: number; el: (t: number, w: number) => React.ReactNode }[] = [
  { id: "ventes", a: [292, 156, 428, 304], de: T.cadre + 0.08, part: T.sansNegoce + 0.06, el: () => <Ventes d={T.cadre + 0.36} /> },
  { id: "valider", a: [1188, 156, 428, 304], de: T.cadre + 0.2, part: T.sansNegoce + 0.12, el: () => <AValider d={T.cadre + 0.5} /> },
  { id: "comptes", a: [292, 480, 652, 476], de: 0, part: T.sansNegoce, el: () => <Comptes d={T.comptes} /> },
  { id: "stock", a: [964, 480, 652, 476], de: 0, part: T.sansDepots, el: (t) => <Stock d={T.stock} appui={q(t, T.stock - 0.12, 0.12, E.doux)} /> },
  { id: "planches", b: [292, 156, 790, 476], de: Z + 0.06, el: () => <Planches d={T.plan} /> },
  { id: "honoraires", b: [1102, 156, 514, 476], de: Z + 0.3, el: () => <Honoraires d={Z + 0.5} clic={T.clic} /> },
  { id: "dossiers", b: [292, 652, 790, 304], de: Z + 0.54, el: (t) => <Dossiers d={Z + 0.72} avance={q(t, T.avance, 0.4)} /> },
  { id: "banque", a: [740, 156, 428, 304], b: [1102, 652, 514, 304], de: T.cadre + 0.14, el: (_, w) => <Banque d={T.cadre + 0.44} w={w} /> },
];
/** Le menu : une entrée qui part se referme, une entrée qui arrive ouvre sa place. */
const MENU: { nom: string; I: typeof Home; part?: number; de?: number; n?: number }[] = [
  { nom: "Tableau de bord", I: Home }, { nom: "Dossiers", I: FolderKanban, de: Z + 0.14 }, { nom: "Planches", I: DraftingCompass, de: Z + 0.2, n: 42 }, { nom: "Honoraires", I: Wallet, de: Z + 0.26 }, { nom: "Permis", I: Stamp, de: Z + 0.32 },
  { nom: "Ventes", I: ReceiptEuro, part: T.sansNegoce + 0.05 }, { nom: "Achats", I: ShoppingCart, part: T.sansNegoce + 0.1 }, { nom: "Stock", I: Boxes, part: T.sansDepots + 0.03 }, { nom: "Dépôts", I: Warehouse, part: T.sansDepots, n: 2 },
  { nom: "Banque", I: Landmark }, { nom: "Comptabilité", I: BookOpen }, { nom: "Documents", I: FileText }, { nom: "Équipe", I: UsersRound },
];
const Menu: React.FC = () => { const t = useT(); let y = 0; return <div style={{ position: "absolute", left: 16, width: MARGE - 32, top: BANDE + 22 }}>{MENU.map((m, i) => { const w = m.de !== undefined ? am(t, m.de, 0.09) : m.part !== undefined ? 1 - am(t, m.part, 0.075) : 1, h = 55 * w, y0 = y, e = q(t, T.cadre + 0.2 + i * 0.03, 0.4), neuf = m.de !== undefined ? q(t, m.de, 0.2, E.doux) * (1 - q(t, m.de + 0.6, 0.8, E.doux)) : 0; y += h; if (w < 0.02) return null; return (
  <div key={m.nom} style={{ position: "absolute", left: (1 - e) * -30, right: 0, top: y0, height: 51, display: "flex", alignItems: "center", gap: 14, padding: "0 15px", borderRadius: 15, fontSize: 22, fontWeight: i ? 500 : 600, letterSpacing: "-0.022em", color: melange(i ? C.gris2 : C.encre, C.encre, neuf), background: i ? alpha("#181820", 0.045 * neuf) : "#fff", boxShadow: i ? undefined : OMBRE.pouce, opacity: e * (m.part !== undefined ? w : Math.min(1, w * 1.2)), filter: w < 0.95 ? `blur(${(1 - w) * 5}px)` : undefined }}><m.I size={23} strokeWidth={2.1} color={i ? melange("#7c7b83", C.encre, neuf) : ROUGE} /><span style={{ flex: 1, whiteSpace: "nowrap" }}>{m.nom}</span>{m.n ? <span style={{ fontSize: 17, fontWeight: 600, lineHeight: 1, padding: "6px 10px", borderRadius: 20, color: C.gris2, background: "#e6e6ea" }}>{m.n}</span> : null}</div>); })}</div>; };

/** Le titre du bandeau : le vol de « votre entreprise » s'y termine. Fira Sans 42 : « entreprise » commence à 105. */
export const TITRE5 = { x: 292, y: 27, taille: 42 };
/** Le bandeau : blanc, comme une feuille posée sur la fenêtre. Le métier de l'entreprise s'y lit, et il change avec la phrase. */
const Bandeau: React.FC = () => {
  const t = useT(), depots = 1 - q(t, T.sansDepots, 0.16, E.doux), neg = 1 - q(t, T.sansNegoce, 0.16, E.doux), arc = q(t, Z + 0.06, 0.45), m = q(t, T.titre - 0.02, 0.3, E.doux);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: BANDE, background: "linear-gradient(180deg,#ffffff,#fdfdfd)", color: C.encre, boxShadow: "inset 0 -1.5px 0 #ececef, inset 0 1.5px 0 #fff" }}>
      <div style={{ position: "absolute", left: 28, top: 42, display: "flex", alignItems: "center", gap: 14, fontSize: 31, ...TITRE }}><Tuile taille={48} eclat={0.2} />Omega</div>
      <div style={{ position: "absolute", left: TITRE5.x, top: TITRE5.y, fontSize: TITRE5.taille, ...TITRE, whiteSpace: "pre", opacity: t < T.titre ? 0 : 1 }}>Votre entreprise</div>
      {t < T.titre ? <div style={{ position: "absolute", left: TITRE5.x, top: 36, width: 290, height: 28, borderRadius: 10, background: "#ededf0", opacity: 1 - q(t, T.titre - 0.32, 0.2, E.doux) }} /> : null}
      <div style={{ position: "absolute", left: TITRE5.x + 1, top: 78, height: 30, fontSize: 24, color: C.gris, whiteSpace: "nowrap", opacity: m, transform: `translateY(${10 * (1 - m)}px)` }}>
        <span style={{ opacity: neg, filter: neg < 1 ? `blur(${(1 - neg) * 6}px)` : undefined }}>Grossiste</span><span style={{ opacity: depots, filter: depots < 1 ? `blur(${(1 - depots) * 6}px)` : undefined }}> · deux dépôts</span>
        <span style={{ position: "absolute", left: 0, top: 0, opacity: arc, transform: `translateY(${(1 - arc) * 14}px)`, filter: arc < 1 ? `blur(${(1 - arc) * 6}px)` : undefined }}>Cabinet d’architectes</span>
      </div>
      <div style={{ position: "absolute", right: 142, top: 39, width: 300, height: 54, borderRadius: 17, background: "#f3f3f5", boxShadow: "inset 0 1.5px 3px rgba(24,24,32,.05)", display: "flex", alignItems: "center", gap: 13, paddingLeft: 18, boxSizing: "border-box", fontSize: 21, fontWeight: 500, color: C.gris }}><Search size={22} strokeWidth={2.2} />Rechercher</div>
      <div style={{ position: "absolute", right: 30, top: 24, width: 84, height: 84, borderRadius: 24, background: "linear-gradient(180deg,#ffffff,#f7f7f8)", boxShadow: "0 0 0 1px rgba(24,24,32,.06), 0 2px 4px rgba(24,24,32,.07), 0 14px 26px -10px rgba(40,20,26,.24), inset 0 2px 0 #fff", display: "grid", placeItems: "center" }}>
        <span style={{ gridArea: "1/1", opacity: neg, transform: `scale(${0.7 + 0.3 * neg})` }}><Store size={42} color={C.encre} strokeWidth={1.9} /></span><span style={{ gridArea: "1/1", opacity: arc, transform: `scale(${0.7 + 0.3 * arc})` }}><DraftingCompass size={42} color={C.encre} strokeWidth={1.9} /></span>
      </div>
    </div>);
};

/** Les places des cartes à venir : des feuilles blanches vides, posées dès que les anciennes partent. Chacune reste jusqu'à ce que sa carte s'y installe. */
const Places: React.FC = () => {
  const t = useT(); if (t < T.sansDepots || t > Z + 1.2) return null;
  const P: { r: R; d: number; f: number }[] = [{ r: [292, 156, 790, 476], d: T.sansNegoce + 0.2, f: Z + 0.2 }, { r: [1102, 156, 514, 476], d: T.sansNegoce + 0.32, f: Z + 0.44 }, { r: [292, 652, 790, 304], d: T.sansNegoce + 0.26, f: Z + 0.68 }, { r: [1102, 652, 514, 304], d: T.sansDepots + 0.24, f: Z + 0.5 }];
  return <>{P.map(({ r: [x, y, w, h], d, f }, i) => { const k = q(t, d, 0.6), o = k * (1 - q(t, f, 0.2, E.doux)); return o < 0.01 ? null : <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, background: "rgba(255,255,255,.66)", boxShadow: "0 0 0 1px rgba(24,24,32,.035), 0 10px 22px -14px rgba(40,20,26,.12), inset 0 1.5px 0 #fff", opacity: o, transform: `translateY(${(1 - k) * 18}px)` }}>
    <div style={{ position: "absolute", left: 28, top: 28, width: 54, height: 54, borderRadius: 16, background: "#ececef" }} /><div style={{ position: "absolute", left: 100, top: 44, width: 0.3 * w, height: 22, borderRadius: 11, background: "#ececef" }} />
    {Array.from({ length: Math.floor((h - 140) / 52) }, (_, j) => <div key={j} style={{ position: "absolute", left: 28, top: 116 + j * 52, width: [0.86, 0.68, 0.8, 0.52, 0.74, 0.6][j % 6] * (w - 56), height: 18, borderRadius: 9, background: "#f0f0f3" }} />)}</div>; })}</>;
};

export const Fenetre5: React.FC = () => {
  const t = useT(), k = am(t, T.cadre, 0.13), x = mix(268, 0, k), y = mix(456, 0, k), w = mix(1372, LF, k), h = mix(524, HF, k), oc = q(t, T.cadre, 0.16, E.doux);
  return (
    <div style={{ ...base, position: "absolute", left: 0, top: 0, width: LF, height: HF }}>
      {oc > 0 ? <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 34, overflow: "hidden", background: "#f1f1f4", opacity: oc, boxShadow: "0 0 0 1px rgba(24,24,32,.05), 0 10px 26px rgba(40,20,26,.08), 0 70px 130px -30px rgba(40,20,26,.34)" }}>
        <div style={{ position: "absolute", left: -x, top: -y, width: LF, height: HF }}><div style={{ position: "absolute", left: 0, top: BANDE, width: MARGE, height: HF - BANDE, background: "linear-gradient(180deg,#fafafb,#f5f5f7)", boxShadow: "inset -1px 0 0 #e6e6ea" }} /><Menu />
          <div style={{ position: "absolute", left: 16, width: MARGE - 32, bottom: 18, display: "flex", alignItems: "center", gap: 13, padding: "16px 10px 0", boxSizing: "border-box", boxShadow: "inset 0 1.5px 0 #e6e6ea" }}><Initiales nom="Vous" taille={46} k={4} rond /><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 21, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>Vous</span><span style={{ fontSize: 18, color: C.gris }}>Vous décidez</span></span><ChevronsUpDown size={20} color={C.gris} /></div>
          <Bandeau /></div>
        <Places />
      </div> : null}
      {CARTES.map((c) => {
        if (t < c.de) return null; const neuve = !c.a && c.b, s = c.part === undefined ? 0 : q(t, c.part, 0.34, E.doux); if (s >= 1) return null;
        const g = c.a && c.b ? am(t, Z + 0.12, 0.15) : 0, A = c.a ?? c.b!, B = c.b ?? c.a!, r = A.map((v, i) => mix(v, B[i], g)), n = c.de ? am(t, c.de, neuve ? 0.13 : 0.11) : 1, o = c.de ? q(t, c.de, 0.12, E.doux) : 1;
        const H = c.de ? 0 : 1 - oc, leve = c.a && c.b ? Math.sin(Math.min(1, Math.max(0, (t - Z - 0.12) / 0.6)) * Math.PI) : 0;
        return <div key={c.id} style={{ position: "absolute", left: r[0], top: r[1], width: r[2], height: r[3], borderRadius: 26, background: "#ffffff", overflow: "hidden", zIndex: leve > 0.02 ? 3 : undefined, boxShadow: `0 0 0 1px rgba(24,24,32,.05), 0 ${1 + 2 * H + 6 * leve}px ${3 + 4 * H + 12 * leve}px rgba(24,24,32,.05), 0 ${mix(12, 50, Math.max(H, 0.6 * leve))}px ${mix(24, 90, Math.max(H, 0.6 * leve))}px -${mix(14, 30, H)}px rgba(40,20,26,${mix(0.17, 0.36, H)}), inset 0 1.5px 0 #fff`, opacity: o * (1 - s * s), transform: `translateY(${(1 - n) * 54 + s * 70}px) scale(${mix(0.95, 1, n) * (1 - 0.04 * s)})`, filter: s > 0.02 || n < 0.93 ? `blur(${s * 8 + (1 - n) * 7}px)` : undefined }}>{c.el(t, r[2])}</div>;
      })}
    </div>);
};
