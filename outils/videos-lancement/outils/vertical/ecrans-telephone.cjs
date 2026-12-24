/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture groupe demande paiements tresorerie]
   Film 4 : node ecrans.cjs http://localhost:3977 ../kit/public/ecrans/comprend resume installation
                node ecrans.cjs http://localhost:3977 ../kit/public/ecrans/silence silence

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
/** Seulement la place d'un élément, sans photo. */
const boite = async (p, nom, sel, cadre) => { boites[nom] = await p.evaluate(([s, c]) => { const a = document.querySelector(s).getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; return { x: n(a.x - b.x), y: n(a.y - b.y), l: n(a.width), h: n(a.height) }; }, [sel, cadre]); };
/** La place de chaque mot d'un texte, dans l'ordre : nom-m1, nom-m2… */
const mots = async (p, nom, sel, cadre) => Object.assign(boites, await p.evaluate(([s, c, nm]) => { const e = document.querySelector(s), b = document.querySelector(c).getBoundingClientRect(), R = {}; let i = 0; const w = document.createTreeWalker(e, 4); for (let t; (t = w.nextNode());) for (const m of t.data.matchAll(/\S+(?:\s[:;?!€])?/g)) { const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const q = r.getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; R[`${nm}-m${++i}`] = { x: n(q.x - b.x), y: n(q.y - b.y), l: n(q.width), h: n(q.height) }; } return R; }, [sel, cadre, nom]));
/** Ne laisse voir que les lettres d'un élément, sur fond transparent. */
const texte = (p, sel) => p.evaluate((s) => { const st = document.createElement("style"); st.textContent = `body,body *{visibility:hidden!important} ${s}{visibility:visible!important;background:transparent!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;color:#fff!important}`; document.head.append(st); }, sel);
const SCI = (p) => p.evaluate(() => { [...document.querySelectorAll(".sb-sidebar .sb-nav span")].filter((e) => e.textContent === "Jura Services").forEach((e) => { e.textContent = "SCI des Quais"; }); });

