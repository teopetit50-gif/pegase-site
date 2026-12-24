/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture saisie groupe demande paiements tresorerie mois]

   Le site : un second dossier de travail, où rien n'est modifié.
     git worktree add --detach <dossier> origin/main ; cd <dossier> ; npm ci      (attendre la fin avant la suite)
     NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=exemple ./node_modules/.bin/next dev -p 3977
   Pour un autre texte : une fonction de plus dans FAIT, qui le pose dans la vraie page avant la photo. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [, , BASE, SORTIE, ...VEUT] = process.argv;
const SURES = /^(127\.0\.0\.1|localhost)$/;
const boites = {};

const ouvre = async (nav, ech = 3, larg = 1440) => {
  const ctx = await nav.newContext({ viewport: { width: larg, height: 1200 }, deviceScaleFactor: ech, locale: "fr-FR", reducedMotion: "reduce" });
  await ctx.route((u) => !SURES.test(u.hostname), (r) => r.abort());
  const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "load", timeout: 90000 });
  await p.addStyleTag({ content: "nextjs-portal,.sx-navbar-sticky{display:none!important} *{animation:none!important;transition:none!important}" });
  await p.waitForTimeout(700); return p;
};
/** Ne garde que l'élément : tout ce qui l'entoure devient transparent. */
const isole = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); for (let q = e.parentElement; q; q = q.parentElement) Object.assign(q.style, { background: "transparent", boxShadow: "none", border: "none", backdropFilter: "none", overflow: "visible" }); document.documentElement.style.background = "transparent"; const st = document.createElement("style"); st.textContent = `body *{visibility:hidden} ${s},${s} *{visibility:visible}`; document.head.append(st); e.scrollIntoView({ block: "center" }); }, sel);
const prend = async (p, nom, sel, cadre) => {
  const e = await p.$(sel); if (!e) throw new Error(nom + " : " + sel + " introuvable"); await p.waitForTimeout(250);
  await e.screenshot({ path: path.join(SORTIE, nom + ".png"), omitBackground: true });
  boites[nom] = await p.evaluate(([s, c]) => { const a = document.querySelector(s).getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; return { x: n(a.x - b.x), y: n(a.y - b.y), l: n(a.width), h: n(a.height) }; }, [sel, cadre || sel]);
};
const pose = (p, L) => p.evaluate((liste) => { for (const [s, k, t] of liste) { const e = document.querySelectorAll(s)[k]; if (!e) throw new Error(s + " " + k); const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) { n[0].textContent = t; n.slice(1).forEach((x) => x.remove()); } else e.textContent = t; } }, L);
const cache = (p, sel, oui = true) => p.evaluate(([s, o]) => document.querySelectorAll(s).forEach((e) => { for (const x of [e, ...e.querySelectorAll("*")]) x.style.visibility = o ? "hidden" : ""; }), [sel, oui]);
const SCI = (p) => p.evaluate(() => { [...document.querySelectorAll(".sb-sidebar .sb-nav span")].filter((e) => e.textContent === "Jura Services").forEach((e) => { e.textContent = "SCI des Quais"; }); });

