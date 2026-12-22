import { Banknote, Check, CreditCard, FileCheck2, FileText, Landmark, Link2, Paperclip, Reply, UserRound, Warehouse, Zap } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { base, Etat, Fantome, Initiales, MENTION, Montant, OMBRE, Puce, TITRE as TC, Ton, Verre } from "../../kit/Cartes";
import { Tuile } from "../../kit/Objets";
import { C, useCharte } from "../../kit/theme";
import { Arriere, cadre, CENTRE_ECRAN, ECRAN, HeureRoule } from "./bureau";
import { ombreCiel, vueProche } from "./1-soir";
import { alpha, borne, E, entre, flou, flouV, lin, melange, mix, Phrase, pr, puis, Roule, sort, suit, useT } from "./commun";
import { T } from "./temps";

/* LA NUIT. Une même facture, Sté Électra n° 8841, est lue à 22:04 puis rapprochée à 01:37 ; une demande de devis trouve sa réponse à 04:12. Données : démonstration publiée. */
const GT = { graisse: 620, chasse: -0.05 } as const, f30 = (s: number) => s * 30;
type Boite = { x: number; y: number; w: number; h: number; r: number };
const entreB = (a: Boite, b: Boite, u: number): Boite => ({ x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), w: mix(a.w, b.w, u), h: mix(a.h, b.h, u), r: mix(a.r, b.r, u) });
const pose = (b: Boite): React.CSSProperties => ({ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: b.r });
/** L'écran de l'ordinateur, là où il est à l'image. */
const boiteEcran = (t: number): Boite => { const c = vueProche(t), e = ECRAN.B; return { x: c.x + e.x * 1920 * c.s, y: c.y + e.y * 1080 * c.s, w: e.w * 1920 * c.s, h: e.h * 1080 * c.s, r: 5 }; };

/* ---------- l'heure : une seule pilule du début à la fin de la nuit ---------- */
const HP = 88, WP = 268, PX = [130, 1330], PY = 150;
const Heure: React.FC = () => {
  const t = useT(), u = pr(t, T.ecran + 0.02, T.facture + 0.3, E.milieu), b = boiteEcran(T.ecran + 0.02), d = 0.25 * b.w, tx = mix(b.x + b.w / 2 - d / 2, PX[0] + 17, u), ty = mix(b.y + b.h / 2 - d / 2, PY + 17, u), td = mix(d, 54, u), v = pr(t, T.voyage, T.banque + 0.05, E.milieu), s = pr(t, T.blanc - 0.04, T.blanc + 0.16, E.sortie), n = pr(t, T.facture + 0.2, T.facture + 0.52), x = mix(PX[0], PX[1], v), dv = (pr(t + 0.008, T.voyage, T.banque + 0.05, E.milieu) - pr(t - 0.008, T.voyage, T.banque + 0.05, E.milieu)) * 1200;
  if (s >= 1) return null;
  return (<div style={{ opacity: 1 - s, transform: `translateY(${-s * 60}px)`, filter: flou(s * 8 + Math.min(6, dv * 0.1)) }}>
    {n > 0 ? <div style={{ position: "absolute", left: tx + x - PX[0] - 17, top: ty - 17, width: mix(td + 34, WP, n), height: td + 34, borderRadius: HP / 2, background: "#fff", boxShadow: "0 16px 40px rgba(10,24,44,.26), 0 2px 5px rgba(10,24,44,.14)", overflow: "hidden", opacity: Math.min(1, n * 2.4) }}>
      <div style={{ position: "absolute", left: 86, top: (td + 34 - HP) / 2, height: HP, display: "flex", alignItems: "center", opacity: pr(t, T.facture + 0.2, T.facture + 0.32, lin) }}><HeureRoule t={t} suite={[[0, "19:00"], [T.facture + 0.12, "22:04"], [T.banque - 0.1, "01:37"], [T.file + 0.1, "04:12"]]} taille={54} couleur={C.encre} /></div></div> : null}
    <div style={{ position: "absolute", left: tx + x - PX[0], top: ty }}><Tuile taille={td} eclat={mix(0.9, 0.25, u)} /></div></div>);
};
const Lignes: React.FC<{ x: number; y: number; de: number; a: number; l: string[]; taille?: number; monte?: number }> = ({ x, y, de, a, l, taille = 86 }) => { const t = useT(); return t < de || t > a + 0.4 ? null : <>{l.map((q, i) => <Phrase key={q} txt={q} x={x} y={y + i * taille * 1.12} taille={taille} {...GT} couleur="#fff" ombre={ombreCiel} anim={puis(entre(t, de + i * 0.14, { cad: 0.016, d: 0.44, dy: 0.6 }), sort(t, a + i * 0.03, { cad: 0.006, d: 0.2 }))} />)}</>; };

