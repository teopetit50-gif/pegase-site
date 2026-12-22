import React from "react";
import { BookOpen, Boxes, DraftingCompass, FileText, FolderKanban, Home, Landmark, Receipt, Search, ShoppingCart, Stamp, Store, UsersRound, Wallet, Warehouse } from "lucide-react";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, melange, mix, q, ROUGE, useT } from "./base5";
import { am, AValider, Banque, Comptes, Documents, Dossiers, Honoraires, Pieces, Planches, Stock, Ventes } from "./Cartes";

/** La fenêtre d'Omega, dans son propre repère : 1640 × 980. Elle naît autour de deux cartes, puis se recompose quand la phrase change. */
export const LF = 1640, HF = 980;
type R = [number, number, number, number];
/** Les instants qui commandent la fenêtre. */
export const T = { titre: 20.36, comptes: 12.42, stock: 14.98, cadre: 17.12, sansDepots: 21.76, sansNegoce: 22.02, archi: 23.28 };
const Z = T.archi;
/** Une carte : où elle vit (a : négoce, b : cabinet), quand elle arrive, quand elle part. */
const CARTES: { id: string; a?: R; b?: R; de: number; part?: number; el: (t: number) => React.ReactNode }[] = [
  { id: "ventes", a: [274, 144, 440, 240], de: T.cadre + 0.08, part: T.sansNegoce, el: () => <Ventes d={T.cadre + 0.36} /> },
  { id: "banque", a: [734, 144, 440, 240], b: [1074, 494, 542, 216], de: T.cadre + 0.14, el: (t) => <Banque d={T.cadre + 0.44} large={am(t, Z + 0.1)} /> },
  { id: "valider", a: [1194, 144, 422, 240], de: T.cadre + 0.2, part: T.sansNegoce + 0.08, el: () => <AValider d={T.cadre + 0.52} /> },
  { id: "comptes", a: [274, 404, 662, 330], de: 0, part: T.sansNegoce + 0.03, el: () => <Comptes d={T.comptes} /> },
  { id: "stock", a: [956, 404, 660, 330], de: 0, part: T.sansDepots, el: () => <Stock d={T.stock} /> },
  { id: "pieces", a: [274, 754, 900, 202], de: T.cadre + 0.12, part: T.sansNegoce + 0.1, el: () => <Pieces d={T.cadre + 0.4} /> },
  { id: "documents", a: [1194, 754, 422, 202], b: [1074, 730, 542, 226], de: T.cadre + 0.24, el: (t) => { const k = am(t, Z + 0.14); return <Documents d={T.cadre + 0.44} bascule={Z + 0.2} w={mix(422, 542, k)} h={mix(202, 226, k)} />; } },
  { id: "planches", b: [274, 144, 780, 470], de: Z, el: () => <Planches d={Z} /> },
  { id: "honoraires", b: [1074, 144, 542, 330], de: Z + 0.14, el: () => <Honoraires d={Z + 0.2} /> },
  { id: "dossiers", b: [274, 634, 780, 322], de: Z + 0.24, el: () => <Dossiers d={Z + 0.3} /> },
];
/** Le menu : une entrée qui part se referme, une entrée qui arrive ouvre sa place. */
const MENU: { nom: string; I: typeof Home; part?: number; de?: number; n?: number }[] = [
  { nom: "Tableau de bord", I: Home }, { nom: "Dossiers", I: FolderKanban, de: Z + 0.12 }, { nom: "Planches", I: DraftingCompass, de: Z + 0.17, n: 42 }, { nom: "Honoraires", I: Wallet, de: Z + 0.22 }, { nom: "Permis", I: Stamp, de: Z + 0.27 },
  { nom: "Ventes", I: Receipt, part: T.sansNegoce + 0.05 }, { nom: "Achats", I: ShoppingCart, part: T.sansNegoce + 0.1 }, { nom: "Stock", I: Boxes, part: T.sansDepots + 0.03 }, { nom: "Dépôts", I: Warehouse, part: T.sansDepots, n: 2 },
  { nom: "Banque", I: Landmark }, { nom: "Comptabilité", I: BookOpen }, { nom: "Documents", I: FileText }, { nom: "Équipe", I: UsersRound },
];
const Menu: React.FC = () => { const t = useT(); let y = 0; return <div style={{ position: "absolute", left: 14, width: 222, top: 146 }}>{MENU.map((m, i) => { const w = m.de !== undefined ? am(t, m.de, 0.09) : m.part !== undefined ? 1 - am(t, m.part, 0.075) : 1, h = 46 * w, y0 = y, e = q(t, T.cadre + 0.2 + i * 0.03, 0.4), neuf = m.de !== undefined ? q(t, m.de, 0.2, E.doux) * (1 - q(t, m.de + 0.5, 0.7, E.doux)) : 0; y += h; if (w < 0.02) return null; return (
  <div key={m.nom} style={{ position: "absolute", left: (1 - e) * -30, right: 0, top: y0, height: 43, display: "flex", alignItems: "center", gap: 12, padding: "0 12px", borderRadius: 11, fontSize: 16.5, fontWeight: i ? 500 : 600, letterSpacing: "-0.025em", color: melange(i ? G2 : C.encre, ROUGE, neuf), background: i ? alpha(ROUGE, 0.09 * neuf) : "#fff", boxShadow: i ? undefined : "0 2px 7px rgba(60,30,30,.09), 0 0 0 1px rgba(60,30,30,.035)", opacity: e * (m.part !== undefined ? w : Math.min(1, w * 1.2)), filter: w < 0.95 ? `blur(${(1 - w) * 5}px)` : undefined }}><m.I size={19} strokeWidth={2.1} color={melange(i ? "#7d7b7e" : ROUGE, ROUGE, neuf)} /><span style={{ flex: 1 }}>{m.nom}</span>{m.n ? <span style={{ fontSize: 14, fontWeight: 600, color: "#a19e9d" }}>{m.n}</span> : null}</div>); })}</div>; };
