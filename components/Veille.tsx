"use client";

/* ══════════════════════════════════════════════════════════════════════
   Veille — une animation sans fin s'arrête quand elle quitte l'écran
   (24/12/2026)

   Teo, sur son iPhone : « ça lague, c'est pas fluide ». Une animation CSS
   en boucle (un bandeau qui défile, un voyant qui bat, un liseré qui
   tourne) continue de travailler même à dix écrans de là, et la page
   entière en paie le prix : 40 ms par image sur l'accueil, quand il en
   faut moins de 16.

   Posé une fois dans app/layout.tsx, pour toutes les pages. Il relève les
   animations sans fin, celles du départ puis chacune qui démarre
   (`animationstart` remonte jusqu'au document), et observe le BLOC qui les
   contient, pas l'élément : les deux moitiés d'un bandeau dorment et se
   réveillent ensemble, donc restent calées l'une sur l'autre. Hors de
   l'écran, ses éléments animés portent `data-veille`, qui les met en pause
   (app/globals.css) ; ils repartent avant d'y revenir. Rien ne change à ce
   qu'on voit, et les entrées jouées une fois ne sont pas touchées.

   Une animation faite de quelques pièces peut dire où s'arrête son bloc
   avec `data-vif`. Les minuteries (setInterval) ne sont pas concernées :
   au composant de les suspendre quand il sort de l'écran.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const BLOC = "[data-vif], .reduit, article, figure, section, footer, header, main > *";
/* le bloc repart un quart d'écran avant d'être visible */
const MARGE = "25% 0px";
/* les animations écrites dans un SVG, qui n'obéissent pas au CSS */
const DANS_UN_SVG = "animate, animateMotion, animateTransform";

type Bloc = { animes: Set<Element>; dort: boolean };

function regler(el: Element, dort: boolean) {
  const svg = el.matches(DANS_UN_SVG) ? (el as SVGElement).ownerSVGElement : null;
  if (!svg) el.toggleAttribute("data-veille", dort);
  else if (dort) svg.pauseAnimations();
  else svg.unpauseAnimations();
}

export default function Veille() {
  const chemin = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || !document.getAnimations) return;
    const blocs = new Map<Element, Bloc>();

    const vue = new IntersectionObserver(
      (entrees) => {
        for (const { target, isIntersecting, boundingClientRect: r } of entrees) {
          const bloc = blocs.get(target);
          if (!bloc) continue;
          /* sans boîte (`display: contents`, `none`), on ne sait pas où il est : il reste éveillé */
          bloc.dort = !isIntersecting && r.width > 0 && r.height > 0;
          bloc.animes.forEach((el) => regler(el, bloc.dort));
        }
      },
      { rootMargin: MARGE },
    );
    const suivre = (el: Element) => {
      let cadre = el.parentElement?.closest(BLOC);
      /* `.reduit` n'a pas de boîte à l'ordinateur (`display: contents`) : on
         prend le bloc au-dessus, sinon rien ne dirait qu'il a quitté l'écran */
      while (cadre && getComputedStyle(cadre).display === "contents") cadre = cadre.parentElement?.closest(BLOC);
      if (!cadre) return;
      let bloc = blocs.get(cadre);
      if (!bloc) {
        bloc = { animes: new Set(), dort: false };
        blocs.set(cadre, bloc);
        vue.observe(cadre);
      }
      /* certains éléments sont refaits à chaque tour : on oublie ceux qui sont partis */
      for (const x of bloc.animes) if (!x.isConnected) bloc.animes.delete(x);
      bloc.animes.add(el);
      if (bloc.dort) regler(el, true);
    };

    for (const { effect } of document.getAnimations()) {
      if (effect instanceof KeyframeEffect && effect.target && effect.getTiming().iterations === Infinity) suivre(effect.target);
    }
    document.querySelectorAll(DANS_UN_SVG).forEach(suivre);

    const depart = (e: AnimationEvent) => {
      if (!(e.target instanceof Element)) return;
      if (getComputedStyle(e.target, e.pseudoElement || null).animationIterationCount.includes("infinite")) suivre(e.target);
    };
    document.addEventListener("animationstart", depart);

    return () => {
      document.removeEventListener("animationstart", depart);
      vue.disconnect();
      blocs.forEach((bloc) => bloc.animes.forEach((el) => regler(el, false)));
    };
  }, [chemin]);

  return null;
}