/* ═══ 22:04 · LA FACTURE ═══ */
const FW = 900, FH = 1290;
/** Ce qu'Omega lit, dans l'ordre : [instant, haut, hauteur, gauche, largeur]. */
const LU = [[T.lit, 66, 92, 60, 420], [T.lit + 0.32, 66, 92, 560, 290], [T.lit + 0.66, 430, 76, 60, 780], [T.lit + 0.84, 506, 76, 60, 780], [T.lit + 1.02, 582, 76, 60, 780], [T.lit + 1.2, 658, 76, 60, 780], [T.lit + 1.5, 800, 74, 400, 440], [T.lit + 1.74, 874, 74, 400, 440], [T.lit + 2.0, 960, 104, 400, 440]] as const;
const ARTICLES = ["Câble 2,5 mm²", "Disjoncteur 16 A", "Gaine ICTA 20", "Prise 2P+T"];
const Papier: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <div style={{ ...base, position: "absolute", left: 0, top: 0, width: FW, height: FH, borderRadius: 14, background: "linear-gradient(170deg,#ffffff,#fbfaf7)", boxShadow: "0 0 0 1px rgba(30,40,60,.06), 0 60px 110px -30px rgba(8,22,44,.55), 0 16px 40px -12px rgba(8,22,44,.28)", overflow: "hidden", ...style }}>{children}</div>;
const TotalLigne: React.FC<{ y: number; g: string; d: string; fort?: boolean }> = ({ y, g, d, fort }) => <div style={{ position: "absolute", left: 420, right: 60, top: y, height: fort ? 104 : 74, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: fort ? "inset 0 3px 0 #17181c" : undefined }}><span style={{ fontSize: fort ? 34 : 29, fontWeight: fort ? 600 : 500, color: fort ? C.encre : C.gris2, letterSpacing: "-0.02em" }}>{g}</span><Montant valeur={d} unite="€" taille={fort ? 50 : 33} graisse={fort ? 700 : 600} /></div>;
const Facture: React.FC = () => {
  const t = useT(), a = useCharte().accent, i = LU.reduce((m, l, k) => (t >= l[0] ? k : m), -1), der = i < 0 ? LU[0] : LU[i], av = LU[Math.max(0, i - 1)], u = i < 0 ? 0 : pr(t, der[0], der[0] + 0.16), c = [1, 2, 3, 4].map((k) => mix(av[k], der[k], i <= 0 ? 1 : u)), contenu = pr(t, T.facture + 0.04, T.facture + 0.34);
  return (<Papier><div style={{ opacity: contenu, filter: flou((1 - contenu) * 8) }}>
    {i >= 0 ? <div style={{ position: "absolute", left: c[2] - 14, top: c[0] + 4, width: c[3] + 28, height: c[1] - 8, borderRadius: 16, background: alpha(a, 0.11), boxShadow: `inset 0 0 0 2.5px ${alpha(a, 0.5)}`, opacity: Math.min(1, (t - LU[0][0]) / 0.1) }} /> : null}
    <div style={{ position: "absolute", left: 60, top: 66, height: 92, display: "flex", alignItems: "center", gap: 22 }}><Puce taille={78} couleurs={["#2f4f86", "#1d3563"]}><Zap size={42} strokeWidth={2.2} fill="#fff" /></Puce><div><div style={{ ...TC, fontSize: 42 }}>Sté Électra</div><div style={{ fontSize: 25, color: C.gris, marginTop: 4 }}>Fournitures électriques</div></div></div>
    <div style={{ position: "absolute", right: 60, top: 66, height: 92, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "right" }}><div style={{ fontSize: 23, ...MENTION }}>Facture</div><div style={{ ...TC, fontSize: 42 }}>n° 8841</div></div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 128, borderRadius: 18, background: "#f5f4f0", display: "flex", alignItems: "center", padding: "0 30px", gap: 20, boxSizing: "border-box" }}><div style={{ flex: 1 }}><div style={{ fontSize: 22, ...MENTION }}>Adressée à</div><div style={{ ...TC, fontSize: 31, marginTop: 7 }}>Votre entreprise</div></div><div style={{ textAlign: "right" }}><div style={{ fontSize: 22, ...MENTION }}>Règlement</div><div style={{ ...TC, fontSize: 31, marginTop: 7 }}>Par prélèvement</div></div></div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 376, height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22, ...MENTION, boxShadow: "inset 0 -2px 0 #17181c" }}><span>Désignation</span><span>Commandé et livré</span></div>
    {ARTICLES.map((n, k) => { const ok = pr(t, LU[2 + k][0] + 0.1, LU[2 + k][0] + 0.34); return <div key={n} style={{ position: "absolute", left: 60, right: 60, top: 430 + k * 76, height: 76, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "inset 0 -1.5px 0 #e9e7e1" }}><span style={{ fontSize: 31, fontWeight: 500, letterSpacing: "-0.02em" }}>{n}</span><span style={{ width: 42, height: 42, borderRadius: 42, display: "grid", placeItems: "center", background: ok > 0 ? melange("#e9e7e1", "#1b7a50", Math.min(1, ok * 1.6)) : "#efede8", transform: `scale(${mix(0.72, 1, ok)})`, color: "#fff" }}>{ok > 0.05 ? <Check size={26} strokeWidth={3.6} style={{ opacity: ok }} /> : null}</span></div>; })}
    <TotalLigne y={800} g="Hors taxes" d="860,40" /><TotalLigne y={874} g="TVA 20 %" d="172,08" /><TotalLigne y={960} g="Toutes taxes" d="1 032,48" fort />
    <div style={{ position: "absolute", left: 60, right: 60, bottom: 54, display: "flex", justifyContent: "space-between", fontSize: 23, color: C.gris, boxShadow: "inset 0 1.5px 0 #e9e7e1", paddingTop: 26 }}><span>Merci de votre confiance.</span><span>Page 1 sur 1</span></div>
  </div></Papier>);
};
/** Les autres factures de la nuit : on les voit passer, on ne les lit pas. */
const Suivante: React.FC<{ k: number; lu: number }> = ({ k, lu }) => { const b = (x: number, y: number, w: number, h: number, c = "#ecebe6") => <div key={`${x}-${y}`} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: Math.min(12, h / 2), background: c }} />; return (<Papier>
  {b(60, 72, 78, 78, ["#dfe8f6", "#f6e8d6", "#e0f0e6", "#ece6f8", "#f8e2e4"][k % 5])}{b(160, 82, 260 - k * 14, 30, "#dddbd5")}{b(160, 124, 180, 18)}{b(660, 82, 180, 30, "#dddbd5")}{b(60, 206, 780, 128, "#f5f4f0")}{[0, 1, 2, 3, 4].map((q) => b(60, 440 + q * 76, 330 - ((q * 7 + k * 5) % 5) * 36, 24))}{[0, 1, 2, 3, 4].map((q) => b(740, 440 + q * 76, 100, 24))}{b(420, 826, 420, 24)}{b(420, 900, 420, 24)}{b(420, 984, 420, 46, "#d5d3cc")}
  <div style={{ position: "absolute", left: 60, top: 962, display: "flex", alignItems: "center", gap: 14, height: 84, padding: "0 32px 0 22px", borderRadius: 84, background: "#e2f4ea", color: "#176a45", fontSize: 38, fontWeight: 600, letterSpacing: "-0.02em", opacity: lu, transform: `scale(${mix(0.7, 1, lu)})` }}><Check size={42} strokeWidth={3.4} />Lue</div></Papier>); };

