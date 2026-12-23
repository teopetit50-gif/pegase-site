/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture groupe demande paiements tresorerie dumas echeances]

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
  /** Film 1 : la facture avant l'étape 2. Rien de fait, puis ses champs lus un par un, puis la première case cochée. */
  async dumas(nav) {
    const p = await ouvre(nav, 3), A = ".platform-onboarding", N = ".sx-onboarding-checklist", E = ".platform-passport";
    // Le ruban se dessine une seule fois, page prête et fenêtre à l'écran. Trop tôt, on photographie son dégradé d'attente, qui ne raccorde pas avec « facture-0 ».
    await p.waitForTimeout(3000); await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center" }), A); await p.waitForTimeout(1500); await isole(p, A);
    await p.addStyleTag({ content: ".platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px}" });
    await p.evaluate((s) => { const g = [...document.querySelectorAll(s + " .group")], w = ({ plein: g[0].querySelector("span[aria-hidden]").cloneNode(true), vide: g[3].querySelector("span[aria-hidden]").cloneNode(true) });
      for (const q of ["p", ".platform-passport p"]) { const e = document.querySelector((q === "p" ? s + " " : "") + q); e.style.height = e.getBoundingClientRect().height + "px"; e.dataset.d = e.textContent; }
      for (const b of document.querySelectorAll(".platform-onboarding button")) if (b.textContent.trim() === "Confirmer le contrôle") b.style.width = b.getBoundingClientRect().width + "px";
      window.__etat = (n, etape, extrait) => { g.forEach((e, k) => { const c = e.querySelector("span[aria-hidden]"), m = k < n ? w.plein : w.vide; c.className = m.className; c.innerHTML = m.innerHTML; });
        document.querySelectorAll(s + " .text-muted-foreground span.font-medium")[0].textContent = String(n); const r = document.querySelectorAll(s + " svg.-rotate-90 circle"), c = r[r.length - 1]; c.style.strokeDashoffset = String(100 * (1 - n / 6)); c.style.opacity = n ? "1" : "0";
        const a = document.querySelector(s + " p"), b = document.querySelector(".platform-passport p"); a.textContent = etape || a.dataset.d; b.textContent = extrait || b.dataset.d; }; }, N);
    const etat = (...a) => p.evaluate((v) => window.__etat(...v), a), B1 = N + " .onboarding-verification-panel button", B2 = E + " button", V = (k) => `${E} dl > div:nth-child(${k}) dd`;
    // De l'étape 2 à la fin, ce sont les fenêtres « facture-0 » à « facture-4 ».
    const lit = "L'agent lit la facture reçue. Il cherchera ensuite la commande qui lui correspond, puis il comparera les montants.", lu = "Chaque champ est lu directement sur la facture reçue.";
    await etat(0, lit); await cache(p, B1); await cache(p, E); await prend(p, "dumas-0", A);
    await etat(0, lit, lu); await cache(p, E, false); await cache(p, B2); for (let k = 1; k <= 5; k++) await cache(p, V(k)); await prend(p, "dumas-lit", A);
    await etat(1, "L'agent a lu la facture reçue. Il cherche la commande qui lui correspond, puis il comparera les montants.", lu); await prend(p, "dumas-1", A);
    for (let k = 1; k <= 5; k++) await cache(p, V(k), false); for (const k of [1, 2, 4]) await prend(p, "dumas-v" + k, V(k), A);
    boites["dumas-extrait"] = await p.evaluate(([e, c]) => { const a = document.querySelector(e).getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [E, A]);
    for (let k = 1; k <= 6; k++) for (const [n, q] of [["l", ""], ["c", " span[aria-hidden]"]]) boites["dumas-" + n + k] = await p.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [N + " .group" + q, k - 1, A]);
  },
  /** Film 1, version 2 : la carte « Extrait de la facture » seule, à 6 points par pixel, pour s'en approcher jusqu'au bouton. Vide, lue, contrôlée, confirmée. */
  async carte(nav) {
    const p = await ouvre(nav, 6), A = ".platform-onboarding", E = ".platform-passport"; await isole(p, A);
    await p.evaluate(([a, e]) => { document.querySelector(a).style.visibility = "hidden"; document.querySelector(e).style.visibility = "visible"; }, [A, E]);
    const ecrit = (t) => p.evaluate(([e, x]) => { const q = document.querySelector(e + " p"); q.style.height = q.style.height || q.getBoundingClientRect().height + "px"; q.dataset.d = q.dataset.d || q.textContent; q.textContent = x || q.dataset.d; }, [E, t]);
    const lu = "Chaque champ est lu directement sur la facture reçue.", B = E + " button", V = E + " dl > div dd";
    await ecrit(lu); await cache(p, B); await cache(p, V); await prend(p, "carte-vide", E, A); await cache(p, V, false); await prend(p, "carte-lue", E, A);
    await ecrit(""); await cache(p, B, false); await prend(p, "carte-0", E, A);
    await p.evaluate((q) => { const b = document.querySelector(q); b.style.width = b.getBoundingClientRect().width + "px"; b.lastChild.textContent = "Contrôle confirmé"; }, B); await prend(p, "carte-1", E, A);
    for (let k = 1; k <= 5; k++) boites["carte-v" + k] = await p.evaluate(([e, i]) => { const a = document.querySelectorAll(e + " dl > div dd")[i].getBoundingClientRect(), b = document.querySelector(e).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [E, k - 1]);
  },
  /** Film 1 : les paiements à venir de tout le groupe, avec la facture du 12 décembre parmi les autres. */
  async echeances(nav) {
    const p = await ouvre(nav, 3), A = "#ec"; await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")).id = "ec"; }); await isole(p, A);
    await p.evaluate((L) => {
      const m = document.querySelector("#ec"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); };
      T(m.querySelectorAll("th")[1].querySelector("span span"), "Société");
      [...m.querySelectorAll("tbody tr")].forEach((tr, k) => { const [j, f, n, qui, nom] = L[k], td = tr.children, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; T(td[1], n); td[2].querySelector("img").removeAttribute("srcset"); td[2].querySelector("img").src = `/accueil-sx/avatar-${qui}.svg`; td[2].querySelector("span.truncate").textContent = nom; const s = td[3].querySelector(".platform-status"); s.className = "platform-status"; s.textContent = "Prête à payer"; });
      const r = m.querySelector(".platform-payroll-review"); T(r.querySelector(".platform-agent-label"), "Résumé de l'IA"); r.querySelector("p").textContent = "5 factures sont prêtes à payer. Chacune garde sa société, sa date et son valideur.";
      const bt = [...r.querySelectorAll("button")]; T(bt[bt.length - 1], "Valider les paiements"); T([...r.querySelectorAll(".platform-tags .platform-status")][1], "30 prochains jours");
    }, [["09", "Emballages · Cartons Vidal", "Alpes Distribution", "pg", "Paul"], ["12", "Fournitures · Papeteries Dumas", "Maison Laurent SAS", "ab", "Adam"], ["15", "Travaux · Étanchéité Morel", "SCI des Quais", "rl", "Rémi"], ["18", "Livraison · Route Express", "Alpes Distribution", "pg", "Paul"], ["22", "Entretien · Net Service", "Maison Laurent SAS", "mm", "Maya"]]);
    await p.waitForTimeout(500); await prend(p, "echeances", A);
    for (let k = 1; k <= 5; k++) boites["echeances-l" + k] = await p.evaluate((i) => { const a = document.querySelectorAll("#ec tbody tr")[i].getBoundingClientRect(), b = document.querySelector("#ec").getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; return { x: n(a.x - b.x), y: n(a.y - b.y), l: n(a.width), h: n(a.height) }; }, k - 1);
  },
  /** Les autres fenêtres de l'accueil, telles quelles, pour les autres films. */
  async demande(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Demande client")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "demande", "#ec"); },
  async paiements(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "paiements", "#ec"); },
  async tresorerie(nav) { const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])'; await p.evaluate((q) => { for (const e of document.querySelectorAll(q + " *")) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.opacity === "0") e.dataset.muet = "1"; } document.querySelectorAll(q + ' [data-slot="budget-flow-chart-tooltip"]').forEach((e) => { e.dataset.muet = "1"; }); }, s); await isole(p, s); await p.addStyleTag({ content: "[data-muet],[data-muet] *{display:none!important}" }); await prend(p, "tresorerie", s); },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), L = VEUT.length ? VEUT : Object.keys(FAIT), t0 = Date.now(); let rate = 0;
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < L.length; i += 3) { try { await FAIT[L[i]](nav); console.log(L[i], "fait", Date.now() - t0); } catch (e) { rate++; console.log(L[i], "RATÉ", String(e).slice(0, 400)); } } }));
  // La facture change d'état sur place : sans perte, pour que rien d'autre ne bouge d'un niveau.
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if 'facture' in f or 'dumas' in f or 'carte-' in f else dict(quality=93))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); process.exit(rate ? 1 : 0);
})();
