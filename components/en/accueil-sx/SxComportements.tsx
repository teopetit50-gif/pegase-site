"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/SxComportements.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   LES COMPORTEMENTS DE L'ACCUEIL « SX »

   Le balisage de components/accueil-sx/gen est généré et statique (rendu
   serveur). Sur la référence, quelques ATTRIBUTS d'état sont pilotés par
   son JavaScript ; ce composant les pilote de la même façon, sans jamais
   créer ni déplacer de nœud : il ne pose que des attributs et des classes
   que le CSS de sx.css attend. Chaque règle ci-dessous cite ce qu'elle
   reproduit.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect } from "react";
import { aLEntree, auCalme, bouger, composer, COURBES, decouper, ecrire, type Morceau } from "@/components/en/accueil-sx/entrees";

/* 24/12/2026 — dévoile les bandes du flux de trésorerie, de gauche à droite.
   La référence glisse un masque SVG par-dessus trois ombres floues : tout
   était recalculé à chaque image, et c'est là que Safari rechargeait la page
   (Teo : « c'est surtout cette animation qui fait crasher le site »). Même
   dessin, sans masque : un voile blanc, couleur de la carte, dont le bord
   fondu avance ; les ombres reviennent, une seule fois, quand il est parti
   et que plus aucun graphique ne bouge (`auCalme`, entrees.ts). */
const FONDU = 120;
const SVG = "http://www.w3.org/2000/svg";
function devoiler(cadre: HTMLElement): (p: number) => void {
  const dessin = cadre.querySelector("svg");
  if (!dessin) return () => {};
  const creer = (nom: string, attributs: Record<string, string>) => {
    const el = document.createElementNS(SVG, nom);
    for (const [k, v] of Object.entries(attributs)) el.setAttribute(k, v);
    return el;
  };
  const ombres = [...dessin.querySelectorAll("path[filter]")].map((b) => [b, b.getAttribute("filter") || ""] as const);
  const bord = creer("linearGradient", { id: "sx-flux-voile", y1: "0", y2: "0" });
  bord.append(
    creer("stop", { offset: "0", "stop-color": "#fff", "stop-opacity": "0" }),
    creer("stop", { offset: "1", "stop-color": "#fff" }),
  );
  /* un cheveu plus large que les bandes, sinon leur tranche se devine */
  const voile = creer("rect", { x: "-0.25%", y: "-20", width: "100.5%", height: "392", fill: "url(#sx-flux-voile)", "pointer-events": "none" });
  const fondu = FONDU / (cadre.clientWidth || 436);
  for (const [b] of ombres) b.removeAttribute("filter");
  dessin.append(bord, voile);
  return (p) => {
    if (p === 1) {
      bord.remove();
      voile.remove();
      auCalme(() => ombres.forEach(([b, ombre]) => b.setAttribute("filter", ombre)));
      return;
    }
    const x = (1 + fondu) * p - fondu;
    bord.setAttribute("x1", x.toFixed(4));
    bord.setAttribute("x2", (x + fondu).toFixed(4));
  };
}