const G2 = "#5d5c60";

/** Le bandeau : noir, lueur rouge à droite, comme le tableau de la référence. Le métier de l'entreprise s'y lit, et il change avec la phrase. */
const Bandeau: React.FC = () => {
  const t = useT(), depots = 1 - q(t, T.sansDepots, 0.16, E.doux), neg = 1 - q(t, T.sansNegoce, 0.16, E.doux), arc = q(t, Z + 0.06, 0.35), eclat = q(t, Z, 0.15, E.doux) * (1 - q(t, Z + 0.3, 1.1, E.doux));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: 124, background: `radial-gradient(${38 + 26 * eclat}% ${190 + 60 * eclat}% at 90% 46%, ${melange("#a00a22", "#e2122f", eclat)} 0%, #4a0410 44%, rgba(8,7,9,0) 100%), ${C.noir}`, color: "#fff" }}>
      <div style={{ position: "absolute", left: 24, top: 40, display: "flex", alignItems: "center", gap: 12, fontSize: 25, fontWeight: 600, letterSpacing: "-0.045em" }}><Tuile taille={42} eclat={0} />Omega</div>
      <div style={{ position: "absolute", left: 274, top: 25, fontSize: 33, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: "40px", opacity: t < T.titre ? 0 : 1 }}>Votre entreprise</div>
      {t < T.titre ? <div style={{ position: "absolute", left: 274, top: 33, width: 214, height: 25, borderRadius: 8, background: "rgba(255,255,255,.13)", opacity: 1 - q(t, T.titre - 0.32, 0.2, E.doux) }} /> : null}
      <div style={{ position: "absolute", left: 275, top: 70, height: 26, fontSize: 18, fontWeight: 500, letterSpacing: "-0.02em", color: "rgba(255,255,255,.72)", whiteSpace: "nowrap", opacity: q(t, T.titre - 0.02, 0.3, E.doux), transform: `translateY(${10 * (1 - q(t, T.titre - 0.02, 0.4))}px)` }}>
        <span style={{ opacity: neg, filter: neg < 1 ? `blur(${(1 - neg) * 6}px)` : undefined }}>Grossiste</span><span style={{ opacity: depots, filter: depots < 1 ? `blur(${(1 - depots) * 6}px)` : undefined }}> · deux dépôts</span>
        <span style={{ position: "absolute", left: 0, top: 0, opacity: arc, transform: `translateY(${(1 - arc) * 14}px)`, filter: arc < 1 ? `blur(${(1 - arc) * 6}px)` : undefined }}>Cabinet d’architectes</span>
      </div>
      <div style={{ position: "absolute", right: 128, top: 41, width: 270, height: 42, borderRadius: 13, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", gap: 10, paddingLeft: 14, boxSizing: "border-box", fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,.62)", letterSpacing: "-0.02em" }}><Search size={17} strokeWidth={2.2} />Rechercher</div>
      <div style={{ position: "absolute", right: 26, top: 24, width: 76, height: 76, borderRadius: 19, background: "rgba(12,9,11,.86)", boxShadow: "0 0 0 1px rgba(255,255,255,.1), 0 12px 30px rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
        <span style={{ gridArea: "1/1", opacity: neg, transform: `scale(${0.6 + 0.4 * neg})` }}><Store size={38} color="#fff" strokeWidth={1.9} /></span><span style={{ gridArea: "1/1", opacity: arc, transform: `scale(${0.6 + 0.4 * arc}) rotate(${(1 - arc) * -50}deg)` }}><DraftingCompass size={38} color="#fff" strokeWidth={1.9} /></span>
      </div>
    </div>);
};

