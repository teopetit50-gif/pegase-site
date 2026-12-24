import { CarFront, Check, Paperclip, Phone } from "lucide-react";
import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/fauxrib3-v/boites.json";
import { GRIS, O } from "../extrait/base";
import { Case, FOURNISSEURS, Signe, VRAI } from "../fauxrib/base";
import { arrive, Boite, borne, Defile, entre2, Frappe, Li, LO, mele, NOIR, T, useI, X0, Y0 } from "./outils";

/** Les objets du film, en hauteur. Chacun reçoit `de` : l'image où il commence à se remplir. Sans `de`, il est déjà rempli. Le fond, le filet et l'ombre viennent de la Carte. */
const PLEIN = -1e5;
const CHIFFRES: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };
const Filet: React.FC<{ y: number; x?: number; l?: number; c?: string }> = ({ y, x = 32, l = LO - 64, c = "#e9e6e2" }) => <i style={{ position: "absolute", left: x, top: y, width: l, height: 1, background: c }} />;

/* ── Le RIB : il se tape, ses chiffres se comparent, il passe en orange ── */
export const TEXTE = "FR76 •••• •••• ";
/** `cf` = la taille des quatre derniers chiffres. Dans un papier, la même que le reste ; en gros plan, quatre fois plus : c'est là qu'est la différence. */
export type Rib = Case & { cf: number };
/** Une bande claire DERRIÈRE les lettres : elle montre des chiffres ou des mots collés les uns aux autres, là où le côté d'un cadre couperait un texte. */
export type Bande1 = { x: number; l: number; o: number };
export const BANDE = "#e2ddd5";
/** Le bord gauche et droit du n-ième caractère du RIB, pour un texte de 1 px. */
const BORD = [0, 0.57, 1.245, 1.853, 2.461, 2.69, 3.017, 3.344, 3.671, 3.998, 4.227, 4.554, 4.881, 5.208, 5.535, 5.764, 6.372, 6.98, 7.588, 8.196], FIN = 15;
/** Là où commencent les quatre derniers chiffres. */
const debutFin = (b: Rib) => b.x + b.p + BORD[FIN] * b.c + Math.max(0, b.cf - b.c) * 0.05;
export const entreCar = (b: Rib, a: number, z: number): [number, number] => (a >= FIN ? [debutFin(b) + (BORD[a] - BORD[FIN]) * b.cf, debutFin(b) + (BORD[z] - BORD[FIN] - 0.01) * b.cf] : [b.x + b.p + BORD[a] * b.c, b.x + b.p + (BORD[z] - 0.01) * b.c]);
export const melange = (a: Rib, b: Rib, p: number): Rib => { const m = (k: keyof Rib) => entre2(a[k], b[k], p); return { x: m("x"), y: m("y"), l: m("l"), h: m("h"), c: m("c"), cf: m("cf"), r: m("r"), p: m("p") }; };
const LETTRES: React.CSSProperties = { position: "absolute", left: 0, top: 0, transform: "translateY(-50%)", fontSize: 66, fontWeight: 550, letterSpacing: "-.01em", lineHeight: 1.2, whiteSpace: "pre", ...CHIFFRES };
export const Compte: React.FC<{ b: Rib; fin: string; orange?: number; fond?: string; de?: number; v?: number; lus?: number; o?: number; bande?: Bande1 }> = ({ b, fin, orange = 0, fond = "#f5f4f2", de = PLEIN, v = 1.1, lus = 0, o = 1, bande }) => {
  const t = useI(), n = Math.floor((t - de) * v); if (o <= 0) return null; const pose = (x: number, c: number): React.CSSProperties => ({ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${b.y + b.h / 2}px) scale(${c / 66})`, color: mele(NOIR, "#ffffff", orange) });
  return <div style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
    <i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: b.r, background: mele(fond, O, orange) }} />
    {bande && <i style={{ position: "absolute", left: bande.x, top: b.y, width: bande.l, height: b.h, background: BANDE, opacity: bande.o }} />}
    <div style={pose(b.x + b.p, b.c)}><div style={LETTRES}>{TEXTE.split("").map((c, k) => <span key={k} style={{ opacity: k < n ? 1 : 0 }}>{c}</span>)}</div></div>
    <div style={pose(debutFin(b), b.cf)}><div style={LETTRES}>{fin.split("").map((c, k) => <span key={k} style={{ opacity: FIN + k < n ? 1 : 0, color: orange < 0.5 && k < lus ? O : undefined }}>{c}</span>)}</div></div></div>;
};

/* ── La facture ── */
/** En hauteur, deux factures tiennent l'une sous l'autre : la facture est couchée, 624 × 343. Restent le nom, la date, le montant et le RIB : ce que le film compare. */
export const PAPIER = { l: LO, h: 343 };
/** La case du RIB dans un papier (ou dans la fiche) posé en x, y à l'échelle k. */
export const caseDe = (x: number, y: number, k = 1): Rib => ({ x: x + 32 * k, y: y + 241 * k, l: 560 * k, h: 76 * k, c: 46 * k, cf: 46 * k, r: 14 * k, p: 22 * k });
/** Les endroits que le cadre montre : [x0, y0, x1, y1] dans le papier. */
export const LOGO = [20, 13, 296, 92], DATE = [20, 114, 242, 186], MONTANT = [396, 114, 604, 188], RIB = [24, 235.5, 600, 323.5];
/** `corps` : l'opacité de tout ce qui est sous l'en-tête. Pliée, une facture ne garde que son nom.
 *  `tete` : l'image où l'en-tête arrive ; sans elle, le nom est déjà là.
 *  Rythme : l'en-tête d'abord, puis une ligne après l'autre, le total qui défile, le RIB qui se tape. `v` = plus vite. */
export const Facture: React.FC<{ qui?: string; de?: number; v?: number; corps?: number; tete?: number; o?: number }> = ({ qui = "Loca Pro", de = PLEIN, v = 1, corps = 1, tete, o = 1 }) => { const [I, sous, jour] = FOURNISSEURS[qui], q = (k: number) => de + k / v; return <div style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
  <Li de={tete ?? PLEIN}><Signe i={I} x={32} y={24} c={56} /><T x={104} y={40} t={31} g={650} e={-0.04}>{qui}</T><T x={104} y={69} t={18} c={GRIS}>{sous}</T></Li><Li de={tete ?? (de > PLEIN ? q(3) : de)}><T x={592} y={52} t={26} g={600} a="d" e={-0.035}>Facture</T></Li>
  {corps > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: corps }}><Li de={tete ?? PLEIN}><Filet y={104} /></Li><Li de={q(9)}><T x={32} y={131} t={18} c={GRIS}>À payer le</T></Li><Li de={q(14)}><T x={32} y={163} t={24} g={550} e={-0.02}>{jour} décembre 2026</T></Li>
    <Li de={q(23)}><T x={592} y={129.5} t={18} c={GRIS} a="d">À payer</T></Li><Li de={q(28)}><T x={592} y={167} t={37} g={650} e={-0.04} a="d"><Defile de={q(29)} d={18 / v}>2 140,00 €</Defile></T></Li>
    <Li de={q(42)}><Filet y={195.5} /><T x={32} y={215} t={18} c={GRIS}>RIB</T></Li><Li de={q(52)}><i style={{ position: "absolute", left: 32, top: 241, width: 560, height: 76, borderRadius: 14, background: "#f5f4f2" }} /></Li></div>}
</div>; };
export const TAPE = 58;

/* ── La fiche du fournisseur ── */
export const NUMERO = ["01", "99", "00", "12", "47"];
/** Couchée, au même gabarit que la facture : on compare les deux RIB, l'un au-dessus de l'autre. */
export const FicheF: React.FC<{ de?: number; pas?: number }> = ({ de = PLEIN, pas = 5 }) => <>
  <Li de={de}><Signe i={CarFront} x={32} y={24} c={56} /><T x={104} y={40} t={31} g={650} e={-0.04}>Loca Pro</T><T x={104} y={69} t={18} c="#6f6d69">La fiche du fournisseur</T></Li>
  <Li de={de + pas}><Filet y={104} c="#e2dfda" /><T x={32} y={131} t={18} c="#77756f">Valideur</T><T x={32} y={163} t={24} g={550} e={-0.02}>Paul</T></Li>
  <Li de={de + 2 * pas}><T x={592} y={131} t={18} c="#77756f" a="d">Téléphone</T><T x={592} y={163} t={28} g={600} a="d" e={-0.01} style={CHIFFRES}>{NUMERO.join(" ")}</T></Li>
  <Li de={de + 3 * pas}><Filet y={195.5} c="#e2dfda" /><T x={32} y={215} t={18} c="#77756f">RIB</T></Li><Li de={de + 4 * pas}><T x={592} y={215} t={18} c="#77756f" a="d">Compte connu</T></Li>
  <Li de={de + 5 * pas}><i style={{ position: "absolute", left: 32, top: 241, width: 560, height: 76, borderRadius: 14, background: "#fff" }} /></Li>
</>;
/** Debout, à côté du téléphone : même taille que lui. `lus` = combien de paires du numéro ont été composées. */
export const DEBOUT = { l: 300, h: 607 }, TEL = [9, 338, 291, 428], RIBD = [8, 501, 292, 577];
export const caseDebout = (x: number, y: number): Rib => ({ x: x + 16, y: y + 509, l: 268, h: 60, c: 29.4, cf: 29.4, r: 12, p: 13.5 });
export const FicheD: React.FC<{ de?: number; pas?: number; lus?: number }> = ({ de = PLEIN, pas = 5, lus = 0 }) => <>
  <Li de={de}><T x={20} y={34} t={18} c="#6f6d69" g={500} e={-0.01}>La fiche du fournisseur</T><Signe i={CarFront} x={20} y={62} c={56} /><T x={90} y={90} t={31} g={650} e={-0.04}>Loca Pro</T></Li>
  {[["Société", "Maison Laurent SAS"], ["Valideur", "Paul"], ["Téléphone", ""]].map(([a, v], k) => <Li key={a} de={de + (k + 1) * pas}><Filet x={20} l={260} y={146 + k * 92} c="#e2dfda" /><T x={20} y={174 + k * 92 + (k === 2 ? 2 : 0)} t={18} c="#77756f">{a}</T>{k < 2 ? <T x={20} y={205 + k * 92} t={23} g={550} e={-0.02}>{v}</T> : <T x={20} y={400} t={36} g={600} e={-0.01} style={CHIFFRES}>{NUMERO.map((n, j) => <span key={j} style={{ color: lus > 0 && j >= lus ? "#b9b5af" : NOIR }}>{n}{j < 4 ? " " : ""}</span>)}</T>}</Li>)}
  <Li de={de + 5 * pas}><Filet x={20} l={260} y={446} c="#e2dfda" /><T x={20} y={478} t={18} c="#77756f">RIB</T><i style={{ position: "absolute", left: 16, top: 509, width: 268, height: 60, borderRadius: 12, background: "#fff" }} /></Li>
</>;

/* ── Le relevé ── */
export const MOIS = ["décembre 2025", "janvier 2026", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre"];
export const R = { x: X0, y: Y0, l: LO, h: 718, r0: Y0 + 74, pas: 52 };
/** `pres` = on s'approche : le compte et les coches s'effacent avant. `serre` = les colonnes se rapprochent, pour tenir dans la carte un quart plus gros. `lu(k)` = la ligne k est vérifiée ; `eteint(k)` = le cadre l'a relue, elle passe en gris. */
export const Releve: React.FC<{ de: number; lu: (k: number) => number; eteint: (k: number) => number; compte: number; treize: number; pres: number; serre: number }> = ({ de, lu, eteint, compte, treize, pres, serre }) => { const t = useI(), XM = R.x + 414 - 70 * serre, XC = R.x + 446 - 78 * serre; return <>
  <Li de={de}><T x={R.x + 32} y={R.y + 40} t={28} g={650} e={-0.04}>Paiements à Loca Pro</T><T x={R.x + R.l - 32} y={R.y + 41} t={18} c="#6f6d69" g={500} a="d" style={{ ...CHIFFRES, opacity: 1 - pres }}>{`12 derniers mois · ${compte} sur 12`}</T></Li>
  {[...MOIS, "décembre"].map((m, k) => { const y = R.r0 + (k + 0.5) * R.pas, faux = k === 12, ne = faux ? treize : de + 2 + k * 1.2, g = faux ? 0 : eteint(k), c = mele(NOIR, "#c9c6c1", g); return t < ne - 0.6 ? null : <Li key={m} de={ne} dy={faux ? 24 : 40}>
    <i style={{ position: "absolute", left: R.x + 32, top: y - R.pas / 2, width: R.l - 64 - 129 * serre, height: 1, background: "#efedea" }} />
    <T x={R.x + 32} y={y} t={24} e={-0.01} c={mele("#4d4b49", "#c9c6c1", g)}>{m}</T><T x={XM} y={y} t={24} g={500} e={-0.01} a="d" c={c} style={CHIFFRES}>2 140,00 €</T>
    {faux && <i style={{ position: "absolute", left: XC - 10, top: y - 19, width: 115, height: 38, borderRadius: 9, background: O }} />}
    <T x={XC} y={y} t={24} g={faux ? 650 : 500} c={faux ? "#fff" : c} style={CHIFFRES}>•••• {faux ? "9026" : VRAI}</T>
    {!faux && lu(k) > 0 && <Check size={25} strokeWidth={2.8} color={mele("#77736c", "#dcd9d4", g)} style={{ position: "absolute", left: R.x + R.l - 57, top: y - 12.5, opacity: borne(lu(k) * 2) * (1 - pres), transform: `scale(${1.6 - 0.6 * borne(lu(k))})` }} />}</Li>; })}</>; };

/* ── Le mail : un mail quelconque, sans marque ni adresse. Sa pièce jointe, dessous, est la facture pliée. ── */
export const MAIL: Boite = { x: X0, y: Y0, l: LO, h: 724, r: 20 };
export const DANS_MAIL: Rib = { x: 84, y: 612, l: 552, h: 92, c: 54, cf: 54, r: 17, p: 32 };
export const PIECE = { x: 84, y: 874, k: 552 / 624 };
const LIGNES: [number, number, number, string][] = [[486, 4, 2, "Bonjour,"], [530, 9, 2, "Voici notre facture de décembre."], [574, 25, 2, "Merci de la régler sur ce compte :"], [746, 44, 1.6, "Bien à vous,"], [790, 52, 1.4, "Loca Pro"]];
export const Courriel: React.FC<{ de: number }> = ({ de }) => <>
  <i style={{ position: "absolute", left: MAIL.x, top: MAIL.y, width: MAIL.l, height: 92, background: "#f8f7f5" }} />
  <Li de={de}><Signe i={CarFront} x={84} y={306} c={52} /><T x={150} y={320} t={27} g={650} e={-0.035}>Loca Pro</T><T x={150} y={349} t={18} c="#77756f">à Maison Laurent SAS</T></Li><Li de={de + 2}><T x={636} y={333} t={18} c="#77756f" a="d">8 h 12</T></Li>
  <Li de={de + 3}><T x={84} y={426} t={41} g={650} e={-0.04}>Votre facture de décembre</T></Li>
  {LIGNES.map(([y, d, v, m]) => <T key={m} x={84} y={y} t={30} c="#3b3a38" g={m === "Loca Pro" ? 550 : 400} e={-0.015}><Frappe de={de + d} v={v}>{m}</Frappe></T>)}
  <Li de={de + 36}><Paperclip size={20} color="#77756f" style={{ position: "absolute", left: 84, top: 836 }} /><T x={112} y={846} t={18} c="#77756f">Facture, décembre 2026</T></Li>
</>;

/* ── Le téléphone de la personne : le sien, pas une page du logiciel ── */
/** Dessiné en 356 × 720, posé à `TELK` : le téléphone se voit en entier, à côté de la fiche. */
const TEL0 = { l: 356, h: 720, r: 58 };
export const TELK = DEBOUT.l / TEL0.l, TELB: Boite = { x: X0 + LO - DEBOUT.l, y: Y0, l: DEBOUT.l, h: TEL0.h * TELK, r: TEL0.r * TELK };
export const BOUTON = { x: TELB.x + TELB.l / 2, y: TELB.y + 568 * TELK, r: 52 * TELK };
/** `n` = paires composées ; `pris` = l'image où l'on décroche. */
export const Telephone: React.FC<{ n: number; appel: number; pris: number; o: number }> = ({ n, appel, pris, o }) => { const t = useI(), c = TEL0.l / 2, parle = t >= pris, s = 12 + Math.floor((t - pris) / 8); return <div style={{ position: "absolute", left: 0, top: 0, opacity: o, transformOrigin: "0 0", transform: `translate(${TELB.x}px,${TELB.y}px) scale(${TELK})` }}>
  <i style={{ position: "absolute", left: 0, top: 0, width: TEL0.l, height: TEL0.h, borderRadius: TEL0.r, boxShadow: `inset 0 0 0 9px ${NOIR}` }} /><i style={{ position: "absolute", left: c - 48, top: 22, width: 96, height: 25, borderRadius: 13, background: NOIR }} />
  <T x={c} y={118} t={38} g={650} a="c" e={-0.035}>Loca Pro</T>
  <T x={c} y={160} t={22} a="c" c="#6f6d69" style={CHIFFRES}>{parle ? `0:${String(s).padStart(2, "0")}` : t >= appel ? "Ça sonne…" : "Votre téléphone"}</T>
  <T x={c - 133} y={236} t={38} g={600} e={-0.01} style={CHIFFRES}>{NUMERO.map((x, j) => <span key={j} style={{ opacity: j < n ? 1 : 0 }}>{x}{j < 4 ? " " : ""}</span>)}</T>
  {parle && Array.from({ length: 17 }, (_, k) => { const h = 8 + 72 * Math.abs(Math.sin(k * 1.7 + t * 0.31) * Math.sin(k * 0.6 + 0.4 + t * 0.17)) * borne((t - pris) / 5) * (1 - Math.abs(k - 8) / 11); return <i key={k} style={{ position: "absolute", left: c - 102 + k * 12.4, top: 340, width: 6.6, height: 90, borderRadius: 3.3, background: NOIR, transform: `scaleY(${h / 90})` }} />; })}
  <span style={{ position: "absolute", left: c - 52, top: 516, width: 104, height: 104, borderRadius: 52, background: NOIR, display: "grid", placeItems: "center", transform: `scale(${1 - 0.1 * (arrive(t, appel - 2, 2) - arrive(t, appel + 1, 5))})` }}><Phone size={43} color="#fff" fill="#fff" strokeWidth={1.4} /></span>
</div>; };

/* ── La fenêtre de l'accueil, la vraie, ouverte en 400 de large (outils/vertical/ecrans-telephone.cjs, paiementsV) ; chaque tranche est un morceau de la même image, à sa vraie place ── */
type Bo = { x: number; y: number; l: number; h: number };
const B = boites as Record<string, Bo>;
export const FEN = B.paiements, ALERTE = B.alerte, RANGS = [1, 2, 3].map((k) => B["rang" + k].y).concat(B.rang3.y + B.rang3.h);
/** Dans l'alerte, les mots qu'on lit : « Le RIB … de la fiche. », puis « 2 140 € suspendus. » */
export const DITS = [{ x: B.titre.x + 35, y: B.titre.y + 9.5, l: 116, h: 14 }, ...[["note-m1", "note-m13"], ["note-m22", "note-m24"]].map(([a, z]) => ({ x: B[a].x, y: B[a].y, l: B[z].x + B[z].l - B[a].x, h: B[a].h }))];
const Vue: React.FC = () => <Img src={staticFile("ecrans/fauxrib3-v/paiements.webp")} style={{ position: "absolute", left: 0, top: 0, width: FEN.l, height: FEN.h, clipPath: "inset(.7px round 11px)" }} />;
const Tranche: React.FC<{ y0: number; y1: number; de: number; dy?: number }> = ({ y0, y1, de, dy = 300 }) => { const t = useI(), e = arrive(t, de, 9); return t < de - 0.5 ? null : <div style={{ position: "absolute", left: 0, top: y0, width: FEN.l, height: y1 - y0, overflow: "hidden", opacity: borne((t - de + 0.5) / 2), transform: `translateY(${(1 - e) * dy}px)` }}><div style={{ position: "absolute", left: 0, top: -y0, width: FEN.l, height: FEN.h }}><Vue /></div></div>; };
/** `alerte` = l'image où l'alerte se déplie, du haut vers le bas. */
export const Paiements: React.FC<{ de: number; alerte: number }> = ({ de, alerte }) => { const t = useI(), p = arrive(t, alerte, 9), vu = borne((t - alerte) / 2); return <>
  <Tranche y0={0} y1={46.5} de={de} /><Tranche y0={46.5} y1={RANGS[0]} de={de + 1} />
  {RANGS.slice(1).map((y, k) => <Tranche key={y} y0={RANGS[k]} y1={y + (k === 2 ? 1.5 : 0)} de={de + 2.5 + k * 0.6} />)}
  {t > alerte && <div style={{ position: "absolute", left: ALERTE.x, top: ALERTE.y, width: ALERTE.l, height: ALERTE.h, overflow: "hidden", borderRadius: 7, opacity: vu, transform: `translateY(${(1 - p) * 70}px)` }}><div style={{ position: "absolute", left: -ALERTE.x, top: -ALERTE.y, width: FEN.l, height: FEN.h }}><Vue /></div></div>}</>; };
