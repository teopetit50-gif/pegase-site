/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture groupe demande paiements tresorerie montants chemins livraison question accord reponse compte]

   Le site : un second dossier de travail, où rien n'est modifié.
     git worktree add --detach <dossier> origin/main ; cd <dossier> ; npm ci      (attendre la fin avant la suite)
     NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=exemple ./node_modules/.bin/next dev -p 3977
   Pour un autre texte : une fonction de plus dans FAIT, qui le pose dans la vraie page avant la photo. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [, , BASE, SORTIE, ...VEUT] = process.argv;
const SURES = /^(127\.0\.0\.1|localhost)$/;
const boites = {};
/** Ce qu'un film a besoin de savoir en plus des places (lettres, mots) : un fichier par film. */
const details = {}, detail = (film, v) => { details[film] = { ...details[film], ...v }; };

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
  async groupe(nav, ech = 3, film = false) {
    const p = await ouvre(nav, ech), A = ".sb-app"; await SCI(p); await isole(p, A);
    await p.evaluate(() => { const app = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")), m = document.querySelector(".sb-app-main"); m.innerHTML = ""; [...app.children].forEach((c) => m.appendChild(c)); Object.assign(document.querySelector(".sb-visual").style, { width: "1090px", maxWidth: "none", margin: "0 auto" }); Object.assign(document.querySelector(".sb-app").style, { height: "706px", minHeight: "0", maxWidth: "none", width: "1080px" }); m.dataset.pane = "1"; });
    await p.waitForTimeout(400);
    const Q = { A: ["am", "Alice"], B: ["ab", "Adam"], P: ["pg", "Paul"], R: ["rl", "Rémi"], M: ["mm", "Maya"] };
    const L = { laurent: [1, "Maison Laurent SAS", "Nature", [["07", "Loyer · SCI des Quais", "Charge fixe", 1, "A"], ["07", "Fournitures · Papeteries Dumas", "Achats", 1, "B"], ["10", "Mobilier · Atelier Bertin", "Achats", 0, "B"], ["15", "Téléphonie · Contrat annuel", "Charge fixe", 1, "A"], ["18", "Livraison · Route Express", "Transport", 1, "P"], ["22", "Entretien · Net Service", "Charge fixe", 1, "M"], ["28", "Assurance · Axelia", "Charge fixe", 1, "R"]], "Maison Laurent SAS : 6 factures sont prêtes à payer, 1 attend votre accord."],
      alpes: [2, "Alpes Distribution", "Nature", [["09", "Emballages · Cartons Vidal", "Achats", 1, "P"], ["11", "Énergie · Contrat annuel", "Charge fixe", 1, "A"], ["15", "Véhicules · Loca Pro", "Location", 0, "P"], ["18", "Livraison · Route Express", "Transport", 1, "P"], ["21", "Fournitures · Papeteries Dumas", "Achats", 1, "B"], ["22", "Entretien · Net Service", "Charge fixe", 1, "M"], ["28", "Assurance · Axelia", "Charge fixe", 1, "R"]], "Alpes Distribution : 6 factures sont prêtes à payer, 1 attend votre accord."],
      tous: [0, "Toutes les sociétés", "Société", [["07", "Loyer · SCI des Quais", "Maison Laurent SAS", 1, "A"], ["07", "Fournitures · Papeteries Dumas", "Maison Laurent SAS", 1, "B"], ["09", "Emballages · Cartons Vidal", "Alpes Distribution", 1, "P"], ["10", "Mobilier · Atelier Bertin", "Maison Laurent SAS", 0, "B"], ["11", "Travaux · Étanchéité Morel", "SCI des Quais", 0, "R"], ["11", "Énergie · Contrat annuel", "Alpes Distribution", 1, "A"], ["15", "Véhicules · Loca Pro", "Alpes Distribution", 0, "P"]], "Vos 3 sociétés dans un seul écran. Chaque facture garde sa société et son valideur."] };
    await p.evaluate(() => { const b = document.querySelector(".sb-app-main tbody"), r = b.children[0]; for (let k = 0; k < 2; k++) b.append(r.cloneNode(true)); for (let q = b; !q.classList.contains("sb-app-main"); q = q.parentElement) Object.assign(q.style, { flex: "none", height: "auto", maxHeight: "none" }); });
    for (const [nom, d] of Object.entries(L).filter(([n]) => !film || n === "tous")) {
      await p.evaluate(([rang, soc, col, lignes, texte, gens]) => {
        const m = document.querySelector(".sb-app-main"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); };
        document.querySelectorAll(".sb-sidebar .sb-nav li").forEach((e) => { e.classList.toggle("is-active", e.textContent.startsWith("Banque") || (rang > 0 && e.textContent === soc)); });
        T(m.querySelectorAll(".platform-payroll-filter")[0], soc); const th = m.querySelectorAll("th")[1].querySelector("span span"); T(th, col);
        [...m.querySelectorAll("tbody tr")].forEach((tr, k) => { const [j, f, n, ok, qui] = lignes[k], td = tr.children, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; T(td[1], n); td[2].querySelector("img").removeAttribute("srcset"); td[2].querySelector("img").src = `/accueil-sx/avatar-${gens[qui][0]}.svg`; td[2].querySelector("span.truncate").textContent = gens[qui][1]; const s = td[3].querySelector(".platform-status"); s.className = "platform-status" + (ok ? "" : " is-muted"); s.textContent = ok ? "Prête à payer" : "À valider"; });
        const r = m.querySelector(".platform-payroll-review"), lab = r.querySelector(".platform-agent-label"); T(lab, "Résumé de l'IA"); const q = r.querySelector("p"); q.textContent = texte;
        const bt = [...r.querySelectorAll("button")]; T(bt[bt.length - 1], "Valider les paiements"); const tag = [...r.querySelectorAll(".platform-tags .platform-status")][1]; T(tag, "30 prochains jours");
      }, [...d, Q]);
      if (film) { /* « Demandez. » : le tableau vide, plein, puis pâle ; on passe de l'un à l'autre par un cadre qui s'ouvre, jamais par un morceau collé */
        const R = ".sb-app-main tbody tr"; for (let k = 1; k <= 7; k++) boites["accord-l" + k] = await p.evaluate(([s, i]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [R, k - 1]);
        await prend(p, "accord-plein", A); await cache(p, R); await prend(p, "accord-vide", A); await cache(p, R, false); await p.evaluate((s) => document.querySelectorAll(s).forEach((e) => { for (const td of e.children) { for (const n of [...td.childNodes]) if (n.nodeType === 3 && n.textContent.trim()) { const w = document.createElement("span"); n.replaceWith(w); w.append(n); } for (const x of td.children) x.style.opacity = .22; } }), R); await prend(p, "accord-pale", A); return;
      }
      await prend(p, "groupe-" + nom, A);
      if (nom === "laurent") for (const [n, k] of [["alpes", 1], ["sci", 2]]) boites["groupe-n-" + n] = await p.evaluate((i) => { const a = document.querySelectorAll(".sb-sidebar .sb-nav")[2].children[i].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, k);
      boites["groupe-n-holding"] = await p.evaluate(() => { const a = document.querySelector(".sb-workspace").getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; });
    }
  },
  /** Les autres fenêtres de l'accueil, telles quelles, pour les autres films. */
  async demande(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Demande client")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "demande", "#ec"); },
  async paiements(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "paiements", "#ec"); },
  /* L'info-bulle du graphique et ses doublures de mesure restent cachées sur le site : `isole` les rendait visibles, l'une sur l'autre. */
  async tresorerie(nav) { const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])'; await p.evaluate((q) => { for (const e of document.querySelectorAll(q + " *")) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.opacity === "0") e.dataset.muet = "1"; } document.querySelectorAll(q + ' [data-slot="budget-flow-chart-tooltip"]').forEach((e) => { e.dataset.muet = "1"; }); }, s); await isole(p, s); await p.addStyleTag({ content: "[data-muet],[data-muet] *{display:none!important}" }); await prend(p, "tresorerie", s); },
  /** Les deux montants de la trésorerie, plus nets : on s'en approche de très près. */
  async montants(nav) { const p = await ouvre(nav, 9), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])', q = s + ' [data-slot="budget-flow-chart-stat"]'; await isole(p, s); for (const k of [1, 2]) await prend(p, "tresorerie-m" + k, `${q}:nth-child(${k})`, s); },
  /** Le graphique de la trésorerie, un chemin en couleur à la fois, les autres pâles : une photo entière par état.
      0 abonnements → loyers, 1 factures → fournisseurs, 2 abonnements → fournisseurs, 3 acomptes → salaires, 4 factures → salaires. */
  async chemins(nav) {
    const p = await ouvre(nav, 5), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])', P = s + ' [data-slot="budget-flow-chart-plot"]';
    /* la bulle du survol, et les textes que la page garde cachés : `isole` rend tout visible, donc on les retire avant */
    await p.evaluate(([q, g]) => { document.querySelectorAll(g).forEach((e) => e.remove()); for (const e of [...document.querySelectorAll(q + " *")]) { const c = getComputedStyle(e); if (e.isConnected && (c.visibility === "hidden" || c.opacity === "0")) e.remove(); } }, [s, P + ' [data-slot="budget-flow-chart-tooltip"]']); await isole(p, s);
    const st = await p.addStyleTag({ content: "i{}" }), de = (k) => `${P} [data-flow="${k}"],${P} [data-flow-from="${k}"],${P} [data-flow-to="${k}"]`;
    for (const [nom, L] of Object.entries({ tous: [0, 1, 2, 3, 4], loyers: [0], acomptes: [3], factures: [4], salaires: [3, 4] })) {
      await st.evaluate((e, x) => { e.textContent = x; }, `${P} [data-flow],${P} [data-flow-from],${P} [data-flow-to]{opacity:.13!important} ${L.map(de).join(",")}{opacity:1!important}`); await prend(p, "chemin-" + nom, s);
    }
  },
  /** Film « Demandez. », troisième version : les paiements des trois sociétés et la fiche, à 4 points par pixel. */
  async accord(nav) { return FAIT.groupe(nav, 4, true); },
  async reponse(nav) { return FAIT.livraison(nav, 4, true); },
  /** La trésorerie avant son calcul : sans chemin ni montant affecté ; puis ce montant, à chaque étape de son compte. */
  async compte(nav) {
    const p = await ouvre(nav, 5), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])', P = s + ' [data-slot="budget-flow-chart-plot"]', Q = s + ' [data-slot="budget-flow-chart-stat"]:nth-child(1)';
    await p.evaluate(([q, g]) => { document.querySelectorAll(g).forEach((e) => e.remove()); for (const e of [...document.querySelectorAll(q + " *")]) { const c = getComputedStyle(e); if (e.isConnected && (c.visibility === "hidden" || c.opacity === "0")) e.remove(); } }, [s, P + ' [data-slot="budget-flow-chart-tooltip"]']); await isole(p, s);
    const st = await p.addStyleTag({ content: `${P} [data-flow],${P} [data-flow-from],${P} [data-flow-to]{opacity:0!important}` }); await p.evaluate((q) => { const e = document.querySelector(q); Object.assign(e.style, { width: "150px" }); e.children[1].style.opacity = 0; }, Q);
    await prend(p, "compte-vide", s); await p.evaluate((q) => { document.querySelector(q).children[1].style.opacity = 1; }, Q);
    const seule = await p.addStyleTag({ content: `${s}{background:transparent!important;box-shadow:none!important} ${s} *{visibility:hidden!important} ${s} [data-slot="budget-flow-chart-stat"]:nth-child(2),${s} [data-slot="budget-flow-chart-stat"]:nth-child(2) *{visibility:visible!important}` }); await prend(p, "compte-reserve", s); await seule.evaluate((e) => e.remove());
    for (let k = 0; k <= 12; k++) { const v = 68.4 * (1 - Math.pow(1 - k / 13, 2.2)); await p.evaluate(([q, x]) => { document.querySelector(q).children[1].textContent = x; }, [Q, v.toFixed(2).replace(".", ",") + " k€"]); await prend(p, "compte-" + k, Q + " > :nth-child(2)", s); }
  },
  /** Film « Demandez. » : la fiche du client répond à une question, mot à mot ; la livraison est la dernière ligne de son activité. */
  async livraison(nav, ech = 3, film = false) {
    const p = await ouvre(nav, ech), A = ".sb-app"; await SCI(p); await isole(p, A);
    const REP = "La livraison de Roux Conseil est planifiée le jeudi 26 novembre. Le matériel est commandé chez Papeteries Dumas et les 18 articles sont réservés.";
    await p.evaluate(([rep, L]) => {
      const noeud = (d, t) => { const w = document.createTreeWalker(document.querySelector(".sb-app"), NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.textContent.includes(d)) { w.currentNode.textContent = t; return w.currentNode.parentElement; } throw new Error(d); };
      noeud("Roux Conseil ·", "Roux Conseil · Maison Laurent SAS"); noeud("Résumé de l'IA", "Réponse de l'IA");
      const r = noeud("a signé son devis", ""); r.innerHTML = rep.split(" ").map((m) => `<span class="mot">${m}</span>`).join(" "); r.id = "reponse";
      const li = [...document.querySelectorAll(".sb-timeline li")], svg = li.map((e) => e.querySelector(".sb-timeline-dot").innerHTML); li.slice(L.length).forEach((e) => e.remove());
      L.forEach(([ico, fort, suite, sous], k) => { const e = li[k]; e.querySelector("p").innerHTML = `<strong>${fort}</strong> ${suite}`; e.querySelector("small").textContent = sous; e.querySelector(".sb-timeline-dot").innerHTML = svg[ico]; });
    }, [REP, [[0, "Devis signé", "par Anne-Marie Roux", "Signature électronique · 28 oct."], [1, "Acompte rapproché", "avec le devis", "Banque · 30 oct."], [3, "Matériel commandé", "chez Papeteries Dumas", "Achats · 2 nov."], [4, "Stock réservé", "pour 18 articles, selon le devis", "Stock · 3 nov."], [6, "Livraison planifiée", "le jeudi 26 novembre", "Agenda · 3 nov."]]]);
    if (film) { /* troisième version : on est lundi 16 novembre ; la fiche sans sa réponse, puis complète */
      await p.evaluate(() => { const w = document.createTreeWalker(document.querySelector(".sb-app"), NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.textContent = w.currentNode.textContent.replace("Dans 13 jours", "Dans 11 jours").replace("Dans 81 jours", "Dans 79 jours"); });
      const M = "#reponse .mot, .sb-timeline li"; await prend(p, "reponse-plein", A); await cache(p, M); await prend(p, "reponse-vide", A); await cache(p, M, false);
      const mots = await p.evaluate(() => { const b = document.querySelector(".sb-app").getBoundingClientRect(), v = (e) => { const a = e.getBoundingClientRect(); return [a.x - b.x, a.y - b.y, a.width, a.height].map((n) => Math.round(n * 100) / 100); }; return { mots: [...document.querySelectorAll("#reponse .mot")].map(v), lignes: [...document.querySelectorAll(".sb-timeline li")].map(v) }; });
      detail("demandez", { reponse: mots }); return;
    }
    await cache(p, "#reponse, .sb-timeline li"); await prend(p, "livraison", A); await cache(p, "#reponse, .sb-timeline li", false);
    await cache(p, "#reponse .mot"); await prend(p, "livraison-cadre", "#reponse", A); await cache(p, "#reponse .mot", false);
    for (let k = 1; k <= 5; k++) await prend(p, "livraison-a" + k, `.sb-timeline li:nth-child(${k})`, A);
    boites["livraison-bandeau"] = await p.evaluate(() => { let e = document.querySelector("#reponse"); const b = document.querySelector(".sb-app").getBoundingClientRect(); while (e && e.getBoundingClientRect().height < 100) e = e.parentElement; const a = e.getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; });
    /* les mots seuls, sans le bandeau derrière */
    const mots = await p.evaluate(() => { const b = document.querySelector("#reponse").getBoundingClientRect(); return [...document.querySelectorAll("#reponse .mot")].map((e) => { const a = e.getBoundingClientRect(); return [a.x - b.x, a.y - b.y, a.width, a.height].map((v) => Math.round(v * 100) / 100); }); });
    await p.evaluate(() => { for (let e = document.querySelector("#reponse"); e; e = e.parentElement) { e.style.background = "transparent"; e.style.backdropFilter = "none"; } const s = document.createElement("style"); s.textContent = "body *{visibility:hidden!important;} #reponse,#reponse *{visibility:visible!important} *::before,*::after{display:none!important}"; document.head.append(s); });
    await prend(p, "livraison-mots", "#reponse", A); detail("demandez", { mots });
  },
  /** Le bouton « Demander à l'IA » de la barre du haut, agrandi : ce qu'on y tape, dans sa police, et la place de chaque lettre. */
  async question(nav) {
    const p = await ouvre(nav, 10), A = ".sb-app .platform-ask-ai"; await isole(p, A); await p.addStyleTag({ content: `${A}::before,${A} svg{visibility:hidden!important}` });
    await p.evaluate((s) => { Object.assign(document.querySelector(s).style, { whiteSpace: "nowrap", width: "max-content", flex: "none" }); }, A);
    for (const [nom, t] of [["question-bouton", "Demander à l'IA"], ["question-1", "Quand livre-t-on Roux Conseil ?"], ["question-2", "Combien reste-t-il, une fois tout payé ?"]]) {
      const lettres = await p.evaluate(([s, x]) => { const e = document.querySelector(s); e.lastChild.textContent = x.replace(" ?", "\u00a0?"); const n = e.lastChild, b = e.getBoundingClientRect(), r = document.createRange(); return [...n.textContent].map((_, i) => { r.setStart(n, i); r.setEnd(n, i + 1); return Math.round((r.getBoundingClientRect().right - b.x) * 100) / 100; }); }, [A, t]);
      await prend(p, nom, A); detail("demandez", { [nom]: lettres });
    }
    detail("demandez", { icone: await p.evaluate((s) => document.querySelector(s + " svg").innerHTML, A) });
  },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), L = VEUT.length ? VEUT : Object.keys(FAIT), t0 = Date.now(); let rate = 0;
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < L.length; i += 3) { try { await FAIT[L[i]](nav); console.log(L[i], "fait", Date.now() - t0); } catch (e) { rate++; console.log(L[i], "RATÉ", String(e).slice(0, 400)); } } }));
  // La facture change d'état sur place : sans perte, pour que rien d'autre ne bouge d'un niveau.
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if 'facture' in f else dict(quality=93))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); for (const [n, v] of Object.entries(details)) { const g = path.join(SORTIE, n + ".json"), a = fs.existsSync(g) ? JSON.parse(fs.readFileSync(g, "utf8")) : {}; fs.writeFileSync(g, JSON.stringify({ ...a, ...v })); } process.exit(rate ? 1 : 0);
})();