/** Pendant qu'on retape la phrase, la place des prochaines cartes se dessine au trait. */
/** Les cartes à venir, au trait, dès que les anciennes partent ; chaque tracé reste jusqu’à ce que sa carte se pose dessus. */
const Esquisse: React.FC = () => { const t = useT(); if (t < T.sansDepots || t > Z + 0.7) return null; const D = [T.sansNegoce + 0.06, T.sansNegoce + 0.12, T.sansNegoce + 0.24, T.sansDepots + 0.08], F = [Z + 0.02, Z + 0.1, Z + 0.24, Z + 0.1]; return <svg width={LF} height={HF} style={{ position: "absolute", left: 0, top: 0 }}>{([[274, 144, 780, 470], [1074, 144, 542, 330], [274, 634, 780, 322], [1074, 494, 542, 216]] as R[]).map(([x, y, w, h], i) => { const k = q(t, D[i], 0.62, E.milieu); return <g key={i} opacity={1 - q(t, F[i], 0.18, E.doux)}><path d={`M${x + 20} ${y + h}H${x + w - 20}a20 20 0 0 0 20 -20V${y + 20}a20 20 0 0 0 -20 -20H${x + 20}a20 20 0 0 0 -20 20V${y + h - 20}a20 20 0 0 0 20 20Z`} fill={alpha("#ffffff", 0.5 * k)} stroke={ROUGE} strokeOpacity={0.55} strokeWidth={2.4} pathLength={1} strokeDasharray={`${k} 1`} />{[0, 1, 2].map((j) => <rect key={j} x={x + 26} y={y + h - 60 - j * 38} width={[0.62, 0.8, 0.46][j] * (w - 52) * q(t, D[i] + 0.2 + j * 0.07, 0.4)} height={12} rx={6} fill={ROUGE} opacity={0.09} />)}</g>; })}</svg>; };

export const Fenetre5: React.FC<{ /** le cadre n'est pas encore là : seules les deux cartes de réglage existent */ comptes?: number; stock?: number }> = ({ comptes = 1, stock = 1 }) => {
  const t = useT(), k = am(t, T.cadre, 0.13), x = mix(250, 0, k), y = mix(380, 0, k), w = mix(1390, LF, k), h = mix(378, HF, k), oc = q(t, T.cadre, 0.16, E.doux), vide = q(t, T.sansDepots + 0.12, 0.3, E.doux) * (1 - q(t, Z - 0.02, 0.24, E.doux));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, fontFamily: "'Inter', sans-serif", color: C.encre }}>
      {oc > 0 ? <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 28, overflow: "hidden", background: "#f3f2f1", opacity: oc, boxShadow: "0 60px 130px rgba(60,22,24,.2), 0 10px 30px rgba(60,22,24,.09), 0 0 0 1px rgba(60,30,30,.05)" }}>
        <div style={{ position: "absolute", left: -x, top: -y, width: LF, height: HF }}><div style={{ position: "absolute", left: 0, top: 124, width: 250, height: HF - 124, background: "#faf9f8", borderRight: "1px solid #ebe8e6", boxSizing: "border-box" }} /><Menu /><Bandeau />
          {vide > 0 ? <div style={{ position: "absolute", left: 274, top: 144, right: 24, bottom: 24, borderRadius: 20, opacity: vide, border: "2px dashed #dcd7d4", boxSizing: "border-box" }} /> : null}</div>
        <Esquisse />
      </div> : null}
      {CARTES.map((c) => {
        if (t < c.de) return null; const s = c.part === undefined ? 0 : q(t, c.part, 0.2, E.chute); if (s >= 1) return null;
        const seule = c.id === "comptes" ? comptes : c.id === "stock" ? stock : 1; if (seule <= 0) return null;
        const g = c.a && c.b ? am(t, Z + 0.1, 0.13) : 0, A = c.a ?? c.b!, B = c.b ?? c.a!, r = A.map((v, i) => mix(v, B[i], g)), n = c.de ? am(t, c.de, 0.1) : 1, o = c.de ? q(t, c.de, 0.12, E.doux) : 1, neuve = !c.a && c.b;
        const teinte = neuve ? 1 - q(t, c.de + 0.1, 0.5, E.doux) : 0;
        return <div key={c.id} style={{ position: "absolute", left: r[0], top: r[1], width: r[2], height: r[3], borderRadius: 20, background: melange("#ffffff", "#fbe3e8", teinte), overflow: "hidden", padding: "18px 22px", boxSizing: "border-box", boxShadow: "0 1px 0 rgba(255,255,255,.9), 0 6px 18px rgba(60,26,28,.055), 0 0 0 1px rgba(60,30,30,.035)", opacity: o * (1 - s) * seule, transform: `translateY(${(1 - n) * 54 + s * 46}px) scale(${(neuve ? mix(0.86, 1, n) : mix(0.95, 1, n)) * (1 - 0.1 * s) * mix(0.94, 1, seule)})`, filter: s > 0.02 || n < 0.93 ? `blur(${s * 14 + (1 - n) * 9}px)` : undefined, ...(c.de ? {} : { boxShadow: `0 ${mix(30, 6, oc)}px ${mix(76, 18, oc)}px rgba(60,26,28,${mix(0.16, 0.055, oc)}), 0 0 0 1px rgba(60,30,30,.04)` }) }}>{c.el(t)}</div>;
      })}
    </div>);
};

