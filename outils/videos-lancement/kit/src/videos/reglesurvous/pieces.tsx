import React from "react";
import { arrive, borne, Curseur, ENCRE, O, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, mele, PlanI, Recul, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { clic, entre, main, monte } from "../travail/base";

/**
 * « RÉGLÉ SUR VOUS ». Une seule horloge, en images à 30 i/s depuis le début du film.
 * Le fil : une règle dort dans un tableur, on la dit à Omega, une facture arrive et la règle s’applique ; puis elle change, et l’écran change avec elle.
 */
export const F = { changez: 0, vous: 56, code: 116, tableur: 302, lui: 430, voici: 496, regle: 577, facture: 697, groupe: 874, sien: 1122, logo: 1190, appel: 1284, fin: 1380 };
export const ORANGE = "#ef7f42";

/** Un titre au-dessus d'un écran, remplacé par le suivant. */
export const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number }> = ({ de, a, mots, cle, q = 0 }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: 40, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>;
};
/** Le curseur du film : il entre, clique, ressort. */
export const Pointeur: React.FC<{ K: [number, number, number, number][]; clics: number[] }> = ({ K, clics }) => { const t = useI(), m = main(t, K); return t < K[1][0] || m.y > 775 ? null : <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clics.reduce((r, d) => r + clic(t, d), 0)} />; };

/* ── La règle, écrite comme on la dirait : les lettres arrivent une à une, la barre s'en va avec la dernière ── */
const Ligne: React.FC<{ texte: string; de: number; pas: number; barre: [number, number] }> = ({ texte, de, pas, barre: [ba, bz] }) => {
  const t = useI(), n = Math.min(texte.length, Math.max(0, Math.floor((t - de) / pas) + 1)), b = t >= ba && t < bz;
  return <span style={{ whiteSpace: "pre", position: "relative" }}>{[...texte].map((c, k) => <span key={k} style={{ position: "relative" }}><span style={{ opacity: k < n ? 1 : 0, color: mele("#f77332", "#111214", borne((t - de - k * pas) / 9)) }}>{c}</span>{b && k === Math.max(0, n - 1) && <i style={{ position: "absolute", left: n ? "100%" : 0, top: "0.14em", width: 4, height: "0.98em", marginLeft: n ? 5 : 0, borderRadius: 2, background: O }} />}</span>)}</span>;
};
export const Regle: React.FC = () => {
  const t = useI(), A = F.regle, Z = F.facture, L1 = "Chez Maison Laurent, Adam valide", L2 = "les achats jusqu’à", d1 = A + 5, d2 = d1 + L1.length * 0.95 + 3, d3 = d2 + L2.length * 0.95 + 1;
  return <PlanI de={A} a={Z}><Recul s={1 + 0.42 * entre(t, A)} dy={monte(t, Z)}><div style={{ position: "absolute", left: 0, width: 1280, top: 272, fontSize: 60, ...TITRE, lineHeight: 1.3, color: "#111214", display: "flex", flexDirection: "column", alignItems: "center" }}>
    <Ligne texte={L1} de={d1} pas={0.95} barre={[A, d2]} />
    <div style={{ display: "flex", alignItems: "center", gap: 16, height: 80 }}><Ligne texte={L2} de={d2} pas={0.95} barre={[d2, d3]} /><Cle de={d3} t={60}>{"5\u00a0000 €."}</Cle></div>
  </div></Recul></PlanI>;
};

/* ── Le tableur : là où dorment les vraies règles ── */
const COLS: [string, number][] = [["Société", 212], ["Pour quoi", 150], ["Jusqu’à", 128], ["Qui valide", 138], ["Remarque", 335]];
const LIGNES: string[][] = [
  ["Maison Laurent SAS", "Loyers", "sans limite", "Alice", ""], ["Maison Laurent SAS", "Achats", "5\u00a0000 €", "Adam", "au-dessus, voir Alice"], ["Maison Laurent SAS", "Assurance", "sans limite", "Rémi", ""],
  ["Alpes Distribution", "Achats", "5\u00a0000 €", "Paul", "Paul est absent en décembre"], ["Alpes Distribution", "Énergie", "sans limite", "Alice", "contrat annuel"], ["Alpes Distribution", "Véhicules", "5\u00a0000 €", "Paul", "Paul est absent en décembre"], ["Alpes Distribution", "Entretien", "2\u00a0000 €", "Maya", ""],
  ["SCI des Quais", "Travaux", "10\u00a0000 €", "Rémi", "deux devis à joindre"], ["SCI des Quais", "Entretien", "2\u00a0000 €", "Maya", ""], ["Les trois", "Informatique", "3\u00a0000 €", "Adam", "à confirmer"]];
