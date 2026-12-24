/* LES VRAIS ÉCRANS D'OMEGA : ceux de la page d'accueil, et eux seuls (règle de Teo, 23/12/2026).
   Ce script ouvre la page d'accueil servie en local, ne garde que ses fenêtres, y pose les textes de l'histoire,
   et en fait des images très nettes, fond transparent, avec la place de chaque morceau.

   node ecrans.cjs http://localhost:3977 ../kit/public/ecrans [fiche facture groupe demande rdv essai equipe suivi paiements tresorerie]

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
/** Un morceau exact au point près : la fenêtre est d'abord calée sur un pixel entier (cale), et la place notée est celle de la photo. */
const cale = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); e.style.height = Math.ceil(e.getBoundingClientRect().height) + "px"; const r = e.getBoundingClientRect(); Object.assign(e.style, { position: "relative", left: Math.ceil(r.x) - r.x + "px", top: Math.ceil(r.y) - r.y + "px" }); }, sel);
const morceau = async (p, nom, sel, cadre) => { await p.waitForTimeout(250); const b = await p.evaluate(([s, c]) => { const a = document.querySelector(s).getBoundingClientRect(), f = document.querySelector(c).getBoundingClientRect(), x = Math.floor(a.x + 1e-3), y = Math.floor(a.y + 1e-3); return { x, y, width: Math.ceil(a.right - 1e-3) - x, height: Math.ceil(a.bottom - 1e-3) - y, fx: f.x, fy: f.y }; }, [sel, cadre]); const { fx, fy, ...clip } = b; await p.screenshot({ path: path.join(SORTIE, nom + ".png"), omitBackground: true, clip }); boites[nom] = { x: Math.round(b.x - fx), y: Math.round(b.y - fy), l: b.width, h: b.height }; };
const pose = (p, L) => p.evaluate((liste) => { for (const [s, k, t] of liste) { const e = document.querySelectorAll(s)[k]; if (!e) throw new Error(s + " " + k); const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) { n[0].textContent = t; n.slice(1).forEach((x) => x.remove()); } else e.textContent = t; } }, L);
const cache = (p, sel, oui = true) => p.evaluate(([s, o]) => document.querySelectorAll(s).forEach((e) => { for (const x of [e, ...e.querySelectorAll("*")]) x.style.visibility = o ? "hidden" : ""; }), [sel, oui]);
const SCI = (p) => p.evaluate(() => { [...document.querySelectorAll(".sb-sidebar .sb-nav span")].filter((e) => e.textContent === "Jura Services").forEach((e) => { e.textContent = "SCI des Quais"; }); });

