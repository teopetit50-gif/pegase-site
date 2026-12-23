import { CarFront, Check, Paperclip, Phone } from "lucide-react";
import React from "react";
import { BOITES, Vue } from "../../kit/omega";
import { GRIS, O } from "../extrait/base";
import { Case, Filet, FOURNISSEURS, Signe, VRAI } from "../fauxrib/base";
import { arrive, borne, Defile, Frappe, Li, mele, NOIR, T, useI } from "./outils";

/** Les objets du film. Chacun reçoit `de` : l'image où il commence à se remplir. Sans `de`, il est déjà rempli. Le fond, le filet et l'ombre viennent de la Carte. */
const PLEIN = -1e5;
const CHIFFRES: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };

/* ── Le RIB : il se tape, ses chiffres se comparent, il passe en orange ── */
export const TEXTE = "FR76 •••• •••• ";
/** Une bande claire DERRIÈRE les lettres : elle montre des chiffres ou des mots collés les uns aux autres, là où le côté d'un cadre couperait un texte. */
export type Bande1 = { x: number; l: number; o: number };
export const BANDE = "#e2ddd5";
export const Compte: React.FC<{ b: Case; fin: string; orange?: number; fond?: string; de?: number; v?: number; lus?: number; o?: number; bande?: Bande1 }> = ({ b, fin, orange = 0, fond = "#f5f4f2", de = PLEIN, v = 1.1, lus = 0, o = 1, bande }) => {
  const t = useI(), n = Math.floor((t - de) * v); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
    <i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: b.r, background: mele(fond, O, orange) }} />
    {bande && <i style={{ position: "absolute", left: bande.x, top: b.y, width: bande.l, height: b.h, background: BANDE, opacity: bande.o }} />}
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${b.x + b.p}px,${b.y + b.h / 2}px) scale(${b.c / 66})`, color: mele(NOIR, "#ffffff", orange) }}><div style={{ position: "absolute", left: 0, top: 0, transform: "translateY(-50%)", fontSize: 66, fontWeight: 550, letterSpacing: "-.01em", lineHeight: 1.2, whiteSpace: "pre", ...CHIFFRES }}>
      {(TEXTE + fin).split("").map((c, k) => <span key={k} style={{ opacity: k < n ? 1 : 0, color: orange < 0.5 && k - TEXTE.length < lus && k >= TEXTE.length ? O : undefined }}>{c}</span>)}</div></div></div>;
};
/** Le bord gauche et droit du n-ième caractère du RIB, dans une case. */
const BORD = [0, 0.57, 1.245, 1.853, 2.461, 2.69, 3.017, 3.344, 3.671, 3.998, 4.227, 4.554, 4.881, 5.208, 5.535, 5.764, 6.372, 6.98, 7.588, 8.196];
export const entreCar = (b: Case, a: number, z: number): [number, number] => [b.x + b.p + BORD[a] * b.c, b.x + b.p + (BORD[z] - 0.01) * b.c];

/* ── La facture ── */
/** `corps` : l'opacité de tout ce qui est sous l'en-tête. En voyage ou avant d'être recouverte, une facture ne garde que son nom.
 *  `tete` : l'image où l'en-tête arrive ; sans elle, le nom est déjà là.
 *  Rythme : l'en-tête d'abord, puis une ligne toutes les cinq images, le total qui défile, le RIB qui se tape. `v` = plus vite. */
export const Facture: React.FC<{ qui?: string; de?: number; v?: number; corps?: number; tete?: number }> = ({ qui = "Loca Pro", de = PLEIN, v = 1, corps = 1, tete }) => { const [I, sous, jour] = FOURNISSEURS[qui], q = (k: number) => de + k / v; return <>
  <Li de={tete ?? PLEIN}><Signe i={I} x={36} y={32} c={52} /><T x={102} y={47} t={26} g={650} e={-0.04}>{qui}</T><T x={102} y={74} t={15.4} c={GRIS}>{sous}</T></Li><Li de={tete ?? (de > PLEIN ? q(3) : de)}><T x={424} y={58} t={23} g={600} a="d" e={-0.035}>Facture</T></Li>
  {corps > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: corps }}><Li de={tete ?? PLEIN}><Filet y={112} /></Li><Li de={q(7)}><T x={36} y={138} t={15} c={GRIS}>Pour</T><T x={36} y={163} t={18.4} g={550} e={-0.02}>Maison Laurent SAS</T></Li><Li de={q(12)}><T x={424} y={138} t={15} c={GRIS} a="d">À payer le</T><T x={424} y={163} t={18.4} g={550} e={-0.02} a="d">{jour} décembre 2026</T></Li>
  {qui === "Loca Pro" && <>
    <Li de={q(18)}><i style={{ position: "absolute", left: 36, top: 194, width: 388, height: 38, borderRadius: 9, background: "#f5f4f2" }} /><T x={50} y={213} t={15} c="#77756f" g={500}>Véhicule</T><T x={410} y={213} t={15} c="#77756f" g={500} a="d">Décembre</T></Li>
    {[["Utilitaire", "1 100,00 €"], ["Voiture de service", "683,33 €"], ["TVA 20 %", "356,67 €"]].map(([a, m], k) => <Li key={a} de={q(23 + k * 6)}><T x={50} y={255 + k * 44} t={17.6} e={-0.01} c={k === 2 ? "#6d6a67" : undefined}>{a}</T><T x={410} y={255 + k * 44} t={17.6} g={500} e={-0.01} a="d" c={k === 2 ? "#4d4b49" : undefined}><Defile de={q(23 + k * 6)} d={10 / v}>{m}</Defile></T>{k < 2 && <Filet y={277 + k * 44} c="#efedea" />}</Li>)}
    <Li de={q(40)}><i style={{ position: "absolute", left: 160, top: 376, width: 264, height: 62, borderRadius: 11, background: "#f5f4f2" }} /><T x={178} y={407} t={17} g={550} e={-0.01}>À payer</T><T x={408} y={407} t={28} g={650} e={-0.04} a="d"><Defile de={q(41)} d={14 / v}>2 140,00 €</Defile></T></Li>
    <Li de={q(55)}><Filet y={462} /><T x={36} y={486} t={15} c={GRIS}>RIB</T><i style={{ position: "absolute", left: 36, top: 505, width: 388, height: 56, borderRadius: 11, background: "#f5f4f2" }} /></Li></>}</div>}
</>; };
export const TAPE = 58;

/* ── La fiche du fournisseur ── */
export const NUMERO = ["01", "99", "00", "12", "47"];
/** `lus` = combien de paires du numéro ont été composées. */
export const FicheF: React.FC<{ de?: number; pas?: number; lus?: number }> = ({ de = PLEIN, pas = 5, lus = 0 }) => <>
  <Li de={de}><T x={36} y={48} t={18} c="#6f6d69" g={500} e={-0.01}>La fiche du fournisseur</T><Signe i={CarFront} x={36} y={82} c={56} /><T x={108} y={110} t={29} g={650} e={-0.04}>Loca Pro</T></Li>
  {[["Société", "Maison Laurent SAS"], ["Nature", "Location"], ["Valideur", "Paul"], ["Téléphone", ""]].map(([a, v], k) => <Li key={a} de={de + (k + 1) * pas}><Filet y={170 + k * 72} c="#e2dfda" /><T x={36} y={197 + k * 72} t={17} c="#77756f">{a}</T><T x={424} y={197 + k * 72} t={k === 3 ? 25 : 18.6} g={k === 3 ? 600 : 550} a="d" e={-0.01} style={CHIFFRES}>{k === 3 ? NUMERO.map((n, j) => <span key={j} style={{ color: lus > 0 && j >= lus ? "#b9b5af" : NOIR }}>{n}{j < 4 ? " " : ""}</span>) : v}</T></Li>)}
  <Li de={de + 5 * pas}><Filet y={458} c="#e2dfda" /><T x={36} y={482} t={15} c="#77756f">RIB</T><T x={424} y={482} t={15} c="#77756f" a="d">Compte connu</T><i style={{ position: "absolute", left: 36, top: 505, width: 388, height: 56, borderRadius: 11, background: "#fff" }} /></Li>
</>;

/* ── Le relevé ── */
export const MOIS = ["décembre 2025", "janvier 2026", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre"];
export const R = { x: 170, y: 112, l: 940, h: 590, r0: 178, pas: 41 };
/** `pres` = on s'approche : le compte et les coches s'effacent avant. `serre` = les colonnes se rapprochent, pour tenir dans la carte une fois et demie plus gros. `lu(k)` = la ligne k est vérifiée ; `eteint(k)` = le cadre l'a relue, elle passe en gris. */
export const Releve: React.FC<{ de: number; lu: (k: number) => number; eteint: (k: number) => number; compte: number; treize: number; pres: number; serre: number }> = ({ de, lu, eteint, compte, treize, pres, serre }) => { const t = useI(), XM = R.x + 480 - 100 * serre, XC = R.x + 600 - 130 * serre; return <>
  <Li de={de}><T x={R.x + 40} y={148} t={27} g={650} e={-0.04}>Paiements à Loca Pro</T><T x={R.x + R.l - 40} y={148} t={19} c="#6f6d69" g={500} a="d" style={{ ...CHIFFRES, opacity: 1 - pres }}>{`12 derniers mois · ${compte} sur 12`}</T></Li>
  {[...MOIS, "décembre"].map((m, k) => { const y = R.r0 + (k + 0.5) * R.pas, faux = k === 12, ne = faux ? treize : de + 2 + k * 1.2, g = faux ? 0 : eteint(k), c = mele(NOIR, "#c9c6c1", g); return t < ne - 0.6 ? null : <Li key={m} de={ne} dy={faux ? 24 : 40}>
    <i style={{ position: "absolute", left: R.x + 40, top: y - R.pas / 2, width: R.l - 80 - 296 * serre, height: 1, background: "#efedea" }} />
    <T x={R.x + 40} y={y} t={20.5} c={mele("#4d4b49", "#c9c6c1", g)}>{m}</T><T x={XM} y={y} t={20.5} g={500} a="d" c={c} style={CHIFFRES}>2 140,00 €</T>
    {faux && <i style={{ position: "absolute", left: XC - 12, top: y - 16.5, width: 146, height: 33, borderRadius: 8, background: O }} />}
    <T x={XC} y={y} t={20.5} g={faux ? 650 : 500} c={faux ? "#fff" : c} style={CHIFFRES}>•••• {faux ? "9026" : VRAI}</T>
    {!faux && lu(k) > 0 && <Check size={23} strokeWidth={2.8} color={mele("#77736c", "#dcd9d4", g)} style={{ position: "absolute", left: R.x + R.l - 66, top: y - 11.5, opacity: borne(lu(k) * 2) * (1 - pres), transform: `scale(${1.6 - 0.6 * borne(lu(k))})` }} />}</Li>; })}</>; };

/* ── Le mail : un mail quelconque, sans marque ni adresse ── */
export const MAIL = { x: 140, y: 112, l: 1000, h: 590, r: 20 };
export const DANS_MAIL: Case = { x: 190, y: 432, l: 564, h: 94, c: 60, r: 17, p: 36 };
export const PIECE = { x: 788, y: 226, k: 0.66 };
export const Courriel: React.FC<{ de: number }> = ({ de }) => <>
  <i style={{ position: "absolute", left: MAIL.x, top: MAIL.y, width: MAIL.l, height: 88, background: "#f8f7f5" }} />
  <Li de={de}><Signe i={CarFront} x={190} y={130} c={52} /><T x={256} y={146} t={25} g={650} e={-0.035}>Loca Pro</T><T x={256} y={173} t={16.4} c="#77756f">à Maison Laurent SAS</T></Li><Li de={de + 2}><T x={1090} y={156} t={17} c="#77756f" a="d">8 h 12</T></Li>
  <Li de={de + 3}><T x={190} y={254} t={36} g={650} e={-0.04}>Votre facture de décembre</T></Li>
  <T x={190} y={316} t={27} c="#3b3a38" e={-0.015}><Frappe de={de + 4} v={2}>Bonjour,</Frappe></T>
  <T x={190} y={356} t={27} c="#3b3a38" e={-0.015}><Frappe de={de + 9} v={2}>Voici notre facture de décembre.</Frappe></T>
  <T x={190} y={396} t={27} c="#3b3a38" e={-0.015}><Frappe de={de + 25} v={2}>Merci de la régler sur ce compte :</Frappe></T>
  <T x={190} y={574} t={27} c="#3b3a38" e={-0.015}><Frappe de={de + 44} v={1.6}>Bien à vous,</Frappe></T>
  <T x={190} y={614} t={27} c="#3b3a38" g={550} e={-0.015}><Frappe de={de + 52} v={1.4}>Loca Pro</Frappe></T>
  <Li de={de + 36}><Paperclip size={20} color="#77756f" style={{ position: "absolute", left: 790, top: 632 }} /><T x={820} y={642} t={18} c="#77756f">Facture, décembre 2026</T></Li>
</>;

/* ── Le téléphone de la personne : le sien, pas une page du logiciel ── */
/** Dessiné en 356 × 720, posé à `TELK` : le téléphone se voit en entier. */
const TEL0 = { x: 716, y: 112, l: 356, h: 720, r: 58 };
export const TELK = 0.82, TELB = { x: 912 - 178 * TELK, y: 112, l: 356 * TELK, h: 720 * TELK, r: 58 * TELK };
/** `n` = paires composées ; `pris` = l'image où l'on décroche. */
export const Telephone: React.FC<{ n: number; appel: number; pris: number; o: number }> = ({ n, appel, pris, o }) => { const t = useI(), c = TEL0.x + TEL0.l / 2, parle = t >= pris, s = 12 + Math.floor((t - pris) / 8); return <div style={{ position: "absolute", left: 0, top: 0, opacity: o, transformOrigin: "0 0", transform: `translate(${TELB.x - TEL0.x * TELK}px,${TELB.y - TEL0.y * TELK}px) scale(${TELK})` }}>
  <i style={{ position: "absolute", left: TEL0.x, top: TEL0.y, width: TEL0.l, height: TEL0.h, borderRadius: TEL0.r, boxShadow: `inset 0 0 0 9px ${NOIR}` }} /><i style={{ position: "absolute", left: c - 48, top: 134, width: 96, height: 25, borderRadius: 13, background: NOIR }} />
  <T x={c} y={228} t={35} g={650} a="c" e={-0.035}>Loca Pro</T>
  <T x={c} y={268} t={20} a="c" c="#6f6d69" style={CHIFFRES}>{parle ? `0:${String(s).padStart(2, "0")}` : t >= appel ? "Ça sonne…" : "Votre téléphone"}</T>
  <T x={c - 119} y={342} t={34} g={600} e={-0.01} style={CHIFFRES}>{NUMERO.map((x, j) => <span key={j} style={{ opacity: j < n ? 1 : 0 }}>{x}{j < 4 ? " " : ""}</span>)}</T>
  {parle && Array.from({ length: 17 }, (_, k) => { const h = 8 + 62 * Math.abs(Math.sin(k * 1.7 + t * 0.31) * Math.sin(k * 0.6 + 0.4 + t * 0.17)) * borne((t - pris) / 5) * (1 - Math.abs(k - 8) / 11); return <i key={k} style={{ position: "absolute", left: c - 101 + k * 12, top: 452, width: 6, height: 80, borderRadius: 3, background: NOIR, transform: `scaleY(${h / 80})` }} />; })}
  <span style={{ position: "absolute", left: c - 48, top: 580, width: 96, height: 96, borderRadius: 48, background: NOIR, display: "grid", placeItems: "center", transform: `scale(${1 - 0.1 * (arrive(t, appel - 2, 2) - arrive(t, appel + 1, 5))})` }}><Phone size={40} color="#fff" fill="#fff" strokeWidth={1.4} /></span>
</div>; };

/* ── La fenêtre de l'accueil, ligne par ligne : chaque tranche est un morceau de la même image, à sa vraie place ── */
export const FEN = BOITES.paiements, ALERTE = { x: 16.9, y: 392.8, l: 806.4, h: 185.4 }, RANGS = [154.7, 198.7, 242.6, 286.6, 330.5, 374.6];
const Tranche: React.FC<{ y0: number; y1: number; de: number; dy?: number }> = ({ y0, y1, de, dy = 300 }) => { const t = useI(), e = arrive(t, de, 9); return t < de - 0.5 ? null : <div style={{ position: "absolute", left: 0, top: y0, width: FEN.l, height: y1 - y0, overflow: "hidden", opacity: borne((t - de + 0.5) / 2), transform: `translateY(${(1 - e) * dy}px)` }}><div style={{ position: "absolute", left: 0, top: -y0, width: FEN.l, height: FEN.h }}><Vue nom="paiements" /></div></div>; };
/** `alerte` = l'image où l'alerte se déplie, du haut vers le bas. */
export const Paiements: React.FC<{ de: number; alerte: number }> = ({ de, alerte }) => { const t = useI(), p = arrive(t, alerte, 9), vu = borne((t - alerte) / 2); return <>
  <Tranche y0={0} y1={54.7} de={de} /><Tranche y0={54.7} y1={109.7} de={de + 1} /><Tranche y0={109.7} y1={RANGS[0]} de={de + 2} />
  {RANGS.slice(1).map((y, k) => <Tranche key={y} y0={RANGS[k]} y1={y} de={de + 2.5 + k * 0.6} />)}
  {t > alerte && <div style={{ position: "absolute", left: ALERTE.x, top: ALERTE.y, width: ALERTE.l, height: ALERTE.h, overflow: "hidden", borderRadius: 7, opacity: vu, transform: `translateY(${(1 - p) * 70}px)` }}><div style={{ position: "absolute", left: -ALERTE.x, top: -ALERTE.y, width: FEN.l, height: FEN.h }}><Vue nom="paiements" /></div></div>}</>; };
