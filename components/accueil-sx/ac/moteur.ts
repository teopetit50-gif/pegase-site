/* ══════════════════════════════════════════════════════════════════════
   L'accueil en marche (27/12/2026).

   [data-ac-scene]          reçoit `vu` quand il entre à l'écran : la feuille
                            ac.css joue alors son entrée, une fois.
   [data-ac-onglets="x"]    des boutons ; le n-ième montre le n-ième
   [data-ac-vues="x"]       enfant [data-ac-vue] de chaque groupe du même nom.

   Un groupe d'onglets avance seul tant qu'on le regarde et qu'on n'y a pas
   touché. Il s'arrête au premier clic, et ne bouge jamais si le visiteur a
   demandé moins d'animations. Sans JavaScript, tout est déjà affiché.
   ══════════════════════════════════════════════════════════════════════ */

const RYTHME: Record<string, number> = { agents: 6500, metiers: 5000, studio: 8000, equipe: 4600 };

export function monte(racine: HTMLElement): () => void {
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menage: (() => void)[] = [];
  racine.classList.add("ac-vif");
  menage.push(() => racine.classList.remove("ac-vif"));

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

    let minuteur = 0;
    let visible = false;
    let touche = calme;
    const arrete = () => window.clearInterval(minuteur);
    const relance = () => {
      arrete();
      const marche = visible && !touche && !document.hidden;
      groupe.classList.toggle("ac-avance", marche);
      if (marche) minuteur = window.setInterval(() => montre((ici + 1) % boutons.length), RYTHME[nom] ?? 6000);
    };
    groupe.style.setProperty("--rythme", `${RYTHME[nom] ?? 6000}ms`);

    boutons.forEach((b, i) => {
      const clic = () => {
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
    document.addEventListener("visibilitychange", relance);
    menage.push(() => {
      arrete();
      regard.disconnect();
      document.removeEventListener("visibilitychange", relance);
    });
  });

  return () => menage.forEach((f) => f());
}
