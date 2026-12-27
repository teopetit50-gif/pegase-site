"use client";

/* ══════════════════════════════════════════════════════════════════════
   LES RÈGLES DE MARGE — décalque de l'« EdgeRulers » de la référence.

   Les deux marges de la page (32 / 52 / 72 px selon la largeur) portent une
   hachure horizontale très fine. Elle n'est pas un motif répété : la marge
   est découpée en tronçons, un par élément marqué `data-gutter-guide`
   (« top » = son bord haut, « bottom » = son bord bas), et dans chaque
   tronçon le pas de la hachure est ajusté (≈ 7 px) pour TOMBER JUSTE sur
   ses deux bords. C'est ce qui fait que chaque filet horizontal de la page
   se prolonge exactement dans la marge.

   La position des repères dépend de la mise en page réelle : elle est
   mesurée dans le navigateur, et remesurée quand la page ou un repère
   change de taille. JAMAIS au défilement (27/12/2026, Teo : « c'est pas
   fluide ») : deux repères sont collants (la barre du haut, le menu de la
   plateforme) et d'autres montent de 24 px en apparaissant, donc les
   hachures changeaient à chaque image, et le navigateur repeignait les
   marges sur toute la hauteur de la page. On mesure maintenant chaque
   repère là où la mise en page le pose : ni collé, ni en mouvement. Le HTML servi ne contient donc que les deux cadres
   vides, comme sur la référence.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from "react";

/* Lit la place d'un repère dans la mise en page. `getBoundingClientRect` dit
   où il est à l'écran ; on en retire le décalage des entrées en cours
   (`transform`), le sien et ceux de ses ancêtres. */
function lecteur(jusqua: HTMLElement) {
  const vus = new Map<Element, number>([[jusqua, 0]]);
  const decalage = (el: Element | null): number => {
    if (!el) return 0;
    let d = vus.get(el);
    if (d === undefined) {
      const t = getComputedStyle(el).transform;
      d = (t && t !== "none" ? new DOMMatrixReadOnly(t).m42 : 0) + decalage(el.parentElement);
      vus.set(el, d);
    }
    return d;
  };
  return (el: HTMLElement) => {
    const b = el.getBoundingClientRect();
    return { top: b.top - decalage(el), hauteur: b.height };
  };
}

type Props = {
  couleur?: string;
  /** false : le premier tronçon commence 1 px plus bas (pied de page). */
  repereHaut?: boolean;
  /** false : pas de tronçon après le dernier repère (pied de page). */
  repereBas?: boolean;
};

export default function SxRegles({ couleur = "#dcdcda", repereHaut = true, repereBas = true }: Props) {
  const racine = useRef<HTMLDivElement | null>(null);
  const [reperes, setReperes] = useState<number[]>([]);

  useEffect(() => {
    const el = racine.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    let image = 0;
    let attente = 0;
    /* les éléments collants qui portent un repère, ou en contiennent un */
    const collants = (guides: HTMLElement[]) => {
      const vus = new Set<HTMLElement>();
      const colles: HTMLElement[] = [];
      for (const g of guides) {
        for (let e: HTMLElement | null = g; e && e !== parent && !vus.has(e); e = e.parentElement) {
          vus.add(e);
          if (getComputedStyle(e).position === "sticky") colles.push(e);
        }
      }
      return colles;
    };
    /* la barre du haut se resserre dès 32 px : son repère garde la hauteur
       qu'elle a en haut de page, là où l'on voit les hachures la prolonger */
    const hauteurs = new Map<HTMLElement, number>();
    const enHaut = () => window.scrollY <= 32;
    const mesurer = () => {
      /* un repère masqué (`md:hidden`) n'a pas de place : il se lirait en haut
         de la FENÊTRE, donc ailleurs dans la page à chaque défilement */
      const guides = [...parent.querySelectorAll<HTMLElement>("[data-gutter-guide]")].filter((g) => g.getClientRects().length);
      /* décollés le temps de la mesure, dans la même tâche : rien n'est peint
         entre les deux */
      const colles = collants(guides).map((e) => ({ e, position: e.style.position }));
      for (const { e } of colles) e.style.position = "static";
      const cadre = el.getBoundingClientRect();
      const points = [0, cadre.height - 1];
      const lire = lecteur(parent);
      for (const g of guides) {
        const m = lire(g);
        let h = m.hauteur;
        if (colles.some(({ e }) => e.contains(g))) {
          if (!enHaut()) h = hauteurs.get(g) ?? h;
          hauteurs.set(g, h);
        }
        const y = g.dataset.gutterGuide === "bottom" ? Math.round(m.top + h) - 1 : Math.round(m.top);
        points.push(y - Math.round(cadre.top));
      }
      for (const { e, position } of colles) e.style.position = position;
      const tries = [...new Set(points.filter((v) => v >= 0 && v < cadre.height))].sort((a, b) => a - b);
      setReperes((avant) =>
        avant.length === tries.length && avant.every((v, i) => Math.abs(v - tries[i]) < 0.1) ? avant : tries,
      );
    };
    const planifier = () => {
      cancelAnimationFrame(image);
      image = requestAnimationFrame(mesurer);
    };
    const redimensionner = () => {
      hauteurs.clear();
      planifier();
    };
    const taille = new ResizeObserver(planifier);
    /* la barre qui se resserre change de taille à chaque image pendant une
       demi-seconde, au tout début du défilement : on attend qu'elle ait fini,
       et on ne remesure que revenu en haut */
    const tailleCollants = new ResizeObserver(() => {
      window.clearTimeout(attente);
      attente = window.setTimeout(() => enHaut() && planifier(), 500);
    });
    const guides = [...parent.querySelectorAll<HTMLElement>("[data-gutter-guide]")];
    const colles = collants(guides);
    taille.observe(parent);
    guides.forEach((g) => (colles.some((e) => e.contains(g)) ? tailleCollants : taille).observe(g));
    window.addEventListener("resize", redimensionner);
    planifier();
    return () => {
      taille.disconnect();
      tailleCollants.disconnect();
      window.removeEventListener("resize", redimensionner);
      window.clearTimeout(attente);
      cancelAnimationFrame(image);
    };
  }, []);

  return (
    <div
      ref={racine}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 z-0 mx-auto w-full max-w-[1920px] -translate-x-1/2"
    >
      {["left-0 border-r", "right-0 border-l"].map((cote) => (
        <div
          key={cote}
          className={`absolute inset-y-0 border-solid ${cote} w-[32px] ipad:w-[52px] desktop-sm:w-[72px]`}
          style={{ borderColor: couleur }}
        >
          {(repereBas ? reperes : reperes.slice(0, -1)).map((y, i) => {
            const h = (reperes[i + 1] ?? y + 1) - y;
            const pas = h / Math.max(1, Math.round(h / 7));
            const saut = i === 0 && !repereHaut ? 1 : 0;
            return (
              <span
                key={i}
                className="absolute inset-x-0"
                style={{
                  top: y + saut,
                  height: h - saut,
                  backgroundImage: `linear-gradient(to bottom, ${couleur} 1px, transparent 1px)`,
                  backgroundSize: `100% ${pas}px`,
                  backgroundPosition: saut ? `0 ${pas - saut}px` : undefined,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