/** La fenêtre « Demande client » de l'accueil, avec Anne-Marie Roux et trois agendas ; `note` écrit la demande ou la réponse, `ligne` remplit un agenda. */
const rendezVous = async (nav, ech = 3, larg = 1440) => {
  const p = await ouvre(nav, ech, larg), A = "#ec"; await p.evaluate(() => { [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Demande client")).id = "ec"; });
  await p.evaluate(() => { const e = document.querySelector("#ec"), q = e.querySelector(".platform-requester"); q.querySelector("img").src = "/accueil-sx/avatar-ar.svg"; q.lastElementChild.textContent = "Anne-Marie Roux";
    const R = [...e.querySelectorAll(".platform-calendar-row")]; R[1].remove(); const maya = R[2], libre = maya.children[1]; maya.querySelector(".platform-leave-span").replaceWith(libre.cloneNode(true), libre.cloneNode(true), libre.cloneNode(true)); });
  const note = (label, lignes, tags) => p.evaluate(([l, L, G]) => { const e = document.querySelector("#ec"), b = e.querySelector(".platform-agent-label"); [...b.childNodes].filter((x) => x.nodeType === 3).forEach((x) => x.remove()); b.append(" " + l); e.querySelector(".platform-leave-note p").innerHTML = L.join("<br>"); [...e.querySelectorAll(".platform-tags .platform-status")].forEach((s, k) => { s.lastChild.textContent = G[k]; }); }, [label, lignes, tags]);
  /** Les états d'une ligne : [nom, les cinq jours] ; null = pas encore vérifié. */
  const ligne = (k, jours) => p.evaluate(([i, J]) => { const r = document.querySelectorAll("#ec .platform-calendar-row")[i]; J.forEach((j, n) => { const c = r.children[n + 1], a = c.querySelector(".platform-available"); const d = a.querySelector("i"); a.style.visibility = d.style.visibility = j ? "" : "hidden"; if (j) { a.lastChild.textContent = j; Object.assign(d.style, j === "Libre" ? { background: "", boxShadow: "" } : { background: "#b9bcc1", boxShadow: "0 0 0 2px #f0f1f3" }); a.style.color = j === "Libre" ? "" : "#9a9da3"; } }); }, [k, jours]);
  return { p, A, note, ligne };
};
const JOURS = [["Pris", "Pris", "Libre", "Pris", "Libre"], ["Libre", "Pris", "Pris", "Libre", "Pris"], ["En congé", "En congé", "En congé", "En congé", "En congé"]];
const POSE_RDV = (p) => p.evaluate(() => { const r = document.querySelectorAll("#ec .platform-calendar-row")[1], c = r.children[1], s = document.createElement("span"); s.className = "platform-leave-span"; s.style.gridColumn = "span 1"; s.innerHTML = '<span class="platform-leave-bar">Rendez-vous à 10\u00a0h</span>'; c.replaceWith(s); });
/** Une photo pour un très gros plan : `n` points par pixel, au lieu de 3. */
const loupe = async (p, nom, sel, cadre, n = 12) => { await p.waitForTimeout(250); const b = await p.evaluate(([q, c]) => { const a = document.querySelector(q).getBoundingClientRect(), f = document.querySelector(c).getBoundingClientRect(), x = Math.floor(a.x + 1e-3), y = Math.floor(a.y + 1e-3); return { x, y, width: Math.ceil(a.right - 1e-3) - x, height: Math.ceil(a.bottom - 1e-3) - y, fx: f.x, fy: f.y, dy: scrollY }; }, [sel, cadre]); const c = await p.context().newCDPSession(p); await c.send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } }); const r = await c.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: b.x, y: b.y + b.dy, width: b.width, height: b.height, scale: n } }); fs.writeFileSync(path.join(SORTIE, nom + ".png"), Buffer.from(r.data, "base64")); await c.send("Emulation.setDefaultBackgroundColorOverride", {}); boites[nom] = { x: Math.round(b.x - b.fx), y: Math.round(b.y - b.fy), l: b.width, h: b.height }; };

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
  async groupe(nav, suite) {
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
      if (suite) { if (nom === "tous") await suite(p); continue; }
      await prend(p, "groupe-" + nom, A);
      if (nom === "laurent") for (const [n, k] of [["alpes", 1], ["sci", 2]]) boites["groupe-n-" + n] = await p.evaluate((i) => { const a = document.querySelectorAll(".sb-sidebar .sb-nav")[2].children[i].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, k);
      boites["groupe-n-holding"] = await p.evaluate(() => { const a = document.querySelector(".sb-workspace").getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; });
    }
  },
  /** Film 3 : la même « Demande client », avec un rendez-vous à trouver. rdv-0 la fenêtre et la demande ; puis des morceaux : rdv-j1 à j3 un agenda de plus vérifié, rdv-j4 le rendez-vous posé, rdv-reponse la réponse rédigée, rdv-envoyee le bouton après le clic. */
  async rdv(nav) {
    const { p, A, note, ligne } = await rendezVous(nav);
    const VIDE = [null, null, null, null, null]; for (let k = 0; k < 3; k++) await ligne(k, VIDE);
    await note("Demande reçue à 9 h 04", ["Bonjour,", "Pouvez-vous passer la semaine prochaine", "pour prendre les mesures de la salle de réunion\u00a0?", "Anne-Marie Roux"], ["Roux Conseil", "Rendez-vous"]);
    await p.addStyleTag({ content: "#ec .platform-leave-summary{height:191px!important} #ec .platform-calendar,#ec .platform-actions{background:#fff} #ec .platform-actions{border-radius:0 0 11px 11px}" });
    await isole(p, A); await cale(p, A); await p.waitForTimeout(600); await prend(p, "rdv-0", A);
    const J = JOURS;
    for (let k = 0; k < 3; k++) { await ligne(k, J[k]); await morceau(p, "rdv-j" + (k + 1), "#ec .platform-calendar", A); }
    await POSE_RDV(p);
    await morceau(p, "rdv-j4", "#ec .platform-calendar", A);
    await note("Réponse rédigée", ["Bonjour Madame Roux,", "Maya Martin peut passer lundi 23 novembre à 10\u00a0h", "pour prendre les mesures de la salle de réunion.", "Alice Morel"], ["Agendas vérifiés", "Fiche retrouvée"]);
    await morceau(p, "rdv-reponse", "#ec .platform-leave-summary", A);
    for (const [n, s] of [["note", ".platform-leave-note"], ["bouton", ".platform-approve"], ["bande", ".platform-leave-summary"], ["agenda", ".platform-calendar"], ["lundi", ".platform-leave-span"]]) boites["rdv-" + n] = await p.evaluate((q) => { const a = document.querySelector("#ec " + q).getBoundingClientRect(), b = document.querySelector("#ec").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, s);
    await p.evaluate(() => { const b = document.querySelector("#ec .platform-approve"); Object.assign(b.style, { width: b.getBoundingClientRect().width + "px", whiteSpace: "nowrap" }); b.lastChild.textContent = "Réponse envoyée"; });
    await morceau(p, "rdv-envoyee", "#ec .platform-approve", A);
  },
  /** Film 3, « Votre équipe est prête » : la même fenêtre pendant l'entraînement de Rémi. La mention « Envois fermés : rien ne part. » est celle de /formation. La mention et le bouton sont pris de très près. */
  async essai(nav) {
    const { p, A, note, ligne } = await rendezVous(nav); for (let k = 0; k < 3; k++) await ligne(k, JOURS[k]); await POSE_RDV(p);
    await note("Réponse rédigée", ["Bonjour Madame Roux,", "Maya Martin peut passer lundi 23 novembre à 10\u00a0h", "pour prendre les mesures de la salle de réunion.", "Rémi Lambert"], ["Agendas vérifiés", "Fiche retrouvée"]);
    await p.addStyleTag({ content: "#ec .platform-leave-summary{height:191px!important} #ec .platform-calendar,#ec .platform-actions{background:#fff} #ec .platform-actions{border-radius:0 0 11px 11px} #ec .essai{margin-left:auto;margin-right:16px;font-size:13px;color:#6f7277;white-space:nowrap}" });
    await p.evaluate(() => { const b = document.querySelector("#ec .platform-approve"), m = document.createElement("span"); m.className = "essai"; m.textContent = "Envois fermés\u00a0: rien ne part."; b.before(m); b.style.width = b.getBoundingClientRect().width + "px"; b.style.whiteSpace = "nowrap"; });
    await isole(p, A); await cale(p, A); await p.waitForTimeout(600); await prend(p, "essai", A);
    const dit = (t) => p.evaluate((x) => { document.querySelector("#ec .platform-approve").lastChild.textContent = x; }, t), B = "#ec .platform-approve";
    await loupe(p, "essai-mention", "#ec .essai", A); await loupe(p, "essai-bouton", B, A);
    await dit("Réponse validée"); await loupe(p, "essai-validee", B, A); await dit("Réponse envoyée"); await loupe(p, "essai-envoyee", B, A);
  },
  /** Film 3, version 2 : la fenêtre de Rémi dans chacun de ses états, toujours entière (on n'en montre qu'une zone, par clip-path : rien ne tremble).
      eq-0 rien d'écrit ; eq-a la réponse et le créneau de lundi ; eq-b les mêmes, déplacés à jeudi ; eq-g0 à eq-g3 les paiements du groupe, que Paul valide un à un. */
  async equipe(nav) {
    const { p, A, note, ligne } = await rendezVous(nav), T = (a, h) => ["Bonjour Madame Roux,", `Maya Martin peut passer ${a} à ${h}\u00a0h`, "pour prendre les mesures de la salle de réunion.", "Rémi Lambert"], G = ["Agendas vérifiés", "Fiche retrouvée"];
    for (let k = 0; k < 3; k++) await ligne(k, JOURS[k]); await note("Réponse rédigée", T("lundi 23 novembre", 10), G);
    await p.addStyleTag({ content: "#ec .platform-leave-summary{height:191px!important} #ec .platform-calendar,#ec .platform-actions{background:#fff} #ec .platform-actions{border-radius:0 0 11px 11px} #ec .platform-leave-note{min-width:287px}" });
    await isole(p, A); await cale(p, A); await p.waitForTimeout(600);
    const boite = (nom, sel, k = 0) => p.evaluate(([q, i]) => { const a = document.querySelectorAll("#ec " + q)[i].getBoundingClientRect(), b = document.querySelector("#ec").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [sel, k]).then((b) => { boites[nom] = b; });
    const lignes = (nom) => p.evaluate(() => { const b = document.querySelector("#ec").getBoundingClientRect(); return [...document.querySelector("#ec .platform-leave-note p").childNodes].filter((n) => n.nodeType === 3).map((n) => { const r = document.createRange(); r.selectNodeContents(n); const a = r.getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }); }).then((L) => L.forEach((l, k) => { boites[nom + (k + 1)] = l; }));
    await lignes("eq-la"); await boite("eq-lundi", ".platform-calendar-row:nth-of-type(2) > *", 1).catch(() => {}); await boite("eq-autres", ".platform-actions button"); await boite("eq-note", ".platform-leave-note");
    const rang = (k) => p.evaluate((i) => { const r = document.querySelectorAll("#ec .platform-calendar-row")[1].children[i].getBoundingClientRect(), b = document.querySelector("#ec").getBoundingClientRect(); return { x: r.x - b.x, y: r.y - b.y, l: r.width, h: r.height }; }, k); boites["eq-lundi"] = await rang(1); boites["eq-jeudi"] = await rang(4);
    const texte = (v) => p.evaluate((o) => { document.querySelector("#ec .platform-leave-note p").style.color = o ? "" : "transparent"; }, v);
    await texte(false); await prend(p, "eq-0", A); await texte(true);
    const creneau = (k, t) => p.evaluate(([i, x]) => { const c = document.querySelectorAll("#ec .platform-calendar-row")[1].children[i], s = document.createElement("span"); s.className = "platform-leave-span"; s.style.gridColumn = "span 1"; s.innerHTML = `<span class="platform-leave-bar">${x}</span>`; s.garde = c; c.replaceWith(s); }, [k, t]), rend = (k) => p.evaluate((i) => { const s = document.querySelectorAll("#ec .platform-calendar-row")[1].children[i]; s.replaceWith(s.garde); }, k);
    await creneau(1, "Rendez-vous à 10\u00a0h"); await prend(p, "eq-a", A); await rend(1);
    await note("Réponse rédigée", T("jeudi 26 novembre", 14), G); await lignes("eq-lb"); await creneau(4, "Rendez-vous à 14\u00a0h"); await prend(p, "eq-b", A);
    await FAIT.groupe(nav, async (q) => { const S = ".sb-app-main tbody tr"; let n = 0;
      await q.evaluate(([s, R]) => { const D = "/accueil-sx/avatar-pg.svg", I = [...document.querySelectorAll(".sb-sidebar img")].pop(); I.removeAttribute("srcset"); I.src = D; for (const e of document.querySelectorAll(".sb-sidebar *")) if (!e.children.length) { if (e.textContent === "Alice Morel") e.textContent = "Paul Girard"; else if (e.textContent === "Administration") e.textContent = "Dirigeant"; } for (const i of R) { const c = document.querySelectorAll(s)[i].children[2]; c.querySelector("img").src = D; c.querySelector("span.truncate").textContent = "Paul"; } }, [S, [3, 4, 6]]);
      await q.waitForTimeout(500); await prend(q, "eq-g0", ".sb-app");
      for (const k of [3, 4, 6]) { boites["eq-s" + (n + 1)] = await q.evaluate(([s, i]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [S, k]);
      await q.evaluate(([s, i]) => { const e = document.querySelectorAll(s)[i].children[3].querySelector(".platform-status"); e.className = "platform-status"; e.textContent = "Prête à payer"; for (const x of document.querySelectorAll(".sb-sidebar .sb-nav *")) if (!x.children.length && /^[1-3]$/.test(x.textContent.trim())) { if (x.textContent.trim() === "1") x.style.visibility = "hidden"; else x.textContent = String(+x.textContent - 1); } const B = [...document.querySelectorAll(".platform-payroll-review button")].pop(), w = B.getBoundingClientRect().width; B.style.width = w + "px"; B.style.whiteSpace = "nowrap"; [...B.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim())[0].textContent = "Paiements validés"; }, [S, k]);
      n++; await prend(q, "eq-g" + n, ".sb-app"); }
      boites["eq-payer"] = await q.evaluate(() => { const a = [...document.querySelectorAll(".platform-payroll-review button")].pop().getBoundingClientRect(), b = document.querySelector(".sb-app").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }); });
  },
  /** Film 3 en hauteur : les trois mêmes fenêtres dans la version téléphone de la page d'accueil (page de 550 de large, fenêtre de 452). Sortie : kit/public/ecrans/prete-v.
      va-0, va-a, va-b la demande de Rémi (rien d'écrit, lundi, jeudi) ; va-bouton et va-validee son bouton de près ; vb-0 à vb-4 la facture d'Alice ; vc-0 à vc-3 les paiements de Paul. */
  async equipeV(nav) {
    const { p, A, note, ligne } = await rendezVous(nav, 5, 550), T = (a, h) => ["Bonjour Madame Roux,", `Maya Martin peut passer ${a} à ${h}\u00a0h`, "pour prendre les mesures de la salle de réunion.", "Rémi Lambert"], G = ["", ""];
    await p.evaluate(() => { const R = document.querySelectorAll("#ec .platform-calendar-row"); R[0].remove(); R[2].remove(); });
    await ligne(0, JOURS[1]); await note("Réponse rédigée", T("lundi 23 novembre", 10), G);
    await p.addStyleTag({ content: "#ec .platform-calendar,#ec .platform-actions{background:#fff} #ec .platform-actions{border-radius:0 0 11px 11px} #ec .platform-tags{display:none!important} #ec .platform-leave-note{min-width:0!important;width:100%!important} #ec .platform-leave-note p{font-size:14.6px!important;line-height:22px!important;white-space:nowrap} #ec .platform-leave-bar{justify-content:center!important;padding:0!important;font-size:12.5px!important}" });
    await isole(p, A); await cale(p, A); await p.waitForTimeout(600); if (process.env.VOIR) { await prend(p, "voir-a", A); }
    const place = (nom, sel, k = 0, cadre = A) => p.evaluate(([q, i, c]) => { const a = document.querySelectorAll(q)[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [sel, k, cadre]).then((b) => { boites[nom] = b; });
    const lignes = (nom) => p.evaluate(() => { const b = document.querySelector("#ec").getBoundingClientRect(), N = [...document.querySelector("#ec .platform-leave-note p").childNodes].filter((n) => n.nodeType === 3), q = (n, d) => { const r = document.createRange(); r.setStart(n, d); r.setEnd(n, n.length); const a = r.getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }; return { L: N.map((n) => q(n, 0)), D: q(N[1], "Maya Martin peut passer ".length) }; }).then(({ L, D }) => { L.forEach((l, k) => { boites[nom + (k + 1)] = l; }); boites[nom + "-date"] = D; });
    await lignes("va-la"); for (const [n, s] of [["note", ".platform-leave-note"], ["bande", ".platform-leave-summary"], ["agenda", ".platform-calendar"], ["actions", ".platform-actions"], ["autres", ".platform-actions button"]]) await place("va-" + n, "#ec " + s);
    const rang = (k) => p.evaluate((i) => { const r = document.querySelectorAll("#ec .platform-calendar-row")[0].children[i].getBoundingClientRect(), b = document.querySelector("#ec").getBoundingClientRect(); return { x: r.x - b.x, y: r.y - b.y, l: r.width, h: r.height }; }, k); boites["va-lundi"] = await rang(1); boites["va-jeudi"] = await rang(4);
    const texte = (v) => p.evaluate((o) => { document.querySelector("#ec .platform-leave-note p").style.color = o ? "" : "transparent"; }, v);
    await texte(false); await prend(p, "va-0", A); await texte(true);
    const creneau = (k, t) => p.evaluate(([i, x]) => { const c = document.querySelectorAll("#ec .platform-calendar-row")[0].children[i], s = document.createElement("span"); s.className = "platform-leave-span"; s.style.gridColumn = "span 1"; s.innerHTML = `<span class="platform-leave-bar">${x}</span>`; s.garde = c; c.replaceWith(s); }, [k, t]), rend = (k) => p.evaluate((i) => { const s = document.querySelectorAll("#ec .platform-calendar-row")[0].children[i]; s.replaceWith(s.garde); }, k);
    await creneau(1, "10\u00a0h"); await prend(p, "va-a", A); await rend(1);
    await note("Réponse rédigée", T("jeudi 26 novembre", 14), G); await lignes("va-lb"); await creneau(4, "14\u00a0h"); await prend(p, "va-b", A);
    const B = "#ec .platform-approve"; await p.evaluate(() => { const b = document.querySelector("#ec .platform-approve"); Object.assign(b.style, { width: b.getBoundingClientRect().width + "px", whiteSpace: "nowrap", paddingLeft: 0, paddingRight: 0, justifyContent: "center" }); }); await loupe(p, "va-bouton", B, A);
    await p.evaluate(() => { document.querySelector("#ec .platform-approve").lastChild.textContent = "Réponse validée"; }); await loupe(p, "va-validee", B, A);
    /* Alice */
    const q = await ouvre(nav, 5, 550), O = ".platform-onboarding", N = ".sx-onboarding-checklist"; await isole(q, O); await q.addStyleTag({ content: ".platform-onboarding>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} .sx-onboarding-checklist .group div.shrink-0{height:26px}" });
    const mesure = (nom, sel, k = 0) => q.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, [sel, k, O]).then((b) => { boites[nom] = b; });
    await prend(q, "vb-0", O); await q.evaluate(() => { [...document.querySelectorAll(".platform-onboarding button")].filter((b) => b.textContent.trim() === "Confirmer le contrôle" && b.getBoundingClientRect().width > 0)[0].id = "controle"; }); await mesure("vb-bouton", "#controle"); for (let k = 1; k <= 6; k++) { await mesure("vb-c" + k, N + " .group span[aria-hidden]", k - 1).catch(() => {}); await mesure("vb-e" + k, N + " .group", k - 1); }
    const coche = (k) => q.evaluate(([s, i]) => { const g = [...document.querySelectorAll(s + " .group")], v = g[0].querySelector("span[aria-hidden]"), c = g[i].querySelector("span[aria-hidden]"); c.className = v.className; c.innerHTML = v.innerHTML; const n = document.querySelectorAll(s + " .text-muted-foreground span.font-medium")[0]; n.textContent = String(i + 1); const r = document.querySelectorAll(s + " svg.-rotate-90 circle"), c2 = r[r.length - 1]; c2.style.strokeDashoffset = String(100 * (1 - (i + 1) / 6)); }, [N, k]);
    for (let k = 2; k < 6; k++) { await coche(k); if (k === 2) await q.evaluate(() => { for (const b of document.querySelectorAll(".platform-onboarding button")) if (b.textContent.trim() === "Confirmer le contrôle") { const w = b.getBoundingClientRect().width; b.style.width = w + "px"; b.lastChild.textContent = "Contrôle confirmé"; } }); await prend(q, "vb-" + (k - 1), O); }
    /* Paul */
    const r = await ouvre(nav, 5, 550), P = "#pp"; await r.evaluate(() => { const e = [...document.querySelectorAll(".platform-app")].find((x) => x.textContent.includes("Paiements à venir")); e.id = "pp";
      const t = (x, v) => { const n = [...x.childNodes].filter((y) => y.nodeType === 3 && y.textContent.trim()); if (n.length) { n[0].textContent = v; n.slice(1).forEach((y) => y.remove()); } else x.textContent = v; }, L = [["10", "Mobilier · Atelier Bertin"], ["11", "Travaux · Étanchéité Morel"], ["15", "Véhicules · Loca Pro"]], R = [...e.querySelectorAll("tbody tr")];
      R.slice(3).forEach((x) => x.remove()); R.slice(0, 3).forEach((tr, k) => { const td = tr.children, dt = td[0].querySelector(".platform-date"); t(dt.querySelector("strong") || dt, L[k][0]); td[0].querySelector("span.truncate").textContent = L[k][1]; for (const s of tr.querySelectorAll(".platform-status")) { s.className = "platform-status is-muted"; s.textContent = "À valider"; } });
      const v = e.querySelector(".platform-payroll-review"), b = [...v.querySelectorAll("button")]; t(b[b.length - 1], "Valider les paiements"); });
    await r.addStyleTag({ content: "#pp thead,#pp .platform-payroll-review .platform-agent-label,#pp .platform-payroll-review .platform-agent-note{display:none!important} #pp,#pp *{min-height:0!important} #pp{height:auto!important} #pp .platform-date>*:not(strong){font-size:9.6px!important} #pp .platform-payroll-review{flex:none!important;margin:14px 16px 16px!important}" });
    await r.evaluate(() => { for (let e = document.querySelector("#pp tbody"); e.id !== "pp"; e = e.parentElement) Object.assign(e.style, { flex: "none", height: "auto", maxHeight: "none" }); });
    await isole(r, P); await cale(r, P); await r.waitForTimeout(500); await prend(r, "vc-0", P);
    for (let k = 0; k < 3; k++) { await r.evaluate((i) => { const e = document.querySelectorAll("#pp tbody tr")[i]; for (const s of e.querySelectorAll(".platform-status")) { s.className = "platform-status"; s.textContent = "Prête à payer"; } const B = [...document.querySelectorAll("#pp .platform-payroll-review button")].pop(), w = B.getBoundingClientRect().width; Object.assign(B.style, { width: w + "px", whiteSpace: "nowrap" }); [...B.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim())[0].textContent = "Paiements validés"; }, k); await prend(r, "vc-" + (k + 1), P); }
    for (let k = 0; k < 3; k++) boites["vc-r" + (k + 1)] = await r.evaluate((i) => { const a = document.querySelectorAll("#pp tbody tr")[i].getBoundingClientRect(), b = document.querySelector("#pp").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; }, k);
    boites["vc-payer"] = await r.evaluate(() => { const a = [...document.querySelectorAll("#pp .platform-payroll-review button")].pop().getBoundingClientRect(), b = document.querySelector("#pp").getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, l: a.width, h: a.height }; });
  },
  /** Film 3 : la fiche du client, avec la suite du rendez-vous dans « Activité ». */
  async suivi(nav) {
    const p = await ouvre(nav, 3), A = ".sb-app"; await SCI(p); await isole(p, A); await cale(p, A);
    await p.evaluate((L) => { const li = [...document.querySelectorAll(".sb-timeline li")]; li.slice(L.length).forEach((e) => e.remove()); const svg = li.map((e) => e.querySelector(".sb-timeline-dot").innerHTML); L.forEach(([ico, fort, suite, sous], k) => { const e = li[k]; e.querySelector("p").innerHTML = `<strong>${fort}</strong> ${suite}`; e.querySelector("small").textContent = sous; e.querySelector(".sb-timeline-dot").innerHTML = svg[ico]; }); },
      [[0, "Rendez-vous demandé", "par Anne-Marie Roux", "Courriel · 9 h 04"], [4, "Agendas vérifiés", "pour Adam, Maya et Paul", "Agenda · 9 h 04"], [3, "Réponse envoyée", "après l'accord d'Alice", "Courriel · 9 h 06"], [6, "Rendez-vous noté", "chez Maya, lundi à 10 h", "Agenda · 9 h 06"], [2, "Fiche complétée", "avec le rendez-vous", "Ventes · 9 h 06"]]);
    await cache(p, ".sb-timeline li"); await prend(p, "suivi", A); await cache(p, ".sb-timeline li", false); for (let k = 1; k <= 5; k++) await morceau(p, "suivi-a" + k, `.sb-timeline li:nth-child(${k})`, A);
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
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,**(dict(lossless=True,quality=60) if 'facture' in f or 'rdv-' in f or 'essai-' in f or 'prete-v/v' in f else dict(quality=93))); os.remove(f)", SORTIE]); const f = path.join(SORTIE, "boites.json"), avant = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; fs.writeFileSync(f, JSON.stringify({ ...avant, ...boites }, null, 1)); process.exit(rate ? 1 : 0);
})();
