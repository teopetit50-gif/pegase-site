/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture attend attend2 groupe demande paiements tresorerie]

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
  /** Film 9, « Il attend. » : la même facture avant que l'étape 3 s'ouvre, l'extrait seul (une ligne survolée à la fois), le bouton seul en très grand, la ligne du journal.
      Chaque état est une photo de la fenêtre entière, dans le même cadre : on passe de l'une à l'autre sans rien recaler. */
  async attend(nav) {
    const A = ".platform-onboarding", N = ".sx-onboarding-checklist", CSS = ".platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px}";
    const p = await ouvre(nav, 3); await isole(p, A); await p.addStyleTag({ content: CSS });
    await cache(p, ".platform-passport"); await prend(p, "attend-2b", A); await cache(p, ".platform-passport", false);
    boites["attend-pli"] = await p.evaluate(([s, c]) => { const g = document.querySelectorAll(s + " .group"), b = document.querySelector(c).getBoundingClientRect(), r = g[2].getBoundingClientRect(); return { x: 0, y: r.y - b.y, l: b.width, h: r.height }; }, [N, A]);
    await p.evaluate((s) => { document.querySelector(s).dataset.seul = "1"; }, A); const seul = await p.addStyleTag({ content: "[data-seul] *{visibility:hidden!important} [data-seul] .platform-passport,[data-seul] .platform-passport *{visibility:visible!important}" });
    await prend(p, "attend-extrait", A);
    for (let k = 0; k < 5; k++) { await p.evaluate((i) => document.querySelectorAll(".platform-passport dl>div").forEach((e, j) => Object.assign(e.style, j === i ? { background: "#f5f5f5", boxShadow: "0 0 0 4px #f5f5f5", borderRadius: "2px" } : { background: "", boxShadow: "" })), k); await prend(p, "attend-ligne-" + (k + 1), A); boites["attend-l" + (k + 1)] = await p.evaluate(([i, c]) => { const a = document.querySelectorAll(".platform-passport dl>div")[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [k, A]); }
    await seul.evaluate((e) => e.remove());
    /* l'étape 3 encore fermée : une ligne comme les autres ; la fenêtre est plus courte d'autant */
    await p.evaluate((s) => { const g = [...document.querySelectorAll(s + " .group")], n = g[4].cloneNode(true); n.querySelector("h4").textContent = "Contrôler le fournisseur"; g[2].replaceWith(n); g[3].className = g[4].className; document.querySelector(".platform-passport").style.display = "none"; }, N);
    const etape = (k) => p.evaluate(([s, i]) => { const g = [...document.querySelectorAll(s + " .group")], v = window.__v || (window.__v = g[0].querySelector("span[aria-hidden]").cloneNode(true)), w = g[5].querySelector("span[aria-hidden]"); g.slice(0, 2).forEach((e, j) => { const c = e.querySelector("span[aria-hidden]"), m = j < i ? v : w; c.className = m.className; c.innerHTML = m.innerHTML; }); document.querySelectorAll(s + " .text-muted-foreground span.font-medium")[0].textContent = String(i); const r = document.querySelectorAll(s + " svg.-rotate-90 circle"), c2 = r[r.length - 1]; c2.style.strokeDashoffset = String(100 * (1 - i / 6)); c2.style.opacity = i ? 1 : 0; }, [N, k]);
    for (const k of [0, 1, 2]) { await etape(k); await prend(p, "attend-" + k, A); }
    for (const k of [1, 2]) boites["attend-c" + k] = await p.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s + " .group")[i].querySelector("span[aria-hidden]").getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [N, k - 1, A]);
    /* le bouton, en très grand : douze points par pixel */
    const q = await ouvre(nav, 12), B = ".platform-passport button"; await isole(q, A); await q.addStyleTag({ content: CSS }); await isole(q, B); await prend(q, "attend-bouton-0", B, A);
    await q.evaluate((s) => { const b = document.querySelector(s); b.style.width = b.getBoundingClientRect().width + "px"; b.lastChild.textContent = "Contrôle confirmé"; }, B); await prend(q, "attend-bouton-1", B, A); for (const k of [0, 1]) boites["attend-bouton-" + k].x = 538; /* le contour retiré autour du bouton le décale d'un point */
    /* la ligne du journal : celle de la colonne « Activité » de l'accueil */
    const j = await ouvre(nav, 8), L = ".sb-timeline li:nth-child(1)"; await j.evaluate((s) => { const e = document.querySelector(s); Object.assign(e.style, { width: "fit-content", paddingRight: "6px" }); e.querySelector("p").innerHTML = "<strong>Contrôle confirmé</strong> par Adam"; e.querySelector("small").textContent = "Achats · 14 h 06"; }, L); await j.addStyleTag({ content: ".sb-timeline li:before{display:none!important}" }); await isole(j, L); await prend(j, "attend-journal", L);
  },
  /** Film 9, suite : l'extrait pendant la lecture (sans son bouton), l'écriture à valider posée dans le même panneau, et la colonne « Activité » en grand. */
  async attend2(nav) {
    const A = ".platform-onboarding", P = ".platform-passport", J = ".sb-timeline";
    const place = (p, nom, sel, k, c) => p.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; return { x: n(a.x - b.x), y: n(a.y - b.y), l: n(a.width), h: n(a.height) }; }, [sel, k, c]).then((b) => { boites[nom] = b; });
    const lecture = async () => {
      const p = await ouvre(nav, 5); await isole(p, A); await p.evaluate((s) => { document.querySelector(s).dataset.seul = "1"; }, A);
      await p.addStyleTag({ content: "[data-seul] *{visibility:hidden!important} [data-seul] .platform-passport,[data-seul] .platform-passport *{visibility:visible!important} .platform-passport button{display:none!important} [data-vide] dd{opacity:0!important}" });
      await pose(p, [[P + " p", 0, "Omega lit la facture reçue et relève ses champs."]]); await prend(p, "attend-lu-1", A); await place(p, "attend-carte", P, 0, A);
      for (let k = 0; k < 5; k++) await place(p, "attend-v" + (k + 1), P + " dd", k, A);
      await p.evaluate((s) => { document.querySelector(s).dataset.vide = "1"; }, P); await prend(p, "attend-lu-0", A);
    };
    const ecriture = async () => {
      const p = await ouvre(nav, 6);
      await p.evaluate((s) => { const e = document.querySelector(s), dl = e.querySelector("dl"), m = dl.children[0]; e.style.width = "470px"; e.querySelector(".platform-agent-label").lastChild.textContent = " Écriture proposée"; e.querySelector("p").textContent = "Facture Papeteries Dumas, 12 nov. 2026."; dl.replaceChildren(...[["6064 · Fournitures", "Débit · 2 080,00 €"], ["44566 · TVA déductible", "Débit · 416,00 €"], ["401 · Papeteries Dumas", "Crédit · 2 496,00 €"]].map(([a, b]) => { const n = m.cloneNode(true); n.querySelector("dt").textContent = a; n.querySelector("dd").textContent = b; return n; })); e.querySelector("button").lastChild.textContent = "Valider l'écriture"; }, P);
      await isole(p, P); await prend(p, "attend-ecriture-1", P); for (let k = 0; k < 3; k++) await place(p, "attend-e" + (k + 1), P + " dl>div", k, P); await place(p, "attend-e4", P + " button", 0, P);
      await p.addStyleTag({ content: ".platform-passport dl>div *,.platform-passport button,.platform-passport button *{visibility:hidden!important}" }); await prend(p, "attend-ecriture-0", P);
    };
    const activite = async () => {
      const p = await ouvre(nav, 8);
      await p.evaluate(([s, L]) => { const o = document.querySelector(s), li = [...o.children], svg = li.map((e) => e.querySelector(".sb-timeline-dot").innerHTML); o.style.width = "360px"; li.slice(L.length).forEach((e) => e.remove()); L.forEach(([ico, fort, qui, sous], k) => { const e = li[k]; e.querySelector(".sb-timeline-dot").innerHTML = svg[ico]; e.querySelector("p").innerHTML = `<strong>${fort}</strong> par <span class="qui">${qui}</span>`; e.querySelector("small").textContent = sous; }); },
        [J, [[5, "Facture lue", "Omega", "Achats · 9 h 10"], [3, "Commande rapprochée", "Omega", "Achats · 9 h 10"], [0, "Contrôle confirmé", "Adam", "Achats · 14 h 06"], [1, "Écriture préparée", "Omega", "Comptabilité · 14 h 06"], [1, "Écriture validée", "Adam", "Comptabilité · 14 h 09"]]]);
      await isole(p, J); for (let k = 0; k < 5; k++) { await place(p, "attend-j" + (k + 1), J + ">li", k, J); await place(p, "attend-q" + (k + 1), J + " .qui", k, J); } await prend(p, "attend-activite", J);
      await p.evaluate((s) => { document.querySelectorAll(s + " .qui")[2].style.visibility = "hidden"; }, J); await prend(p, "attend-activite-0", J);
      await p.evaluate((s) => { const q = document.querySelectorAll(s + " .qui"); q[2].style.visibility = ""; q.forEach((e) => { e.style.display = "inline-block"; }); }, J); await p.addStyleTag({ content: ".sb-timeline *{visibility:hidden!important} .sb-timeline .qui{visibility:visible!important} .sb-timeline li:before{display:none!important}" });
      await prend(p, "attend-qui-0", J + ">li:nth-child(3) .qui", J); await p.evaluate((s) => { document.querySelectorAll(s + " .qui")[2].textContent = "vous"; }, J); await prend(p, "attend-qui-1", J + ">li:nth-child(3) .qui", J);
    };
    await Promise.all([lecture(), ecriture(), activite()]);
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
  async tresorerie(nav) { const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])'; await p.evaluate((q) => { for (const e of document.querySelectorAll(q + " *")) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.opacity === "0") e.dataset.muet = "1"; } document.querySelectorAll(q + ' [data-slot="budget-flow-chart-tooltip"]').forEach((e) => { e.dataset.muet = "1"; }); }, s); await isole(p, s); await p.addStyleTag({ content: "[data-muet],[data-muet] *{display:none!important}" }); await prend(p, "tresorerie", s); },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), L = VEUT.length ? VEUT : Object.keys(FAIT), t0 = Date.now(); let rate = 0;
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < L.length; i += 3) { try { await FAIT[L[i]](nav); console.log(L[i], "fait", Date.now() - t0); } catch (e) { rate++; console.log(L[i], "RATÉ", String(e).slice(0, 400)); } } }));
  // La facture change d'état sur place : sans perte, pour que rien d'autre ne bouge d'un niveau.
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if 'facture' in f or 'attend' in f else dict(quality=93))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); process.exit(rate ? 1 : 0);
})();
