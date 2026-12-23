import React from "react";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, ENCRE, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";

/** Une phrase au centre, à la hauteur `y` : ses mots arrivent, elle ne bouge plus, puis laisse la place. Elle part en 4 images : `a` se pose 5 images avant la phrase suivante, pour qu'on n'en lise jamais deux à la fois. */
export const Ligne: React.FC<{ de: number; a: number; y: number; t: number; mots: string; cle?: string; pas?: number; q?: number; x?: number; gauche?: boolean; sort?: number }> = ({ de, a, y, t: c, mots, cle, pas = 2.6, q, x = 0, gauche, sort = 4 }) => {
  const t = useI(), s = borne((t - a) / sort), L = mots.split(" "); return t < de - 1 || t > a + sort ? null : <div style={{ position: "absolute", left: x, width: gauche ? undefined : 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: gauche ? "flex-start" : "center", gap: c * 0.26, fontSize: c, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-c * 0.4 * s * s}px)` }}>
    <span style={{ display: "flex", gap: c * 0.2 }}>{L.map((m, k) => <M key={k} de={de + k * pas} dy={c * 0.42}>{m}</M>)}</span>{cle && <Cle de={de + (q ?? L.length * pas)} t={c}>{cle}</Cle>}</div>; };

/** Une feuille blanche : son ombre est calculée (kit/ombre), sans flou CSS, qui sort en marches au rendu en grand. */
export const Feuille: React.FC<{ x: number; y: number; l: number; h: number; r: number; dy: number; o?: number }> = ({ x, y, l, h, r, dy, o = 0.3 }) => <div style={{ position: "absolute", left: x, top: y, width: l, height: h }}><Ombre l={l} h={h} dy={dy} flou={2 * dy} retrait={dy - 2} c="70,45,25" o={o} /><i style={{ position: "absolute", left: 0, top: 0, width: l, height: h, borderRadius: r, background: "#fff", boxShadow: "0 0 0 1px rgba(40,30,20,.075), 0 1px 2px rgba(50,35,20,.04)" }} /></div>;
/** Les initiales d'un client. */
export const Initiales: React.FC<{ x: number; y: number; d: number; i: string; fond: string; c?: string }> = ({ x, y, d, i, fond, c = "#5f554c" }) => <span style={{ position: "absolute", left: x, top: y, width: d, height: d, borderRadius: d / 2, background: fond, color: c, display: "grid", placeItems: "center", fontSize: d * 0.36, fontWeight: 600, letterSpacing: "-.01em", lineHeight: 1 }}>{i}</span>;

/** nom, initiales, place (x, y), teinte, puis août, septembre, octobre, novembre : jour et montant. */
type Client = { n: string; i: string; x: number; y: number; f: string; m: [number, string][] };
const f = (...L: [number, string][]) => L;
export const LEMAIRE = 7;
export const CLIENTS: Client[] = [
  { n: "Atelier Bertin", i: "AB", x: 66, y: 34, f: "#efe8e0", m: f([3, "1\u00a0240,00"], [2, "1\u00a0310,00"], [5, "1\u00a0185,00"], [3, "1\u00a0260,00"]) },
  { n: "Durand SARL", i: "DS", x: 502, y: 24, f: "#e8ebe9", m: f([4, "486,00"], [7, "512,40"], [2, "498,00"], [6, "475,20"]) },
  { n: "Imprimerie Vidal", i: "IV", x: 944, y: 40, f: "#ece6e8", m: f([6, "2\u00a0150,00"], [3, "1\u00a0980,00"], [6, "2\u00a0240,00"], [2, "2\u00a0095,00"]) },
  { n: "Peintures Giraud", i: "PG", x: 272, y: 150, f: "#ece9df", m: f([5, "764,00"], [4, "802,50"], [7, "745,00"], [5, "790,00"]) },
  { n: "Garage Perrin", i: "GP", x: 730, y: 156, f: "#e9e7ee", m: f([7, "325,00"], [8, "341,00"], [5, "318,60"], [9, "352,00"]) },
  { n: "Métallerie Roux", i: "MR", x: 58, y: 470, f: "#e8ebe9", m: f([6, "1\u00a0620,00"], [2, "1\u00a0575,00"], [8, "1\u00a0690,00"], [4, "1\u00a0640,00"]) },
  { n: "Transports Vial", i: "TV", x: 500, y: 480, f: "#efe8e0", m: f([10, "930,00"], [9, "905,00"], [6, "948,00"], [10, "912,00"]) },
  { n: "Lemaire SAS", i: "LS", x: 278, y: 592, f: "#ece6e8", m: f([5, "880,00"]) },
  { n: "Roux Conseil", i: "RC", x: 948, y: 464, f: "#ece9df", m: f([11, "545,00"], [10, "560,00"], [12, "538,00"], [11, "552,00"]) },
  { n: "Boulangerie Ma Mie", i: "BM", x: 724, y: 594, f: "#e9e7ee", m: f([12, "214,00"], [11, "228,00"], [9, "219,50"], [12, "231,00"]) },
];
/** Taille de dessin d'une commande, et son agrandissement sur le mur. */
export const LC = 252, HC = 92, KC = 1.1, COURT = ["août", "sept.", "oct.", "nov."];
/** Une commande reçue. */
export const Commande: React.FC<{ k: number; m: number }> = ({ k, m }) => { const c = CLIENTS[k], [j, v] = c.m[m]; return <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: HC, color: ENCRE }}><Feuille x={0} y={0} l={LC} h={HC} r={18} dy={22} /><Initiales x={16} y={24} d={44} i={c.i} fond={c.f} /><T x={74} y={35} t={17} g={600} e={-0.015}>{c.n}</T><T x={74} y={59} t={15.6} c="#5f5b56">{v} €</T><T x={LC - 18} y={59} t={14.4} c="#a39d96" a="d">{`${j} ${COURT[m]}`}</T></div>; };
/** Le mois, qui roule dans sa case. */
export const Mois: React.FC<{ y: number; t: number; L: [string, number][] }> = ({ y, t: c, L }) => { const t = useI(), k = L.reduce((r, [, d], i) => (t >= d ? i : r), 0), e = arrive(t, L[k][1], 8), h = c * 1.3, un = (m: string, dy: number) => <div style={{ position: "absolute", left: 0, width: 420, top: 0, height: h, lineHeight: `${h}px`, textAlign: "center", transform: `translateY(${dy}px)` }}>{m}</div>; return <div style={{ position: "absolute", left: 430, top: y - h / 2, width: 420, height: h, overflow: "hidden", fontSize: c, fontWeight: 500, letterSpacing: "-.035em", color: "#8d867f" }}>{un(L[k][0], (1 - e) * h)}{k > 0 && e < 1 && un(L[k - 1][0], -e * h)}</div>; };