/** `choix` : la ligne sur laquelle on s'est arrêté. */
export const Tableur: React.FC<{ choix: number }> = ({ choix }) => { const X = COLS.reduce<number[]>((a, [, l], k) => [...a, a[k] + l], [40]), H = 38; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, background: "#fbf9f7", color: ENCRE, overflow: "hidden", borderRadius: 14 }}>
    <T x={24} y={29} t={18} g={600}>Qui valide quoi</T><T x={161} y={29.5} t={14} c="#94755f" g={500}>version 7, la bonne</T>{["Fichier", "Édition", "Insertion", "Données"].map((t, k) => <T key={t} x={[690, 756, 828, 908][k]} y={29} t={13} c="#6f6b67">{t}</T>)}
    <span style={{ position: "absolute", left: 0, top: 58, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #ece7e1" }}>{COLS.map((_, k) => <T key={k} x={(X[k] + X[k + 1]) / 2} y={14} t={11.5} c="#8f8983" a="c">{"ABCDE"[k]}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 86, width: 40, height: 457, background: "#f4f0eb" }} /><span style={{ position: "absolute", left: 40, top: 86, width: 963, height: 457, background: "#fff" }} />
    {Array.from({ length: 13 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 86 + r * H, width: 1003, height: 1, background: "#ece7e1" }} />{r < 12 && <T x={20} y={86 + H / 2 + r * H} t={11.4} c="#a29d97" a="c">{r + 1}</T>}</React.Fragment>)}
    {X.map((x, k) => <i key={k} style={{ position: "absolute", left: x, top: 58, width: 1, height: 485, background: "#ece7e1" }} />)}
    <span style={{ position: "absolute", left: 40, top: 86 + (choix + 1) * H, width: 963, height: H + 1, background: "rgba(247,115,50,.085)", boxShadow: "inset 0 0 0 1.8px #f0854a" }} />
    {COLS.map(([t], k) => <T key={t} x={X[k] + 13} y={86 + H / 2} t={14.6} g={650}>{t}</T>)}
    {LIGNES.map((L, r) => L.map((v, k) => v ? <T key={`${r}${k}`} x={X[k] + 13} y={86 + H * (1.5 + r)} t={14.8} c={k === 4 ? "#8b7565" : k === 0 || k === 3 ? "#2c2a28" : "#5b5854"} g={k === 0 || k === 3 ? 450 : 400}>{v}</T> : null))}
    <span style={{ position: "absolute", left: 0, top: 543, width: 1003, height: 28, background: "#f4f0eb", borderTop: "1px solid #e6e0d9" }}><i style={{ position: "absolute", left: 40, top: 0, width: 112, height: 28, background: "#fff" }} />{["Règles", "Ancien", "Ne pas toucher"].map((t, k) => <T key={t} x={[96, 190, 288][k]} y={14} t={12} a="c" g={k ? 450 : 600} c={k ? "#8f8983" : ENCRE}>{t}</T>)}</span>
  </div>); };

/* ── Le vieux logiciel : un écran de saisie gris, et une case dont personne ne sait à quoi elle sert ── */
const Champ: React.FC<{ y: number; nom: string; v?: string; l?: number; gris?: boolean; vif?: string; oblige?: boolean; barre?: boolean }> = ({ y, nom, v, l = 262, gris, vif, oblige, barre }) => <><T x={176} y={y} t={13.6} c={vif ?? "#4d545c"} a="d">{nom}{oblige ? " *" : ""}</T>
  <span style={{ position: "absolute", left: 188, top: y - 15, width: l, height: 30, borderRadius: 2, background: gris ? "#eef0f2" : "#fff", boxShadow: `inset 0 0 0 ${vif ? 1.8 : 1}px ${vif ?? "#b4bbc2"}` }}>{v && <T x={10} y={15} t={14.4} c={gris ? "#6d757d" : "#1d2126"}>{v}</T>}{barre && <i style={{ position: "absolute", left: v ? 17 : 10, top: 7, width: 1.6, height: 16, background: "#1d2126" }} />}</span></>;