/* La fiche : ce qui a été lu se range. */
const FI: Boite = { x: 130, y: 516, w: 742, h: 448, r: 26 };
const Fiche: React.FC = () => {
  const t = useT(), n = pr(t, T.lit - 0.1, T.lit + 0.35), rang = (k: number) => pr(t, LU[k][0] + 0.12, LU[k][0] + 0.46), ctrl = pr(t, T.lit + 2.2, T.lit + 2.5), s = pr(t, T.voyage, T.voyage + 0.22, E.sortie), N = 12, compte = (q: number) => 1 + (N - 1) * pr(q, T.pile, T.pile + 0.62, (x) => 1 - (1 - x) ** 1.8);
  if (n <= 0 || s >= 1) return null;
  const ligne = (y: number, g: string, m: string, k: number, fort?: boolean) => { const u = rang(k); return (<div style={{ position: "absolute", left: 38, right: 38, top: y, height: fort ? 92 : 66 }}><Fantome t={u} formes={fort ? [[0, 34, 190, 26], [-1, 24, 230, 44]] : [[0, 21, 150, 22], [-1, 21, 120, 24]]} /><div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: u, transform: `translateX(${(1 - u) * 60}px)`, filter: flou((1 - u) * 7) }}><span style={{ fontSize: fort ? 33 : 29, fontWeight: fort ? 600 : 500, letterSpacing: "-0.02em", color: fort ? C.encre : C.gris2 }}>{g}</span>{fort && t > T.voyage ? null : <Montant valeur={m} unite="€" taille={fort ? 58 : 34} de={f30(LU[k][0] + 0.12)} />}</div></div>); };
  return (<div style={{ position: "absolute", left: FI.x, top: FI.y, opacity: Math.min(1, n * 1.6) * (1 - s), transform: `translateY(${(1 - n) * 90}px) scale(${mix(0.96, 1, n) * (1 - 0.06 * s)})`, filter: flou((1 - n) * 7 + s * 9) }}><Verre w={FI.w} h={FI.h} r={26}>
    <div style={{ position: "absolute", left: 38, right: 38, top: 28, height: 84 }}><Fantome t={rang(0)} formes={[[0, 8, 66, 66], [88, 16, 220, 26], [88, 54, 150, 16]]} /><div style={{ display: "flex", alignItems: "center", gap: 22, height: 84, opacity: rang(0) }}><Initiales nom="Sté Électra" k={0} taille={68} /><div style={{ flex: 1 }}><div style={{ ...TC, fontSize: 37 }}>Sté Électra</div><div style={{ fontSize: 26, color: C.gris, marginTop: 4, opacity: rang(1) }}>Facture n° 8841</div></div><div style={{ opacity: ctrl, transform: `scale(${mix(0.8, 1, ctrl)})` }}><Etat ton="vert" taille={27}>Contrôlée</Etat></div></div></div>
    <div style={{ position: "absolute", left: 38, right: 38, top: 128, height: 1.5, background: "#ececef" }} />
    {ligne(134, "Hors taxes", "860,40", 6)}{ligne(196, "TVA 20 %", "172,08", 7)}{ligne(262, "Toutes taxes", "1 032,48", 8, true)}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, background: "#f8f8fa", boxShadow: "inset 0 1.5px 0 #ececef", display: "flex", alignItems: "center", padding: "0 38px", gap: 10, fontSize: 27, fontWeight: 500, color: C.gris2 }}><FileCheck2 size={29} strokeWidth={2.2} color="#1b7a50" /><b style={{ color: C.encre, fontWeight: 600, display: "inline-flex" }}><Roule v={compte} n={2} taille={29} police="'Fira Sans', sans-serif" /></b><span>{compte(t) >= 1.6 ? "factures lues" : "facture lue"}</span></div></Verre></div>);
};
/** Où se trouve la feuille : elle naît de l'écran de l'ordinateur, puis défile en biais sous la lecture. */
const Feuilles: React.FC = () => {
  const t = useT(), u = pr(t, T.ecran + 0.04, T.facture + 0.42, E.milieu), b = boiteEcran(t), s = pr(t, T.voyage - 0.06, T.voyage + 0.26, E.chute), [cy, z] = suit(t, [[T.facture, 262, 1.02], [T.lit + 0.3, 262, 1.06], [T.lit + 0.7, 450, 1.07], [T.lit + 1.3, 600, 1.08], [T.lit + 1.62, 770, 1.09], [T.lit + 2.1, 850, 1.1], [T.pile, 840, 1.09], [T.pile + 0.5, 655, 0.83], [T.voyage + 0.3, 650, 0.82]]);
  const X = mix(b.x + b.w / 2, 1426, u) + s * 1500, Y = mix(b.y + b.h / 2, 560, u), k = u, sx = mix(b.w / FW, z, u), sy = mix(b.h / (FW * 0.644), z, u), ox = FW / 2, oy = mix(FW * 0.322, cy, u), h = mix(FW * 0.644, FH, pr(t, T.ecran + 0.2, T.facture + 0.4, E.milieu));
  const vs = [0, 1, 2, 3, 4, 5], page = (q: number, i: number) => pr(q, T.pile - 0.02 + i * 0.085, T.pile + 0.2 + i * 0.085, (x) => 1 - (1 - x) ** 2.4);
  return (<AbsoluteFill style={{ perspective: 2300, perspectiveOrigin: "50% 46%", filter: s > 0 ? `url(#fh${Math.max(1, Math.min(40, Math.round(s * 44)))})` : undefined }}><div style={{ position: "absolute", left: 0, top: 0, width: FW, height: FH, transformOrigin: "0 0", transform: `translate(${X}px,${Y}px) rotateX(${12 * k}deg) rotateY(${-21 * k}deg) rotateZ(${5.5 * k}deg) scale(${sx},${sy}) translate(${-ox}px,${-oy}px)`, transformStyle: "preserve-3d" }}>
    <div style={{ position: "absolute", inset: 0, clipPath: u < 1 && h < FH - 1 ? `inset(-200px -200px ${FH - h}px -200px round 14px)` : undefined }}><Facture /></div>
    {vs.map((i) => { const a = page(t, i), v = (page(t + 0.008, i) - page(t - 0.008, i)) * 1700; return a > 0 ? <div key={i} style={{ position: "absolute", left: 0, top: 0, width: FW, height: FH, transform: `translate(${(i % 2 ? 1 : -1) * 6 * a}px,${(1 - a) * 1500 - i * 5}px) rotate(${[1.1, -0.8, 0.5, -1.2, 0.9, -0.3][i] * a}deg)`, filter: flouV(v * 0.22) }}><Suivante k={i} lu={pr(t, T.pile + 0.18 + i * 0.085, T.pile + 0.36 + i * 0.085)} /></div> : null; })}
  </div></AbsoluteFill>);
};

