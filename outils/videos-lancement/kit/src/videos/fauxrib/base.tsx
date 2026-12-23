import { Building2, CarFront, LucideIcon, Paperclip, Phone, ShieldCheck, Sparkle } from "lucide-react";
import React from "react";
import { Img, staticFile } from "remotion";
import { arrive, borne, GRIS, O, Rond, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, mele, useI } from "../film/pieces";
import { glisse } from "../travail/base";

/**
 * FILM 6, « CE N'EST PAS VOTRE FOURNISSEUR ». Le texte et la mise en scène sont dans decoupages/6.md.
 * Grammaire prise sur T0, passée sur blanc : des repères en tirets qui traversent l'image, une seule case de couleur
 * (le mauvais RIB), des gestes secs. LE CADRE EN TIRETS EST L'ENQUÊTEUR : il est unique et traverse tout le film.
 * Une seule horloge, `t`, en images à 30 i/s. Ce qui est posé ne bouge plus d'un pixel.
 */
export const F = { une: 0, meme: 96, rib: 204, pas: 312, pile: 384, qui: 462, omega: 540, fiche: 620, releve: 704, aucun: 788, suspend: 854, appelez: 992, reponse: 1076, fausse: 1148, quand: 1234, logo: 1318, appel: 1394, fin: 1470 };
export const NOIR = "#111214";
/** Un passage de 0 à 1 en `d` images : départ court, cœur vif, arrêt net (le trajet `glisse`, resserré). */
export const saute = (t: number, de: number, d = 12) => glisse(((t - de) * 21) / d, 0);
export const entre2 = (a: number, b: number, p: number) => a + (b - a) * p;

/* ── Les phrases ── */
export type Mots = [string, number][];
/** Le titre au-dessus d'une scène : noir, sans bloc ; il part vers le haut, le suivant arrive mot à mot. */
export const Titre: React.FC<{ de: number; a: number; mots: Mots }> = ({ de, a, mots }) => {
  const t = useI(), s = borne((t - a) / 5);
  return t < de - 1 || t > a + 5 ? null : <div style={{ position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 9.8, fontSize: 48, ...TITRE, color: NOIR, opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}>{mots.map(([m, d], k) => <M key={k} de={de + d} dy={20}>{m}</M>)}</div>;
};
/** Largeurs relevées sur Geist 500, chasse -0,055 (en cadratins). */
export const L: Record<string, number> = { "Chez": 2.174, "vous,": 2.162, "qui": 1.272, "compare": 3.714, "les": 1.213, "RIB ?": 2.168, "Omega": 3.087, "Omega,": 3.337, "lui,": 1.151, "tous.": 2.024, "rien": 1.549, "ne": 1.045, "part": 1.711, "sans": 1.996, "vous.": 2.162, "sur": 1.342, "omegaai.fr.": 4.508 };
export const ESPACE = 0.2;
/** Une ligne de mots centrée : le bord gauche et la largeur de chacun. `encadre` = du premier au dernier mot pris dans le cadre, à qui on laisse de l'air. */
export const ligne = (mots: string[], c: number, encadre: [number, number] = [-9, -9], cx = 640) => { const l = mots.map((m) => L[m] * c), n = mots.length, jeu = mots.map((_, k) => (k === n - 1 ? 0 : ESPACE * c + (k === encadre[0] - 1 || k === encadre[1] ? 15 : 0))), tout = [...l, ...jeu].reduce((a, b) => a + b, 0); let x = cx - tout / 2; return mots.map((m, k) => { const r = { m, x, l: l[k] }; x += l[k] + jeu[k]; return r; }); };
/** Un mot en grand, posé à son bord gauche et à son milieu. */
export const Grand: React.FC<{ x: number; y: number; c: number; de: number; a?: number; o?: number; couleur?: string; dy?: number; children: string }> = ({ x, y, c, de, a = 1e6, o = 1, couleur = NOIR, dy = 0.42, children }) => {
  const t = useI(), e = arrive(t, de, 9), s = borne((t - a) / 5), v = borne((t - de + 0.6) / 4.5) * (1 - s) * o;
  return v <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, fontSize: c, ...TITRE, color: couleur, opacity: v, transform: `translateY(calc(-50% + ${(1 - e) * c * dy - c * 0.42 * s * s}px))` }}>{children}</div>;
};

