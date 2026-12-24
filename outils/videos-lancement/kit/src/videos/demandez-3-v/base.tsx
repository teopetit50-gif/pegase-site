import React, { useEffect, useState } from "react";
import { continueRender, delayRender, Img, staticFile } from "remotion";
import { Ombre } from "../../kit/ombre";
import boites from "../../../public/ecrans/demandez-v/boites.json";
import { GEIST } from "../../kit/theme";
import { arrive, borne } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { useI } from "../film/pieces";
import { glisse } from "../travail/base";

/**
 * « DEMANDEZ. » EN HAUTEUR (REGLES.md, § 10). Même histoire, mêmes instants que `demandez-3/` : seules la place et la taille des choses changent.
 * Une seule horloge, `t`, en images à 30 i/s depuis le début (useI). Une seule carte blanche, du début à la fin.
 */
export const J = { question: 0, message: 88, releve: 150, tableur: 212, crois: 278, retour: 336, oui: 412, calcul: 450, loyers: 522, salaires: 586, reserve: 660, barre2: 712, clic2: 765, accord: 770, barre3: 876, clic3: 915, fiche: 918, trois: 1024, arrete: 1074, logo: 1122, fin: 1258 };
export const ORANGE = "#ee7433", NOIR = "#111214", PECHE = "#fdeee4", PERLE = "#f3f1ee";
/** Les questions, coupées comme on les lit sur un téléphone : dans la barre, puis une fois rangées. */
export const Q1 = ["Peut-on payer les charges", "de novembre sans toucher", "à la réserve ?"], Q1R = ["Peut-on payer les charges de novembre", "sans toucher à la réserve ?"], Q2 = ["Quelles factures", "attendent un accord ?"], Q3 = ["Quand livre-t-on", "Roux Conseil ?"];

/* ── Mesurer un texte : la phrase reste centrée pendant que ses mots changent ── */
let toile: CanvasRenderingContext2D | null = null; const LARGEURS = new Map<string, number>();
export const mesure = (s: string, c: number, g = 500, e = -0.055) => { const k = `${s}|${g}|${e}`; let v = LARGEURS.get(k); if (v === undefined) { toile = toile ?? document.createElement("canvas").getContext("2d")!; toile.font = `${g} 100px Geist`; v = toile.measureText(s).width / 100 + e * s.length; if (document.fonts.check(`${g} 100px Geist`)) LARGEURS.set(k, v); } return v * c; };
/** Attend la police avant de mesurer. */
export const usePolice = () => { const [pret, met] = useState(false), [h] = useState(() => delayRender("police")); useEffect(() => { document.fonts.load("500 100px Geist").then(() => { met(true); continueRender(h); }); }, [h]); return pret; };

/* ── Les trajets : ceux de `travail`, plus ou moins vite ── */
export const va = (t: number, de: number, d = 0.8) => glisse((t - de) / d, 0);
export const lie = (a: number, b: number, p: number) => a + (b - a) * p;

/** La scène : 720 × 1280, agrandie 1,5 fois. Rien d'important au-dessus de 147, sous 1013, ni à droite de 640 dans la moitié basse : Instagram y pose ses boutons. */
export const LA = 720, HA = 1280, MX = LA / 2, X0 = 48, CL = LA - 2 * X0;
/** Le haut d'un grand objet. Un petit objet et sa phrase forment un bloc, posé au milieu de la partie visible (580). */
export const YO = 286, milieu = (h: number) => Math.max(YO, Math.round(580 - (h - 84) / 2));