/* ═══ 01:37 · LA BANQUE ═══ */
const BW = 1170, BX = 74, BY = 96, LH = 112, L0 = 236;
type LigneB = { nom: string; sous: string; m: string; ic: React.ReactNode; ton: Ton; piece?: string; quoi: string; lien?: number; propose?: boolean };
const RELEVE: LigneB[] = [
  { nom: "Virement Atelier Bertin", sous: "Reçu en banque", m: "+1 240,00", ic: <Landmark size={31} />, ton: "vert", piece: "F-2048", quoi: "Facture client", lien: T.reculB + 0.6 },
  { nom: "Virement Menuiserie Roux", sous: "Reçu en banque", m: "+3 860,40", ic: <Landmark size={31} />, ton: "vert", piece: "F-2049", quoi: "Facture client", lien: T.reculB + 0.78 },
  { nom: "Prélèvement Sté Électra", sous: "Débité en banque", m: "−1 032,48", ic: <Banknote size={31} />, ton: "bleu", piece: "Facture 8841", quoi: "Lue à 22:04", lien: T.banque + 0.72 },
  { nom: "Carte carburant", sous: "Débité en banque", m: "−86,40", ic: <CreditCard size={31} />, ton: "noir", piece: "Note de frais", quoi: "Proposée, à confirmer", lien: T.reculB + 0.96, propose: true },
  { nom: "Loyer du dépôt", sous: "Débité en banque", m: "−2 300,00", ic: <Warehouse size={31} />, ton: "ambre", quoi: "Aucune pièce, à justifier" },
];
const Piece: React.FC<{ l: LigneB; k: number; c: number; bat: number }> = ({ l, k, c, bat }) => <span style={{ opacity: Math.min(1, k * 3 + (l === RELEVE[2] ? 1 : 0)), position: "absolute", left: 44, right: 26, top: 0, height: 76, borderRadius: 20, background: "#fff", boxShadow: OMBRE.pouce, display: "flex", alignItems: "center", gap: 14, padding: "0 16px 0 33px", transform: `translate(${(1 - k) * (l === RELEVE[2] ? -96 : 64)}px,${(1 - k) * (l === RELEVE[2] ? -92 : -26)}px) rotate(${(1 - k) * (l === RELEVE[2] ? -5 : 2.4)}deg) scale(${1 + 0.05 * (1 - k) - bat * 0.025})` }}><FileText size={33} strokeWidth={2.1} color={melange("#5f5f66", "#1b7a50", c)} /><span><span style={{ display: "block", fontSize: 26, fontWeight: 600, letterSpacing: "-0.022em", whiteSpace: "nowrap" }}>{l.piece}</span><span style={{ fontSize: 21, color: C.gris, whiteSpace: "nowrap" }}>{l.quoi}</span></span></span>;
const BH = L0 + RELEVE.length * LH + 92 + 34;
const vueBanque = (t: number) => { const u = pr(t, T.reculB - 0.06, T.reculB + 0.6, E.recul), d = (t - T.banque) * 0.012, s = mix(1.58 + d, 1.0 - Math.max(0, t - T.reculB - 0.6) * 0.008, u), fx = 17 + BW / 2, fy = 17 + L0 + 2.5 * LH; return { s, x: mix(960, BX + fx, (u * 1) ) - fx * s, y: mix(690, BY + fy, u) - fy * s }; };
const Banque: React.FC = () => {
  const t = useT(), v = vueBanque(t), arr = T.banque + 0.02, ouvre = pr(t, T.reculB + 0.22, T.reculB + 0.68, E.recul), verre = pr(t, T.reculB + 0.5, T.reculB + 0.86, E.doux), bord = 17 - 107 * verre, file = pr(t, T.file, T.file + 0.3, E.chute), vf = (pr(t + 0.008, T.file, T.file + 0.3, E.chute) - pr(t - 0.008, T.file, T.file + 0.3, E.chute)) * 1300, yl = 17 + L0 + 2 * LH, coupe = [mix(yl, 17, ouvre) - 107 * verre, mix(34 + BH - yl - LH, 17, ouvre) - 107 * verre], n = (q: number) => 6 + [2, 0, 1].reduce((s, i) => s + pr(q, RELEVE[i].lien! + 0.14, RELEVE[i].lien! + 0.4, E.doux), 0);
  const kv = pr(t, RELEVE[2].lien!, RELEVE[2].lien! + 0.26, (x) => x * x * (3 - 2 * x)), volante = kv < 1 && t > arr + 0.1;
  if (t < arr || file >= 1) return null;
  const flou1 = (_: number) => 0;
  return (<div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y - file * 1300}px) scale(${v.s})`, filter: flouV(Math.min(13, vf * 0.2)) }}>{verre < 1 ? <div style={{ position: "absolute", left: 17, top: Math.max(17, coupe[0]), width: BW, height: 34 + BH - Math.max(17, coupe[0]) - Math.max(17, coupe[1]), borderRadius: 32, boxShadow: "0 40px 70px -20px rgba(8,22,44,.5), 0 6px 18px rgba(8,22,44,.18)", opacity: 1 - verre }} /> : null}<div style={{ clipPath: verre < 1 ? `inset(${coupe[0]}px ${bord}px ${coupe[1]}px ${bord}px round ${mix(34, 28, ouvre) + 107 * verre}px)` : undefined }}><Verre w={BW + 34} h={BH + 34} r={28}>
    <div style={{ position: "absolute", left: 40, right: 40, top: 34, display: "flex", alignItems: "flex-start", filter: flou(flou1(0)) }}><div style={{ flex: 1 }}><div style={{ ...TC, fontSize: 48 }}>Relevé de novembre</div><div style={{ fontSize: 27, color: C.gris, marginTop: 9 }}>Compte courant</div></div><div style={{ textAlign: "right" }}><Montant valeur="54 210,36" unite="€" taille={54} /><div style={{ fontSize: 25, color: C.gris, marginTop: 5 }}>en banque</div></div></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: L0 - 62, height: 62, background: "#f8f8fa", boxShadow: "inset 0 1.5px 0 #ececef, inset 0 -1.5px 0 #ececef", display: "grid", gridTemplateColumns: "470px 1fr 220px", alignItems: "center", padding: "0 40px", fontSize: 21, ...MENTION, filter: flou(flou1(0)) }}><span>Ligne de banque</span><span style={{ paddingLeft: 44 }}>Pièce</span><span style={{ textAlign: "right" }}>Montant</span></div>
    {RELEVE.map((l, i) => { const k = l.lien ? pr(t, l.lien, l.lien + 0.26, (x) => x * x * (3 - 2 * x)) : 0, c = l.lien && !l.propose ? pr(t, l.lien + 0.2, l.lien + 0.5) : 0, bat = l.lien ? Math.max(0, 1 - Math.abs(t - l.lien - 0.24) / 0.12) : 0; return (
      <div key={l.nom} style={{ position: "absolute", left: 0, right: 0, top: L0 + i * LH, height: LH, display: "grid", gridTemplateColumns: "470px 1fr 220px", alignItems: "center", padding: "0 40px", boxShadow: i ? "inset 0 1.5px 0 #efeff2" : undefined, background: c > 0 ? `linear-gradient(90deg,rgba(226,244,234,${0.75 * c}),rgba(226,244,234,${0.3 * c}))` : undefined, filter: flou(flou1(i)) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 20 }}><Puce taille={62} ton={l.ton}>{l.ic}</Puce><span><span style={{ display: "block", fontSize: 29, fontWeight: 600, letterSpacing: "-0.024em", whiteSpace: "nowrap" }}>{l.nom}</span><span style={{ fontSize: 23, color: C.gris }}>{l.sous}</span></span></span>
        {l.piece ? <span style={{ position: "relative", height: 76 }}><span style={{ position: "absolute", inset: "0 26px 0 44px", borderRadius: 20, boxShadow: `inset 0 0 0 2px ${melange("#e2e1e6", "#bfe5d0", c)}`, background: "#fbfbfc" }} />
          {volante && i === 2 ? null : <Piece l={l} k={k} c={c} bat={bat} />}
          <span style={{ position: "absolute", left: 23, top: 17, width: 42, height: 42, borderRadius: 42, background: "linear-gradient(180deg,#35a877,#187650)", color: "#fff", display: "grid", placeItems: "center", opacity: Math.min(1, c * 2), transform: `scale(${mix(0.3, 1, c)})`, boxShadow: "0 0 0 5px #fff, 0 5px 12px rgba(24,118,80,.35)" }}><Link2 size={24} strokeWidth={2.8} /></span></span>
          : <span style={{ fontSize: 25, fontWeight: 500, color: "#99590a", paddingLeft: 44 }}>{l.quoi}</span>}
        <span style={{ justifySelf: "end" }}><Montant valeur={l.m} unite="€" taille={33} couleur={l.m[0] === "+" ? "#157a49" : C.encre} doux={l.m[0] === "+" ? "#7bb597" : C.gris} /></span></div>); })}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 126, background: "#f8f8fa", boxShadow: "inset 0 1.5px 0 #ececef", display: "flex", alignItems: "center", gap: 34, padding: "0 40px", filter: flou(flou1(4)) }}><div style={{ flex: 1, position: "relative", height: 18, borderRadius: 18, background: "#e8e8ec", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(n(t) / 12) * 100}%`, borderRadius: 18, background: "linear-gradient(90deg,#3a9e6e,#157a49)" }} /></div><span style={{ fontSize: 32, fontWeight: 500, color: C.gris2, display: "inline-flex", alignItems: "center", gap: 9 }}><b style={{ color: C.encre, fontWeight: 600, display: "inline-flex" }}><Roule v={n} n={1} taille={34} police="'Fira Sans', sans-serif" /></b> lignes sur 12</span></div>
  </Verre></div>{volante ? <div style={{ position: "absolute", left: 17 + 40 + 470, top: 17 + L0 + 2 * LH + (LH - 76) / 2, width: BW - 80 - 470 - 220, height: 76, fontFamily: base.fontFamily, color: C.encre }}><Piece l={RELEVE[2]} k={kv} c={0} bat={0} /></div> : null}</div>);
};
/** Le montant quitte la fiche et va se poser dans la ligne de banque : c'est lui qui fait le passage. */
const Voyageur: React.FC = () => {
  const t = useT(); if (t < T.voyage || t > T.banque + 0.34) return null; const v = vueBanque(t), ry = v.y + (17 + L0 + 2 * LH + LH / 2) * v.s, arr = { x: v.x + 17 * v.s, y: ry - (LH * v.s) / 2, w: BW * v.s, h: LH * v.s, r: 40 }, dep: Boite = { x: 150, y: 797, w: 702, h: 92, r: 26 }, mil: Boite = { x: 520, y: 480, w: 620, h: 132, r: 66 };
  const u1 = pr(t, T.voyage, T.voyage + 0.24, (x) => x * x), u2 = pr(t, T.voyage + 0.24, T.banque + 0.06, (x) => 1 - (1 - x) ** 3), b = u1 < 1 ? entreB(dep, mil, u1) : entreB(mil, arr, u2), o = 1 - pr(t, T.banque + 0.04, T.banque + 0.2, lin), ax = u1 < 1 ? mix(FI.x + 17 + FI.w - 34 - 38 - 252, mil.x + mil.w / 2 - 155, u1) : mix(mil.x + mil.w / 2 - 155, arr.x + arr.w - (40 + 172) * v.s, u2), at = u1 < 1 ? mix(58, 72, u1) : mix(72, 33 * v.s, u2);
  return (<><div style={{ ...pose(b), background: "#fff", boxShadow: "0 40px 80px -20px rgba(8,22,44,.5), 0 6px 18px rgba(8,22,44,.16)", opacity: o * Math.min(1, (t - T.voyage) / 0.06) }} /><div style={{ position: "absolute", left: ax, top: b.y + b.h / 2 - at * 0.57, opacity: o }}><Montant valeur={u1 < 1 ? "1 032,48" : "−1 032,48"} unite="€" taille={at} /></div></>);
};

