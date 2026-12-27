"use client";

/* ══════════════════════════════════════════════════════════════════════
   Apparitions — l'entrée progressive de toutes les pages (12/12/2026)

   Teo : « pour chaque page, je veux l'effet de la page d'accueil où chaque
   section apparaît, et chaque truc dans la section apparaît au fur et à
   mesure ; là, dès que tu charges la page, tout est déjà figé. »

   Posé une fois dans PageShell : toute page qui l'utilise en profite.
   Le contenu de <main> est découpé en UNITÉS : on descend dans les
   conteneurs de mise en page jusqu'aux éléments de contenu (titre,
   paragraphe, image, bouton, carte). Une carte (fond, filet ou ombre, plus
   petite qu'un écran) part d'un seul bloc ; un bandeau pleine largeur, lui,
   reste en place et ses éléments apparaissent un à un. Chaque unité part
   à opacité 0 et 24 px plus bas, puis arrive en 0,75 s sur la courbe de la
   charte quand son haut passe à 90 % de la fenêtre ; celles qui entrent
   ensemble s'enchaînent à 70 ms. Le premier écran arrive ainsi en cascade
   dès le chargement.

   Pas de saut au chargement : main porte `data-apparitions="attente"`,
   que globals.css masque jusqu'à ce que ce composant ait posé ses unités
   (il passe alors l'attribut à "pret"). Filet : sans JavaScript, la même
   règle rend tout visible au bout de 2,5 s.

   Ce qui a déjà son entrée n'est pas touché : [data-arrivee] (cascade du
   premier écran, components/Arrivee.tsx), [data-reveal] et
   [data-intertitre] (components/PageMotion.tsx), [data-racine] (pages au
   dessin Architectes, qui ont leur apparitions.tsx), et tout ce qui porte
   data-apparitions="non". `data-apparitions="bloc"` fait d'un élément une
   seule unité (un schéma qu'on ne veut pas voir se monter pièce à pièce).

   Balayage à chaque défilement plutôt qu'un IntersectionObserver (qui rate
   les sauts d'ancre), comme components/secteurs/architectes/apparitions.tsx.
   prefers-reduced-motion : rien n'est masqué. Les styles posés sont rendus
   à l'arrivée (survols et positions collantes retrouvent leur état).
   ══════════════════════════════════════════════════════════════════════ */

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const COURBE = "cubic-bezier(0.16, 1, 0.3, 1)";
const DUREE = 750;
const PAS = 70;
/* le premier écran, au chargement : un peu plus posé, pour qu'on le voie */
const DUREE_DEPART = 900;
const PAS_DEPART = 110;
const RETARD_DEPART = 120;
const PAS_MAX = 8;
const DECALAGE = 24;
const LIGNE = 0.9;
const PROFONDEUR_MAX = 7;
const ENFANTS_MAX = 24;

const FEUILLES = new Set([
  "P", "H1", "H2", "H3", "H4", "H5", "H6", "IMG", "PICTURE", "SVG", "VIDEO", "CANVAS",
  "IFRAME", "BUTTON", "A", "TABLE", "FIGURE", "BLOCKQUOTE", "PRE", "FORM", "LABEL",
  "INPUT", "TEXTAREA", "SELECT", "DETAILS", "HR",
]);
const IGNORES = new Set(["SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT", "FOOTER", "LINK", "META"]);
const DEJA_ANIMES = "[data-arrivee], [data-reveal], [data-intertitre], [data-racine], [data-apparitions='non']";

type Avant = { opacite: string; transform: string; transition: string };

function aDuTexte(el: Element): boolean {
  for (const n of Array.from(el.childNodes)) {
    if (n.nodeType === Node.TEXT_NODE && n.textContent && n.textContent.trim()) return true;
  }
  return false;
}

function estSurface(cs: CSSStyleDeclaration): boolean {
  const fond = cs.backgroundColor;
  const fondVisible = !!fond && fond !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(fond);
  const filet = ["Top", "Right", "Bottom", "Left"].some(
    (c) => parseFloat(cs.getPropertyValue(`border-${c.toLowerCase()}-width`)) > 0,
  );
  return fondVisible || filet || cs.boxShadow !== "none" || cs.backgroundImage !== "none";
}

/** Un élément de contenu, à faire apparaître d'un seul bloc. */
function estFeuille(el: HTMLElement, cs: CSSStyleDeclaration, vw: number, vh: number): boolean {
  if (el.dataset.apparitions === "bloc") return true;
  if (FEUILLES.has(el.tagName.toUpperCase())) return true;
  if (aDuTexte(el)) return true;
  if (el.children.length === 0) return true;
  /* une animation à soi (défilant, pulsation) ; pas le filet du masque d'attente */
  if (cs.animationName !== "none" && cs.animationName !== "apparitions-filet") return true;
  const r = el.getBoundingClientRect();
  /* un mur de logos, une longue liste qui tient dans un écran : d'un bloc */
  if (el.children.length > ENFANTS_MAX && r.height <= vh) return true;
  /* une carte : une surface plus petite qu'un écran et qu'un bandeau */
  if (estSurface(cs) && r.height <= vh * 0.8 && r.width < vw * 0.9) return true;
  return false;
}