const FAIT = {
  /** La fiche du client, et sa colonne « Activité » ligne à ligne. */
  async fiche(nav) {
    const p = await ouvre(nav, 3), A = ".sb-app"; await SCI(p); await isole(p, A); await prend(p, "fiche-site", A);
    await p.evaluate((L) => { const li = [...document.querySelectorAll(".sb-timeline li")]; li.slice(L.length).forEach((e) => e.remove()); L.forEach(([ico, fort, suite, sous], k) => { const e = li[k]; if (ico !== k) e.dataset.ico = ico; e.querySelector("p").innerHTML = `<strong>${fort}</strong> ${suite}`; e.querySelector("small").textContent = sous; });
      const svg = li.map((e) => e.querySelector(".sb-timeline-dot").innerHTML); L.forEach(([ico], k) => { li[k].querySelector(".sb-timeline-dot").innerHTML = svg[ico]; }); },
      [[0, "Devis signé", "par Anne-Marie Roux", "Signature électronique · 9 h 04"], [3, "Commande passée", "chez Papeteries Dumas", "Achats · 9 h 04"], [4, "Stock réservé", "pour 18 articles, selon le devis", "Stock · 9 h 04"], [6, "Livraison planifiée", "le jeudi 26 novembre", "Agenda · 9 h 04"], [5, "Facture préparée", "pour 5 450 € HT", "Ventes · 9 h 04"], [1, "Écriture de vente", "passée", "Comptabilité · 9 h 04"]]);
    await cache(p, ".sb-timeline li, .sb-doc"); await prend(p, "fiche", A); await cache(p, ".sb-timeline li, .sb-doc", false);
    await prend(p, "fiche-devis", ".sb-doc", A); for (let k = 1; k <= 6; k++) await prend(p, "fiche-a" + k, `.sb-timeline li:nth-child(${k})`, A);
  },
  /** La facture d'un fournisseur : un clic, et les étapes suivantes se cochent. */
  async facture(nav) {
    const p = await ouvre(nav, 3), A = ".platform-onboarding"; await isole(p, A);
    await p.addStyleTag({ content: ".platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px}" });
    const N = ".sx-onboarding-checklist"; await prend(p, "facture-0", A);
    const coche = (k) => p.evaluate(([s, i]) => { const g = [...document.querySelectorAll(s + " .group")], v = g[0].querySelector("span[aria-hidden]"), c = g[i].querySelector("span[aria-hidden]"); c.className = v.className; c.innerHTML = v.innerHTML; const n = document.querySelectorAll(s + " .text-muted-foreground span.font-medium")[0]; n.textContent = String(i + 1); const r = document.querySelectorAll(s + " svg.-rotate-90 circle"), c2 = r[r.length - 1]; c2.style.strokeDashoffset = String(100 * (1 - (i + 1) / 6)); }, [N, k]);
    for (let k = 2; k < 6; k++) { await coche(k); if (k === 2) await p.evaluate(() => { for (const b of document.querySelectorAll(".platform-onboarding button")) if (b.textContent.trim() === "Confirmer le contrôle") { const w = b.getBoundingClientRect().width; b.style.width = w + "px"; b.lastChild.textContent = "Contrôle confirmé"; } }); await prend(p, "facture-" + (k - 1), A); }
    await prend(p, "facture-bouton", ".platform-passport button", A); await prend(p, "facture-case", `${N} .group:nth-child(1) span[aria-hidden]`, A);
    for (let k = 3; k <= 6; k++) boites["facture-c" + k] = await p.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s + " .group")[i].querySelector("span[aria-hidden]").getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [N, k - 1, A]);
  },
  /** La même facture, pour le film « Gardez votre logiciel » : l'attente, la lecture, la comparaison, l'accord demandé, puis les étapes qui se cochent.
      Tant que l'accord n'est pas demandé, la troisième étape est fermée comme les autres. La ligne « Confiance » porte le montant. */
  /** Le bandeau de l'accord, en très gros plan : 8 points par pixel, avant et après le clic. */
  async gros(nav) { await this.saisie(nav, true); },
  async saisie(nav, gros) {
    const p = await ouvre(nav, gros ? 8 : 3), A = ".platform-onboarding", E = "\u00a0"; await isole(p, A);
    await p.addStyleTag({ content: ".platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px} [data-parti]{display:none!important}" });
    await p.evaluate((e) => {
      const N = document.querySelector(".sx-onboarding-checklist"), G = [...N.querySelectorAll(".group")], O = document.querySelector(".platform-passport"), c = (g) => g.querySelector("span[aria-hidden]"), B = (x) => [...document.querySelectorAll(".platform-onboarding button")].filter((b) => b.textContent.trim() === x);
      const cadre = document.querySelector(".platform-onboarding"), haut = O.getBoundingClientRect().top - cadre.getBoundingClientRect().top; for (const e of [cadre, cadre.querySelector(".platform-app")]) Object.assign(e.style, { height: e.getBoundingClientRect().height + "px" });
      const fixe = document.createElement("style"); fixe.textContent = `.platform-passport{top:${haut}px!important;bottom:auto!important;transform:none!important}`; document.head.append(fixe); if (Math.abs(O.getBoundingClientRect().top - cadre.getBoundingClientRect().top - haut) > 0.6) O.style.setProperty("top", 2 * haut - (O.getBoundingClientRect().top - cadre.getBoundingClientRect().top) + "px", "important");
      const fermee = G[4].cloneNode(true); fermee.querySelector("h4").textContent = "Contrôler le fournisseur"; G[2].before(fermee); const vide = [c(G[3]).className, c(G[3]).innerHTML], plein = [c(G[0]).className, c(G[0]).innerHTML];
      const dl = O.querySelectorAll("dl>div"), der = dl[dl.length - 1]; der.querySelector("dt").textContent = "Montant TTC"; der.querySelector("dd").textContent = `1${e}284,00${e}€`;
      const titre = [...N.querySelector("h3").childNodes].find((n) => n.nodeType === 3), sous = O.querySelector("p"), dit = sous.textContent, bouton = O.querySelector("button"), larg = bouton.getBoundingClientRect().width;
      const r = N.querySelectorAll("svg.-rotate-90 circle"), arc = r[r.length - 1], bord = G[3].className;
      window.__etat = (n, { ouverte, extrait, lu, fini, nom }) => {
        titre.textContent = nom; [G[0], G[1], G[2], G[3], G[4], G[5]].forEach((g, k) => { const [cl, h] = k < n ? plein : vide; c(g).className = cl; c(g).innerHTML = h; });
        N.querySelectorAll(".text-muted-foreground span.font-medium")[0].textContent = String(n); arc.style.strokeDashoffset = String(100 * (1 - n / 6)); arc.style.opacity = n ? "" : "0";
        fermee.toggleAttribute("data-parti", !!ouverte); G[2].toggleAttribute("data-parti", !ouverte); G[3].className = ouverte ? bord : fermee.className; O.toggleAttribute("data-parti", !extrait); bouton.toggleAttribute("data-parti", !ouverte); sous.textContent = lu ? "Lu dans la pièce jointe du courriel de Papeteries Dumas." : dit;
        if (fini) for (const b of B("Confirmer le contrôle")) { b.style.width = b.getBoundingClientRect().width + "px"; b.lastChild.textContent = "Contrôle confirmé"; }
      };
    }, E);
    const D = "Facture Papeteries Dumas", L = [[0, { nom: "En attente d'une facture" }], [1, { nom: D, extrait: 1, lu: 1 }], [2, { nom: D, extrait: 1 }], [2, { nom: D, extrait: 1, ouverte: 1 }], ...[3, 4, 5, 6].map((n) => [n, { nom: D, extrait: 1, ouverte: 1, fini: 1 }])];
    for (const [k, [n, o]] of L.entries()) {
      await p.evaluate(([a, b]) => window.__etat(a, b), [n, o]);
      if (gros) { if (k === 3 || k === 4) await prend(p, "saisie-gros-" + (k - 3), ".onboarding-verification-panel", A); continue; }
      await prend(p, "saisie-" + k, A);
      if (k === 1 || k === 3) Object.assign(boites, await p.evaluate(([c, q]) => { const f = document.querySelector(c).getBoundingClientRect(), R = {}, m = (n, e) => { const a = e.getBoundingClientRect(); R[`saisie-${n}`] = { x: a.x - f.x, y: a.y - f.y, l: a.width, h: a.height }; }, N = document.querySelector(".sx-onboarding-checklist"), G = [...N.querySelectorAll(".group")].filter((g) => !g.hasAttribute("data-parti"));
        if (q === 1) { document.querySelectorAll(".platform-passport dd").forEach((e, j) => m("v" + (j + 1), e)); m("extrait", document.querySelector(".platform-passport")); m("titre", N.querySelector("h3")); m("compte", N.querySelector(".text-muted-foreground")); m("arc", N.querySelector("svg.-rotate-90")); G.forEach((g, j) => { m("r" + (j + 1), g); m("c" + (j + 1), g.querySelector("span[aria-hidden]")); }); }
        else { G.forEach((g, j) => m("o" + (j + 1), g)); m("bloc", G[2].querySelector(".onboarding-verification-panel")); m("bouton", G[2].querySelector("button")); m("extrait2", document.querySelector(".platform-passport")); } return R; }, [A, k]));
    }
  },
  /** Le bouton de la facture en très gros plan, avant et après le clic : pour plonger dessus sans perdre en netteté. Même cadrage que `facture-0`, au point près. */
  async pres(nav) {
    const p = await ouvre(nav, +(process.env.ECH || 6)), A = ".platform-onboarding", R = { x: 400, y: 252, l: 440, h: 258 }; await isole(p, A);
    await p.addStyleTag({ content: ".platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px}" });
    await p.waitForTimeout(2500); const e = await p.$(A), b = await e.boundingBox();
    const prise = async (nom) => { const f = path.join(SORTIE, nom + ".png"); await e.screenshot({ path: f, omitBackground: true }); execFileSync("python3", ["-c", "import sys\nfrom PIL import Image\nf,x,y,l,h,L,H=sys.argv[1],*map(float,sys.argv[2:])\ni=Image.open(f); a,b=i.width/L,i.height/H; i.crop((round(x*a),round(y*b),round((x+l)*a),round((y+h)*b))).save(f)", f, ...[R.x, R.y, R.l, R.h, b.width, b.height].map(String)]); boites[nom] = { ...R }; };
    await prise("facture-pres-0");
    await p.evaluate(() => { for (const b of document.querySelectorAll(".platform-onboarding button")) if (b.textContent.trim() === "Confirmer le contrôle") { const w = b.getBoundingClientRect().width; b.style.width = w + "px"; b.lastChild.textContent = "Contrôle confirmé"; } });
    await prise("facture-pres-1");
  },
  /** La fenêtre du groupe : une société, une autre, puis toutes. */
  async groupe(nav) {
    const p = await ouvre(nav, 3), A = ".sb-app"; await SCI(p); await isole(p, A);
    await p.evaluate(() => { const app = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")), m = document.querySelector(".sb-app-main"); m.innerHTML = ""; [...app.children].forEach((c) => m.appendChild(c)); Object.assign(document.querySelector(".sb-visual").style, { width: "1090px", maxWidth: "none", margin: "0 auto" }); Object.assign(document.querySelector(".sb-app").style, { height: "706px", minHeight: "0", maxWidth: "none", width: "1080px" }); m.dataset.pane = "1"; });
    await p.waitForTimeout(400);
    const Q = { A: ["am", "Alice"], B: ["ab", "Adam"], P: ["pg", "Paul"], R: ["rl", "Rémi"], M: ["mm", "Maya"] };
    const L = { laurent: [1, "Maison Laurent SAS", "Nature", [["07", "Loyer · SCI des Quais", "Charge fixe", 1, "A"], ["07", "Fournitures · Papeteries Dumas", "Achats", 1, "B"], ["10", "Mobilier · Atelier Bertin", "Achats", 0, "B"], ["15", "Téléphonie · Contrat annuel", "Charge fixe", 1, "A"], ["18", "Livraison · Route Express", "Transport", 1, "P"], ["22", "Entretien · Net Service", "Charge fixe", 1, "M"], ["28", "Assurance · Axelia", "Charge fixe", 1, "R"]], "Maison Laurent SAS : 6 factures sont prêtes à payer, 1 attend votre accord."],
      alpes: [2, "Alpes Distribution", "Nature", [["09", "Emballages · Cartons Vidal", "Achats", 1, "P"], ["11", "Énergie · Contrat annuel", "Charge fixe", 1, "A"], ["15", "Véhicules · Loca Pro", "Location", 0, "P"], ["18", "Livraison · Route Express", "Transport", 1, "P"], ["21", "Fournitures · Papeteries Dumas", "Achats", 1, "B"], ["22", "Entretien · Net Service", "Charge fixe", 1, "M"], ["28", "Assurance · Axelia", "Charge fixe", 1, "R"]], "Alpes Distribution : 6 factures sont prêtes à payer, 1 attend votre accord."],
      tous: [0, "Toutes les sociétés", "Société", [["07", "Loyer · SCI des Quais", "Maison Laurent SAS", 1, "A"], ["07", "Fournitures · Papeteries Dumas", "Maison Laurent SAS", 1, "B"], ["09", "Emballages · Cartons Vidal", "Alpes Distribution", 1, "P"], ["10", "Mobilier · Atelier Bertin", "Maison Laurent SAS", 0, "B"], ["11", "Travaux · Étanchéité Morel", "SCI des Quais", 0, "R"], ["11", "Énergie · Contrat annuel", "Alpes Distribution", 1, "A"], ["15", "Véhicules · Loca Pro", "Alpes Distribution", 0, "P"]], "Vos 3 sociétés dans un seul écran. Chaque facture garde sa société et son valideur."] };
    await p.evaluate(() => { const b = document.querySelector(".sb-app-main tbody"), r = b.children[0]; for (let k = 0; k < 2; k++) b.append(r.cloneNode(true)); for (let q = b; !q.classList.contains("sb-app-main"); q = q.parentElement) Object.assign(q.style, { flex: "none", height: "auto", maxHeight: "none" }); });
    for (const [nom, d] of Object.entries(L)) {
      await p.evaluate(([rang, soc, col, lignes, texte, gens]) => {
        const m = document.querySelector(".sb-app-main"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); };
        document.querySelectorAll(".sb-sidebar .sb-nav li").forEach((e) => { e.classList.toggle("is-active", e.textContent.startsWith("Banque") || (rang > 0 && e.textContent === soc)); });
        T(m.querySelectorAll(".platform-payroll-filter")[0], soc); const th = m.querySelectorAll("th")[1].querySelector("span span"); T(th, col);
        [...m.querySelectorAll("tbody tr")].forEach((tr, k) => { const [j, f, n, ok, qui] = lignes[k], td = tr.children, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; T(td[1], n); td[2].querySelector("img").removeAttribute("srcset"); td[2].querySelector("img").src = `/accueil-sx/avatar-${gens[qui][0]}.svg`; td[2].querySelector("span.truncate").textContent = gens[qui][1]; const s = td[3].querySelector(".platform-status"); s.className = "platform-status" + (ok ? "" : " is-muted"); s.textContent = ok ? "Prête à payer" : "À valider"; });
        const r = m.querySelector(".platform-payroll-review"), lab = r.querySelector(".platform-agent-label"); T(lab, "Résumé de l'IA"); const q = r.querySelector("p"); q.textContent = texte;
        const bt = [...r.querySelectorAll("button")]; T(bt[bt.length - 1], "Valider les paiements"); const tag = [...r.querySelectorAll(".platform-tags .platform-status")][1]; T(tag, "30 prochains jours");
      }, [...d, Q]);
      await prend(p, "groupe-" + nom, A);
      if (nom === "laurent") for (const [n, k] of [["alpes", 1], ["sci", 2]]) boites["groupe-n-" + n] = await p.evaluate((i) => { const a = document.querySelectorAll(".sb-sidebar .sb-nav")[2].children[i].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, k);
      boites["groupe-n-holding"] = await p.evaluate(() => { const a = document.querySelector(".sb-workspace").getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; });
    }
  },
  /** Les autres fenêtres de l'accueil, telles quelles, pour les autres films. */
  async demande(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Demande client")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "demande", "#ec"); },
  async paiements(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "paiements", "#ec"); },
  /** La même trésorerie, pour le film « Tout au même endroit » : ce que les trois sociétés paient en décembre. L'info-bulle de survol est retirée, les tracés restent ceux de la page (32 000, 8 400, 16 000, 7 800 et 4 200 € : 68 400 €). */
  async mois(nav) {
    const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])', D = (n) => `${s} [data-slot="budget-flow-chart-${n}"]`, E = "\u00a0";
    await p.evaluate(([c, t, m]) => { document.querySelector(t).remove(); document.querySelectorAll(m).forEach((e) => e.remove()); }, [s, D("tooltip"), D("plot") + ">span.invisible"]);
    await pose(p, [[D("heading") + " p", 0, "Trésorerie de décembre"], [D("heading") + " p span", 0, ""], [D("heading") + " p", 1, "Ce que vos trois sociétés paient ce mois-ci"],
      [D("stat") + " p", 0, "À payer ce mois-ci"], [D("stat") + " span", 0, `68${E}400${E}€`], [D("stat") + " p", 1, "Réserve conservée"], [D("stat") + " span", 1, `532${E}400${E}€`],
      ...["Maison Laurent SAS", "Alpes Distribution", "SCI des Quais", "Emprunts", "Énergie et travaux", "Salaires et achats"].map((t, k) => [D("legend-item") + ">span:last-child", k, t]),
      ...["32", "24,4", "12", "7,8", "12,6", "48"].map((v, k) => [D("badge") + " span", k, `${Math.round(parseFloat(v.replace(",", ".")) * 1000).toString().replace(/(\d)(\d{3})$/, `$1${E}$2`)}${E}€`]),
      ...[`7${E}800`, `8${E}400`, `4${E}200`, `32${E}000`, `16${E}000`].map((v, k) => [D("from-label") + " span", k, `${v}${E}€`])]);
    await p.evaluate((b) => document.querySelectorAll(b).forEach((e) => { Object.assign(e.style, { left: "4px", width: "52px", padding: "2px 0", display: "flex", justifyContent: "center" }); }), D("badge"));
    await isole(p, s); await prend(p, "mois", s);
  },
  /** Film 2 en hauteur : la vraie version téléphone des deux mêmes fenêtres. La page est ouverte dans 550 points de large (site du 21/12/2026, 829b22d : depuis le 24/12, le téléphone montre l'écran d'ordinateur réduit).
      node ecrans.cjs http://localhost:3977 ../kit/public/ecrans/garder-v garderV garderVGros groupeV */
  async garderVGros(nav) { await this.garderV(nav, true); },
  async garderV(nav, gros) {
    const p = await ouvre(nav, gros ? 9 : 5, 550), A = ".platform-onboarding"; await isole(p, A);
    await p.addStyleTag({ content: `.platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px} [data-parti]{display:none!important}
      .sx-onboarding-checklist .mb-4{flex-direction:row!important;align-items:center!important;margin-bottom:10px!important} .sx-onboarding-checklist .mb-4>div{margin-top:0!important}
      .platform-onboarding .platform-passport{position:relative!important;inset:auto!important;transform:none!important;width:auto!important;margin:0!important;box-shadow:none!important;border:0!important;padding:0!important;display:flex!important} .platform-onboarding .platform-passport[data-parti]{display:none!important}
      .platform-passport .platform-passport-content,.platform-passport .platform-passport-details{width:100%!important;max-width:none!important} .onboarding-verification-panel p{max-width:252px!important}
      .platform-passport .platform-passport-details{padding-left:22px!important;padding-right:22px!important;box-sizing:border-box!important} .platform-passport .platform-agent-label{padding-left:0!important;margin-left:-2px!important}` });
    await p.evaluate((e) => {
      const N = document.querySelector(".sx-onboarding-checklist"), G = [...N.querySelectorAll(".group")], O = document.querySelector(".platform-passport"), c = (g) => g.querySelector("span[aria-hidden]"), liste = G[0].parentElement;
      liste.before(O); O.querySelector("button").remove(); const dl = O.querySelectorAll("dl>div"), der = dl[dl.length - 1]; der.querySelector("dt").textContent = "Montant TTC"; der.querySelector("dd").textContent = `1${e}284,00${e}€`;
      const fermee = G[4].cloneNode(true); fermee.querySelector("h4").textContent = "Contrôler le fournisseur"; G[2].before(fermee); const vide = [c(G[3]).className, c(G[3]).innerHTML], plein = [c(G[0]).className, c(G[0]).innerHTML];
      const titre = [...N.querySelector("h3").childNodes].find((n) => n.nodeType === 3), sous = O.querySelector("p"), dit = sous.textContent, r = N.querySelectorAll("svg.-rotate-90 circle"), arc = r[r.length - 1], bord = G[3].className;
      window.__etat = (n, { ouverte, extrait, lu, fini, nom }) => {
        titre.textContent = nom; G.forEach((g, k) => { const [cl, h] = k < n ? plein : vide; c(g).className = cl; c(g).innerHTML = h; });
        N.querySelectorAll(".text-muted-foreground span.font-medium")[0].textContent = String(n); arc.style.strokeDashoffset = String(100 * (1 - n / 6)); arc.style.opacity = n ? "" : "0";
        fermee.toggleAttribute("data-parti", !!ouverte); G[2].toggleAttribute("data-parti", !ouverte); G[3].className = ouverte ? bord : fermee.className; O.toggleAttribute("data-parti", !extrait); liste.toggleAttribute("data-parti", !!extrait); sous.textContent = lu ? "Lu dans la pièce jointe du courriel." : dit;
        if (fini) for (const b of [...document.querySelectorAll(".platform-onboarding button")].filter((x) => x.textContent.trim() === "Confirmer le contrôle")) { b.style.width = b.getBoundingClientRect().width + "px"; b.lastChild.textContent = "Contrôle confirmé"; }
      };
    }, "\u00a0");
    const D = "Facture Papeteries Dumas", etat = (n, o) => p.evaluate(([a, b]) => window.__etat(a, b), [n, o]), place = async (n, q, k = 0) => { boites[n] = await p.evaluate(([c, s, i]) => { const f = document.querySelector(c).getBoundingClientRect(), a = [...document.querySelectorAll(s)].filter((x) => x.getBoundingClientRect().width)[i].getBoundingClientRect(); return { x: a.x - f.x, y: a.y - f.y, l: a.width, h: a.height }; }, [A, q, k]); };
    if (process.env.VOIR) { for (const [k, [n, o]] of [[0, { nom: "En attente d'une facture" }], [1, { nom: D, extrait: 1, lu: 1 }], [2, { nom: D, extrait: 1 }], [2, { nom: D, ouverte: 1 }]].entries()) { await etat(n, o); await prend(p, "voir-" + k, A); } return; }
    if (gros) { await etat(2, { nom: D, ouverte: 1 }); await prend(p, "gros-0", ".onboarding-verification-panel", A); await etat(3, { nom: D, ouverte: 1, fini: 1 }); await prend(p, "gros-1", ".onboarding-verification-panel", A); return; }
    await etat(0, { nom: "En attente d'une facture" }); await prend(p, "attente", A); for (let k = 0; k < 6; k++) await place("r" + (k + 1), ".sx-onboarding-checklist .group", k); await place("compte", ".sx-onboarding-checklist .mb-4>div");
    await etat(1, { nom: D, extrait: 1, lu: 1 }); await prend(p, "lu", A); await place("extrait", ".platform-passport"); for (let k = 0; k < 5; k++) { await place("v" + (k + 1), ".platform-passport dd", k); await place("n" + (k + 1), ".platform-passport dl>div", k); } await place("sous", ".platform-passport p");
    await etat(2, { nom: D, extrait: 1 }); await prend(p, "pareil", A);
    await etat(2, { nom: D }); await prend(p, "etapes-2", A); await etat(2, { nom: D, ouverte: 1 }); await prend(p, "etapes-2o", A); for (let k = 0; k < 6; k++) await place("o" + (k + 1), ".sx-onboarding-checklist .group", k); await place("bloc", ".onboarding-verification-panel"); await place("bouton", ".onboarding-verification-panel button");
    for (let n = 3; n < 7; n++) { await etat(n, { nom: D, ouverte: 1, fini: 1 }); await prend(p, "etapes-" + n, A); }
  },
  /** Omega à la place du logiciel : les paiements de toutes les sociétés, avec les modules dans la barre d'onglets de la version téléphone. */
  async groupeV(nav) {
    const p = await ouvre(nav, 5, 550), A = ".sb-app"; await isole(p, A);
    await p.addStyleTag({ content: ".sb-app{height:478.4px!important;min-height:0!important;overflow:hidden} .sb-app{grid-template-rows:36px 1fr!important} .sb-app .sb-topbar{height:36px!important;min-height:0!important} .sb-app .platform-status{background:transparent!important;border:0!important;padding:0!important;color:#17181a!important;font-size:14px!important;font-weight:600!important} .sb-app .platform-status.is-muted{color:#8a8a8a!important;font-weight:400!important} .sb-app .platform-status i,.sb-app .platform-status::before,.sb-app .platform-payroll-tools,.sb-app .platform-tool-divider,.sb-app .platform-header-pill,.sb-app th:nth-child(2),.sb-app th:nth-child(3),.sb-app td:nth-child(2),.sb-app td:nth-child(3),.sb-app col:nth-child(2),.sb-app col:nth-child(3){display:none!important}" });
    await p.evaluate(() => {
      const app = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")), m = document.querySelector(".sb-app-main"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); };
      const barre = document.querySelector(".sb-record-tabs"); m.innerHTML = ""; m.append(barre, app.querySelector(".platform-panel-header"), app.querySelector(".platform-data-table")); m.dataset.pane = "1";
      const L = ["Ventes", "Achats", "Stock", "Banque", "Comptabilité", "Documents"], K = [...barre.children]; const actif = K[0].className, repos = K[1].className; K.forEach((e, k) => { if (!L[k]) return e.remove(); T(e.querySelector("span") || e, L[k]); e.className = k === 3 ? actif : repos; });
      const b = m.querySelector("tbody"), r = b.children[0]; while (b.children.length < 7) b.append(r.cloneNode(true)); const F = [["07", "Loyer · SCI des Quais", 1], ["07", "Fournitures · Papeteries Dumas", 1], ["09", "Emballages · Cartons Vidal", 1], ["10", "Mobilier · Atelier Bertin", 0], ["11", "Travaux · Étanchéité Morel", 0], ["11", "Énergie · Contrat annuel", 1], ["15", "Véhicules · Loca Pro", 0]];
      [...b.children].forEach((tr, k) => { const [j, f, ok] = F[k], td = tr.children, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; const s = td[3].querySelector(".platform-status"); s.className = "platform-status" + (ok ? "" : " is-muted"); s.textContent = ok ? "Prête à payer" : "À valider"; });
      for (let q = b; q !== m; q = q.parentElement) Object.assign(q.style, { flex: "none", height: "auto", maxHeight: "none" }); const c = m.querySelectorAll("col"); c[0].style.width = "68%"; c[3].style.width = "32%"; m.querySelector("table").style.tableLayout = "fixed";
    });
    await p.waitForTimeout(400); await prend(p, "groupe", A);
    for (let k = 0; k < 6; k++) boites["onglet" + (k + 1)] = await p.evaluate(([i, a]) => { const f = document.querySelector(a).getBoundingClientRect(), e = document.querySelector(".sb-record-tabs").children[i].getBoundingClientRect(); return { x: e.x - f.x, y: e.y - f.y, l: e.width, h: e.height }; }, [k, A]);
  },
  async tresorerie(nav) { const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])'; await p.evaluate((q) => { for (const e of document.querySelectorAll(q + " *")) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.opacity === "0") e.dataset.muet = "1"; } document.querySelectorAll(q + ' [data-slot="budget-flow-chart-tooltip"]').forEach((e) => { e.dataset.muet = "1"; }); }, s); await isole(p, s); await p.addStyleTag({ content: "[data-muet],[data-muet] *{display:none!important}" }); await prend(p, "tresorerie", s); },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), L = VEUT.length ? VEUT : Object.keys(FAIT), t0 = Date.now(); let rate = 0;
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < L.length; i += 3) { try { await FAIT[L[i]](nav); console.log(L[i], "fait", Date.now() - t0); } catch (e) { rate++; console.log(L[i], "RATÉ", String(e).slice(0, 400)); } } }));
  // La facture change d'état sur place : sans perte, pour que rien d'autre ne bouge d'un niveau.
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if 'facture' in f or ('saisie' in f and 'gros' not in f) else dict(quality=94))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); process.exit(rate ? 1 : 0);
})();
