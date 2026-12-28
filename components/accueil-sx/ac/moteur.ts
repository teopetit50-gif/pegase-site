/* ══════════════════════════════════════════════════════════════════════
   L'accueil en marche (27/12/2026).

   [data-ac-scene]          reçoit `vu` quand il entre à l'écran : la feuille
                            ac.css joue alors son entrée, une fois.
   [data-ac-onglets="x"]    des boutons ; le n-ième montre le n-ième
   [data-ac-vues="x"]       enfant [data-ac-vue] de chaque groupe du même nom.

   Tout ce qui est sous le premier écran (UNITES) attend, puis arrive quand on
   y descend, l'un après l'autre ; ce qu'on a déjà sous les yeux ne bouge pas.

   Un groupe d'onglets avance seul tant qu'on le regarde et qu'on n'y a pas
   touché. Il s'arrête au premier clic, et ne bouge jamais si le visiteur a
   demandé moins d'animations. Sans JavaScript, tout est déjà affiché.

   Quand la feuille cale le groupe à l'écran (position: sticky, les agents à
   l'ordinateur), c'est le défilement qui mène : les vues sont empilées, la
   ligne active est celle de la vue qu'on a sous les yeux, et un clic y
   descend. Le minuteur ne sert plus que là où rien n'est calé.
   ══════════════════════════════════════════════════════════════════════ */

const RYTHME: Record<string, number> = { agents: 6500, metiers: 5000, studio: 8000, equipe: 4600 };

/* Ce qui arrive au défilement, dans l'ordre de la page. Le contenu, jamais les
   cases : les filets restent en place. Rien qui porte déjà sa propre
   `animation` : l'arrivée la remplacerait. */
const UNITES = [
  ".aspect-video",
  ".platform-eyebrow",
  ":is(.platform-intro, .cta-band) h2",
  ".ac-tete-droite, .faq-aside, .cta-band > .platform-lede, .cta-actions",
  ".ac-vente, .ac-familles li > *, .ac-erx > *",
  ".ac-agents-liste button > *, .ac-agents-vue:first-child .platform-illustration, .ac-ia > p, .ac-ia li, .ac-ia > a",
  ".ac-choix button, .ac-metier-texte > div, .ac-metier-scene",
  ".ac-demandes button, .ac-ecrans",
  ".ac-legende, .ac-derives > article > *",
  ".ac-equipe-qui button > *, .ac-equipe-scene",
  ".ac-frise li > div",
  ".sec-card .ft-stage, .sec-card > .ft-copy, .sec-card > .ft-actions",
  ".faq-q, .faq-item.is-open .faq-panel",
  ".ac-pied-lien > *",
].join();
const RANG_MAX = 8;

function arrivees(racine: HTMLElement): () => void {
  const bas = window.innerHeight * 0.9;
  const visible = (e: Element) => e.getClientRects().length > 0;
  /* au téléphone, une maquette arrive avec son cadre déjà réduit (Reduit.tsx) :
     animée elle-même, Safari la garderait en mémoire à la taille de
     l'ordinateur (127 Mo de plus, mesuré au banc outils/iphone) */
  const cadre = (e: HTMLElement) => {
    const r = e.closest<HTMLElement>(".reduit");
    return r && visible(r) ? r : e;
  };
  const unites = [...new Set([...racine.querySelectorAll<HTMLElement>(UNITES)].filter(visible).map(cadre))].filter(
    (e) => e.getBoundingClientRect().top > bas,
  );
  const fini = (e: AnimationEvent) => {
    if (e.animationName !== "ac-arrive") return;
    (e.target as HTMLElement).classList.remove("ac-arrive");
    (e.target as HTMLElement).style.removeProperty("--rang");
  };
  /* la marge du haut est sans fin : un saut d'ancre découvre aussi ce qu'il passe */
  const vue = new IntersectionObserver(
    (vues) => {
      let rang = 0;
      const place = (v: IntersectionObserverEntry) => v.boundingClientRect;
      vues.sort((a, b) => place(a).top - place(b).top || place(a).left - place(b).left);
      for (const v of vues) {
        if (!v.isIntersecting) continue;
        const e = v.target as HTMLElement;
        vue.unobserve(e);
        e.classList.remove("ac-attend");
        if (v.boundingClientRect.bottom < 0) continue;
        e.style.setProperty("--rang", String(Math.min(rang++, RANG_MAX)));
        e.classList.add("ac-arrive");
      }
      /* la suite d'une rangée qui glisse de côté, au téléphone, est coupée par
         elle : l'observateur ne la voit pas. Elle est prête sous le doigt. */
      const ligne = window.innerHeight * 0.9;
      for (const e of racine.querySelectorAll<HTMLElement>(".ac-attend")) {
        const { top, left } = e.getBoundingClientRect();
        if (top > ligne || left < window.innerWidth) continue;
        vue.unobserve(e);
        e.classList.remove("ac-attend");
      }
    },
    { rootMargin: "100000px 0px -10% 0px" },
  );
  for (const e of unites) {
    e.classList.add("ac-attend");
    vue.observe(e);
  }
  racine.addEventListener("animationend", fini);
  return () => {
    vue.disconnect();
    racine.removeEventListener("animationend", fini);
    unites.forEach((e) => e.classList.remove("ac-attend", "ac-arrive"));
  };
}

