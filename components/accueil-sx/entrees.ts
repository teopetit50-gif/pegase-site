/* ══════════════════════════════════════════════════════════════════════
   LES ENTRÉES DES GRAPHIQUES — le petit moteur commun aux trois graphiques
   de l'accueil (flux de trésorerie, jauge à barres, colonnes des dépenses).

   La référence anime chacun d'eux avec une chronologie anime.js : tout est
   posé à son état de départ dès le chargement, puis la chronologie joue
   UNE fois quand un quart du graphique est visible (IntersectionObserver,
   seuil 0,25). Chaque étape a sa cible, sa durée, sa courbe et son instant
   de départ, relevés dans son code (outils : /tmp/sx/releve/js).

   Ici, sans bibliothèque : requestAnimationFrame écrit l'opacité, les
   transformations, les nombres et les hauteurs, avec les mêmes courbes. Seuls
   les gestes ponctuels du survol (`bouger`) passent par `Element.animate`.
   ══════════════════════════════════════════════════════════════════════ */

export type Courbe = (t: number) => number;

const retour = (s: number): Courbe => (t) => {
  const u = t - 1;
  return 1 + (s + 1) * u * u * u + s * u * u;
};

/** Les courbes d'anime.js v4 employées par la référence. */
export const COURBES = {
  outExpo: ((t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))) as Courbe,
  outQuad: ((t) => 1 - (1 - t) * (1 - t)) as Courbe,
  inOutSine: ((t) => -(Math.cos(Math.PI * t) - 1) / 2) as Courbe,
  outBack: retour,
};

/* Équivalents approchés pour un navigateur sans `linear()`. */
const APPROCHES = new Map<Courbe, string>([
  [COURBES.outExpo, "cubic-bezier(.16,1,.3,1)"],
  [COURBES.outQuad, "cubic-bezier(.5,1,.89,1)"],
  [COURBES.inOutSine, "cubic-bezier(.37,0,.63,1)"],
]);
const memo = new Map<Courbe, string>();
let lineaireConnu: boolean | null = null;
export function css(c: Courbe): string {
  if (lineaireConnu === null) lineaireConnu = typeof CSS !== "undefined" && CSS.supports("animation-timing-function", "linear(0, 1)");
  if (!lineaireConnu) return APPROCHES.get(c) ?? "cubic-bezier(.34,1.56,.64,1)";
  let s = memo.get(c);
  if (!s) {
    s = `linear(${Array.from({ length: 41 }, (_, i) => Math.round(c(i / 40) * 10000) / 10000).join(", ")})`;
    memo.set(c, s);
  }
  return s;
}

type Reglage = { duree: number; courbe: Courbe; a: number; decale?: number };

/* ── AUCUN CALQUE PENDANT L'ENTRÉE (24/12/2026) ───────────────────────────
   Teo : « à chaque fois qu'on descend ça réinitialise la page », « l'animation
   fait encore crasher le site ». Le navigateur recharge une page qui dépasse
   son plafond de mémoire, et arriver sur les maquettes coûtait 800 Mo d'un
   coup dans le moteur de Safari. Il donne à chaque élément confié à
   `Element.animate` un calque à lui, à la taille d'AVANT la réduction au
   téléphone (components/ui/Reduit.tsx) : il y en avait 155 en attente.
   La chorégraphie s'écrit donc dans le style, image par image : la maquette
   reste un seul dessin. */

/** « translateY(6px) scale(.94) », à la fraction `p` du chemin vers l'immobile. */
const versLeRepos = (t: string, p: number) =>
  t.replace(/([a-zA-Z]+)\((-?[\d.]+)(px|%)?\)/g, (_, nom: string, v: string, unite = "") => {
    const repos = nom.startsWith("scale") ? 1 : 0;
    return `${nom}(${Math.round((Number(v) + (repos - Number(v)) * p) * 1000) / 1000}${unite})`;
  });

/** Pose `el` à l'image-clé `de` ; `maj` l'amène à son repos, `rendre` lui
    rend le style qu'il avait. */