/* ═══ 04:12 · LA RÉPONSE ═══ */
const RX = 70, RW = 1130, RH = 872, RTEXTE = "Bonjour,\nvoici notre proposition pour vos 40 prises. Elles sont en stock, le devis est joint.";
const vueRep = (t: number) => { const a = pr(t, T.file + 0.06, T.reponse + 0.44), u = pr(t, T.reculC - 0.05, T.reculC + 0.6, E.recul), s = mix(1.085 + (t - T.reponse) * 0.006, 0.985, u); return { s, x: mix(22, RX, u), y: mix(1250, mix(-118 - (t - T.reponse) * 14, 96, u), a), a, u }; };
/** L'intérieur blanc du message, à l'écran : c'est lui qui deviendra le papier du plan suivant. */
const CO = { x: 17 + 26, y: 17 + 300, w: RW - 52, h: 440, r: 26 };
const Reponse: React.FC = () => {
  const t = useT(), v = vueRep(t), a = useCharte().accent, vit = (vueRep(t + 0.008).y - vueRep(t - 0.008).y), de = T.reponse + 0.42, cad = 0.0205, total = RTEXTE.length, tape = Math.floor((t - de) / cad), fini = de + total * cad, pret = pr(t, fini + 0.05, fini + 0.4), joint = pr(t, fini - 0.35, fini + 0.05);
  if (t < T.file + 0.06) return null; let n = 0;
  return (<div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, filter: flouV(Math.min(8, vit * 0.13)) }}><Verre w={RW + 34} h={RH} r={34} style={{ opacity: 1 }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#f7f7f9,#f1f1f4)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 32, display: "flex", alignItems: "center", gap: 22 }}><Puce taille={72} ton="bleu"><Reply size={39} strokeWidth={2.4} /></Puce><div style={{ flex: 1 }}><div style={{ ...TC, fontSize: 42 }}>Demande de devis, 40 prises</div><div style={{ fontSize: 26, color: C.gris, marginTop: 6 }}>Reçue hier à 21 h 04</div></div></div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 142, height: 122, display: "flex", alignItems: "center", gap: 22 }}><span style={{ width: 64, height: 64, borderRadius: 64, background: "#fff", boxShadow: "inset 0 0 0 1.5px #e2e2e7, 0 2px 5px rgba(24,24,32,.06)", display: "grid", placeItems: "center", color: C.gris2, flexShrink: 0 }}><UserRound size={34} strokeWidth={2.1} /></span><div style={{ padding: "0 34px", height: 96, display: "flex", alignItems: "center", borderRadius: "12px 34px 34px 34px", background: "#e4e4e9", fontSize: 34, fontWeight: 500, letterSpacing: "-0.02em" }}>Pouvez-vous me faire un devis pour 40 prises ?</div></div>
    <div style={{ position: "absolute", left: 26, top: 300 - 17 + 17, width: RW - 52, height: CO.h, borderRadius: CO.r, background: "#fff", boxShadow: "0 0 0 1px rgba(24,24,32,.05), 0 2px 5px rgba(24,24,32,.05), 0 24px 44px -20px rgba(24,24,32,.22)", padding: "38px 44px", boxSizing: "border-box" }}>
      <div style={{ fontSize: 50, fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.03em", color: C.encre }}>{RTEXTE.split("\n").map((p, q) => (<div key={q}>{p.split(" ").map((m, j) => { const d = n; n += m.length + 1; const l = Math.max(0, Math.min(m.length, tape - d)), ici = tape >= d && tape <= d + m.length && t < fini + 0.5; return <React.Fragment key={j}>{j ? " " : ""}<span style={{ whiteSpace: "nowrap" }}><span>{m.slice(0, l)}</span>{ici ? <span style={{ position: "relative" }}><span style={{ position: "absolute", left: 3, top: -2, width: 5, height: 56, borderRadius: 4, background: a, opacity: tape < total || (t * 2.4) % 1 < 0.55 ? 1 : 0 }} /></span> : null}<span style={{ opacity: 0 }}>{m.slice(l)}</span></span></React.Fragment>; })}</div>))}</div>
      <div style={{ position: "absolute", left: 44, bottom: 34, height: 74, display: "flex", alignItems: "center", gap: 15, padding: "0 26px 0 20px", borderRadius: 20, background: "#f6f6f8", boxShadow: "inset 0 0 0 1.5px #e7e7eb", fontSize: 29, fontWeight: 600, letterSpacing: "-0.02em", opacity: Math.min(1, joint * 1.5), transform: `translateY(${(1 - joint) * 22}px) scale(${mix(0.92, 1, joint)})`, transformOrigin: "0 50%" }}><Paperclip size={30} strokeWidth={2.3} color={C.gris2} />Devis, 40 prises 2P+T</div>
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, bottom: 0, height: RH - 34 - 300 - CO.h, display: "flex", alignItems: "center", gap: 18, fontSize: 29, fontWeight: 500, color: C.gris2 }}><Tuile taille={46} eclat={0.15} /><span style={{ flex: 1 }}>{pret > 0.4 ? "Rédigée par Omega cette nuit." : "Omega rédige la réponse…"}</span><span style={{ opacity: pret, transform: `scale(${mix(0.8, 1, pret)})` }}><Etat ton="vert" taille={28}>Prête à valider</Etat></span></div>
  </Verre></div>);
};
/** Le blanc de la réponse s'étend jusqu'aux bords : il devient le papier du plan clé, dont la phrase s'écrit déjà dedans. */
export const boitePapier = (t: number) => { const u = pr(t, T.blanc, T.blanc + 0.4, (x) => x * x * (3 - 2 * x) * 0.6 + (1 - (1 - x) ** 3) * 0.4), v = vueRep(T.blanc);
  return { u, ...entreB({ x: v.x + CO.x * v.s, y: v.y + CO.y * v.s, w: CO.w * v.s, h: CO.h * v.s, r: CO.r * v.s }, { x: -40, y: -40, w: 2000, h: 1160, r: 40 }, u) }; };