/* ── Le cadre ── */
export type Bande = { y: number; h: number; xs: [number, number][] };
/** Quatre tirets, quatre poignées ; les deux lignes hautes et basses filent, très pâles, jusqu'aux bords de l'image. */
export const Cadre: React.FC<{ b: Bande; o?: number; vif?: number; file?: number; blanc?: number }> = ({ b, o = 1, vif = 0, file = 1, blanc = 0 }) => {
  if (o <= 0) return null;
  const c = blanc > 0 ? mele(O, "#ffffff", blanc) : mele(NOIR, O, vif), { y, h } = b, xs = b.xs.filter(([p, q]) => q - p > 5), Y = [y, y + h];
  const demi = (x1: number, y1: number, x2: number, y2: number, k: string) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return <path key={k} d={`M${x1} ${y1}L${mx} ${my}M${x2} ${y2}L${mx} ${my}`} fill="none" stroke={c} strokeWidth={1.9} strokeDasharray="7.5 5.5" />; };
  return <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    {file > 0 && Y.map((v, k) => { const bords = [-10, ...xs.flat(), 1290]; return xs.length ? Array.from({ length: xs.length + 1 }, (_, j) => <path key={`${k}${j}`} d={`M${bords[2 * j]} ${v}L${bords[2 * j + 1]} ${v}`} stroke={c} strokeOpacity={0.3 * file} strokeWidth={1.3} strokeDasharray="7.5 5.5" fill="none" />) : null; })}
    {xs.map(([p, q], k) => <g key={k}>{demi(p, Y[0], q, Y[0], "h")}{demi(p, Y[1], q, Y[1], "b")}{demi(p, Y[0], p, Y[1], "g")}{demi(q, Y[0], q, Y[1], "d")}
      {[[p, Y[0]], [q, Y[0]], [p, Y[1]], [q, Y[1]]].map(([X, W], j) => <rect key={j} x={X - 4.2} y={W - 4.2} width={8.4} height={8.4} rx={1.8} fill={blanc > 0.5 ? O : "#fff"} stroke={c} strokeWidth={1.9} />)}</g>)}
  </svg>;
};
/** Le trajet du cadre : une suite de repos, et la durée du passage qui mène à chacun. */
export type Etape = { t: number; d?: number; doux?: boolean; b: Bande };
/** Le trajet du curseur : vitesse nulle aux deux bouts, sans pointe. Pour ce qui défile : au-delà d'un tiers de ligne par image, des lignes régulières semblent trembler. */
export const doux = (t: number, de: number, d: number) => { const p = borne((t - de) / d); return p * p * p * (10 - 15 * p + 6 * p * p); };
export const suis = (t: number, E: Etape[]): Bande => { let b = E[0].b; for (const e of E.slice(1)) { if (t <= e.t) break; const p = e.doux ? doux(t, e.t, e.d ?? 12) : saute(t, e.t, e.d); b = { y: entre2(b.y, e.b.y, p), h: entre2(b.h, e.b.h, p), xs: e.b.xs.map(([x, w], k) => { const f = b.xs[k] ?? [b.xs[0][1], b.xs[0][1]]; return [entre2(f[0], x, p), entre2(f[1], w, p)] as [number, number]; }) }; } return b; };
export const PARTOUT: Bande = { y: -30, h: 780, xs: [[-30, 1310]] };