export function monte(racine: HTMLElement): () => void {
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menage: (() => void)[] = [];
  racine.classList.add("ac-vif");
  menage.push(() => racine.classList.remove("ac-vif"));
  if (!calme) menage.push(arrivees(racine));

  const scenes = [...racine.querySelectorAll<HTMLElement>("[data-ac-scene]")];
  const entree = new IntersectionObserver(
    (vues) => {
      for (const v of vues)
        if (v.isIntersecting) {
          v.target.classList.add("vu");
          entree.unobserve(v.target);
        }
    },
    { rootMargin: "0px 0px -22% 0px" },
  );
  scenes.forEach((s) => entree.observe(s));
  menage.push(() => entree.disconnect());

  racine.querySelectorAll<HTMLElement>("[data-ac-onglets]").forEach((groupe) => {
    const nom = groupe.dataset.acOnglets ?? "";
    const boutons = [...groupe.querySelectorAll<HTMLButtonElement>("button")];
    const jeux = [...racine.querySelectorAll<HTMLElement>(`[data-ac-vues="${nom}"]`)].map((g) =>
      [...g.children].filter((e): e is HTMLElement => e instanceof HTMLElement && e.hasAttribute("data-ac-vue")),
    );
    let ici = 0;
    const montre = (n: number) => {
      ici = n;
      boutons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
      for (const jeu of jeux)
        jeu.forEach((e, i) => {
          e.classList.toggle("la", i === n);
          /* en éventail (Equipe.tsx) : le rang de l'écran autour du choisi */
          if (!e.style.getPropertyValue("--d")) return;
          const d = ((i - n + jeu.length + (jeu.length >> 1)) % jeu.length) - (jeu.length >> 1);
          e.style.setProperty("--d", String(d));
          e.style.setProperty("--a", String(Math.abs(d)));
        });
      /* une rangée d'onglets qui défile garde le sien sous les yeux */
      const b = boutons[n];
      if (groupe.scrollWidth > groupe.clientWidth + 4)
        groupe.scrollTo({ left: b.offsetLeft - (groupe.clientWidth - b.offsetWidth) / 2, behavior: calme ? "instant" : "smooth" });
    };

    /* la pile : la feuille décide (largeur, hauteur), le moteur suit. La
       première vue sert de règle : calée comme les autres, haute d'un pas. */
    const regle = jeux[0]?.[0];
    const enPile = () => !!regle && getComputedStyle(regle).position === "sticky";
    const debut = () => regle.parentElement!.getBoundingClientRect().top;
    let empile = enPile();
    const suit = () => {
      if (!empile) return;
      const n = Math.round((regle.getBoundingClientRect().top - debut()) / regle.offsetHeight);
      const vue = Math.min(boutons.length - 1, Math.max(0, n));
      if (vue !== ici) montre(vue);
    };
    const descend = (n: number) => {
      const cale = parseFloat(getComputedStyle(regle).top) || 0;
      window.scrollTo({ top: window.scrollY + debut() - cale + n * regle.offsetHeight, behavior: calme ? "instant" : "smooth" });
    };

    let minuteur = 0;
    let visible = false;
    let touche = calme;
    const arrete = () => window.clearInterval(minuteur);
    const relance = () => {
      arrete();
      const marche = visible && !touche && !empile && !document.hidden;
      groupe.classList.toggle("ac-avance", marche);
      if (marche) minuteur = window.setInterval(() => montre((ici + 1) % boutons.length), RYTHME[nom] ?? 6000);
    };
    groupe.style.setProperty("--rythme", `${RYTHME[nom] ?? 6000}ms`);

    boutons.forEach((b, i) => {
      const clic = () => {
        if (empile) return descend(i);
        touche = true;
        relance();
        montre(i);
      };
      b.addEventListener("click", clic);
      menage.push(() => b.removeEventListener("click", clic));
    });

    const cible = racine.querySelector<HTMLElement>(`[data-ac-scene="${nom}"]`) ?? groupe;
    const regard = new IntersectionObserver(
      ([v]) => {
        visible = v.isIntersecting;
        relance();
      },
      { threshold: 0.35 },
    );
    regard.observe(cible);
    const mesure = () => {
      if (enPile() !== empile) {
        empile = !empile;
        relance();
      }
      suit();
    };
    suit();
    window.addEventListener("scroll", suit, { passive: true });
    window.addEventListener("resize", mesure);
    document.addEventListener("visibilitychange", relance);
    menage.push(() => {
      arrete();
      regard.disconnect();
      window.removeEventListener("scroll", suit);
      window.removeEventListener("resize", mesure);
      document.removeEventListener("visibilitychange", relance);
    });
  });

  return () => menage.forEach((f) => f());
}
