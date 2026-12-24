/* ══════════════════════════════════════════════════════════════════════
   LES ENTRÉES DES GRAPHIQUES — le petit moteur commun aux trois graphiques
   de l'accueil (flux de trésorerie, jauge à barres, colonnes des dépenses).

   La référence anime chacun d'eux avec une chronologie anime.js : tout est
   posé à son état de départ dès le chargement, puis la chronologie joue
   UNE fois quand un quart du graphique est visible (IntersectionObserver,
   seuil 0,25). Chaque étape a sa cible, sa durée, sa courbe et son instant
   de départ, relevés dans son code (outils : /tmp/sx/releve/js).

   Ici, sans bibliothèque : l'API Web Animations pour l'opacité et les
   transformations (une image-clé de DÉPART seulement, l'arrivée est l'état
   du balisage), requestAnimationFrame pour ce qui n'est pas du CSS (texte
   des compteurs, hauteurs).

   24/12/2026 — LA FLUIDITÉ AU TÉLÉPHONE (Teo, capture du flux de trésorerie :
   « cette animation n'est pas fluide »). Trois causes ici, mesurées :
     · les courbes étaient écrites en `linear()` à 41 points : Safari sur
       iPhone ne confie pas ces animations-là à la puce graphique
       (KeyframeEffect::canBeAccelerated). Elles sont en Bézier ;
     · un compteur remplaçait son nœud de texte à chaque image, ce qui
       relance les règles `:has()` de la page : il en change le contenu ;
     · toutes les entrées de la page étaient préparées dès le chargement, un
       calque par élément : elles le sont à l'approche de leur bloc.
   ══════════════════════════════════════════════════════════════════════ */

export type Courbe = (t: number) => number;

/* L'écriture CSS de chaque courbe. outQuad et outBack sont des polynômes de
   degré 3 au plus : leur Bézier est exacte. Les deux autres sont ajustées
   (écart maximal : 0,3 % pour outExpo, 0,02 % pour inOutSine). */
const BEZIERS = new WeakMap<Courbe, string>();
const avecBezier = (c: Courbe, bezier: string): Courbe => {
  BEZIERS.set(c, `cubic-bezier(${bezier})`);
  return c;
};

const retour = (s: number): Courbe =>
  avecBezier((t) => {
    const u = t - 1;
    return 1 + (s + 1) * u * u * u + s * u * u;
  }, `.3333, ${Math.round((1 + s / 3) * 10000) / 10000}, .6667, 1`);

/** Les courbes d'anime.js v4 employées par la référence. */
export const COURBES = {
  outExpo: avecBezier((t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)), ".15, 1, .32, 1"),
  outQuad: avecBezier((t) => 1 - (1 - t) * (1 - t), ".3333, .6667, .6667, 1"),
  inOutSine: avecBezier((t) => -(Math.cos(Math.PI * t) - 1) / 2, ".3642, 0, .6358, 1"),
  outBack: retour,
};

export const css = (c: Courbe): string => BEZIERS.get(c) ?? "ease-out";

type Reglage = { duree: number; courbe: Courbe; a: number; decale?: number };

/** Une chronologie : on y ajoute des étapes, elle se pose à l'état de
    départ tout de suite, et `jouer()` la lance. */
export class Chrono {
  private anims: Animation[] = [];
  private suivis: Array<{ maj: (p: number) => void; duree: number; courbe: Courbe; a: number }> = [];
  private image = 0;

  /** Anime `cibles` DEPUIS l'image-clé `de` jusqu'à leur état du balisage. */
  ajouter(cibles: Element[], de: Keyframe, { duree, courbe, a, decale = 0 }: Reglage) {
    cibles.forEach((el, i) => {
      try {
        const anim = el.animate([{ ...de, offset: 0 }], {
          duration: duree,
          delay: a + i * decale,
          easing: css(courbe),
          fill: "backwards",
        });
        anim.pause();
        this.anims.push(anim);
      } catch {
        /* navigateur trop ancien : l'élément reste à son état final */
      }
    });
    return this;
  }

  /** Fait varier une valeur de 0 à 1 et la confie à `maj` (posée à 0 tout de suite). */
  suivre(maj: (p: number) => void, { duree, courbe, a }: Reglage) {
    maj(0);
    this.suivis.push({ maj, duree, courbe, a });
    return this;
  }

  jouer() {
    for (const a of this.anims) a.play();
    if (!this.suivis.length) return;
    const t0 = performance.now();
    const pas = (t: number) => {
      let reste = false;
      for (const s of this.suivis) {
        const n = Math.min(Math.max((t - t0 - s.a) / s.duree, 0), 1);
        s.maj(s.courbe(n));
        if (n < 1) reste = true;
      }
      if (reste) this.image = requestAnimationFrame(pas);
    };
    this.image = requestAnimationFrame(pas);
  }

  /** Tout à l'état final, tout de suite. */
  finir() {
    cancelAnimationFrame(this.image);
    for (const a of this.anims) a.cancel();
    for (const s of this.suivis) s.maj(1);
  }
}

/** À quelle distance de l'écran une entrée se prépare, en hauteurs d'écran.
    Sur iPhone le défilement n'attend pas la page : plus court, un coup de
    doigt rapide montrerait le graphique fini avant qu'il ne se rejoue. Plus
    long, le graphique d'après se prépare pendant que celui-ci joue, et le
    ralentit (mesuré : 8 ms par image à 0,35, 12 ms à 0,5). */
const APPROCHE = 0.35;

/** Prépare l'entrée de `bloc` quand il approche de l'écran, et la joue une
    fois, quand un quart en est visible ; rend la fonction de ménage. Rien ne
    bouge si le visiteur a demandé moins d'animations. */
export function aLEntree(bloc: Element, construire: (c: Chrono) => void): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let c: Chrono | null = null;
  const preparer = () => {
    if (!c) construire((c = new Chrono()));
    return c;
  };
  if (typeof IntersectionObserver === "undefined") {
    preparer().jouer();
    return () => c?.finir();
  }
  const approche = new IntersectionObserver(
    (entrees) => {
      if (!entrees.some((e) => e.isIntersecting)) return;
      approche.disconnect();
      preparer();
    },
    { rootMargin: `${APPROCHE * 100}% 0px` },
  );
  const vue = new IntersectionObserver(
    (entrees) => {
      if (!entrees.some((e) => e.isIntersecting)) return;
      vue.disconnect();
      approche.disconnect();
      preparer().jouer();
    },
    { threshold: 0.25 },
  );
  /* déjà proche au chargement : tout de suite, sans attendre l'observateur */
  const r = bloc.getBoundingClientRect();
  const marge = window.innerHeight * APPROCHE;
  if (r.top < window.innerHeight + marge && r.bottom > -marge) preparer();
  else approche.observe(bloc);
  vue.observe(bloc);
  return () => {
    approche.disconnect();
    vue.disconnect();
    c?.finir();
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

/** Écrit un texte sans remplacer son nœud, et seulement s'il change. */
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