/* ── Les ombres, en image : une grande ombre CSS est coupée net au rendu final ── */
export const Ombre: React.FC<{ l: number; h: number; o?: number }> = ({ l, h, o = 1 }) => <Img src={staticFile(`ombres/ombre-${l}x${h}.png`)} style={{ position: "absolute", left: -120, top: -120, width: l + 240, height: h + 240, opacity: o }} />;
export const Pose: React.FC<{ x: number; y: number; k: number; l: number; h: number; o?: number; children: React.ReactNode }> = ({ x, y, k, l, h, o = 1, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: l, height: h, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${k})`, opacity: o }}><Ombre l={l} h={h} />{children}</div>;

/* ── Le RIB : la case qui traverse le film ── */
export const VRAI = "4471", FAUX = "9026";
const DEBUT_RIB = 5.764;
export type Case = { x: number; y: number; l: number; h: number; c: number; r: number; p: number };
/** `c` = taille du texte, `p` = marge à gauche. Orange : c'est le mauvais compte. */
export const Rib: React.FC<{ b: Case; fin: string; orange?: number; o?: number; fond?: string }> = ({ b, fin, orange = 0, o = 1, fond = "#f5f4f2" }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
  <i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: b.r, background: mele(fond, O, orange) }} />
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${b.x + b.p}px,${b.y + b.h / 2}px) scale(${b.c / 66})`, color: mele(NOIR, "#ffffff", orange) }}><div style={{ position: "absolute", left: 0, top: 0, transform: "translateY(-50%)", fontSize: 66, fontWeight: 550, letterSpacing: "-.01em", lineHeight: 1.2, whiteSpace: "pre", fontVariantNumeric: "tabular-nums" }}>FR76 •••• •••• {fin}</div></div></div>;
/** Où tombent les quatre derniers chiffres d'une case. */
export const finDe = (b: Case): [number, number] => [b.x + b.p + DEBUT_RIB * b.c, b.x + b.p + (DEBUT_RIB + 2.46) * b.c];
export const melange = (a: Case, b: Case, p: number): Case => ({ x: entre2(a.x, b.x, p), y: entre2(a.y, b.y, p), l: entre2(a.l, b.l, p), h: entre2(a.h, b.h, p), c: entre2(a.c, b.c, p), r: entre2(a.r, b.r, p), p: entre2(a.p, b.p, p) });

/* ── Les papiers ── */
export const PAPIER = { l: 460, h: 590 };
/** La case du RIB dans un papier (ou dans la fiche) posé en x, y à l'échelle k. */
export const caseDe = (x: number, y: number, k: number): Case => ({ x: x + 36 * k, y: y + 505 * k, l: 388 * k, h: 56 * k, c: 25 * k, r: 11 * k, p: 18 * k });
/** Un endroit du papier, en coordonnées de la scène : [x0, y0, x1, y1] dans le papier. */
export const lieu = (v: { x: number; y: number; k: number }, [a, b, c, d]: number[]) => ({ x: [v.x + a * v.k, v.x + c * v.k] as [number, number], y: v.y + b * v.k, h: (d - b) * v.k });
export const LOGO = [27, 23, 262, 93], DATE = [258, 122, 434, 180], MONTANT = [151, 367, 433, 447], RIB = [27, 496, 433, 570];
export const Signe: React.FC<{ i: LucideIcon; x: number; y: number; c: number }> = ({ i: I, x, y, c }) => <span style={{ position: "absolute", left: x, top: y, width: c, height: c, borderRadius: c * 0.27, background: NOIR, display: "grid", placeItems: "center" }}><I size={c * 0.6} strokeWidth={1.9} color="#fff" /></span>;
export const FOURNISSEURS: Record<string, [LucideIcon, string, number]> = { "SCI des Quais": [Building2, "Loyer", 7], "Papeteries Dumas": [Paperclip, "Fournitures", 7], "Loca Pro": [CarFront, "Location de véhicules", 15], "Axelia": [ShieldCheck, "Assurance", 20], "Net Service": [Sparkle, "Entretien", 31] };
export const Filet: React.FC<{ y: number; c?: string }> = ({ y, c = "#e9e6e2" }) => <i style={{ position: "absolute", left: 36, top: y, width: 388, height: 1, background: c }} />;
/** Une facture. Des autres fournisseurs, on ne voit jamais que l'en-tête. Le RIB est dessiné à part (`rib={false}`) quand il doit sortir du papier. */
export const Papier: React.FC<{ de?: string; fin?: string; orange?: number; rib?: boolean }> = ({ de = "Loca Pro", fin = VRAI, orange = 0, rib = true }) => { const [I, sous, jour] = FOURNISSEURS[de]; return (
  <div style={{ position: "absolute", inset: 0, borderRadius: 13, background: "#fff", boxShadow: "0 0 0 1px rgba(40,30,20,.11)" }}>
    <Signe i={I} x={36} y={32} c={52} /><T x={102} y={47} t={26} g={650} e={-0.04}>{de}</T><T x={102} y={74} t={15.4} c={GRIS}>{sous}</T><T x={424} y={58} t={23} g={600} a="d" e={-0.035}>Facture</T>
    <Filet y={112} /><T x={36} y={138} t={15} c={GRIS}>Pour</T><T x={36} y={163} t={18.4} g={550} e={-0.02}>Maison Laurent SAS</T><T x={424} y={138} t={15} c={GRIS} a="d">À payer le</T><T x={424} y={163} t={18.4} g={550} e={-0.02} a="d">{jour} décembre 2026</T>
    {de === "Loca Pro" && <>
    <i style={{ position: "absolute", left: 36, top: 194, width: 388, height: 38, borderRadius: 9, background: "#f5f4f2" }} /><T x={50} y={213} t={15} c="#77756f" g={500}>Véhicule</T><T x={410} y={213} t={15} c="#77756f" g={500} a="d">Décembre</T>
    {[["Utilitaire", "1 100,00 €"], ["Voiture de service", "683,33 €"], ["TVA 20 %", "356,67 €"]].map(([a, m], k) => <React.Fragment key={a}><T x={50} y={255 + k * 44} t={17.6} e={-0.01} c={k === 2 ? "#6d6a67" : undefined}>{a}</T><T x={410} y={255 + k * 44} t={17.6} g={500} e={-0.01} a="d" c={k === 2 ? "#4d4b49" : undefined}>{m}</T>{k < 2 && <Filet y={277 + k * 44} c="#efedea" />}</React.Fragment>)}
    <i style={{ position: "absolute", left: 160, top: 376, width: 264, height: 62, borderRadius: 11, background: "#f5f4f2" }} /><T x={178} y={407} t={17} g={550} e={-0.01}>À payer</T><T x={408} y={407} t={28} g={650} e={-0.04} a="d">2 140,00 €</T>
    <Filet y={462} /><T x={36} y={486} t={15} c={GRIS}>RIB</T>{rib && <Rib b={caseDe(0, 0, 1)} fin={fin} orange={orange} />}</>}
  </div>); };
