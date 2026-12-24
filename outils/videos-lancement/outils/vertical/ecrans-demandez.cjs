/* Film 7 en hauteur : les vrais écrans de l'accueil dans leur mise en page de téléphone (fenêtre de 550 de large).
   node ecrans-demandez.cjs http://localhost:3977 ../../kit/public/ecrans/demandez-v [tresorerie reserve accord reponse]
   LE SITE : le commit 330ae0e2 (23/12/2026). Depuis 83f87f6e, l'accueil montre sur téléphone la fenêtre de bureau en réduction : illisible dans un film en hauteur.
     git worktree add --detach <dossier> 330ae0e2 ; npm ci ; voir ecrans-telephone.cjs pour la suite.
   Ce qui est réglé dans la page avant la photo : la légende de la trésorerie, que la page cache sur téléphone, revient sous le graphique ;
   les paiements et la fiche perdent leur bandeau du bas et leurs onglets, faute de hauteur. Les textes sont ceux du film large. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [, , BASE, SORTIE, ...VEUT] = process.argv, boites = {}, details = {};
const n2 = (v) => Math.round(v * 100) / 100;
const ouvre = async (nav, ech, larg = 550) => {
  const ctx = await nav.newContext({ viewport: { width: larg, height: 1600 }, deviceScaleFactor: ech, locale: "fr-FR", reducedMotion: "reduce" });
  await ctx.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (r) => r.abort());
  const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "load", timeout: 90000 });
  await p.addStyleTag({ content: "nextjs-portal,.sx-navbar-sticky{display:none!important} *{animation:none!important;transition:none!important}" }); await p.waitForTimeout(900); return p;
};
const isole = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); for (let q = e.parentElement; q; q = q.parentElement) Object.assign(q.style, { background: "transparent", boxShadow: "none", border: "none", backdropFilter: "none", overflow: "visible" }); document.documentElement.style.background = "transparent"; const st = document.createElement("style"); st.textContent = `body *{visibility:hidden} ${s},${s} *{visibility:visible}`; document.head.append(st); e.scrollIntoView({ block: "center" }); }, sel);
const place = (p, sel, cadre, k = 0) => p.evaluate(([s, c, i]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(); return [a.x - b.x, a.y - b.y, a.width, a.height]; }, [sel, cadre, k]).then((v) => v.map(n2));
const prend = async (p, nom, sel, cadre) => { const e = await p.$(sel); if (!e) throw new Error(nom + " : " + sel); await p.waitForTimeout(250); await e.screenshot({ path: path.join(SORTIE, nom + ".png"), omitBackground: true }); const [x, y, l, h] = await place(p, sel, cadre || sel); boites[nom] = { x, y, l, h }; };
const cache = (p, sel, oui = true) => p.evaluate(([s, o]) => document.querySelectorAll(s).forEach((e) => { for (const x of [e, ...e.querySelectorAll("*")]) x.style.visibility = o ? "hidden" : ""; }), [sel, oui]);

const S = '[data-slot="chart-card"]:has([data-slot="budget-flow-chart-plot"])', PL = S + ' [data-slot="budget-flow-chart-plot"]', ST = S + ' [data-slot="budget-flow-chart-stat"]';
/** La trésorerie, avec sa légende sous le graphique : les sources à gauche, les dépenses à droite. */
const compte = async (nav, ech) => {
  const p = await ouvre(nav, ech);
  await p.evaluate(([s, pl]) => {
    const c = document.querySelector(s), leg = c.querySelector('[data-slot="budget-flow-chart-legend-item"]').parentElement, graph = c.querySelector(pl).parentElement;
    c.querySelector('[data-slot="budget-flow-chart-tooltip"]').remove(); [...c.querySelector(pl).children].forEach((e) => { if (e.tagName !== "svg") e.remove(); });
    graph.after(leg); leg.className = "legende"; c.style.height = "auto"; for (let q = graph.parentElement; q !== c; q = q.parentElement) q.style.height = "auto";
  }, [S, PL.slice(S.length + 1)]);
  await p.addStyleTag({ content: `${S} .legende{display:grid!important;grid-template-rows:repeat(3,32px);gap:0!important;grid-auto-flow:column;grid-template-columns:204px 1fr;align-items:center;margin:6px 0 -10px;width:100%} ${S} .legende button{display:flex!important;align-items:center;gap:8px} ${S} .legende button span{font-size:14px!important} ${S} [data-slot="budget-flow-chart-badge"]{width:44px!important;left:8px!important;padding:0!important;height:23px!important;line-height:23px!important;font-size:16px!important} ${S} [data-slot="budget-flow-chart-badge"] *{font-size:16px!important;line-height:23px!important}` });
  await p.waitForTimeout(400); await isole(p, S); return p;
};
const FAIT = {
  /** Vide, puis le montant qui monte, puis un chemin en couleur à la fois. 0 abonnements → loyers, 3 acomptes → salaires, 4 factures → salaires. */
  async tresorerie(nav) {
    const p = await compte(nav, 4), st = await p.addStyleTag({ content: `${PL} [data-flow]{opacity:0!important}` }), Q = ST + ":nth-child(1)";
    const de = (k) => `${PL} [data-flow="${k}"]`; for (let k = 0; k < 6; k++) boites["legende-" + k] = Object.fromEntries((await place(p, S + " .legende button", S, k)).map((v, i) => ["xylh"[i], v])); boites.graphique = Object.fromEntries((await place(p, PL, S)).map((v, i) => ["xylh"[i], v]));
    for (let k = 0; k < 6; k++) boites["bloc-" + k] = Object.fromEntries((await place(p, `${S} [data-bar="${k}"]`, S)).map((v, i) => ["xylh"[i], v]));
    await p.evaluate((q) => { const e = document.querySelector(q); e.style.width = "92px"; e.children[1].style.opacity = 0; }, Q); await prend(p, "compte-vide", S); await p.evaluate((q) => { document.querySelector(q).children[1].style.opacity = 1; }, Q);
    for (let k = 0; k <= 12; k++) { const v = 68.4 * (1 - Math.pow(1 - k / 13, 2.2)); await p.evaluate(([q, x]) => { document.querySelector(q).children[1].textContent = x; }, [Q, v.toFixed(2).replace(".", ",") + " k€"]); await prend(p, "compte-" + k, Q + " > :nth-child(2)", S); }
    await p.evaluate((q) => { document.querySelector(q).children[1].textContent = "68,40 k€"; }, Q);
    for (const [nom, L] of Object.entries({ tous: [0, 1, 2, 3, 4], loyers: [0], acomptes: [3], factures: [4], salaires: [3, 4] })) { await st.evaluate((e, x) => { e.textContent = x; }, `${PL} [data-flow]{opacity:.13!important} ${L.map(de).join(",")}{opacity:1!important}`); await prend(p, "chemin-" + nom, S); }
  },
  /** Le montant de la réserve, assez net pour le voir de tout près. */
  async reserve(nav) { const p = await compte(nav, 10); await p.evaluate((q) => { document.querySelector(q).style.width = "92px"; }, ST + ":nth-child(1)"); /* la même colonne que la photo d'ensemble */ await prend(p, "reserve", ST + ":nth-child(2)", S); },
  /** Les paiements des trois sociétés : vides, pleins, pâles. Sur téléphone, la page ne garde que la facture et son statut. */
  async accord(nav) {
    const p = await ouvre(nav, 4), A = "#paiements", R = A + " tbody tr";
    await p.evaluate(() => { const a = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")); a.id = "paiements"; Object.assign(a.style, { width: "392px", minWidth: "0" }); a.querySelector(".platform-payroll-review").remove(); [...a.querySelectorAll("col")].forEach((c, k) => c.style.setProperty("width", ["258px", "134px", "0", "0", "0"][k], "important")); const b = a.querySelector("tbody"), r = b.children[0]; for (let k = 0; k < 2; k++) b.append(r.cloneNode(true)); for (let q = b; q !== a.parentElement; q = q.parentElement) Object.assign(q.style, { flex: "none", height: "auto", minHeight: "0", maxHeight: "none" }); });
    await isole(p, A);
    await p.evaluate((L) => { [...document.querySelectorAll("#paiements tbody tr")].forEach((tr, k) => { const [j, f, ok] = L[k], T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); }, dt = tr.querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); tr.children[0].querySelector("span.truncate").textContent = f; const s = tr.children[3].querySelector(".platform-status"); s.className = "platform-status" + (ok ? "" : " is-muted"); s.textContent = ok ? "Prête à payer" : "À valider"; }); },
      [["07", "Loyer · SCI des Quais", 1], ["07", "Fournitures · Papeteries Dumas", 1], ["09", "Emballages · Cartons Vidal", 1], ["10", "Mobilier · Atelier Bertin", 0], ["11", "Travaux · Étanchéité Morel", 0], ["11", "Énergie · Contrat annuel", 1], ["15", "Véhicules · Loca Pro", 0]]);
    await p.waitForTimeout(400); for (let k = 1; k <= 7; k++) boites["accord-l" + k] = Object.fromEntries((await place(p, R, A, k - 1)).map((v, i) => ["xylh"[i], v]));
    await prend(p, "accord-plein", A); await cache(p, R); await prend(p, "accord-vide", A); await cache(p, R, false);
    await p.evaluate((s) => document.querySelectorAll(s).forEach((e) => { for (const td of e.children) { for (const n of [...td.childNodes]) if (n.nodeType === 3 && n.textContent.trim()) { const w = document.createElement("span"); n.replaceWith(w); w.append(n); } for (const x of td.children) x.style.opacity = .22; } }), R); await prend(p, "accord-pale", A);
  },
  /** La fiche du client : la réponse, mot à mot, puis son activité, ligne à ligne. */
  async reponse(nav) {
    const p = await ouvre(nav, 4), A = ".sb-app"; await isole(p, A);
    await p.addStyleTag({ content: `${A} .sb-record-header,${A} .sb-record-tabs,${A} .sb-record-main > .sb-block,${A} .sb-earnings{display:none!important} ${A} .sb-record-side{display:block!important;padding-top:4px!important} ${A} .sb-record-side > *:not(:has(.sb-timeline)){display:none!important} ${A} .sb-record-bar{padding-bottom:12px!important}` });
    await p.evaluate(([rep, L]) => {
      const noeud = (d, t) => { const w = document.createTreeWalker(document.querySelector(".sb-app"), NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.textContent.includes(d)) { w.currentNode.textContent = t; return w.currentNode.parentElement; } throw new Error(d); };
      noeud("Roux Conseil ·", "Roux Conseil · Maison Laurent SAS"); noeud("Résumé de l'IA", "Réponse de l'IA");
      const r = noeud("a signé son devis", ""); r.innerHTML = rep.split(" ").map((m) => `<span class="mot">${m}</span>`).join(" "); r.id = "reponse";
      const li = [...document.querySelectorAll(".sb-timeline li")], svg = li.map((e) => e.querySelector(".sb-timeline-dot").innerHTML); li.slice(L.length).forEach((e) => e.remove());
      L.forEach(([ico, fort, suite, sous], k) => { const e = li[k]; e.querySelector("p").innerHTML = `<strong>${fort}</strong> ${suite}`; e.querySelector("small").textContent = sous; e.querySelector(".sb-timeline-dot").innerHTML = svg[ico]; });
    }, ["La livraison de Roux Conseil est planifiée le jeudi 26 novembre. Le matériel est commandé chez Papeteries Dumas et les 18 articles sont réservés.", [[0, "Devis signé", "par Anne-Marie Roux", "Signature électronique · 28 oct."], [1, "Acompte rapproché", "avec le devis", "Banque · 30 oct."], [3, "Matériel commandé", "chez Papeteries Dumas", "Achats · 2 nov."], [4, "Stock réservé", "pour 18 articles, selon le devis", "Stock · 3 nov."], [6, "Livraison planifiée", "le jeudi 26 novembre", "Agenda · 3 nov."]]]);
    await p.waitForTimeout(500); const M = "#reponse .mot, .sb-timeline li"; await prend(p, "reponse-plein", A); await cache(p, M); await prend(p, "reponse-vide", A); await cache(p, M, false);
    details.reponse = await p.evaluate(() => { const b = document.querySelector(".sb-app").getBoundingClientRect(), v = (e) => { const a = e.getBoundingClientRect(); return [a.x - b.x, a.y - b.y, a.width, a.height].map((n) => Math.round(n * 100) / 100); }; return { mots: [...document.querySelectorAll("#reponse .mot")].map(v), lignes: [...document.querySelectorAll(".sb-timeline li")].map(v), points: [...document.querySelectorAll(".sb-timeline .sb-timeline-dot")].map(v), activite: v(document.querySelector(".sb-timeline").parentElement) }; });
  },
};
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(); let rate = 0;
  for (const n of VEUT.length ? VEUT : Object.keys(FAIT)) { try { await FAIT[n](nav); console.log(n, "fait"); } catch (e) { rate++; console.log(n, "RATÉ", String(e).slice(0, 500)); } }
  await nav.close(); if (!process.env.PNG) execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,quality=93); os.remove(f)", SORTIE]);
  for (const [f, v] of [["boites", boites], ["details", details]]) { const g = path.join(SORTIE, f + ".json"), a = fs.existsSync(g) ? JSON.parse(fs.readFileSync(g, "utf8")) : {}; fs.writeFileSync(g, JSON.stringify({ ...a, ...v }, null, f === "boites" ? 1 : 0) + "\n"); }
  process.exit(rate ? 1 : 0);
})();
