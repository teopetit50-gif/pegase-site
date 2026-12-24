/* Film 5 en hauteur : la fenêtre des paiements dans la version TÉLÉPHONE de la page d'accueil (page ouverte à 550 de large), puis son menu, avec « Tableau du matin ».
   Mêmes composants, mêmes données que la version large (fonctions `groupe` et `recit` de ecrans.cjs). Rien n'est dessiné à la main.
     node outils/vertical/ecrans-journee.cjs http://localhost:3977 kit/public/ecrans/journee-v
   Le site : la page d'accueil de la branche qui coordonne (celle du film 4 en hauteur). Depuis le 24/12, la version en ligne montre sur téléphone l'écran d'ordinateur réduit, sans cette mise en page.
   Le menu n'est pas affiché sur téléphone : c'est la vraie barre de côté, rendue visible, à la largeur de la fenêtre. La recherche et les sociétés sont enlevées. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [, , BASE, SORTIE] = process.argv, boites = {}, A = ".sb-app";
const boite = (p, sel) => p.evaluate(([s, c]) => { const a = document.querySelector(s).getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; return { x: n(a.x - b.x), y: n(a.y - b.y), l: n(a.width), h: n(a.height) }; }, [sel, A]);
const prend = async (p, nom, sel = A) => { await p.waitForTimeout(200); await (await p.$(sel)).screenshot({ path: path.join(SORTIE, nom + ".png"), omitBackground: true }); boites[nom] = await boite(p, sel); };
const H = 580, LIGNES = [["07", "Loyer · SCI des Quais", 1], ["07", "Fournitures · Papeteries Dumas", 1], ["09", "Emballages · Cartons Vidal", 1], ["10", "Mobilier · Atelier Bertin", 0], ["11", "Travaux · Étanchéité Morel", 0], ["11", "Énergie · Contrat annuel", 1], ["15", "Véhicules · Loca Pro", 0]];
(async () => {
  fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(), ctx = await nav.newContext({ viewport: { width: 550, height: 1200 }, deviceScaleFactor: 5, locale: "fr-FR", reducedMotion: "reduce" });
  await ctx.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (r) => r.abort()); const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "load", timeout: 90000 });
  await p.addStyleTag({ content: "nextjs-portal,.sx-navbar-sticky{display:none!important} *{animation:none!important;transition:none!important}" }); await p.waitForTimeout(700);
  /* seule la fenêtre reste, sur transparent */
  await p.evaluate((s) => { const e = document.querySelector(s); for (let q = e.parentElement; q; q = q.parentElement) Object.assign(q.style, { background: "transparent", boxShadow: "none", border: "none", backdropFilter: "none", overflow: "visible" }); document.documentElement.style.background = "transparent"; const st = document.createElement("style"); st.textContent = `body *{visibility:hidden} ${s},${s} *{visibility:visible}`; document.head.append(st); e.scrollIntoView({ block: "center" }); }, A);
  await p.evaluate(([h, L]) => {
    const app = [...document.querySelectorAll(".platform-app")].find((e) => e.textContent.includes("Paiements à venir")), m = document.querySelector(".sb-app-main"), T = (e, t) => { const n = [...e.childNodes].filter((x) => x.nodeType === 3 && x.textContent.trim()); if (n.length) n[0].textContent = t; else e.append(t); };
    m.innerHTML = ""; [...app.children].forEach((c) => m.appendChild(c)); m.dataset.pane = "1"; Object.assign(document.querySelector(".sb-app").style, { height: h + "px", minHeight: "0" });
    const b = m.querySelector("tbody"), r = b.children[0]; while (b.children.length < L.length) b.append(r.cloneNode(true)); for (let q = b; !q.classList.contains("sb-app-main"); q = q.parentElement) Object.assign(q.style, { flex: "none", height: "auto", maxHeight: "none" });
    [...b.children].forEach((tr, k) => { const [j, f, ok] = L[k], td = tr.children, dt = td[0].querySelector(".platform-date"); T(dt.querySelector("strong") || dt, j); td[0].querySelector("span.truncate").textContent = f; const s = [...tr.querySelectorAll(".platform-status")].pop(); s.className = "platform-status" + (ok ? " is-green" : " is-muted"); T(s, ok ? "Prête à payer" : "À valider"); });
    const v = m.querySelector(".platform-payroll-review"); T(v.querySelector(".platform-agent-label"), "Résumé de l'IA"); v.querySelector("p").textContent = "Vos 3 sociétés dans un seul écran.";
  }, [H, LIGNES]);
  await p.addStyleTag({ content: ".sb-app-main .platform-header-avatars,.sb-app-main .platform-payroll-tools,.sb-app-main .platform-payroll-filters,.sb-app-main th:nth-child(2),.sb-app-main td:nth-child(2),.sb-app-main th:nth-child(3),.sb-app-main td:nth-child(3),.sb-app-main th:nth-child(5),.sb-app-main td:nth-child(5),.sb-app-main .platform-payroll-review .platform-tags,.sb-app-main .platform-payroll-review .platform-actions{display:none!important}" });
  await p.evaluate(() => { const t = document.querySelector(".sb-app-main table"), C = t.querySelectorAll("col"); C[0].style.width = "65%"; C[1].style.width = "35%"; [2, 3, 4].forEach((k) => C[k].remove()); t.style.width = "100%"; });
  const S = (k) => `.sb-app-main tbody tr:nth-child(${k}) .platform-status`, vois = (sel, v) => p.evaluate(([q, x]) => document.querySelectorAll(q).forEach((e) => { for (const y of [e, ...e.querySelectorAll("*")]) y.style.visibility = x; }), [sel, v]);
  if (process.env.VOIR) await prend(p, "voir-1");
  for (let k = 1; k <= 7; k++) await prend(p, "journee-s" + k, `${S(k)}:last-of-type`);
  await vois(".sb-app-main tbody .platform-status", "hidden"); await prend(p, "journee-paiements"); await vois(".sb-app-main tbody .platform-status", "");
  /* le menu : la barre de côté, à la place du tableau */
  await p.addStyleTag({ content: ".sb-app .sb-app-main{display:none!important} .sb-app .sb-sidebar{display:flex!important;flex-direction:column;grid-area:2/1!important;width:auto!important;border-right:0!important;min-height:0}" });
  await p.evaluate(() => { const L = [...document.querySelectorAll(".sb-sidebar .sb-nav-label")].find((e) => e.textContent === "Sociétés"); L.nextElementSibling.remove(); L.remove(); document.querySelector(".sb-sidebar .sb-search").remove();
    document.querySelectorAll(".sb-sidebar .sb-nav li").forEach((e) => e.classList.toggle("is-active", e.textContent.startsWith("Banque")));
    const li = [...document.querySelectorAll(".sb-sidebar .sb-nav li")].find((e) => e.textContent.trim() === "Documents"), n = li.cloneNode(true); n.id = "tableau"; n.querySelector("span").textContent = "Tableau du matin"; n.querySelector("svg").innerHTML = document.querySelector("svg.solar-widget-2-bold").innerHTML; li.after(n); });
  if (process.env.VOIR) await prend(p, "voir-2"); await prend(p, "journee-ligne", "#tableau"); await vois("#tableau", "hidden"); await prend(p, "journee-menu");
  await nav.close(); if (process.env.VOIR) { console.log(JSON.stringify(boites)); return; }
  execFileSync("python3", ["-I", "-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/journee-*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=6,quality=93); os.remove(f)", SORTIE]); fs.writeFileSync(path.join(SORTIE, "boites.json"), JSON.stringify(boites, null, 1));
})();