/* ── La carte ── */
export type Geo = { x: number; y: number; l: number; h: number; r: number };
export const geo = (x: number, y: number, l: number, h: number, r: number): Geo => ({ x, y, l, h, r });
/** Va d'une forme à l'autre. `K` : la forme de départ, puis [instant, forme, durée]. */
export const forme = (t: number, a: Geo, K: [number, Geo, number?][]): Geo => K.reduce((g, [de, b, d]) => { const p = va(t, de, d); return p <= 0 ? g : p >= 1 ? b : geo(lie(g.x, b.x, p), lie(g.y, b.y, p), lie(g.l, b.l, p), lie(g.h, b.h, p), lie(g.r, b.r, p)); }, a);
const ARC = "linear-gradient(97deg,#5a12d8 0,#c80f5a 14%,#f21a00 34%,#dd3700 56%,#f06a00 80%,#f28900 100%)";
/** `arc` : la bordure du bouton « Demander à l'IA » de l'accueil. `teinte` : une couleur par-dessus le blanc, sous le contenu. */
export const Carte: React.FC<{ g: Geo; arc?: number; teinte?: [string, number]; ombre?: number; coin?: number; bord?: string; children?: React.ReactNode }> = ({ g, arc = 0, teinte, ombre = 1, coin, bord = "rgba(40,30,20,.13)", children }) => {
  const r = Math.min(g.r, g.l / 2, g.h / 2), c = (m: number) => `inset(${g.y - m}px ${LA - g.x - g.l - m}px ${HA - g.y - g.h - m}px ${g.x - m}px round ${r + m}px ${r + m}px ${r + m}px ${(coin === undefined ? r : Math.min(r, coin)) + m}px)`, k = Math.min(1, g.h / 600), plein: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: LA, height: HA }, fond = (c: string) => <i style={{ position: "absolute", left: -400, top: -300, width: 1520, height: 1880, background: c }} />;
  return <>
    {ombre > 0 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)` }}><Ombre l={g.l} h={g.h} dy={12 + 26 * k} flou={34 + 44 * k} retrait={12 + 22 * k} c="48,38,28" o={(0.17 + 0.1 * k) * ombre} /></div>}
    <div style={{ ...plein, clipPath: c(1), opacity: ombre }}>{fond(bord)}</div>
    {arc > 0 && <i style={{ ...plein, background: `${ARC} ${g.x - 4}px 0/${g.l + 8}px 100% no-repeat`, clipPath: c(2.6), opacity: arc }} />}
    <div style={{ ...plein, clipPath: c(0) }}>{fond("#fff")}{teinte && teinte[1] > 0 && <i style={{ ...plein, background: teinte[0], opacity: teinte[1] }} />}{children}</div></>;
};
/* ── Les vrais écrans de l'accueil, dans leur mise en page de téléphone (outils/vertical/ecrans-demandez.cjs) ── */
export type Boite = { x: number; y: number; l: number; h: number };
export const BOITES = boites as Record<string, Boite>;
const src = (nom: string) => staticFile(`ecrans/demandez-v/${nom}.webp`);
/** L'image entière d'une fenêtre, à sa taille d'origine. */
export const Vue: React.FC<{ nom: string; o?: number; style?: React.CSSProperties }> = ({ nom, o = 1, style }) => { const b = BOITES[nom]; return o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, opacity: o, clipPath: "inset(.7px round 11px)", ...style }} />; };
/** Un morceau de la fenêtre, à sa place exacte. */
export const Morceau: React.FC<{ nom: string }> = ({ nom }) => { const b = BOITES[nom]; return <Img src={src(nom)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: "auto" }} />; };
/** Une photo de l'accueil posée dans la carte : x, y = son coin sur la scène, s = son échelle. */
export type Vue3 = { x: number; y: number; s: number };
export const Photo: React.FC<{ v: Vue3; nom: string; o?: number; children: React.ReactNode }> = ({ v, nom, o = 1, children }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: BOITES[nom].l, height: BOITES[nom].h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, opacity: o }}>{children}</div>;
/** Ne montre qu'un cadre de la photo entière : on passe d'un état à l'autre sans rien coller par-dessus. */
export const cadre = (nom: string, x: number, y: number, l: number, h: number): React.CSSProperties => ({ clipPath: `inset(${y}px ${BOITES[nom].l - x - l}px ${BOITES[nom].h - y - h}px ${x}px)` });

/* ── Les mots ── */
/** L'espace entre deux mots : celui de la police, resserré comme les titres. */
const ESPACE = 0.19, MASQUE = "inset(-.1em -.4em -.16em -.4em)";
/** Des mots qui montent chacun derrière sa ligne, tiennent, puis partent par le haut. */
export const Mots: React.FC<{ texte: string; de: number; a?: number; pas?: number; sec?: boolean; style?: React.CSSProperties }> = ({ texte, de, a = 1e6, pas = 1.5, sec, style }) => { const t = useI(), L = texte.split(" "); return t < de - 1 || t > a + 7 + L.length ? null : <span style={{ display: "inline-flex", gap: `${ESPACE}em`, whiteSpace: "nowrap", ...style }}>{L.map((m, k) => { const e = sec ? 1 : arrive(t, de + k * pas, 10), f = borne((t - a - k * Math.min(0.7, 3 / L.length)) / 6); return <span key={k} style={{ display: "inline-block", clipPath: MASQUE, lineHeight: 1.16 }}><span style={{ display: "inline-block", transform: `translateY(${((1 - e) * 1.3 - f * f * 1.35).toFixed(4)}em)` }}>{m}</span></span>; })}</span>; };
/** La phrase du haut. Chaque case change de mots quand elle veut ; les autres glissent pour rester centrées. Un texte : [mots, instant, couleur, posé sans entrée, avance de l'ancien]. `avance` : combien d'images avant le nouveau l'ancien s'en va. 12 si toute la phrase change (elle est sortie quand la suivante entre) ; 9 si des mots restent, pour qu'ils aient glissé. */
export type Case = [string, number, string?, boolean?, number?][];
const large = (s: string, c: number) => s ? s.split(" ").reduce((v, m) => v + mesure(m, c), 0) + (s.split(" ").length - 1) * ESPACE * c : 0;
export const places = (t: number, cases: Case[], c: number) => { const L = cases.map((K) => K.slice(1).reduce((v, [s, de, , , av = 4]) => { const w = s ? large(s, c) + ESPACE * c : 0; return v + (w - v) * va(t, de - Math.min(av, 8), 0.6); }, K[0][0] ? large(K[0][0], c) + ESPACE * c : 0)), W = L.reduce((a, b) => a + b, 0) - ESPACE * c; let x = MX - W / 2; return L.map((l) => { const v = x; x += l; return v; }); };
/** La phrase tient à sa carte : toujours au même écart au-dessus d'elle, sur une ligne ou sur deux. */
export const CP = 44, UNE = 62, DEUX = [112, 55];
export const Ligne: React.FC<{ de: number; a: number; y: number; c?: number; cases: Case[] }> = ({ de, a, y, c = CP, cases }) => {
  const t = useI(); if (t < de - 2 || t > a + 14) return null;
  /* un mot qui monte est déjà à sa place finale, un mot qui part reste à la sienne : seuls glissent ceux qui restent */
  const X = (k: number, n: number) => { const K = cases[k], du = K[n][1] + 14, au = Math.max(du, K[n + 1] ? K[n + 1][1] - (K[n + 1][4] ?? 4) - 1 : a - 5); return places(Math.min(au, Math.max(du, t)), cases, c)[k]; };
  return <div style={{ position: "absolute", left: 0, top: y, fontSize: c, ...TITRE, fontFamily: GEIST, color: NOIR }}>{cases.map((K, k) => <React.Fragment key={k}>{K.map(([s, d, teinte, sec], n) => s ? <span key={n} style={{ position: "absolute", left: 0, top: -0.58 * c, height: 1.16 * c, display: "flex", color: teinte, transform: `translateX(${X(k, n).toFixed(3)}px)` }}><Mots texte={s} de={d} a={K[n + 1] ? K[n + 1][1] - (K[n + 1][4] ?? 4) : a} sec={sec} /></span> : null)}</React.Fragment>)}</div>;
};
/** Ce qui se tape : `n` lettres visibles, la barre orange suit. */
export const Tape: React.FC<{ x: number; y: number; c: number; lignes: string[]; n: number; barre?: boolean; pas?: number }> = ({ x, y, c, lignes, n, barre, pas = 1.36 }) => { let avant = 0; return <>{lignes.map((l, k) => { const v = Math.max(0, Math.min(l.length, n - avant)), ici = barre && n >= avant && (n < avant + l.length || k === lignes.length - 1); avant += l.length; return <div key={k} style={{ position: "absolute", left: x, top: y + k * c * pas, fontSize: c, ...TITRE, letterSpacing: "-.045em", color: NOIR, transform: "translateY(-50%)" }}>{l.slice(0, v)}{ici && <i style={{ position: "relative", display: "inline-block", width: 0, height: 1 }}><i style={{ position: "absolute", left: c * 0.07, bottom: -c * 0.14, width: c * 0.06, height: c * 0.94, borderRadius: 2, background: ORANGE }} /></i>}<span style={{ opacity: 0 }}>{l.slice(v)}</span></div>; })}</>; };
/** Combien de lettres sont tapées à l'instant t. */
export const frappe = (t: number, de: number, duree: number, total: number) => Math.round(total * borne((t - de) / duree));
