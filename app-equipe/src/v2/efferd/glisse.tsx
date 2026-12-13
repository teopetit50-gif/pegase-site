/* La fluidité de Crestly (19/12/2026, Teo : « prends la fluidité, pas le design »).
   Relevé sur crestly-personal-planner-habit-dashboard-v1.21st.app au changement de page :
   - la pastille du bouton actif glisse d'un bouton à l'autre (~0,45 s) au lieu de sauter ;
   - les cartes de la nouvelle page montent de 28 px en fondu, 0,7 s chacune, 50 ms d'écart ;
   - une seule courbe partout : cubic-bezier(.22, 1, .36, 1), qui ralentit à l'arrivée.
   Rien ne bouge si l'appareil demande moins d'animations (Réglages ou macOS). Second relevé plus bas. */

import { useLayoutEffect, useRef, type RefObject } from 'react';

export const COURBE = 'cubic-bezier(.22, 1, .36, 1)';

export function calme(): boolean {
  return document.documentElement.classList.contains('v2-calme') || matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Une pastille posée sous l'élément actif de son parent ; elle glisse quand l'élément actif change. */
export function PastilleGlissante({ cle, selecteur, classe }: { cle: string; selecteur: string; classe: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const premier = useRef(true);

  useLayoutEffect(() => {
    const p = ref.current;
    const boite = p?.parentElement;
    if (!p || !boite) return;
    const placer = (anime: boolean) => {
      const actif = boite.querySelector<HTMLElement>(selecteur);
      if (!actif) {
        p.style.opacity = '0';
        boite.removeAttribute('data-glisse');
        return;
      }
      const a = actif.getBoundingClientRect();
      const b = boite.getBoundingClientRect();
      const x = a.left - b.left + boite.scrollLeft;
      const y = a.top - b.top + boite.scrollTop;
      p.style.transition = anime && !calme() ? `transform .45s ${COURBE}, width .45s ${COURBE}, height .45s ${COURBE}, opacity .2s ease` : 'none';
      p.style.transform = `translate(${x}px, ${y}px)`;
      p.style.width = `${a.width}px`;
      p.style.height = `${a.height}px`;
      p.style.opacity = '1';
      boite.setAttribute('data-glisse', '');
    };
    placer(!premier.current);
    premier.current = false;

    /* la barre se replie, la fenêtre change de taille : on recale sans animer */
    let taille = `${boite.clientWidth}x${boite.clientHeight}`;
    const ro = new ResizeObserver(() => {
      const t = `${boite.clientWidth}x${boite.clientHeight}`;
      if (t === taille) return;
      taille = t;
      placer(false);
    });
    ro.observe(boite);
    return () => ro.disconnect();
  }, [cle, selecteur]);

  return <span ref={ref} className={classe} aria-hidden="true" />;
}

/* 19/12/2026, 2e relevé (Teo : « la manière de faire apparaître les trucs, de découper les images quand tu changes ») :
   - les cartes montent de 30 px en fondu, penchées de 1,6° (une à gauche, la suivante à droite), 70 ms d'écart ;
   - le titre de la page monte lettre par lettre, chaque lettre sortant d'une fente (TitreQuiMonte) ;
   - les images partent agrandies (×1,12) et se posent en 1,2 s ;
   - les barres se remplissent (du bas, ou de la gauche), l'anneau se dessine, les lignes des listes arrivent une à une. */
export const COURBE_ENTREE = 'cubic-bezier(.16, 1, .3, 1)';

type Anim = Animation;
function jouer(liste: Anim[], e: Element, images: Keyframe[], options: KeyframeAnimationOptions) {
  liste.push(e.animate(images, { easing: COURBE_ENTREE, fill: 'backwards', ...options }));
}

/** À chaque changement de page, les cartes visibles arrivent l'une après l'autre, et ce qu'elles portent avec elles. */
export function useEntreePage(contenu: RefObject<HTMLElement | null>, cle: string) {
  useLayoutEffect(() => {
    const m = contenu.current;
    if (!m || calme() || typeof m.animate !== 'function') return;
    const bas = window.innerHeight;
    let cibles = [...m.querySelectorAll<HTMLElement>('[data-slot="card"]')].filter((e) => !e.parentElement?.closest('[data-slot="card"]'));
    if (!cibles.length) cibles = [...m.children] as HTMLElement[];
    const visibles = cibles
      .map((e) => ({ e, r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.top < bas && r.bottom > 0 && r.height > 0)
      .sort((u, v) => u.r.top - v.r.top || u.r.left - v.r.left)
      .slice(0, 14);
    const a: Anim[] = [];
    visibles.forEach(({ e }, i) => {
      const t = 40 + i * 70;
      const penche = i % 2 ? '1.6deg' : '-1.6deg';
      jouer(a, e, [{ opacity: 0, translate: '0 30px', rotate: penche }, { opacity: 1, translate: '0 0', rotate: '0deg' }], { duration: 650, delay: t });

      /* les images (pas les avatars) : agrandies, puis posées */
      e.querySelectorAll('img').forEach((img) => {
        if (img.getBoundingClientRect().width < 72) return;
        jouer(a, img, [{ scale: 1.12 }, { scale: 1 }], { duration: 1200, delay: t });
      });
      /* les barres du graphique montent du bas */
      e.querySelectorAll('.vr-barres-barre').forEach((b, j) => {
        jouer(a, b, [{ scale: '1 0', transformOrigin: '50% 100%' }, { scale: '1 1', transformOrigin: '50% 100%' }], { duration: 900, delay: t + 260 + j * 45 });
      });
      e.querySelectorAll('.vr-barres-valeur').forEach((v) => {
        jouer(a, v, [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 500, delay: t + 700 });
      });
      /* les barres de progression se remplissent depuis la gauche */
      e.querySelectorAll('.vr-fil-barre > span, [data-slot="progress-indicator"]').forEach((b, j) => {
        jouer(a, b, [{ scale: '0 1', transformOrigin: '0 50%' }, { scale: '1 1', transformOrigin: '0 50%' }], { duration: 1000, delay: t + 320 + Math.min(j, 10) * 50 });
      });
      /* l'anneau se dessine, part après part */
      e.querySelectorAll<SVGCircleElement>('.vr-anneau-dessin circle[stroke-dasharray]').forEach((c, j) => {
        const fin = c.getAttribute('stroke-dasharray') || '';
        const [l, g] = fin.split(' ').map(Number);
        if (!Number.isFinite(l) || !Number.isFinite(g)) return;
        jouer(a, c, [{ strokeDasharray: `0 ${l + g}` }, { strokeDasharray: fin }], { duration: 900, delay: t + 200 + j * 90 });
      });
      /* les lignes des listes et des tableaux arrivent une à une */
      const lignes = [...e.querySelectorAll('.vr-fil-ligne, tbody > tr, .vr-anneau-legende > li')].slice(0, 12);
      lignes.forEach((l, j) => {
        jouer(a, l, [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 480, delay: t + 220 + j * 50 });
      });
    });
    /* garde-fou : si le système met la fenêtre en pause (autre bureau, app cachée), tout s'affiche en entier au bout
       de 2,5 s au lieu de rester invisible en attendant l'animation ; le titre lettre par lettre aussi. */
    const garde = window.setTimeout(() => {
      a.forEach((x) => x.finish());
      m.ownerDocument.querySelectorAll('.vr-lettre').forEach((l) => l.getAnimations().forEach((x) => x.finish()));
    }, 2500);
    return () => {
      window.clearTimeout(garde);
      a.forEach((x) => x.cancel());
    };
  }, [contenu, cle]);
}

/** Un titre qui monte lettre par lettre (le « Goals » de Crestly). Le lecteur d'écran lit le texte entier. */
export function TitreQuiMonte({ texte }: { texte: string }) {
  let n = 0;
  return (
    <span className="vr-lettres" aria-label={texte}>
      {texte.split(' ').map((mot, i, mots) => (
        <span key={i} className="vr-mot" aria-hidden="true">
          {[...mot].map((l, j) => (
            <span key={j} className="vr-lettre" style={{ animationDelay: `${120 + n++ * 28}ms` }}>
              {l}
            </span>
          ))}
          {i < mots.length - 1 ? '\u00a0' : null}
        </span>
      ))}
    </span>
  );
}