const Bouton: React.FC<{ x: number; t: string; k?: number; fort?: boolean }> = ({ x, t, k = 0, fort }) => <span style={{ position: "absolute", left: x, top: 11, width: 116, height: 32, borderRadius: 3, background: fort ? mele("#5b6672", "#3f4852", k) : mele("#f7f8f9", "#e3e6e9", k), boxShadow: `inset 0 0 0 1px ${fort ? "#4c5661" : "#aeb5bc"}`, color: fort ? "#fff" : "#343a41", fontSize: 13.8, display: "grid", placeItems: "center" }}>{t}</span>;
/** `etat` : 0 en attente, 1 refusé, 2 la case est cliquée, 3 le point est tapé, 4 enregistré. `appui` : le bouton enfoncé, de 0 à 1. */
export const VIEUX = { l: 520, h: 566 };
export const Vieux: React.FC<{ etat: number; appui: number }> = ({ etat, appui }) => { const rouge = etat === 1 || etat === 2; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: VIEUX.l, height: VIEUX.h, background: "#f1f3f5", color: "#1d2126", borderRadius: 5, overflow: "hidden", boxShadow: "0 0 0 1px #aab1b9, 0 34px 70px -38px rgba(40,50,60,.42)" }}>
    <span style={{ position: "absolute", left: 0, top: 0, width: VIEUX.l, height: 34, background: "#dfe3e7", borderBottom: "1px solid #bfc5cb" }}><T x={14} y={17} t={13.4} c="#2f353b" g={500}>Gestion commerciale : saisie d’un achat</T>{["–", "□", "×"].map((s, k) => <T key={s} x={438 + k * 29} y={16} t={15} c="#59616a" a="c">{s}</T>)}</span>
    {["En-tête", "Lignes", "Règlement", "Pièces jointes"].map((t, k) => <span key={t} style={{ position: "absolute", left: 14 + [0, 84, 160, 258][k], top: 46, width: [80, 72, 94, 118][k], height: k ? 27 : 29, borderRadius: "3px 3px 0 0", background: k ? "#e3e7ea" : "#fafbfc", boxShadow: "inset 0 0 0 1px #bfc5cb", fontSize: 13.2, color: k ? "#5b646d" : "#1d2126", display: "grid", placeItems: "center" }}>{t}</span>)}
    <span style={{ position: "absolute", left: 14, top: 73, width: 492, height: 424, background: "#fafbfc", boxShadow: "inset 0 0 0 1px #bfc5cb" }} /><i style={{ position: "absolute", left: 15, top: 72, width: 78, height: 3, background: "#fafbfc" }} />
    <Champ y={106} nom="Code tiers" v="F00318" l={110} /><Champ y={146} nom="Fournisseur" v="Papeteries Dumas" gris /><Champ y={186} nom="Date de pièce" v="12/11/2026" l={130} /><Champ y={226} nom="Montant" v="2 496,00" l={130} />
    <span style={{ position: "absolute", left: 30, top: 268, width: 460, height: 212, borderRadius: 3, boxShadow: "inset 0 0 0 1px #cdd3d8" }} /><span style={{ position: "absolute", left: 42, top: 259, background: "#fafbfc", padding: "0 7px", fontSize: 13, color: "#5b646d", lineHeight: "18px" }}>Ventilation</span>
    <Champ y={304} nom="Axe analytique 1" oblige v="DIV" l={130} /><Champ y={346} nom="Axe analytique 2" oblige v={etat >= 3 ? "." : ""} vif={rouge ? "#c2412d" : undefined} barre={etat === 2 || etat === 3} />{rouge && <T x={188} y={373} t={12.8} c="#c2412d">Ce champ est obligatoire.</T>}<Champ y={404} nom="Clé de répartition" oblige v="999" l={130} /><Champ y={446} nom="Sous-section" gris v="" />
    <span style={{ position: "absolute", left: 0, top: 511, width: VIEUX.l, height: 55, background: "#e6e9ec", borderTop: "1px solid #c6ccd2" }}><T x={16} y={27} t={13.2} c={etat === 1 || etat === 2 ? "#c2412d" : "#5b646d"}>{etat >= 4 ? "Pièce enregistrée." : rouge ? "Saisie refusée." : "Nouvelle pièce"}</T><Bouton x={264} t="Annuler" /><Bouton x={388} t="Enregistrer" fort k={appui} /></span>
  </div>); };
export const surVieux = (v: { x: number; y: number; s: number }, x: number, y: number): [number, number] => [v.x + x * v.s, v.y + y * v.s];
export { arrive };
