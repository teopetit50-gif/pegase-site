import React from "react";
import { arrive, borne } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { PlanI, Recul, useI } from "../film/pieces";
import { entre, fuit, monte } from "../travail/base";

/**
 * FILM 8 · « L'ENTREPRISE GRANDIT. » Une seule horloge, `t`, en images à 30 i/s depuis le début du film (useI la donne).
 * L'idée : une ligne de plus dans une liste qui ne change pas. Trois fois le même geste : une personne, une société, un groupe.
 * La couleur ne sert qu'à une chose : ce qui vient d'arriver (Maya, Alpes Distribution, une ligne de plus, une troisième, Holding).
 * Le temps : une noire = 16,5 images (109,09 à la minute), chaque plan commence sur une noire ou une croche.
 */
export const F = { maison: 0, maya: 66, compte: 132, combien: 264, rien: 330, personnes: 396, alpes: 511.5, deux: 594, societes: 676.5, holding: 1105.5, meme: 1196, logo: 1287, appel: 1386, fin: 1485 };
export const ENCRE = "#111214", VIF = "#f77332", PALE = 0.3;

/** Largeur de chaque mot en Geist 500, interlettrage −0,045 em, pour un corps de 1 (mesurée dans le navigateur). Elle ne sert qu'à recentrer la phrase pendant qu'elle s'écrit : à l'arrêt, le décalage vaut 0. */
const LARGEUR: Record<string, number> = { Voici: 2.05, Maison: 3.11, "Laurent.": 3.49, "Lundi,": 2.5, Maya: 2.33, "arrive.": 2.54, Il: 0.46, lui: 0.97, faut: 1.73, un: 1.09, "compte.": 3.45, Combien: 3.85, de: 1.08, plus: 1.81, par: 1.43, "mois\u00a0?": 2.78, "Rien.": 2.07, Le: 1.03, forfait: 2.54, ne: 1.06, compte: 3.28, pas: 1.57, les: 1.24, "personnes.": 4.64, Puis: 1.81, vous: 2.04, rachetez: 3.73, Alpes: 2.42, "Distribution.": 5.08, "D’habitude,": 4.75, "ça": 1.04, fait: 1.39, deux: 2.16, "logiciels.": 3.64, Vous: 2.16, voyez: 2.5, tout: 1.76, sur: 1.37, "écran.": 2.57, Holding: 3.29, "C’est": 2.19, toujours: 3.53, le: 0.76, "même": 2.71, "logiciel.": 3.17 };
export const ESPACE = 0.235;
const doux = (p: number) => { const q = borne(p); return q * q * q * (10 - 15 * q + 6 * q * q); };

/** Un mot : gris très clair d'abord, puis sa couleur. Une seule encre dont l'opacité monte, donc jamais de teinte intermédiaire. D'après `projet`, 1,1 à 2,6 s. */
export const Mot: React.FC<{ de: number; plein: number; vif?: boolean; children: React.ReactNode }> = ({ de, plein, vif, children }) => {
  const t = useI(); return <span style={{ display: "inline-block", color: vif ? VIF : ENCRE, opacity: borne((t - de) / 3) * PALE + (1 - PALE) * doux((t - plein) / 5) }}>{children}</span>;
};
export type Ligne = { mots: string; vif?: string[]; de: number; pas?: number; gris?: number };
const decoupe = (m: string) => m.split(" ");
/** Une phrase sur une ligne, centrée. Elle se recentre pendant qu'elle s'écrit, puis ne bouge plus. */
export const Phrase: React.FC<Ligne & { y: number; t: number }> = ({ mots, vif = [], de, pas = 3.2, gris = 8, y, t: c }) => {
  const t = useI(), M = decoupe(mots), dx = M.slice(1).reduce((s, m, k) => s + ((LARGEUR[m] ?? 2) + ESPACE) / 2 * (1 - doux((t - (de + (k + 1) * pas) + 5) / 13)), 0) * c;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: `${ESPACE}em`, fontSize: c, ...TITRE, letterSpacing: "-.045em", transform: `translateX(${dx}px)` }}>{M.map((m, k) => <Mot key={k} de={de + k * pas} plein={de + gris + k * pas} vif={vif.includes(m)}>{m}</Mot>)}</div>;
};
/** Des lignes posées à gauche, l'une après l'autre. `eteint` : l'image où la ligne en couleur redevient noire, d'un coup. */
export const Lignes: React.FC<{ x: number; y: number; t: number; lignes: (Ligne & { tout?: boolean; eteint?: number })[]; a: number }> = ({ x, y, t: c, lignes, a }) => {
  const t = useI(), p = borne((t - a) / 6), h = c * 1.2; if (t < lignes[0].de - 1 || p >= 1) return null;
  return <div style={{ position: "absolute", left: x, top: y - (h * lignes.length) / 2, fontSize: c, ...TITRE, letterSpacing: "-.045em", lineHeight: 1.2, opacity: 1 - p, transform: `translateY(${-c * 0.5 * p * p}px)` }}>
    {lignes.map(({ mots, de, pas = 2.6, gris = 5, tout, eteint = 1e9 }) => <div key={mots} style={{ display: "flex", gap: `${ESPACE}em` }}>{decoupe(mots).map((m, k) => <Mot key={k} de={de + k * pas} plein={de + gris + k * pas} vif={tout && t < eteint}>{m}</Mot>)}</div>)}</div>;
};
/** Un plan entier qui part : vers le haut ou en reculant, et l'image est vide avant que le suivant commence. */
export const part = (t: number, fin: number, sens: "monte" | "recule") => ({ s: sens === "recule" ? fuit(t, fin - 1) : 1, y: sens === "monte" ? monte(t, fin - 1) : 0, o: 1 - doux((t - fin + 8) / 6.5) });
/** Une phrase seule, au centre de l'image : toujours à la même place. */
export const Seule: React.FC<{ de: number; a: number; mots: string; vif?: string[]; sens?: "monte" | "recule"; t?: number; loin?: boolean }> = ({ de, a, mots, vif, sens = "monte", t: c = 54, loin }) => {
  const t = useI(), p = part(t, a, sens); return <PlanI de={de} a={a}><div style={{ position: "absolute", inset: 0, opacity: p.o }}><Recul s={p.s * (loin ? 1 + 0.12 * entre(t, de) : 1)} dy={p.y}><Phrase mots={mots} vif={vif} de={de + 2} y={360} t={c} /></Recul></div></PlanI>;
};
export { arrive, borne, doux };
