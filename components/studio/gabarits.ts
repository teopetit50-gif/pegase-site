import { METIERS, ROUE } from "./metiers";

/* ══════════════════════════════════════════════════════════════════════
   /studio — ce que le serveur et le navigateur écrivent tous les deux.

   La règle des métiers, les trois curseurs, les carrés de l'essai et la roue
   sont déjà dans la page servie : rien ne saute au chargement, et Google les
   lit. Le moteur (moteur.ts) les fait ensuite bouger sans les réécrire.
   ══════════════════════════════════════════════════════════════════════ */

/** Les espaces insécables du français, dans une chaîne de texte. */
export const esp = (s: string): string =>
  s
    .replace(/ ([?!:;»€%])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (\d{3})(?!\d)/g, "$1\u00a0$2")
    .replace(/(\d) (h|min|m|cm|km|g|décembre|déc|janvier|janv|novembre|mars|avril|mai)(?![a-zé])/g, "$1\u00a0$2")
    .replace(/\bh (\d\d)\b/g, "h\u00a0$1");

/* Les lignes « en: » sont lues par outils/en/traduire.mjs, qui en fait la page
   anglaise : 3,618 au lieu de 3 618, « 1 h 30 min », « 3 times ». */
// en:retirer-debut
/** 3618 → « 3 618 » */
export const nb = (n: number): string => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
const duree = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, "0")}` : ""}`);
const fois = (v: number) => `${v} fois`;
// en:retirer-fin
// en:ajouter export const nb = (n: number): string => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ",");
// en:ajouter const duree = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);
// en:ajouter const fois = (v: number) => (v === 1 ? "once" : `${v} times`);
const suite = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

/** Les trois curseurs de « Votre temps » : le nom, les valeurs, le départ, l'affichage. */
export const CURSEURS: { nom: string; valeurs: number[]; depart: number; dit: (v: number) => string }[] = [
  {
    nom: "Ce que ça vous prend à chaque fois",
    valeurs: [5, 10, 15, 20, 30, 40, 45, 60, 75, 90, 120, 150, 180, 210, 240],
    depart: 5,
    dit: duree,
  },
  { nom: "Combien de fois par semaine", valeurs: suite(20), depart: 3, dit: fois },
  { nom: "Combien de personnes le font", valeurs: suite(10), depart: 1, dit: (v) => `${v}` },
];

/** Semaines travaillées dans l'année, dit en clair sous le compteur. */
export const SEMAINES = 46;

export const HTML_PISTE = [0, 1, 2]
  .map((copie) =>
    METIERS.map(
      (m, i) =>
        `<button type="button" data-i="${i}" ${copie === 1 ? `aria-pressed="${i === 0}"` : 'tabindex="-1" aria-hidden="true"'}>${m.nom}</button>`,
    ).join(""),
  )
  .join("");

export const HTML_CURSEURS = CURSEURS.map((c, k) => {
  const dit = esp(c.dit(c.valeurs[c.depart]));
  return (
    `<div class="tirer" role="slider" tabindex="0" data-k="${k}" aria-label="${c.nom}"` +
    ` aria-valuemin="${c.valeurs[0]}" aria-valuemax="${c.valeurs[c.valeurs.length - 1]}"` +
    ` aria-valuenow="${c.valeurs[c.depart]}" aria-valuetext="${dit}"` +
    ` style="--p:${(c.depart / (c.valeurs.length - 1)) * 100}%"><span>${c.nom}</span><output>${dit}</output><u></u></div>`
  );
}).join("");

/** Trois mois de retours, un carré par jour. */
export const JOURS = 92;
export const HTML_JOURS = "<i></i>".repeat(JOURS);

export const HTML_ROUE = ROUE.map((r, i) => `<li><button type="button" data-i="${i}">${r[0]}</button></li>`).join("");