/** Le logiciel d'avant : la même fenêtre que celles du mur, à plat. Grise, en relief, sans rien à vous. `vide` : ses lignes sont parties. */
export const FenetreGrise: React.FC<{ vide?: number }> = ({ vide = 0 }) => {
  const relief = (h = 1): React.CSSProperties => ({ background: "linear-gradient(180deg,#cfd1d3,#c0c3c5)", boxShadow: `0 ${3 * h}px ${7 * h}px rgba(50,54,58,.28), inset 0 2px 0 rgba(255,255,255,.62), inset 0 -2px 0 rgba(80,84,88,.16)` });
  const B: React.FC<{ x: number; y: number; w: number; h: number; r?: number; n?: number; o?: number }> = ({ x, y, w, h, r = 16, n = 1, o = 1 }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, opacity: o, ...relief(n) }} />;
  const f = (i: number) => 1 - Math.min(1, Math.max(0, vide * 1.6 - i * 0.15));
  return (<div style={{ position: "relative", width: LF, height: HF, borderRadius: 54, background: "linear-gradient(172deg,#d3d5d7 0%,#bfc2c4 60%,#b4b7ba 100%)", boxShadow: "0 60px 120px rgba(50,40,40,.24), 0 12px 30px rgba(50,40,40,.12), inset 0 4px 0 rgba(255,255,255,.7), inset 0 -5px 0 rgba(80,84,88,.2)" }}>
    <B x={62} y={56} w={1516} h={128} r={46} />{[0, 1, 2].map((i) => <B key={i} x={110 + i * 64} y={101} w={38} h={38} r={20} n={1.4} />)}<div style={{ position: "absolute", left: 0, right: 0, top: 88, textAlign: "center", fontFamily: "'Inter', sans-serif", fontSize: 46, fontWeight: 600, letterSpacing: "-0.04em", color: "#6d7175", textShadow: "0 2px 0 rgba(255,255,255,.5)" }}>Votre logiciel</div>
    <B x={62} y={214} w={322} h={706} r={36} n={0.8} />{Array.from({ length: 6 }, (_, i) => <B key={i} x={98} y={262 + i * 104} w={[190, 236, 150, 222, 176, 206][i]} h={44} r={22} n={1.2} o={f(i * 0.5)} />)}
    {[0, 1, 2].map((i) => <React.Fragment key={i}><B x={414 + i * 394} y={214} w={376} h={232} r={36} /><B x={450 + i * 394} y={254} w={160} h={32} r={16} n={1.2} o={f(i)} /><B x={450 + i * 394} y={322} w={220} h={68} r={24} n={1.4} o={f(i + 0.5)} /></React.Fragment>)}
    <B x={414} y={476} w={1164} h={444} r={36} n={0.8} />{[0, 1, 2, 3].map((i) => <React.Fragment key={i}>{([[462, 48], [560, 300], [920, 210], [1392, 130]] as const).map(([x, w]) => <B key={x} x={x} y={526 + i * 96} w={w} h={x === 1392 ? 52 : 38} r={24} n={1.2} o={f(i + 1)} />)}</React.Fragment>)}
  </div>);
};