/** Film 4 : la fiche de l'accueil devient celle d'un client qui ne commande plus. S'exécute dans la page. */
const LEMAIRE = () => {
const $ = (q, k = 0) => document.querySelectorAll(q)[k], T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) { n[0].textContent = t; n.slice(1).forEach((x) => x.remove()); } else e.append(t); };
T($(".sb-breadcrumb li", 2), "Lemaire SAS"); T($(".sb-record-name strong"), "Lemaire SAS"); T($(".sb-record-identity p"), "Client · Bordeaux · Maison Laurent SAS");
const av = $(".sb-record-avatar"), im = av.querySelector("img"); im.removeAttribute("srcset"); im.src = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#46607a"/><text x="32" y="41" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#fff">LS</text></svg>');
const U = [["Prochaine commande", "En début de mois, d'habitude", "Pas reçue"], ["Point client", "Jeu. 3 déc. · avec Rémi Lambert", "Dans 19 jours"]]; document.querySelectorAll(".sb-upcoming li").forEach((li, k) => { const d = li.querySelector("div"); T(d.children[0], U[k][0]); T(d.children[1], U[k][1]); T(li.querySelector(".sb-when"), U[k][2]); });
const c = document.querySelectorAll(".sb-card"); T(c[0].querySelector("h3"), "Dernière commande"); T(c[0].querySelector(".sb-doc div").children[0], "Commande.pdf"); T(c[0].querySelector(".sb-doc div").children[1], "Reçue le 5 août · 2 pages");
const D = [["Rythme", "Chaque mois"], ["Dernière", "5 août 2026"], ["Montant habituel", "880 €"], ["Paiement", "À 30 jours"]]; [...c[0].querySelector("dl").children].forEach((e, k) => { T(e.children[0], D[k][0]); T(e.children[1], D[k][1]); });
const I = [["Commandes reçues", "8/11", 73], ["Livraisons faites", "8/8", 100], ["Factures émises", "8/8", 100], ["Paiements reçus", "8/8", 100]]; T(c[1].querySelector("h3"), "Indicateurs de l'année"); [...c[1].querySelector("dl").children].forEach((e, k) => { const f = [...e.querySelectorAll("*")].filter((x) => !x.children.length); T(f[0], I[k][0]); T(f[f.length - 1], I[k][1]); const b = f.find((x) => x !== f[0] && x !== f[f.length - 1] && x.style.width); if (b) b.style.width = I[k][2] + "%"; });
const tot = c[1].querySelector(".sb-total"), l = [...tot.querySelectorAll("*")].filter((x) => x.children.length === 0 || [...x.childNodes].some((y) => y.nodeType === 3 && y.textContent.trim())); l.forEach((e) => { if (e.textContent.trim() === "Dans les temps") T(e, "Sans commande"); }); T(tot.querySelector("strong"), "0 %");
const M = { "3 019,50 €": "7 048,50 €", "2 066,95 €": "7 048,50 €", "Dépenses du projet": "Ce qu'il achète" }; const w = document.createTreeWalker(document.querySelector(".sb-app-main"), 4); for (let n; (n = w.nextNode());) { const v = n.data.replace(/[\u00a0\u202f]/g, " ").trim(); if (M[v]) n.data = M[v]; else if (v.includes("depuis le devis")) n.data = "7 048,50 € depuis janvier"; }
const V = [["Commande reçue", "", "Ventes · 6 juil."], ["Commande reçue", "", "Ventes · 5 août"], ["Commande livrée", "par Rémi", "Stock · 11 août"], ["Septembre", ": aucune commande", "Ventes · 30 sept."], ["Octobre", ": aucune commande", "Ventes · 31 oct."], ["Novembre", ": aucune commande", "Ventes · 14 nov."]];
const li = [...document.querySelectorAll(".sb-timeline li")], ico = li.map((e) => e.querySelector(".sb-timeline-dot").innerHTML), J = [0, 0, 4, 6, 6, 6]; li.forEach((e, k) => { const q = V[k]; if (!q) return e.remove(); e.querySelector("p").innerHTML = `<strong>${q[0]}</strong>${q[1].startsWith(":") ? "\u00a0" : " "}${q[1]}`; e.querySelector("small").textContent = q[2]; e.querySelector(".sb-timeline-dot").innerHTML = ico[J[k]]; });
const q = document.querySelector(".sb-record-summary .platform-shared-review-content"); q.querySelector("p").textContent = "Ce client commandait chaque mois, plus rien depuis trois mois. Je prépare un message ?";
const dem = [...document.querySelectorAll(".platform-app")].find((x) => x.textContent.includes("Demande client")).querySelector(".platform-decision"), b = dem.cloneNode(true); b.id = "choix"; T(b.children[0], "Pas maintenant"); T(b.children[1], "Oui, préparer"); b.children[0].querySelector("svg").remove(); q.append(b);
Object.assign(b.style, { display: "flex", justifyContent: "flex-start", flexDirection: "row-reverse", gap: "8px", padding: "0", margin: "10px 0 0", border: "0", background: "transparent", width: "max-content" });
};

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
  /** Les autres fenêtres de l'accueil, telles quelles, pour les autres films. */
  async demande(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Demande client")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "demande", "#ec"); },
  async paiements(nav) { const p = await ouvre(nav, 3); await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")).id = "ec"; }); await isole(p, "#ec"); await prend(p, "paiements", "#ec"); },
  /** Film 4. La fiche telle qu'elle est, mais son résumé n'est pas encore écrit ; puis le texte seul, et la place de chaque mot et des deux dates de « À venir ». */
  async resume(nav) {
    const p = await ouvre(nav, 3), A = ".sb-app", P = ".sb-record-summary p"; await SCI(p); await isole(p, A);
    await mots(p, "resume", P, A); await p.evaluate((s) => { document.querySelector(s).style.color = "transparent"; }, P); await prend(p, "resume-cadre", P, A); await cache(p, P); await prend(p, "resume-vide", A); await cache(p, P, false);
    for (const k of [1, 2]) await boite(p, "resume-date" + k, `.sb-upcoming li:nth-child(${k})`, A);
    await boite(p, "resume-lu0", ".sb-doc", A); for (let k = 1; k <= 5; k++) await boite(p, "resume-lu" + k, `.sb-timeline li:nth-child(${k}) > div`, A);
    await texte(p, P); await prend(p, "resume-texte", P, A);
  },
  /** Film 4. La demande d'Anne-Marie Roux : l'agenda de Rémi libre, l'installation posée sur trois jours, la réponse rédigée, puis envoyée. */
  async installation(nav) {
    const p = await ouvre(nav, 3), A = "#ec", P = "#ec .platform-leave-note p", R = "#ec .platform-calendar-row:nth-of-type(4)";
    await p.evaluate(() => { const e = [...document.querySelectorAll(".platform-app")].find((x) => x.textContent.includes("Demande client")); e.id = "ec"; const T = (x, t) => { [...x.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim()).forEach((y, k) => { y.textContent = k ? "" : t; }); };
      const q = e.querySelector(".platform-requester"); q.querySelector("img").removeAttribute("srcset"); q.querySelector("img").src = "/accueil-sx/avatar-ar.svg"; T(q.lastElementChild, "Anne-Marie Roux");
      const l = [...e.querySelectorAll(".platform-calendar-row")].find((x) => x.textContent.includes("Maya")); l.id = "rl"; l.querySelector("img").removeAttribute("srcset"); l.querySelector("img").src = "/accueil-sx/avatar-rl.svg"; T(l.querySelector("strong"), "Rémi"); T(l.querySelector(".platform-leave-bar"), "Installation · 3 jours");
      e.querySelector(".platform-leave-note p").textContent = "Installation du 1er au 3 décembre : l'agenda de Rémi est libre, et 3 personnes sur 4 restent disponibles."; });
    await p.waitForTimeout(500); await isole(p, A); await prend(p, "installation-bloc", "#rl .platform-leave-span", A); await mots(p, "installation", P, A);
    for (const k of [1, 2]) await prend(p, "installation-e" + k, `#ec .platform-leave-note .platform-status:nth-child(${k})`, A);
    await prend(p, "installation-bouton", "#ec .platform-decision > button:last-of-type", A);
    const B = "#ec .platform-decision > button:last-of-type"; await p.evaluate((s) => { const b = document.querySelector(s); b.style.width = b.getBoundingClientRect().width + "px"; Object.assign(b.style, { whiteSpace: "nowrap", paddingLeft: 0, paddingRight: 0, justifyContent: "center" }); [...b.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim())[0].textContent = "Réponse envoyée"; }, B); await prend(p, "installation-envoyee", B, A);
    await p.evaluate((s) => { const b = document.querySelector(s); [...b.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim())[0].textContent = "Valider la réponse"; b.removeAttribute("style"); const l = document.querySelector("#rl"), x = l.querySelector(".platform-leave-span"), c = l.querySelector(".platform-available").parentElement; for (let k = 0; k < 3; k++) x.before(c.cloneNode(true)); x.remove(); document.querySelector("#ec .platform-leave-note p").style.color = "transparent"; document.querySelectorAll("#ec .platform-leave-note .platform-status").forEach((e) => { e.style.opacity = 0; }); }, B);
    const N = "#ec .platform-leave-note"; await prend(p, "installation-cadre", N, A); await cache(p, N); await prend(p, "installation-vide", A); await cache(p, N, false); await texte(p, P); await prend(p, "installation-texte", P, A);
  },
  /** Film 4, « Il en manque un ». La fiche d'un client qui ne commande plus : le résumé et sa question, les deux boutons de la fenêtre « Demande client », puis le message préparé, qui attend. */
  async silence(nav) {
    const p = await ouvre(nav, 3), A = ".sb-app", R = ".sb-record-summary", P = R + " .platform-shared-review-content > p"; await SCI(p); await isole(p, A); await p.evaluate(LEMAIRE);
    await p.waitForTimeout(500); await mots(p, "silence", P, A); await boite(p, "silence-bande", R, A); await boite(p, "silence-venir", ".sb-record-main > .sb-block", A);
    for (let k = 1; k <= 6; k++) await boite(p, "silence-lu" + k, `.sb-timeline li:nth-child(${k}) > div`, A);
    const C = "#choix", OUI = C + " .platform-approve", NON = C + " .platform-suggest"; await prend(p, "silence-oui", OUI, A); await prend(p, "silence-non", NON, A);
    await p.evaluate((q) => { const b = document.querySelector(q), l = b.getBoundingClientRect().width; Object.assign(b.style, { width: l + "px", paddingLeft: 0, paddingRight: 0, justifyContent: "center" }); [...b.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim())[0].textContent = "Préparé"; }, OUI); await prend(p, "silence-prepare", OUI, A);
    await p.evaluate((q) => { document.querySelector(q).style.color = "transparent"; }, P); await prend(p, "silence-boite", P, A); await cache(p, P); await cache(p, C); await prend(p, "silence-vide", A);
    /* le message préparé, à la place de « À venir » */
    await p.evaluate(() => {
      const s = document.querySelector(".sb-record-main > .sb-block"), [a, b] = s.querySelectorAll("li"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); }; b.remove(); T(s.querySelector("h3"), "Message");
      const [d, w] = [...a.children].slice(-2), r = document.createElement("div"); Object.assign(r.style, { display: "flex", alignItems: "center", gap: "10px" }); r.append(d, w); w.style.marginLeft = "auto"; T(d.children[0], "Lemaire SAS"); T(d.children[1], "Par courriel, depuis votre adresse"); T(w, "Attend votre validation");
      Object.assign(a.style, { gridColumn: "1 / -1", display: "flex", flexDirection: "column", alignItems: "stretch", gap: "12px", padding: "12px" }); a.id = "msg";
      const m = document.createElement("p"); m.id = "corps"; m.innerHTML = "Bonjour, avez-vous besoin de quelque chose ce mois-ci\u00a0?<br>Nous pouvons préparer votre commande habituelle."; Object.assign(m.style, { font: getComputedStyle(d.children[0]).font, fontWeight: 400, fontSize: "14px", lineHeight: "22px", color: "#171717", margin: 0, width: "max-content" });
      const c = document.querySelector("#choix").cloneNode(true); c.id = "envoi"; for (const x of [c, ...c.querySelectorAll("*")]) x.style.visibility = ""; Object.assign(c.style, { margin: "0", alignSelf: "flex-end" }); const [n, o] = c.children; T(n, "Modifier"); T(o, "Valider et envoyer"); o.style.width = ""; o.style.paddingLeft = o.style.paddingRight = "";
      a.append(r, m, c);
    });
    await p.waitForTimeout(300); await cache(p, C, false); const S = ".sb-record-main > .sb-block"; await mots(p, "silence-msg", "#corps", A);
    await prend(p, "silence-valider", "#envoi", A); await prend(p, "silence-attend", "#msg .sb-when", A);
    await cache(p, "#corps, #envoi, #msg .sb-when"); await prend(p, "silence-message", S, A); await cache(p, "#corps", false);
    const p2 = "#corps"; await p.evaluate((q) => { const st = document.createElement("style"); st.textContent = `body,body *{visibility:hidden!important} ${q}{visibility:visible!important}`; document.head.append(st); for (let e = document.querySelector(q).parentElement; e; e = e.parentElement) { e.style.background = "transparent"; e.style.boxShadow = "none"; } }, p2); await prend(p, "silence-corps", p2, A);
    await p.evaluate(() => document.head.lastElementChild.remove()); await cache(p, P, false); await texte(p, P); await prend(p, "silence-texte", P, A);
  },
  /** Film 4 en hauteur : la même fiche dans la version téléphone de la page d'accueil. */
  async silenceV(nav) {
    const p = await ouvre(nav, 5, 550), A = ".sb-app", R = ".sb-record-summary", P = R + " .platform-shared-review-content > p"; await SCI(p); await isole(p, A); await p.evaluate(LEMAIRE); await p.addStyleTag({ content: ".sb-app .sb-record-header,.sb-app .sb-record-tabs,.sb-app .sb-earnings,.sb-app:not(.msg) .sb-record-main > .sb-block,.sb-app.msg .sb-record-side{display:none!important} .sb-app .sb-record-bar{padding-bottom:12px!important} .sb-app .sb-record-side{display:block!important;padding-top:4px!important} .sb-app .sb-record-side > *:not(:has(.sb-timeline)){display:none!important}" });
    await p.evaluate(() => { const li = document.querySelectorAll(".sb-timeline li"); li[0].remove(); li[2].remove(); }); if (process.env.VOIR) { await prend(p, "voir", A); return; }
    await p.waitForTimeout(500); await mots(p, "silence", P, A); await boite(p, "silence-bande", R, A); await boite(p, "silence-venir", ".sb-record-side", A); await boite(p, "silence-identite", ".sb-record-bar", A);
    for (let k = 1; k <= 4; k++) await boite(p, "silence-p" + k, `.sb-timeline li:nth-child(${k}) .sb-timeline-dot`, A); for (let k = 1; k <= 4; k++) await boite(p, "silence-lu" + k, `.sb-timeline li:nth-child(${k}) > div`, A);
    const C = "#choix", OUI = C + " .platform-approve", NON = C + " .platform-suggest"; await prend(p, "silence-oui", OUI, A); await prend(p, "silence-non", NON, A);
    await p.evaluate((q) => { const b = document.querySelector(q), l = b.getBoundingClientRect().width; Object.assign(b.style, { width: l + "px", paddingLeft: 0, paddingRight: 0, justifyContent: "center" }); [...b.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim())[0].textContent = "Préparé"; }, OUI); await prend(p, "silence-prepare", OUI, A);
    await p.evaluate((q) => { document.querySelector(q).style.color = "transparent"; }, P); await prend(p, "silence-boite", P, A); await cache(p, P); await cache(p, C); await prend(p, "silence-vide", A);
    /* le message préparé, à la place de « À venir » */
    await p.evaluate(() => {
      document.querySelector(".sb-app").classList.add("msg"); const s = document.querySelector(".sb-record-main > .sb-block"), [a, b] = s.querySelectorAll("li"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); }; b.remove(); T(s.querySelector("h3"), "Message");
      const [d, w] = [...a.children].slice(-2), r = document.createElement("div"); Object.assign(r.style, { display: "flex", alignItems: "center", gap: "10px" }); r.append(d, w); w.style.marginLeft = "auto"; T(d.children[0], "Lemaire SAS"); T(d.children[1], "Par courriel, depuis votre adresse"); T(w, "Attend votre validation");
      Object.assign(a.style, { gridColumn: "1 / -1", display: "flex", flexDirection: "column", alignItems: "stretch", gap: "12px", padding: "12px" }); a.id = "msg";
      const m = document.createElement("p"); m.id = "corps"; m.innerHTML = "Bonjour, avez-vous besoin de quelque chose ce mois-ci\u00a0?<br>Nous pouvons préparer votre commande habituelle."; Object.assign(m.style, { font: getComputedStyle(d.children[0]).font, fontWeight: 400, fontSize: "14px", lineHeight: "22px", color: "#171717", margin: 0, width: "auto" });
      const c = document.querySelector("#choix").cloneNode(true); c.id = "envoi"; for (const x of [c, ...c.querySelectorAll("*")]) x.style.visibility = ""; Object.assign(c.style, { margin: "0", alignSelf: "flex-end" }); const [n, o] = c.children; T(n, "Modifier"); T(o, "Valider et envoyer"); o.style.width = ""; o.style.paddingLeft = o.style.paddingRight = "";
      a.append(r, m, c);
    });
    await p.waitForTimeout(300); await cache(p, C, false); const S = ".sb-record-main > .sb-block"; await mots(p, "silence-msg", "#corps", A);
    await prend(p, "silence-valider", "#envoi", A); await prend(p, "silence-attend", "#msg .sb-when", A);
    await cache(p, "#corps, #envoi, #msg .sb-when"); await prend(p, "silence-message", S, A); await cache(p, "#corps", false);
    const p2 = "#corps"; await p.evaluate((q) => { const st = document.createElement("style"); st.textContent = `body,body *{visibility:hidden!important} ${q}{visibility:visible!important}`; document.head.append(st); for (let e = document.querySelector(q).parentElement; e; e = e.parentElement) { e.style.background = "transparent"; e.style.boxShadow = "none"; } }, p2); await prend(p, "silence-corps", p2, A);
    await p.evaluate(() => document.head.lastElementChild.remove()); await cache(p, P, false); await texte(p, P); await prend(p, "silence-texte", P, A);
  },
  /** Film 4 : le bouton « Oui, préparer » remplit l'écran. La même page, photographiée à 10 points par pixel autour du bouton, avant puis après le clic. */
  async silenceGros(nav) {
    const p = await ouvre(nav, 10), A = ".sb-app", OUI = "#choix .platform-approve"; await SCI(p); await isole(p, A); await p.evaluate(LEMAIRE); await p.waitForTimeout(700);
    const c = await p.evaluate(([q, a]) => { const r = document.querySelector(q).getBoundingClientRect(), b = document.querySelector(a).getBoundingClientRect(), x = Math.round(r.x + r.width / 2 - 104), y = Math.round(r.y + r.height / 2 - 124); return { clip: { x, y, width: 460, height: 230 }, b: { x: x - b.x, y: y - b.y, l: 460, h: 230 } }; }, [OUI, A]);
    const photo = async (n) => { await p.screenshot({ path: path.join(SORTIE, n + ".png"), clip: c.clip }); boites[n] = c.b; }; await photo("silence-gros");
    await p.evaluate((q) => { const b = document.querySelector(q), l = b.getBoundingClientRect().width; Object.assign(b.style, { width: l + "px", paddingLeft: 0, paddingRight: 0, justifyContent: "center" }); [...b.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim())[0].textContent = "Préparé"; }, OUI); await photo("silence-gros-prepare");
  },
  /** Film 1 en hauteur : la fenêtre de la facture, en 416 de large. La page la montre réduite au téléphone ; ici, le même composant est posé à sa vraie taille,
      avec ses propres règles de téléphone (la carte sous la liste). Enlevé, faute de place : la consigne et le bouton blanc du bandeau, et les champs de la carte dans la fenêtre.
      `lecture` : la carte sans sa phrase ni son bouton, pour « Il lit la facture » ; `pres` : la carte entière, pour « Vous dites oui ». */
  async factureV(nav) {
    const p = await ouvre(nav, 5, 590), A = ".platform-onboarding", N = ".sx-onboarding-checklist", E = ".platform-passport", B = E + " .platform-text-button", D = E + " dl > div dd";
    await p.addStyleTag({ content: `.platform-onboarding .platform-app{-webkit-mask-image:none!important;mask-image:none!important} .reduit>div{transform:none!important}
      ${A}{width:416px!important;max-width:none!important;background:#fff;border-radius:11px;overflow:hidden;flex:none} ${A}>.platform-app{border-radius:0!important;box-shadow:none!important}
      ${A} ${E}{position:relative!important;inset:auto!important;transform:none!important;width:344px!important;margin:0 auto 16px!important;box-shadow:none!important;padding:13px!important}
      ${N} .group div.shrink-0{height:26px} ${N} p,${N} .onboarding-verification-panel button,${N} [data-state]{display:none!important}
      ${N} .group .py-3{padding-top:7px!important;padding-bottom:7px!important}
      ${A}.fen dl{display:none!important}
      ${A}.lecture ${E}{width:376px!important;height:214px!important} ${A}.lecture ${E} p,${A}.lecture ${B}{display:none!important} ${A}.lecture ${E} dl{gap:7px!important}` });
    await p.waitForTimeout(3000); await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center" }), A); await p.waitForTimeout(1500);
    const mode = (m) => p.evaluate(([s, c]) => { const e = document.querySelector(s); e.classList.remove("fen", "lecture", "pres"); e.classList.add(c);
      // Tout tombe sur des pixels entiers : sinon chaque photo déborde d'une fraction de pixel, et ce qu'on pose dessus est décalé.
      const L = [...e.querySelectorAll(".group"), ...e.querySelectorAll(".platform-passport-details,.platform-passport,.platform-passport button")]; for (const x of L) x.style.height = ""; for (const x of L) { const r = x.getBoundingClientRect(); x.style.boxSizing = "border-box"; if (r.height) x.style.height = Math.round(r.height) + "px"; if (x.tagName === "BUTTON") { x.style.width = Math.ceil(r.width) + "px"; x.style.whiteSpace = "nowrap"; } }
      e.style.height = ""; e.style.transform = ""; e.style.height = Math.round(e.getBoundingClientRect().height) + "px"; const r = e.getBoundingClientRect(); e.style.transform = `translate(${Math.round(r.x) - r.x}px,${Math.round(r.y) - r.y}px)`; }, [A, m]);
    await mode("fen"); await isole(p, A); await mode("fen");
    await p.evaluate(([n, e, b]) => { const g = [...document.querySelectorAll(n + " .group")], w = { plein: g[0].querySelector("span[aria-hidden]").cloneNode(true), vide: g[3].querySelector("span[aria-hidden]").cloneNode(true) }, bt = document.querySelector(b), dit = document.querySelector(e + " p");
      window.__etat = (k, texte, bouton) => { g.forEach((x, i) => { const c = x.querySelector("span[aria-hidden]"), m = i < k ? w.plein : w.vide; c.className = m.className; c.innerHTML = m.innerHTML; }); document.querySelectorAll(n + " .text-muted-foreground span.font-medium")[0].textContent = String(k);
        const r = document.querySelectorAll(n + " svg.-rotate-90 circle"), c = r[r.length - 1]; c.style.strokeDashoffset = String(100 * (1 - k / 6)); c.style.opacity = k ? "1" : "0"; dit.textContent = texte; bt.style.visibility = bouton ? "" : "hidden"; if (bouton) bt.lastChild.textContent = bouton; }; }, [N, E, B]);
    const LU = "Chaque champ est lu directement sur la facture reçue.", BON = "Contrôlé avec la commande. Les montants correspondent.", etat = (k, t = BON, b = "") => p.evaluate((v) => window.__etat(...v), [k, t, b]);
    for (let k = 0; k <= 6; k++) { await etat(k, k < 2 ? LU : BON, k < 2 ? "" : k < 3 ? "Confirmer le contrôle" : "Contrôle confirmé"); await prend(p, "facture-" + k, A); }
    for (let k = 1; k <= 6; k++) boites["case-" + k] = await p.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s + " .group")[i].querySelector("span[aria-hidden]").getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [N, k - 1, A]);
    await prend(p, "facture-case", `${N} .group:nth-child(1) span[aria-hidden]`, A); await boite(p, "carte", E, A);
    // La carte seule : tout le reste s'efface. Son bouton est photographié à part, il change de place quand elle s'ouvre.
    await p.evaluate(([a, e]) => { document.querySelector(a).style.visibility = "hidden"; for (const x of document.querySelectorAll(a + " *")) x.style.visibility = "hidden"; for (const x of [document.querySelector(e), ...document.querySelectorAll(e + " *")]) x.style.visibility = "visible"; }, [A, E]);
    for (const [nom, t] of [["Confirmer le contrôle", 0], ["Contrôle confirmé", 1]]) { await etat(2, BON, nom); await prend(p, "carte-bouton-" + t, B, E); }
    await etat(2, LU); await prend(p, "carte-lue", E); await etat(2, BON); await prend(p, "carte-close", E); await mode("pres"); await prend(p, "carte-ouverte", E); await boite(p, "carte-bouton-ouverte", B, E);
    await mode("lecture"); await prend(p, "lecture-lue", E); for (let k = 1; k <= 5; k++) boites["lecture-v" + k] = await p.evaluate(([d, e, i]) => { const a = document.querySelectorAll(d)[i].getBoundingClientRect(), b = document.querySelector(e).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [D, E, k - 1]);
    await cache(p, D); await prend(p, "lecture-vide", E);
  },
  async tresorerie(nav) { const p = await ouvre(nav, 3), s = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])'; await p.evaluate((q) => { for (const e of document.querySelectorAll(q + " *")) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.opacity === "0") e.dataset.muet = "1"; } document.querySelectorAll(q + ' [data-slot="budget-flow-chart-tooltip"]').forEach((e) => { e.dataset.muet = "1"; }); }, s); await isole(p, s); await p.addStyleTag({ content: "[data-muet],[data-muet] *{display:none!important}" }); await prend(p, "tresorerie", s); },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), L = VEUT.length ? VEUT : Object.keys(FAIT), t0 = Date.now(); let rate = 0;
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < L.length; i += 3) { try { await FAIT[L[i]](nav); console.log(L[i], "fait", Date.now() - t0); } catch (e) { rate++; console.log(L[i], "RATÉ", String(e).slice(0, 400)); } } }));
  // La facture change d'état sur place : sans perte, pour que rien d'autre ne bouge d'un niveau.
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if 'facture' in f or 'carte-' in f or 'lecture-' in f else dict(quality=93))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); process.exit(rate ? 1 : 0);
})();
