/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture groupe demande paiements tresorerie societes entete]
   En hauteur (téléphone) : node ecrans.cjs http://localhost:3977 ../kit/public/ecrans/grandit-v societesV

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

/** La fenêtre du groupe : le tableau des paiements posé dans l'application, avec son menu. */
const tableau = async (p) => {
  await p.evaluate(() => { const app = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")), m = document.querySelector(".sb-app-main"); m.innerHTML = ""; [...app.children].forEach((c) => m.appendChild(c)); Object.assign(document.querySelector(".sb-visual").style, { width: "1090px", maxWidth: "none", margin: "0 auto" }); Object.assign(document.querySelector(".sb-app").style, { height: "706px", minHeight: "0", maxWidth: "none", width: "1080px" }); m.dataset.pane = "1"; });
  await p.waitForTimeout(400);
  await p.evaluate(() => { const b = document.querySelector(".sb-app-main tbody"), r = b.children[0]; for (let k = 0; k < 2; k++) b.append(r.cloneNode(true)); for (let q = b; !q.classList.contains("sb-app-main"); q = q.parentElement) Object.assign(q.style, { flex: "none", height: "auto", maxHeight: "none" }); });
};
const GENS = { A: ["am", "Alice"], B: ["ab", "Adam"], P: ["pg", "Paul"], R: ["rl", "Rémi"], M: ["mm", "Maya"] };
const GROUPE = { laurent: [1, "Maison Laurent SAS", "Nature", [["07", "Loyer · SCI des Quais", "Charge fixe", 1, "A"], ["07", "Fournitures · Papeteries Dumas", "Achats", 1, "B"], ["10", "Mobilier · Atelier Bertin", "Achats", 0, "B"], ["15", "Téléphonie · Contrat annuel", "Charge fixe", 1, "A"], ["18", "Livraison · Route Express", "Transport", 1, "P"], ["22", "Entretien · Net Service", "Charge fixe", 1, "M"], ["28", "Assurance · Axelia", "Charge fixe", 1, "R"]], "Maison Laurent SAS : 6 factures sont prêtes à payer, 1 attend votre accord."],
  alpes: [2, "Alpes Distribution", "Nature", [["09", "Emballages · Cartons Vidal", "Achats", 1, "P"], ["11", "Énergie · Contrat annuel", "Charge fixe", 1, "A"], ["15", "Véhicules · Loca Pro", "Location", 0, "P"], ["18", "Livraison · Route Express", "Transport", 1, "P"], ["21", "Fournitures · Papeteries Dumas", "Achats", 1, "B"], ["22", "Entretien · Net Service", "Charge fixe", 1, "M"], ["28", "Assurance · Axelia", "Charge fixe", 1, "R"]], "Alpes Distribution : 6 factures sont prêtes à payer, 1 attend votre accord."],
  tous: [0, "Toutes les sociétés", "Société", [["07", "Loyer · SCI des Quais", "Maison Laurent SAS", 1, "A"], ["07", "Fournitures · Papeteries Dumas", "Maison Laurent SAS", 1, "B"], ["09", "Emballages · Cartons Vidal", "Alpes Distribution", 1, "P"], ["10", "Mobilier · Atelier Bertin", "Maison Laurent SAS", 0, "B"], ["11", "Travaux · Étanchéité Morel", "SCI des Quais", 0, "R"], ["11", "Énergie · Contrat annuel", "Alpes Distribution", 1, "A"], ["15", "Véhicules · Loca Pro", "Alpes Distribution", 0, "P"]], "Vos 3 sociétés dans un seul écran. Chaque facture garde sa société et son valideur."] };
/** Une société (ou toutes) dans cette fenêtre : [rang dans le menu, nom, titre de la colonne, lignes, résumé]. */
const remplit = (p, d) => p.evaluate(([rang, soc, col, lignes, texte, gens]) => {
  const m = document.querySelector(".sb-app-main"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); };
  document.querySelectorAll(".sb-sidebar .sb-nav li").forEach((e) => { e.classList.toggle("is-active", e.textContent.startsWith("Banque") || (rang > 0 && e.textContent === soc)); });
  T(m.querySelectorAll(".platform-payroll-filter")[0], soc); const th = m.querySelectorAll("th")[1].querySelector("span span"); T(th, col);
  [...m.querySelectorAll("tbody tr")].forEach((tr, k) => { const [j, f, n, ok, qui] = lignes[k], td = tr.children, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; T(td[1], n); td[2].querySelector("img").removeAttribute("srcset"); td[2].querySelector("img").src = `/accueil-sx/avatar-${gens[qui][0]}.svg`; td[2].querySelector("span.truncate").textContent = gens[qui][1]; const s = td[3].querySelector(".platform-status"); s.className = "platform-status" + (ok ? "" : " is-muted"); s.textContent = ok ? "Prête à payer" : "À valider"; });
  const r = m.querySelector(".platform-payroll-review"), lab = r.querySelector(".platform-agent-label"); T(lab, "Résumé de l'IA"); const q = r.querySelector("p"); q.textContent = texte;
  const bt = [...r.querySelectorAll("button")]; T(bt[bt.length - 1], "Valider les paiements"); const tag = [...r.querySelectorAll(".platform-tags .platform-status")][1]; T(tag, "30 prochains jours");
}, [...d, GENS]);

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
    await tableau(p);
    for (const [nom, d] of Object.entries(GROUPE)) {
      await remplit(p, d);
      await prend(p, "groupe-" + nom, A);
      if (nom === "laurent") for (const [n, k] of [["alpes", 1], ["sci", 2]]) boites["groupe-n-" + n] = await p.evaluate((i) => { const a = document.querySelectorAll(".sb-sidebar .sb-nav")[2].children[i].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, k);
      boites["groupe-n-holding"] = await p.evaluate(() => { const a = document.querySelector(".sb-workspace").getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; });
    }
  },
  /** Film 8 : le groupe grandit. Une société, deux, trois : la fenêtre entière (3 points par pixel), et sa colonne de gauche (6 points par pixel, pour le gros plan). */
  async societes(nav) {
    for (const [ech, col] of [[3, false], [6, true]]) {
      const p = await ouvre(nav, ech), A = ".sb-app"; await SCI(p); await isole(p, A); await tableau(p);
      const M = [["07", "Loyer · Contrat annuel", "Charge fixe", 1, "A"], ...GROUPE.laurent[3].slice(1)];
      for (const [k, d, nom, n] of [[1, [0, GROUPE.laurent[1], "Nature", M, GROUPE.laurent[4]], "Maison Laurent", "1"], [2, [0, GROUPE.laurent[1], "Nature", M, GROUPE.laurent[4]], "Maison Laurent", "1"], [3, GROUPE.tous, "Holding Laurent", "3"]]) {
        await remplit(p, d);
        await p.evaluate(([combien, espace, valider]) => {
          const T = (e, t) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.textContent.trim().length > 1) { w.currentNode.textContent = t; return; } throw new Error("texte introuvable"); };
          T(document.querySelector(".sb-workspace"), espace);
          [...document.querySelectorAll(".sb-sidebar .sb-nav")[2].children].forEach((e, i) => { e.style.visibility = i < combien ? "" : "hidden"; for (const x of e.querySelectorAll("*")) x.style.visibility = i < combien ? "" : "hidden"; });
          const v = [...document.querySelectorAll(".sb-sidebar .sb-nav li")].find((e) => e.textContent.startsWith("À valider")), b = [...v.querySelectorAll("*")].find((e) => !e.children.length && /^[0-9]+$/.test(e.textContent.trim())); b.textContent = valider;
        }, [k, nom, n]);
        if (!col) { if (k !== 2) await prend(p, "societes-" + k, A); continue; }
        await prend(p, "colonne-" + k, ".sb-sidebar", A);
        if (k === 3) for (let i = 0; i < 3; i++) boites["colonne-l" + (i + 1)] = await p.evaluate((j) => { const a = document.querySelectorAll(".sb-sidebar .sb-nav")[2].children[j].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, i);
      }
    }
  },
  /** Film 8 en hauteur : la version téléphone de la page d'accueil (416 de large, sans barre de côté), avec le tableau « Paiements à venir ».
      La société choisie se lit en haut à droite ; pour toutes les sociétés, la seconde colonne dit à laquelle est la facture.
      À prendre sur le site d'avant le 24/12/2026 au matin (2f6164b) : depuis, le téléphone montre la grande fenêtre réduite. */
  async societesV(nav) {
    const p = await ouvre(nav, 5, 550), A = ".sb-app"; await isole(p, A);
    await p.evaluate(() => { const app = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")), m = document.querySelector(".sb-app-main"); m.innerHTML = ""; const [tete, filtres, liste] = app.children; tete.append(filtres.children[0]); m.append(tete, liste); const b = liste.querySelector("tbody"), r = b.children[0]; for (let k = 0; k < 2; k++) b.append(r.cloneNode(true)); document.querySelector(".sb-app").id = "tel"; });
    await p.addStyleTag({ content: "#tel{height:auto!important;min-height:0!important} #tel .sb-app-main,#tel .sb-app-main>*{height:auto!important;max-height:none!important;flex:none!important} #tel .overflow-auto{overflow:hidden!important;height:auto!important;max-height:none!important} #tel .platform-panel-header{padding:0 12px 0 16px!important} #tel .platform-panel-header{height:46px!important;min-height:0!important;flex-wrap:nowrap!important} #tel .platform-payroll-tools,#tel .platform-tool-divider,#tel .platform-header-pill,#tel .solar-info-circle-outline{display:none!important} #tel .platform-payroll-filter{display:inline-flex!important;margin-left:auto} #tel table{width:100%!important} #tel .sb-app-main tr,#tel .sb-app-main th,#tel .sb-app-main td,#tel .sb-app-main th>div{height:40px!important;min-height:0!important;line-height:1.2!important;padding-top:0!important;padding-bottom:0!important} #tel tbody tr:last-child{border-bottom:0!important}" });
    for (const [nom, d, n, vue] of [["banque-1", [0, GROUPE.laurent[1], "", [["07", "Loyer · Contrat annuel", "", 1, "A"], ...GROUPE.laurent[3].slice(1)]], 5, 3], ["banque-3", [0, GROUPE.tous[1], "Société", GROUPE.tous[3]], 7, 1]]) {
      await p.evaluate(([[, soc, col, lignes], combien, montre]) => {
        const m = document.querySelector("#tel .sb-app-main"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); }, voit = (e, oui) => e.style.setProperty("display", oui ? "table-cell" : "none", "important");
        T(m.querySelector(".platform-payroll-filter"), soc); const th = [...m.querySelectorAll("th")]; if (col) T(th[1].querySelector("span span"), col);
        [...m.querySelectorAll("col")].forEach((c, k) => { c.style.setProperty("display", k === 0 || k === montre ? "table-column" : "none", "important"); c.style.setProperty("width", k ? "154px" : "262px", "important"); });
        th.forEach((e, k) => voit(e, k === 0 || k === montre));
        [...m.querySelectorAll("tbody tr")].forEach((tr, k) => { tr.style.display = k < combien ? "" : "none"; const l = lignes[k], td = [...tr.children]; if (!l) return; const [j, f, n, ok] = l, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; if (n) T(td[1], n); const s = td[3].querySelector(".platform-status"); s.className = "platform-status" + (ok ? "" : " is-muted"); s.textContent = ok ? "Prête à payer" : "À valider"; td.forEach((e, i) => voit(e, i === 0 || i === montre)); });
      }, [d, n, vue]);
      await p.waitForTimeout(300); await prend(p, nom, A);
      boites[nom + "-rangs"] = await p.evaluate(() => { const b = document.querySelector("#tel").getBoundingClientRect(); return [document.querySelector("#tel .platform-panel-header"), document.querySelector("#tel thead"), ...[...document.querySelectorAll("#tel tbody tr")].filter((e) => e.style.display !== "none")].map((e) => Math.round((e.getBoundingClientRect().y - b.y) * 100) / 100); });
    }
  },
  /** Film 8 : une facture d'Alpes Distribution, posée dans l'aperçu « Votre nom sur chaque document ». Quatre états : rien, le nom, le numéro, puis l'en-tête en couleur. */
  async entete(nav) {
    const p = await ouvre(nav, 6), A = ".wl-payslip"; await isole(p, A);
    await p.evaluate(() => {
      const q = (s, e = document) => e.querySelector(s), D = q(".wl-payslip"), H = q(".wl-slip-head", D), C = "#f26b2b"; q(".wl-phone").remove();
      q(".wl-mark", H).textContent = "A"; q("strong", H).textContent = "Alpes Distribution"; q("p b", H).textContent = "Facture"; q("p span", H).textContent = "N° AD-0961";
      [["Client", "Lemaire SAS"], ["Date de la facture", "18 nov. 2026"], ["Livraison", "18 nov. 2026"], ["Échéance", "18 déc. 2026"]].forEach(([t, v], k) => { const d = D.querySelectorAll(".wl-slip-meta > div")[k]; q("dt", d).textContent = t; q("dd", d).textContent = v; });
      const G = [...D.querySelectorAll(".wl-slip-lines > div")], L = [["Articles", [["Cartons, 8 palettes", "1\u202f280,00 €"], ["Film de protection, 4 cartons", "640,00 €"]]], ["Montants", [["Total hors taxes", "1\u202f920,00 €"], ["TVA, 20 %", "384,00 €"]]]];
      L.forEach(([t, l], k) => { q("h5", G[k]).textContent = t; const P = [...G[k].querySelectorAll("p")]; P.slice(l.length).forEach((e) => e.remove()); l.forEach(([a, b], j) => { q("span", P[j]).textContent = a; q("b", P[j]).textContent = b; }); });
      q(".wl-slip-net > span", D).textContent = "Total à régler"; q(".wl-slip-net strong", D).textContent = "2\u202f304,00 €"; q(".wl-slip-net strong", D).style.fontVariantNumeric = "tabular-nums"; q(".wl-slip-foot", D).textContent = "Alpes Distribution. Paiement à trente jours.";
      const st = document.createElement("style"); st.textContent = `.wl-payslip{padding:26px 26px 22px!important;box-shadow:none!important;transform:none!important} .wl-payslip::before{height:6px!important} .wl-slip-head strong{font-size:17px!important} .wl-slip-head p b{font-size:15px!important} .wl-slip-head p span{font-size:14px!important;font-weight:500!important} .wl-payslip[data-vif="3"]::before{background:${C}!important} .wl-payslip[data-vif="1"] .wl-slip-head strong,.wl-payslip[data-vif="2"] .wl-slip-head p span{color:${C}!important} .wl-payslip[data-vif="3"] .wl-slip-head .wl-mark{background:${C}!important;border-color:${C}!important;color:#fff!important;box-shadow:none!important}`; document.head.append(st);
    });
    for (let k = 0; k < 4; k++) { await p.evaluate((v) => { document.querySelector(".wl-payslip").dataset.vif = v; }, k); await prend(p, "entete-" + k, A); }
  },
  /** Les autres fenêtres de l'accueil, telles quelles, pour les autres films. */
  async demande(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Demande client")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "demande", "#ec"); },
  async paiements(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "paiements", "#ec"); },
  async tresorerie(nav) { const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])'; await p.evaluate((q) => { for (const e of document.querySelectorAll(q + " *")) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.opacity === "0") e.dataset.muet = "1"; } document.querySelectorAll(q + ' [data-slot="budget-flow-chart-tooltip"]').forEach((e) => { e.dataset.muet = "1"; }); }, s); await isole(p, s); await p.addStyleTag({ content: "[data-muet],[data-muet] *{display:none!important}" }); await prend(p, "tresorerie", s); },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), L = VEUT.length ? VEUT : Object.keys(FAIT), t0 = Date.now(); let rate = 0;
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < L.length; i += 3) { try { await FAIT[L[i]](nav); console.log(L[i], "fait", Date.now() - t0); } catch (e) { rate++; console.log(L[i], "RATÉ", String(e).slice(0, 400)); } } }));
  // La facture change d'état sur place : sans perte, pour que rien d'autre ne bouge d'un niveau. De même la colonne et le document du film 8.
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if any(m in os.path.basename(f) for m in ('facture','colonne','entete','banque')) else dict(quality=93))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); process.exit(rate ? 1 : 0);
})();