export const VersPapier: React.FC = () => {
  const t = useT(), { u, ...b } = boitePapier(t); if (u <= 0 || u >= 1) return null;
  return <div style={{ ...pose(b), background: melange("#ffffff", "#f4f2ef", u), opacity: pr(t, T.blanc, T.blanc + 0.12, lin), boxShadow: `0 40px 90px -20px rgba(8,22,44,${0.4 * (1 - u)})` }} />;
};

/* ═══ LA NUIT, D'UN BOUT À L'AUTRE ═══ */
export const Nuit: React.FC = () => {
  const t = useT(), fond = pr(t, T.ecran + 0.1, T.facture + 0.3, lin), aube = suit(t, [[14, 0], [T.banque, 0.1], [19.8, 0.26], [22, 0.4], [24, 0.52]])[0];
  return (<AbsoluteFill>
    <Arriere heures={[["nuit", 1], ["aube", aube]]} zoom={1.16 + (t - 12) * 0.006} dx={40 - (t - 12) * 6} dy={(t - 12) * 3} o={fond} />
    <Lignes x={130} y={322} de={T.facture + 0.34} a={T.voyage - 0.02} l={["Omega lit", "les factures reçues."]} />
    {t < T.voyage + 0.3 ? <Feuilles /> : null}
    <Fiche />
    <Banque /><Voyageur />
    <Lignes x={1330} y={330} de={T.banque + 0.14} a={T.file - 0.02} l={["Il rapproche", "la banque."]} />
    <Reponse />
    <Lignes x={1330} y={330} de={T.reponse + 0.12} a={T.blanc - 0.06} l={["Il prépare", "vos réponses."]} />
    <Heure />
    <VersPapier />
  </AbsoluteFill>);
};
export { borne, cadre, CENTRE_ECRAN };