function aLaMain(el: HTMLElement | SVGElement, de: Keyframe) {
  const s = el.style;
  const avant = { opacity: s.opacity, transform: s.transform, transition: s.transition };
  const repos = Number(getComputedStyle(el).opacity);
  let dernier = -1;
  /* une transition du balisage animerait chaque image, et ferait un calque */
  s.transition = "none";
  return {
    maj: (p: number) => {
      if (p === dernier) return;
      dernier = p;
      if (de.opacity !== undefined) s.opacity = String(Number(de.opacity) + (repos - Number(de.opacity)) * p);
      if (de.transform) s.transform = p === 1 ? "none" : versLeRepos(String(de.transform), p);
    },
    rendre: () => void Object.assign(s, avant),
  };
}

/* ── CE QUI ATTEND LE CALME (24/12/2026) ─────────────────────────────────
   Au téléphone, deux graphiques entrent souvent en même temps. Safari
   recalcule une ombre à chaque image tant que quelque chose bouge près
   d'elle : une ombre retirée le temps d'une entrée ne revient donc qu'une
   fois TOUS les graphiques arrivés, pas seulement le sien. */
let enCours = 0;
let attente: Array<() => void> = [];
/** Appelle `f` dès que plus aucun graphique n'entre (tout de suite s'il n'y en a pas). */
export function auCalme(f: () => void) {
  if (enCours) attente.push(f);
  else f();
}

/* ── LA CARTE TIENT SA TAILLE PENDANT SON ENTRÉE (24/12/2026) ─────────────
   Des nombres changent à chaque image. Sans taille fixe, chacun oblige
   Safari à recalculer toute la page, la grille de réduction comprise, puis à
   tout repeindre. Avec une largeur et une hauteur en pixels, sur une carte
   qui coupe déjà ce qui dépasse, le calcul s'arrête à elle : 26 → 14 ms par
   image pour la jauge à barres. Elle est rendue à la fin, ou dès que l'écran
   change de largeur (téléphone tourné). */
function tenir(carte: HTMLElement): () => void {
  const s = carte.style;
  const avant = { width: s.width, height: s.height };
  const { width, height } = getComputedStyle(carte);
  const ecran = window.innerWidth;
  const rendre = () => {
    window.removeEventListener("resize", tourner);
    Object.assign(s, avant);
  };
  const tourner = () => {
    if (window.innerWidth !== ecran) rendre();
  };
  s.width = width;
  s.height = height;
  window.addEventListener("resize", tourner);
  return rendre;
}

/** Une chronologie : on y ajoute des étapes, elle se pose à l'état de
    départ tout de suite, et `jouer()` la lance. */
export class Chrono {
  private suivis: Array<{ maj: (p: number) => void; duree: number; courbe: Courbe; a: number; fini?: boolean }> = [];
  private image = 0;
  private rendus: Array<() => void> = [];
  private joue = false;

  /** Anime `cibles` DEPUIS l'image-clé `de` jusqu'à leur état du balisage. */
  ajouter(cibles: Element[], de: Keyframe, { duree, courbe, a, decale = 0 }: Reglage) {
    cibles.forEach((el, i) => {
      if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
      const { maj, rendre } = aLaMain(el, de);
      this.rendus.push(rendre);
      this.suivre(maj, { duree, courbe, a: a + i * decale });
    });
    return this;
  }

  /** Fait varier une valeur de 0 à 1 et la confie à `maj` (posée à 0 tout de suite). */
  suivre(maj: (p: number) => void, { duree, courbe, a }: Reglage) {
    maj(0);
    this.suivis.push({ maj, duree, courbe, a });
    return this;
  }

  /** Lance l'entrée ; `carte` garde sa taille jusqu'à la fin. */
  jouer(carte?: Element) {
    if (!this.suivis.length) return;
    if (carte instanceof HTMLElement) this.rendus.push(tenir(carte));
    this.joue = true;
    enCours++;
    const t0 = performance.now();
    const pas = (t: number) => {
      let reste = false;
      /* une étape pas encore partie, ou déjà arrivée, n'écrit plus rien */
      for (const s of this.suivis) {
        if (s.fini) continue;
        const n = Math.min((t - t0 - s.a) / s.duree, 1);
        if (n > 0) s.maj(s.courbe(n));
        if (n < 1) reste = true;
        else s.fini = true;
      }
      /* le style d'origine revient une image après l'arrivée : ses
         transitions ne voient alors plus rien bouger */
      this.image = requestAnimationFrame(reste ? pas : () => this.rendre());
    };
    this.image = requestAnimationFrame(pas);
  }

