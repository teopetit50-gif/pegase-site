import React from "react";
import { BOITES } from "../../kit/omega";
import { TITRE } from "../extrait/Extrait";
import { borne } from "../extrait/base";
import { M, useI } from "../film/pieces";
import { glisse, Vue as Cadre, voyage } from "../travail/base";

/**
 * FILM 2, « GARDEZ VOTRE LOGICIEL. » Une seule horloge, `t`, en images à 30 i/s depuis le début.
 * Un seul décor : le logiciel d'Alice à gauche, à la même place de la première à la dernière image. À droite, la place libre : la phrase s'y tient,
 * puis Omega sort du bord du logiciel comme un tiroir, travaille, et se range dans un petit onglet. RÈGLE DU REPOS : posé = zéro pixel de mouvement.
 */
export const F = { ans: 0, coeur: 78, gardez: 162, cote: 234, arrive: 330, recopie: 402, lit: 486, compare: 570, attend: 660, confirme: 735, dedans: 810, personne: 906, demain: 987, quatorze: 1083, quinze: 1149, logo: 1233, fin: 1397 };

/** Les deux fenêtres, dans la vue large. */
export const LOG = { x: 34, y: 134, l: 572, h: 440 }, OME = { x: 650, y: 173, s: 596 / BOITES["saisie-0"].l };
export const ONGLET = { x: LOG.x + LOG.l, y: LOG.y + 91, l: 28, h: 52 };
/** Les trois vues : large, la ligne du logiciel, la fenêtre d'Omega. */
const sA = 1.98, kO = 1.09, sO = kO / OME.s;
export const LARGE: Cadre = { s: 1, x: 0, y: 0 }, LIGNE: Cadre = { s: sA, x: 44 - LOG.x * sA, y: 130 - LOG.y * sA }, OMEGA: Cadre = { s: sO, x: 182 - OME.x * sO, y: 128 - OME.y * sO };
/** Un point de la fenêtre d'Omega (en pixels de la fenêtre), à l'écran quand la vue est sur elle. */
export const surO = (x: number, y: number): [number, number] => [182 + x * kO, 128 + y * kO];
export const KO = kO;
/** Les trajets de la caméra : [départ, vue]. Entre deux, elle ne bouge pas. */
const TRAJETS: [number, Cadre][] = [[F.recopie - 5, LIGNE], [F.lit - 5, OMEGA], [F.dedans - 5, LIGNE], [F.personne - 5, LARGE]];
export const camera = (t: number) => { let v = LARGE, p = 1, de = LARGE, vers = LARGE; for (const [d, c] of TRAJETS) { if (t < d) break; p = glisse(t, d); de = v; vers = c; v = c; } return { v: p >= 1 ? v : voyage(p, de, vers), p, de, vers }; };

/** Une phrase au-dessus des fenêtres ; ses derniers mots en orange. Remplacée par la suivante en cinq images. */
export const Titre: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number; pas?: number }> = ({ de, a, mots, cle, q = 0, pas = 2.6 }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: 42, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 9.5, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}>
    {mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}{cle && cle.split(" ").map((m, k) => <M key={"c" + k} de={de + q + k * pas} dy={20} style={{ color: "#ef7f42" }}>{m}</M>)}</div>;
};
/** Une phrase à côté du logiciel, à la place libre. `lignes` : le texte, son départ, sa couleur. */
export const Cote: React.FC<{ de: number; a: number; lignes: [string, number, string][]; t?: number; gris?: number }> = ({ de, a, lignes, t: c = 62, gris }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || t > a + 5) return null; const g = gris === undefined ? 0 : borne((t - gris) / 7), v = (k: number) => Math.round(k + (184 - k) * g), n = lignes.length;
  return <div style={{ position: "absolute", left: 700, top: LOG.y + LOG.h / 2 - (n * c * 1.14) / 2, fontSize: c, ...TITRE, lineHeight: 1.14, opacity: 1 - s, transform: `translateY(${-c * 0.42 * s * s}px)` }}>
    {lignes.map(([l, d, coul], k) => <div key={k} style={{ display: "flex", gap: ".2em", color: k === 0 && g > 0 ? `rgb(${v(17)},${v(18)},${v(20)})` : coul }}>{l.split(" ").map((m, j) => <M key={j} de={de + d + j * 2.4} dy={c * 0.4}>{m}</M>)}</div>)}</div>;
};
export const N = "#111214", OR = "#ef7f42";