function unites(racine: Element, vw: number, vh: number, profondeur = 0): HTMLElement[] {
  const out: HTMLElement[] = [];
  for (const enfant of Array.from(racine.children) as HTMLElement[]) {
    if (IGNORES.has(enfant.tagName.toUpperCase())) continue;
    if (enfant.matches(DEJA_ANIMES)) continue;
    const cs = getComputedStyle(enfant);
    if (cs.display === "contents") {
      out.push(...unites(enfant, vw, vh, profondeur));
      continue;
    }
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    if (cs.position === "absolute" || cs.position === "fixed" || cs.position === "sticky") continue;
    if (enfant.getBoundingClientRect().height < 8) continue;
    /* ce qui contient déjà une entrée à soi : on descend pour l'éviter */
    const contientAnime = !!enfant.querySelector(DEJA_ANIMES);
    if (!contientAnime && (profondeur >= PROFONDEUR_MAX || estFeuille(enfant, cs, vw, vh))) {
      out.push(enfant);
      continue;
    }
    const dessous = unites(enfant, vw, vh, profondeur + 1);
    if (dessous.length) out.push(...dessous);
    else if (!contientAnime) out.push(enfant);
  }
  return out;
}

export default function Apparitions() {
  const pathname = usePathname();

  /* avant la peinture : à la navigation, la nouvelle page ne se montre
     jamais entière avant de repartir à zéro */
  useLayoutEffect(() => {
    const main = document.querySelector<HTMLElement>("main[data-apparitions]");
    if (!main) return;
    const pret = () => main.setAttribute("data-apparitions", "pret");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pret();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const blocs = unites(main, vw, vh);
    const avant = new Map<HTMLElement, Avant>();
    for (const el of blocs) {
      avant.set(el, {
        opacite: el.style.opacity,
        transform: el.style.transform,
        transition: el.style.transition,
      });
      el.style.transition = "none";
      el.style.opacity = "0";
      /* ni `translate3d` ni `will-change` en attendant : chaque unité tenait
         son calque d'avance, trente à cent par page, que le navigateur devait
         recomposer à chaque image du défilement (27/12/2026). La transition
         prend le sien quand elle part, et le rend à l'arrivée. */
      el.style.transform = `translateY(${DECALAGE}px)`;
    }
    /* les unités sont masquées une à une : le masque global peut tomber */
    pret();

    let enAttente = [...blocs];
    const minuteries: number[] = [];

    const rendre = (els: HTMLElement[], duree: number, pas: number, depuis = 0) => {
      if (!els.length) return;
      const retard = (i: number) => depuis + Math.min(i, PAS_MAX) * pas;
      els.forEach((el, i) => {
        el.style.transition = `opacity ${duree}ms ${COURBE} ${retard(i)}ms, transform ${duree}ms ${COURBE} ${retard(i)}ms`;
      });
      /* recalcul forcé plutôt qu'un requestAnimationFrame, qui ne tire pas
         dans un onglet en arrière-plan. UN pour le groupe : un par élément
         recalculait la page dix fois dans la même image. */
      void els[0].getBoundingClientRect();
      els.forEach((el, i) => {
        const a = avant.get(el);
        if (!a) return;
        el.style.opacity = a.opacite;
        el.style.transform = a.transform;
        minuteries.push(window.setTimeout(() => void (el.style.transition = a.transition), duree + retard(i) + 50));
      });
    };

    let prevu = 0;
    let premier = true;
    function arreter() {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    }
    function auDefilement() {
      if (prevu) return;
      prevu = window.setTimeout(() => {
        prevu = 0;
        balayer();
      }, 40);
    }
    function balayer() {
      if (!enAttente.length) return;
      const ligne = window.innerHeight * LIGNE;
      const entrent: HTMLElement[] = [];
      const restent: HTMLElement[] = [];
      for (const el of enAttente) {
        if (!el.isConnected) continue;
        (el.getBoundingClientRect().top < ligne ? entrent : restent).push(el);
      }
      enAttente = restent;
      if (premier) {
        premier = false;
        rendre(entrent, DUREE_DEPART, PAS_DEPART, RETARD_DEPART);
      } else {
        rendre(entrent, DUREE, PAS);
      }
      if (!enAttente.length) arreter();
    }

    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement, { passive: true });
    /* le premier écran : après les polices, pour que rien ne bouge sous la cascade */
    let actif = true;
    const depart = () => {
      if (actif) balayer();
    };
    if (document.fonts && document.fonts.status !== "loaded") {
      document.fonts.ready.then(depart);
      minuteries.push(window.setTimeout(depart, 600));
    } else {
      depart();
    }

    return () => {
      actif = false;
      arreter();
      window.clearTimeout(prevu);
      minuteries.forEach((m) => window.clearTimeout(m));
      for (const el of enAttente) {
        const a = avant.get(el);
        if (!a) continue;
        el.style.opacity = a.opacite;
        el.style.transform = a.transform;
        el.style.transition = a.transition;
      }
    };
  }, [pathname]);

  return null;
}