  private rendre() {
    for (const r of this.rendus) r();
    this.rendus = [];
    if (!this.joue) return;
    this.joue = false;
    if (--enCours) return;
    const suite = attente;
    attente = [];
    for (const f of suite) f();
  }

  /** Tout à l'état final, tout de suite. */
  finir() {
    cancelAnimationFrame(this.image);
    for (const s of this.suivis) if (!s.fini) s.maj(1);
    this.rendre();
  }
}

/** Lance `construire` une fois, quand un quart de `bloc` est visible ;
    rend la fonction de ménage. Rien ne bouge si le visiteur a demandé
    moins d'animations. */
export function aLEntree(bloc: Element, construire: (c: Chrono) => void): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const c = new Chrono();
  construire(c);
  if (typeof IntersectionObserver === "undefined") {
    c.jouer(bloc);
    return () => c.finir();
  }
  const vue = new IntersectionObserver(
    (entrees) => {
      if (entrees.some((e) => e.isIntersecting)) {
        vue.disconnect();
        c.jouer(bloc);
      }
    },
    { threshold: 0.25 },
  );
  vue.observe(bloc);
  return () => {
    vue.disconnect();
    c.finir();
  };
}

/** Anime une transformation ponctuelle (survol), depuis `de` jusqu'à l'état courant. */
export function bouger(el: Element, de: Keyframe, duree: number, courbe: Courbe, delai = 0) {
  try {
    return el.animate([{ ...de, offset: 0 }], { duration: duree, delay: delai, easing: css(courbe), fill: "backwards" });
  } catch {
    return null;
  }
}

/* ── Les nombres écrits « à la française » : on découpe un texte en
      morceaux (texte fixe, nombre), et on le recompose à une fraction
      donnée de sa valeur. « 7,8 k€ », « −100 % », « 2 578,08 € · 37 % ». ── */

export type Morceau = string | { valeur: number; decimales: number; groupe: boolean };
/* 14/12 — la version anglaise (outils/en/traduire.mjs) écrit « 7.8k », « 2,578.08 » :
   ses copies prennent les réglages anglais des lignes « en:ajouter ». */
// en:retirer-debut
const NOMBRE = /(\d(?:[\d\u202f\u00a0]*\d)?(?:,\d+)?)/;
const GROUPE = /[\u202f\u00a0]/g;
const DECIMALE = ",";
const LANGUE = "fr-FR";
// en:retirer-fin
// en:ajouter const NOMBRE = /(\d(?:[\d,]*\d)?(?:\.\d+)?)/;
// en:ajouter const GROUPE = /,/g;
// en:ajouter const DECIMALE = ".";
// en:ajouter const LANGUE = "en-US";

export const decouper = (t: string): Morceau[] =>
  t.split(NOMBRE).map((m, i) =>
    i % 2
      ? {
          valeur: Number(m.replace(GROUPE, "").replace(DECIMALE, ".")),
          decimales: (m.split(DECIMALE)[1] || "").length,
          groupe: m.replace(GROUPE, "") !== m,
        }
      : m,
  );

/* un formateur se construit une fois : `toLocaleString` en refait un à chaque
   appel, soit une vingtaine par image pendant qu'un graphique compte */
const formateurs = new Map<string, Intl.NumberFormat>();
const formater = (v: number, decimales: number, groupe: boolean) => {
  const cle = `${decimales}${groupe}`;
  let f = formateurs.get(cle);
  if (!f) {
    f = new Intl.NumberFormat(LANGUE, { minimumFractionDigits: decimales, maximumFractionDigits: decimales, useGrouping: groupe });
    formateurs.set(cle, f);
  }
  return f.format(v);
};

/** Écrit un texte sans remplacer son nœud, et seulement s'il change :
    remplacer le nœud relance les règles `:has()` de toute la page. */
export function ecrire(el: Element, texte: string) {
  const n = el.firstChild;
  if (n instanceof Text && !n.nextSibling) {
    if (n.data !== texte) n.data = texte;
  } else el.textContent = texte;
}

export const composer = (cible: Morceau[], depuis: Morceau[] | null, p: number) =>
  cible
    .map((m, i) => {
      if (typeof m === "string") return m;
      const d = depuis?.[i];
      const v0 = d && typeof d !== "string" ? d.valeur : 0;
      return formater(v0 + (m.valeur - v0) * p, m.decimales, m.groupe);
    })
    .join("");