/** La fiche du fournisseur, telle que /cybersecurite la dessine : un carton clair, le compte connu, le téléphone. */
export const TEL = [26, 389, 434, 455];
export const Fiche: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: "#f5f4f2", boxShadow: "0 0 0 1px rgba(40,30,20,.08)" }}>
    <T x={36} y={48} t={18} c="#6f6d69" g={500} e={-0.01}>La fiche du fournisseur</T><Signe i={CarFront} x={36} y={82} c={56} /><T x={108} y={110} t={29} g={650} e={-0.04}>Loca Pro</T>
    {[["Société", "Maison Laurent SAS"], ["Nature", "Location"], ["Valideur", "Paul"], ["Téléphone", "01 99 00 12 47"]].map(([a, v], k) => <React.Fragment key={a}><Filet y={170 + k * 72} c="#e2dfda" /><T x={36} y={197 + k * 72} t={17} c="#77756f">{a}</T><T x={424} y={197 + k * 72} t={k === 3 ? 22 : 18.6} g={k === 3 ? 600 : 550} a="d" e={-0.01} style={{ fontVariantNumeric: "tabular-nums" }}>{v}</T></React.Fragment>)}
    <Filet y={458} c="#e2dfda" /><T x={36} y={482} t={15} c="#77756f">RIB</T><T x={424} y={482} t={15} c="#77756f" a="d">Compte connu</T><Rib b={caseDe(0, 0, 1)} fin={VRAI} fond="#ffffff" />
  </div>);
/** Le téléphone de la personne qui vérifie : le sien, pas une page du logiciel. */
export const Telephone: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 44, background: "#fff", boxShadow: `0 0 0 1px rgba(40,30,20,.12), inset 0 0 0 7px ${NOIR}` }}>
    <i style={{ position: "absolute", left: 84, top: 20, width: 68, height: 19, borderRadius: 10, background: NOIR }} />
    <T x={118} y={150} t={27} g={650} a="c" e={-0.035}>Loca Pro</T><T x={118} y={186} t={17.6} a="c" c="#5f5d5a" style={{ fontVariantNumeric: "tabular-nums" }}>01 99 00 12 47</T>
    <span style={{ position: "absolute", left: 82, top: 394, width: 72, height: 72, borderRadius: 36, background: NOIR, display: "grid", placeItems: "center" }}><Phone size={30} color="#fff" fill="#fff" strokeWidth={1.4} /></span>
  </div>);
export { Rond };