export default function SxComportements() {
  useEffect(() => {
    const racine = document.querySelector<HTMLElement>(".sx");
    if (!racine) return;
    const menage: Array<() => void> = [];
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* 1. La barre se resserre dès 32 px de défilement (Navbar de la
          référence : `data-compact = scrollY > 32`). */
    const barre = racine.querySelector<HTMLElement>(".sx-navbar-sticky");
    if (barre) {
      const maj = () => {
        const compacte = String(window.scrollY > 32);
        if (barre.getAttribute("data-compact") !== compacte) barre.setAttribute("data-compact", compacte);
      };
      maj();
      window.addEventListener("scroll", maj, { passive: true });
      menage.push(() => window.removeEventListener("scroll", maj));
    }

    /* 2. Les blocs « InView » : `data-in-view` passe à "true" quand le bloc
          entre dans la fenêtre, 15 % avant son bord bas, une seule fois.
          Ce sont l'écran « congés » du téléphone (marque blanche) et la
          carte de disponibilité (sécurité). */
    racine.querySelectorAll<HTMLElement>(".wl-app-leave, .sec-uptime").forEach((bloc) => {
      bloc.setAttribute("data-in-view", "false");
      const vue = new IntersectionObserver(
        ([e]) => {
          bloc.setAttribute("data-in-view", String(e.isIntersecting));
          if (e.isIntersecting) vue.disconnect();
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      vue.observe(bloc);
      menage.push(() => vue.disconnect());
    });

    /* 3. Le pied : `data-in` passe à "true" dès que 10 % en sont visibles,
          et y reste (les lettres du mot-symbole montent). */
    const pied = racine.querySelector<HTMLElement>("footer.sgf");
    if (pied) {
      if (calme) pied.setAttribute("data-in", "true");
      const vue = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            pied.setAttribute("data-in", "true");
            vue.disconnect();
          }
        },
        { threshold: 0.1 },
      );
      vue.observe(pied);
      menage.push(() => vue.disconnect());
    }

    /* 4. La FAQ : une seule réponse ouverte à la fois, re-cliquer referme
          (FaqList : `is-open` sur l'item, `aria-expanded` sur la question,
          `inert` sur le panneau fermé). */
    const items = [...racine.querySelectorAll<HTMLElement>(".faq-item")];
    const ouvrir = (cible: HTMLElement | null) => {
      for (const it of items) {
        const actif = it === cible;
        it.classList.toggle("is-open", actif);
        it.querySelector(".faq-q")?.setAttribute("aria-expanded", String(actif));
        const panneau = it.querySelector<HTMLElement>(".faq-panel");
        if (panneau) panneau.inert = !actif;
      }
    };
    for (const it of items) {
      const q = it.querySelector<HTMLElement>(".faq-q");
      if (!q) continue;
      const clic = () => ouvrir(it.classList.contains("is-open") ? null : it);
      q.addEventListener("click", clic);
      menage.push(() => q.removeEventListener("click", clic));
    }

    /* 5. Le graphique en flux (« budget ») de la section plateforme. Sur la
          référence, sa largeur est MESURÉE (436 px par défaut au rendu
          serveur) et sept cotes en découlent : le tracé des cinq bandes,
          les dégradés, l'ombre et la place de l'info-bulle. Mêmes formules, appliquées aux mêmes attributs. */
    const m3 = (v: number) => Math.round(v * 1000) / 1000;
    racine.querySelectorAll<HTMLElement>('[data-slot="budget-flow-chart-plot"]').forEach((cadre) => {
      const bandes = [...cadre.querySelectorAll<SVGPathElement>("path[data-flow]")].map((p) => {
        /* « M 0 a C m a m b L b L L c C m c m d 0 d Z » : on garde les quatre ordonnées */
        const n = (p.getAttribute("d") || "").match(/-?[\d.]+/g)?.map(Number) || [];
        return { p, a: n[1], b: n[5], c: n[9], d: n[13] };
      });
      const jumeau = cadre.querySelector<HTMLElement>(":scope > span.invisible");
      const bulle = cadre.querySelector<HTMLElement>('[data-slot="budget-flow-chart-tooltip"]');
      const poser = (l: number) => {
        if (!(l > 0)) return;
        const m = m3(l / 2);
        const L = m3(l);
        for (const { p, a, b, c, d } of bandes) {
          p.setAttribute("d", `M 0 ${a} C ${m} ${a} ${m} ${b} ${L} ${b} L ${L} ${c} C ${m} ${c} ${m} ${d} 0 ${d} Z`);
        }
        cadre.querySelectorAll('linearGradient[gradientUnits="userSpaceOnUse"]').forEach((g) => g.setAttribute("x2", String(L)));
        cadre.querySelector("filter")?.setAttribute("width", String(m3(l + 40)));
        if (bulle) {
          const large = (jumeau?.offsetWidth || 165) + 24;
          bulle.style.left = `${Math.round(Math.min(Math.max(l / 2 - large / 2, 0), Math.max(0, l - large)))}px`;
        }
      };
      const obs = new ResizeObserver(([e]) => poser(e.contentRect.width));
      obs.observe(cadre);
      menage.push(() => obs.disconnect());
    });

    /* 6. Le graphique à colonnes de la fiche : chaque colonne fait les trois
          quarts de sa case, sans dépasser 48 px ni descendre sous 2 px
          (la référence mesure le cadre : 424 px par défaut, 6 cases
          séparées de 8 px). */
    racine.querySelectorAll<HTMLElement>('[data-slot="spend-column-chart-plot"]').forEach((cadre) => {
      const colonnes = [...cadre.querySelectorAll<SVGElement>('[data-slot="spend-column-chart-bar"]')];
      const poser = (l: number) => {
        const n = colonnes.length;
        if (!(l > 0) || !n) return;
        const q = m3(Math.max(2, Math.min(48, 0.75 * ((l - 8 * (n - 1)) / n))));
        for (const c of colonnes) {
          c.style.left = `calc(50% - ${q / 2}px)`;
          c.style.width = `${q}px`;
        }
      };
      const obs = new ResizeObserver(([e]) => poser(e.contentRect.width));
      obs.observe(cadre);
      menage.push(() => obs.disconnect());
    });

    /* 7. La section plateforme : l'entrée active du menu de gauche suit le
          défilement — le dernier panneau dont le haut a passé 30 % de la
          fenêtre (scroll-spy de la référence). Un clic y défile en douceur. */
    const liensPlateforme = [...racine.querySelectorAll<HTMLAnchorElement>(".platform-nav a")];
    const panneaux = [...racine.querySelectorAll<HTMLElement>("[data-platform-panel]")];
    if (liensPlateforme.length && panneaux.length) {
      let montre = -1;
      const activer = (n: number) => {
        if (n === montre) return;
        montre = n;
        liensPlateforme.forEach((a, i) => {
          a.classList.toggle("is-active", i === n);
          if (i === n) a.setAttribute("aria-current", "step");
          else a.removeAttribute("aria-current");
        });
      };
      /* 23/12/2026 — sur téléphone, les cinq panneaux se suivent de côté, un
         seul à l'écran (app/telephone.css) : l'entrée active est celle du
         panneau calé à gauche, et un clic fait glisser la rangée au lieu de
         descendre dans la page. */
      const pile = racine.querySelector<HTMLElement>(".platform-stack");
      const onglets = racine.querySelector<HTMLElement>(".platform-nav");
      const enRangee = () => !!pile && pile.scrollWidth > pile.clientWidth + 4;
      let vuEnRangee = -1;
      const suivre = () => {
        if (pile && enRangee()) {
          const bord = pile.getBoundingClientRect().left;
          const ecarts = panneaux.map((p) => Math.abs(p.getBoundingClientRect().left - bord));
          const n = ecarts.indexOf(Math.min(...ecarts));
          if (n === vuEnRangee) return;
          activer(n);
          const a = liensPlateforme[n];
          if (onglets && a && vuEnRangee >= 0) {
            const ecart = a.getBoundingClientRect().left - onglets.getBoundingClientRect().left;
            onglets.scrollTo({ left: onglets.scrollLeft + ecart - 24, behavior: calme ? "instant" : "smooth" });
          }
          vuEnRangee = n;
          return;
        }
        vuEnRangee = -1;
        const seuil = 0.3 * window.innerHeight;
        let n = 0;
        panneaux.forEach((p, i) => {
          if (p.getBoundingClientRect().top <= seuil) n = i;
        });
        activer(n);
      };
      window.addEventListener("scroll", suivre, { passive: true });
      window.addEventListener("resize", suivre);
      pile?.addEventListener("scroll", suivre, { passive: true });
      suivre();
      menage.push(() => {
        window.removeEventListener("scroll", suivre);
        window.removeEventListener("resize", suivre);
        pile?.removeEventListener("scroll", suivre);
      });
      liensPlateforme.forEach((a, i) => {
        const clic = (e: MouseEvent) => {
          e.preventDefault();
          const cible = panneaux[i];
          if (pile && cible && enRangee()) {
            const ecart = cible.getBoundingClientRect().left - pile.getBoundingClientRect().left;
            pile.scrollTo({ left: pile.scrollLeft + ecart, behavior: calme ? "instant" : "smooth" });
            return;
          }
          activer(i);
          const id = (a.getAttribute("href") || "").slice(1);
          document.getElementById(id)?.scrollIntoView({ behavior: calme ? "instant" : "smooth", block: "start" });
        };
        a.addEventListener("click", clic);
        menage.push(() => a.removeEventListener("click", clic));
      });
    }

    /* 8. Les compteurs (« CountUp » de la référence). Chaque nombre animé est
          écrit trois fois dans le balisage : une copie invisible qui tient
          la largeur, la copie visible, et une copie pour les lecteurs
          d'écran. Hors écran, la copie visible est à zéro ; à l'entrée
          (15 % avant le bord bas, une seule fois) elle monte en 1,4 s. */
    type Compte = { gabarit: HTMLElement; visible: HTMLElement; lu: HTMLElement; cible: string; dernier: Morceau[] | null; image: number; vu: boolean };
    const comptes = new Map<HTMLElement, Compte>();
    const jouer = (c: Compte) => {
      cancelAnimationFrame(c.image);
      const cible = decouper(c.cible);
      if (calme) {
        ecrire(c.visible, c.cible);
        c.dernier = cible;
        return;
      }
      if (!c.vu) {
        ecrire(c.visible, composer(cible, null, 0));
        return;
      }
      const depuis = c.dernier;
      const duree = depuis ? 500 : 1400;
      const t0 = performance.now();
      const pas = (t: number) => {
        const n = Math.min((t - t0) / duree, 1);
        ecrire(c.visible, composer(cible, depuis, 1 - Math.pow(1 - n, 4)));
        if (n < 1) c.image = requestAnimationFrame(pas);
        else c.dernier = cible;
      };
      c.image = requestAnimationFrame(pas);
    };
    racine.querySelectorAll<HTMLElement>('span[style*="inline-grid"]').forEach((el) => {
      const [gabarit, visible, lu] = [...el.children] as HTMLElement[];
      if (!gabarit || !visible || !lu || !lu.classList.contains("sr-only")) return;
      const c: Compte = { gabarit, visible, lu, cible: lu.textContent || "", dernier: null, image: 0, vu: false };
      comptes.set(el, c);
      const vue = new IntersectionObserver(
        ([e]) => {
          c.vu = e.isIntersecting;
          jouer(c);
          if (e.isIntersecting) vue.disconnect();
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      vue.observe(el);
      menage.push(() => {
        vue.disconnect();
        cancelAnimationFrame(c.image);
      });
    });

    /* 9. La grille de tarifs : plus rien ne bouge depuis le 07/12/2026.
          Teo : plus aucun prix public, le prix se fixe à l'audit. La bascule
          « chaque mois / installation » et le curseur du nombre de personnes,
          qui recalculaient des montants, sont retirés de SxTarifs. */

    /* 10. Le menu mobile : le bouton « menu » de la barre (inerte chez la
           référence) ouvre le panneau de SxMenuMobile, calé sous la barre
           même quand elle est resserrée. Échap, un lien ou le passage en
           grand écran le referment. */
    const burger = racine.querySelector<HTMLButtonElement>(".sx-navbar > button");
    const menu = racine.querySelector<HTMLElement>("#sx-menu");
    const rail = racine.querySelector<HTMLElement>(".sx-navbar");
    if (burger && menu && rail) {
      burger.setAttribute("aria-controls", "sx-menu");
      burger.setAttribute("aria-expanded", "false");
      const caler = () => {
        const bas = Math.round(rail.getBoundingClientRect().bottom);
        menu.style.top = bas + "px";
        menu.style.maxHeight = `calc(100dvh - ${bas}px)`;
      };
      const fermer = () => {
        menu.hidden = true;
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Ouvrir le menu");
      };
      const basculer = () => {
        if (!menu.hidden) return fermer();
        caler();
        menu.hidden = false;
        burger.setAttribute("aria-expanded", "true");
        burger.setAttribute("aria-label", "Fermer le menu");
      };
      const touche = (e: KeyboardEvent) => {
        if (e.key === "Escape") fermer();
      };
      const surLien = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest("a")) fermer();
      };
      const suivreBarre = () => {
        if (!menu.hidden) caler();
      };
      const large = window.matchMedia("(min-width: 1280px)");
      const surLarge = () => {
        if (large.matches) fermer();
      };
      burger.addEventListener("click", basculer);
      menu.addEventListener("click", surLien);
      document.addEventListener("keydown", touche);
      window.addEventListener("scroll", suivreBarre, { passive: true });
      rail.addEventListener("transitionend", suivreBarre);
      large.addEventListener("change", surLarge);
      menage.push(() => {
        burger.removeEventListener("click", basculer);
        menu.removeEventListener("click", surLien);
        document.removeEventListener("keydown", touche);
        window.removeEventListener("scroll", suivreBarre);
        rail.removeEventListener("transitionend", suivreBarre);
        large.removeEventListener("change", surLarge);
      });
    }

    /* 11. Les graphiques vivants. La référence anime ses graphiques à
           l'entrée : une chronologie anime.js jouée une fois, quand un quart
           du graphique est visible. Mêmes étapes, mêmes instants, mêmes
           courbes, relevés dans son code (moteur : entrees.ts). La jauge à
           barres de la fiche fait la sienne dans SxBarres.tsx. */
    const { outExpo, outQuad, inOutSine, outBack } = COURBES;
    const tous = <T extends Element = HTMLElement>(el: Element, sel: string) => [...el.querySelectorAll<T>(sel)];
    const compteur = (els: HTMLElement[], garde?: () => boolean) => {
      const m = els.map((e) => decouper(e.textContent || ""));
      return (p: number) => {
        if (garde?.()) return;
        els.forEach((e, i) => ecrire(e, composer(m[i], null, p)));
      };
    };

    /* 11 a. Le flux de trésorerie (« BudgetFlowChart »). À l'entrée : les
             chiffres montent, les barres de gauche poussent, les bandes se
             dévoilent de gauche à droite (voir `devoiler`), les barres
             de droite poussent, puis les étiquettes et l'info-bulle. Au
             survol d'une bande ou de son montant : les autres bandes
             pâlissent, seules ses deux barres restent pleines, l'info-bulle
             glisse jusqu'à elle et recompte ses parts. */
    racine.querySelectorAll<HTMLElement>('[data-slot="budget-flow-chart-plot"]').forEach((cadre) => {
      const carte = cadre.closest<HTMLElement>('[data-slot="chart-card"]') ?? cadre;
      const bulle = cadre.querySelector<HTMLElement>('[data-slot="budget-flow-chart-tooltip"]');
      const jumeau = cadre.querySelector<HTMLElement>(":scope > span.invisible");
      let survole = false;
      /* les montants, lus AVANT que l'entrée ne les remette à zéro */
      const sommes = new Map(
        tous(cadre, "[data-flow-from]").map((b) => [Number(b.getAttribute("data-flow-from")), b.querySelector("[data-count]")?.textContent || ""] as const),
      );

      menage.push(
        aLEntree(carte, (c) => {
          const chiffres = tous(carte, "[data-count]").filter((e) => !e.closest('[data-slot="budget-flow-chart-tooltip"]'));
          c.ajouter(tous(carte, '[data-slot="budget-flow-chart-heading"] > *'), { opacity: 0, transform: "translateY(6px)" }, { duree: 600, courbe: outQuad, a: 100, decale: 80 })
            .ajouter(tous(carte, '[data-slot="budget-flow-chart-stat"]'), { opacity: 0, transform: "translateY(8px)" }, { duree: 700, courbe: outExpo, a: 150, decale: 90 })
            .ajouter(tous(carte, '[data-slot="budget-flow-chart-legend-item"]'), { opacity: 0, transform: "translateX(-6px)" }, { duree: 600, courbe: outQuad, a: 300, decale: 60 })
            .suivre(compteur(chiffres), { duree: 1800, courbe: outExpo, a: 200 })
            .ajouter(tous(carte, '[data-side="from"] [data-slot="budget-flow-chart-bar"]'), { transform: "scaleY(0)" }, { duree: 900, courbe: outExpo, a: 250, decale: 90 })
            .suivre(devoiler(cadre), { duree: 1300, courbe: inOutSine, a: 450 })
            .ajouter(tous(carte, '[data-side="to"] [data-slot="budget-flow-chart-bar"]'), { transform: "scaleY(0)" }, { duree: 900, courbe: outExpo, a: 1240, decale: 90 })
            .ajouter(tous(carte, '[data-slot="budget-flow-chart-badge"]'), { opacity: 0, transform: "scale(.7)" }, { duree: 500, courbe: outBack(1.7), a: 550, decale: 70 })
            .ajouter(tous(cadre, '[data-slot="budget-flow-chart-from-label"]'), { opacity: 0, transform: "translateX(-6px)" }, { duree: 600, courbe: outQuad, a: 750, decale: 60 })
            .ajouter(tous(cadre, '[data-slot="budget-flow-chart-to-label"]'), { opacity: 0, transform: "translateX(6px)" }, { duree: 600, courbe: outQuad, a: 1490, decale: 60 });
          if (bulle) {
            c.ajouter([bulle], { opacity: 0, transform: "translateY(6px) scale(.94)" }, { duree: 500, courbe: outBack(1.6), a: 1690 })
              .suivre(compteur(tous(bulle, "[data-count]"), () => survole), { duree: 900, courbe: outExpo, a: 1690 });
          }
        }),
      );

      if (!bulle) return;
      /* Ce que dit chaque flux : son montant et ses deux parts sont écrits
         dans l'étiquette accessible de son montant (« Abonnements vers
         Loyers : 7,8 k€, 65 % des abonnements, 100 % des loyers »), ses
         deux extrémités sont des entrées de la légende, dans l'ordre des
         barres. */
      const estCouleur = (k: string) => k.startsWith("bg-primary-") || k.startsWith("[--dot-ring:");
      const legende = tous(carte, '[data-slot="budget-flow-chart-legend-item"]').map((li) => ({
        nom: (li.lastElementChild?.textContent || "").trim().toLowerCase(),
        couleurs: [...(li.querySelector('[data-slot="chart-legend-dot"]')?.classList ?? [])].filter(estCouleur),
      }));
      const noeud = (nom: string) => legende.findIndex((l) => l.nom === nom.trim().toLowerCase());
      const bandes = new Map(tous<SVGPathElement>(cadre, "path[data-flow]").map((p) => [Number(p.getAttribute("data-flow")), p] as const));
      const montants = new Map(tous(cadre, "[data-flow-from]").map((b) => [Number(b.getAttribute("data-flow-from")), b] as const));
      const parts = new Map(tous(cadre, "[data-flow-to]").map((b) => [Number(b.getAttribute("data-flow-to")), b] as const));
      const barres = tous(carte, '[data-slot="budget-flow-chart-bar"]');
      const flux = new Map(
        [...montants].map(([i, b]) => {
          const dit = b.getAttribute("aria-label") || "";
          const bouts = dit.match(/^(.+?) (?:vers|to) (.+?)\s*:/); // « to » : la version anglaise
          const pc = [...dit.matchAll(/(\d+)\s*%/g)].map((x) => Number(x[1]));
          const somme = b.querySelector("[data-count]");
          return [i, { de: bouts ? noeud(bouts[1]) : -1, vers: bouts ? noeud(bouts[2]) : -1, montant: sommes.get(i) || "", compte: somme?.getAttribute("data-count"), pDe: pc[0] ?? 0, pVers: pc[1] ?? 0 }] as const;
        }),
      );
      const geometrie = (i: number) => {
        const n = (bandes.get(i)?.getAttribute("d") || "").match(/-?[\d.]+/g)?.map(Number) || [];
        return { y0: n[1] || 0, y1: n[5] || 0, t: (n[13] || 0) - (n[1] || 0) };
      };
      const valeursBulle = tous(bulle, "[data-count]");
      const valeursJumeau = jumeau ? [...jumeau.children].map((l) => l.lastElementChild as HTMLElement | null) : [];
      const points = [...bulle.children].filter((l) => !l.hasAttribute("aria-hidden")).map((l) => l.querySelector<HTMLElement>(":scope > span[aria-hidden]"));
      const parDefaut = [...flux].find(([, f]) => f.compte === bulle.querySelector('[data-kind="amount"]')?.getAttribute("data-count"))?.[0] ?? 0;
      let actif = parDefaut;
      const comptes = new Map<HTMLElement, number>();

      const recompter = (el: HTMLElement, texte: string) => {
        const depuis = decouper(el.textContent || "");
        const cible = decouper(texte);
        cancelAnimationFrame(comptes.get(el) || 0);
        const t0 = performance.now();
        const pas = (t: number) => {
          const n = Math.min((t - t0) / 600, 1);
          ecrire(el, composer(cible, depuis, outExpo(n)));
          if (n < 1) comptes.set(el, requestAnimationFrame(pas));
        };
        comptes.set(el, requestAnimationFrame(pas));
      };
      const avec = (texte: string, v: number) => {
        let fait = false;
        return composer(
          decouper(texte).map((m) => (typeof m !== "string" && !fait ? ((fait = true), { ...m, valeur: v }) : m)),
          null,
          1,
        );
      };
      const placer = (i: number, glisser = true) => {
        const { y0, y1, t } = geometrie(i);
        const hauteur = bulle.offsetHeight;
        const centre = (y0 + y1 + t) / 2;
        const dessus = centre - 18 - hauteur;
        const haut = Math.round(dessus >= 0 ? dessus : Math.max(0, Math.min(centre + 18, (cadre.clientHeight || 352) - hauteur)));
        const l = cadre.clientWidth || 436;
        const large = (jumeau?.offsetWidth || 165) + 24;
        const gauche = Math.round(Math.min(Math.max(l / 2 - large / 2, 0), Math.max(0, l - large)));
        const avant = bulle.getBoundingClientRect();
        bulle.style.left = `${gauche}px`;
        bulle.style.top = `${haut}px`;
        bulle.getAnimations().forEach((a) => a.id === "glisse" && a.cancel());
        const apres = bulle.getBoundingClientRect();
        /* au téléphone la maquette est réduite : les écarts se lisent à l'écran,
           le déplacement s'écrit dans ses pixels à elle */
        const echelle = apres.width / (bulle.offsetWidth || apres.width || 1) || 1;
        const dx = (avant.left - apres.left) / echelle;
        const dy = (avant.top - apres.top) / echelle;
        if (glisser && !calme && (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5)) {
          const a = bouger(bulle, { transform: `translate(${dx}px, ${dy}px)` }, 550, outExpo);
          if (a) a.id = "glisse";
        }
      };
      const OPACITES = ["opacity-100", "opacity-45", "opacity-40"];
      const opacite = (el: Element | null | undefined, k: string) => {
        if (!el || el.classList.contains(k)) return;
        el.classList.remove(...OPACITES);
        el.classList.add(k);
      };
      const activer = (i: number | null) => {
        const z = i ?? parDefaut;
        const f = flux.get(z);
        bandes.forEach((p, k) => opacite(p.parentElement, i === null || k === z ? "opacity-100" : "opacity-45"));
        montants.forEach((b, k) => opacite(b, i === null || k === z ? "opacity-100" : "opacity-45"));
        parts.forEach((b, k) => opacite(b, i === null || k === z ? "opacity-100" : "opacity-45"));
        barres.forEach((b) => {
          const r = Number(b.getAttribute("data-bar"));
          opacite(b.parentElement, i === null || !f || r === f.de || r === f.vers ? "opacity-100" : "opacity-40");
        });
        if (z === actif || !f) return;
        actif = z;
        survole = true;
        const textes = [
          avec(valeursBulle[0]?.textContent || "−0%", f.pDe),
          f.montant,
          avec(valeursBulle[2]?.textContent || "+0%", f.pVers),
        ];
        valeursBulle.forEach((el, k) => (calme ? ecrire(el, textes[k]) : recompter(el, textes[k])));
        valeursJumeau.forEach((el, k) => el && ecrire(el, textes[k]));
        [f.de, f.vers].forEach((n, k) => {
          const point = points[k === 0 ? 0 : 2];
          if (!point || !legende[n]) return;
          point.classList.remove(...[...point.classList].filter(estCouleur));
          point.classList.add(...legende[n].couleurs);
        });
        placer(z);
      };
      const ecouter = (el: Element, type: string, f: () => void) => {
        el.addEventListener(type, f);
        menage.push(() => el.removeEventListener(type, f));
      };
      bandes.forEach((p, k) => ecouter(p, "pointerenter", () => activer(k)));
      montants.forEach((b, k) => {
        ecouter(b, "pointerenter", () => activer(k));
        ecouter(b, "focus", () => activer(k));
        ecouter(b, "blur", () => activer(null));
      });
      ecouter(cadre, "pointerleave", () => activer(null));
      /* la place de l'info-bulle au rendu serveur suppose sa taille par
         défaut ; on la recale sur sa taille réelle, sans glisser */
      requestAnimationFrame(() => placer(parDefaut, false));
      menage.push(() => comptes.forEach((n) => cancelAnimationFrame(n)));
    });

    /* 11 b. Les colonnes des dépenses (« SpendColumnChart ») : chaque colonne
             pousse depuis zéro avec son montant au-dessus, l'une après
             l'autre, puis la pastille de la colonne choisie apparaît. */
    racine.querySelectorAll<HTMLElement>('[data-slot="spend-column-chart-plot"]').forEach((cadre) => {
      const carte = cadre.closest<HTMLElement>('[data-slot="chart-card"]') ?? cadre;
      const colonnes = tous(cadre, '[data-slot="spend-column-chart-column"]');
      menage.push(
        aLEntree(carte, (c) => {
          const ne = carte.querySelector('[data-slot="spend-column-chart-born"]');
          c.ajouter(ne ? [...ne.children] : [], { opacity: 0, transform: "translateY(6px)" }, { duree: 600, courbe: outQuad, a: 100, decale: 80 })
            .suivre(compteur(ne?.lastElementChild ? [ne.lastElementChild as HTMLElement] : []), { duree: 1400, courbe: outExpo, a: 150 })
            .ajouter(tous(cadre, '[data-slot="spend-column-chart-value"]'), { opacity: 0 }, { duree: 400, courbe: outQuad, a: 250, decale: 70 })
            .ajouter(tous(carte, '[data-slot="spend-column-chart-axis-label"] > span'), { opacity: 0, transform: "translateY(4px)" }, { duree: 600, courbe: outQuad, a: 350, decale: 50 });
          colonnes.forEach((col, r) => {
            const barre = col.querySelector<HTMLElement>('[data-slot="spend-column-chart-bar"]');
            const valeur = col.querySelector<HTMLElement>('[data-slot="spend-column-chart-value"]');
            const texte = col.querySelector<HTMLElement>('[data-slot="spend-column-chart-value-text"]');
            const h = parseFloat(barre?.style.height || "") || 0;
            const compter = compteur(texte ? [texte] : []);
            c.suivre(
              (p) => {
                if (barre) barre.style.height = `${Math.round(h * p * 1000) / 1000}px`;
                if (valeur) valeur.style.bottom = `${Math.round((h * p + 4) * 1000) / 1000}px`;
                compter(p);
              },
              { duree: 1100, courbe: outExpo, a: 250 + 70 * r },
            );
          });
          const choisie = Math.max(0, colonnes.findIndex((col) => col.querySelector('[data-slot="spend-column-chart-bar-lit"].opacity-100')));
          c.ajouter(tous(carte, '[data-slot="spend-column-chart-pill"]'), { opacity: 0, transform: "scale(.7)" }, { duree: 500, courbe: outBack(1.7), a: 250 + 70 * choisie + 495 });
        }),
      );
    });

    /* 12. La marque : choisir une société met sa lettre et son nom sur
           l'écran du téléphone et sur le devis. Les boutons étaient dessinés
           mais sans effet (23/12/2026). La coche suit le bouton choisi :
           c'est le seul nœud qui change de place. */
    const societes = tous(racine, ".wl-kit-brand");
    const coche = racine.querySelector(".wl-kit-brand > svg");
    for (const s of societes) {
      const clic = () => {
        societes.forEach((x) => x.setAttribute("aria-pressed", String(x === s)));
        if (coche) s.append(coche);
        const lettre = s.querySelector(".wl-mark")?.textContent || "";
        const nom = s.querySelector("strong")?.textContent || "";
        tous(racine, ".wl-preview .wl-mark").forEach((m) => (m.textContent = lettre));
        tous(racine, ".wl-app-head > strong, .wl-slip-head > strong").forEach((n) => (n.textContent = nom));
      };
      s.addEventListener("click", clic);
      menage.push(() => s.removeEventListener("click", clic));
    }

    return () => menage.forEach((f) => f());
  }, []);

  return null;
}
