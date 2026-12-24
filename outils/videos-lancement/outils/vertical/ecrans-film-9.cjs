/* Film 9 en hauteur : les vrais composants de la page d'accueil, ouverts dans une largeur de téléphone (436 au lieu de 840).
   Sur téléphone, la page réduit cette fenêtre au lieu de la recomposer : son texte y devient trop petit pour un film. Ici le composant reste le vrai, seule sa largeur change,
   et son extrait passe en panneau, en bas de la fenêtre.
   node ecrans-film-9.cjs http://localhost:3977 ../../kit/public/ecrans/attend-v      (le site : voir ecrans-telephone.cjs) */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [, , BASE, SORTIE] = process.argv, SURES = /^(127\.0\.0\.1|localhost)$/, boites = {}, A = ".platform-onboarding", N = ".sx-onboarding-checklist", P = ".platform-passport", LARGE = 436, PANNEAU = 416;
const ouvre = async (nav, ech) => { const c = await nav.newContext({ viewport: { width: 1440, height: 1200 }, deviceScaleFactor: ech, locale: "fr-FR", reducedMotion: "reduce" }); await c.route((u) => !SURES.test(u.hostname), (r) => r.abort()); const p = await c.newPage(); await p.goto(BASE + "/", { waitUntil: "load", timeout: 90000 });
  await p.addStyleTag({ content: "nextjs-portal,.sx-navbar-sticky{display:none!important} *{animation:none!important;transition:none!important}" }); await p.waitForTimeout(900); return p; };
const isole = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); for (let q = e.parentElement; q; q = q.parentElement) Object.assign(q.style, { background: "transparent", boxShadow: "none", border: "none", backdropFilter: "none", overflow: "visible" }); document.documentElement.style.background = "transparent"; const st = document.createElement("style"); st.textContent = `body *{visibility:hidden} ${s},${s} *{visibility:visible}`; document.head.append(st); e.scrollIntoView({ block: "center" }); }, sel);
const place = async (p, nom, sel, k, cadre) => { boites[nom] = await p.evaluate(([s, i, c]) => { const a = document.querySelectorAll(s)[i].getBoundingClientRect(), b = document.querySelector(c).getBoundingClientRect(), n = (v) => Math.round(v * 100) / 100; return { x: n(a.x - b.x), y: n(a.y - b.y), l: n(a.width), h: n(a.height) }; }, [sel, k, cadre]); };
const prend = async (p, nom, sel) => { await p.waitForTimeout(250); await (await p.$(sel)).screenshot({ path: path.join(SORTIE, nom + ".png"), omitBackground: true }); await place(p, nom, sel, 0, sel); };
const ETROIT = `${A}{width:${LARGE}px!important} ${A}>.platform-app{-webkit-mask-image:none!important;mask-image:none!important} ${N} .group div.shrink-0{height:26px}`;
/** La fenêtre, sans l'extrait : l'étape 3 ouverte, puis confirmée, puis les trois dernières coches. */
const fenetre = async (nav) => {
  const p = await ouvre(nav, 5); await isole(p, A); await p.addStyleTag({ content: ETROIT + `${P}{display:none!important}` }); await prend(p, "fenetre-0", A);
  for (let k = 1; k <= 6; k++) await place(p, "case-" + k, `${N} .group:nth-child(${k}) span[aria-hidden]`, 0, A); for (let k = 1; k <= 6; k++) await place(p, "rang-" + k, `${N} .group:nth-child(${k})`, 0, A);
  const coche = (k) => p.evaluate(([s, i]) => { const g = [...document.querySelectorAll(s + " .group")], v = g[0].querySelector("span[aria-hidden]"), c = g[i].querySelector("span[aria-hidden]"); c.className = v.className; c.innerHTML = v.innerHTML; document.querySelectorAll(s + " .text-muted-foreground span.font-medium")[0].textContent = String(i + 1); const r = document.querySelectorAll(s + " svg.-rotate-90 circle"); r[r.length - 1].style.strokeDashoffset = String(100 * (1 - (i + 1) / 6)); }, [N, k]);
  for (let k = 2; k < 6; k++) { await coche(k); if (k === 2) await p.evaluate((s) => { for (const b of document.querySelectorAll(s + " button")) if (b.textContent.trim() === "Confirmer le contrôle") { b.style.width = b.getBoundingClientRect().width + "px"; b.lastChild.textContent = "Contrôle confirmé"; } }, A); await prend(p, "fenetre-" + (k - 1), A); }
};
/** L'extrait en panneau, avec son bouton, une ligne survolée à la fois. */
const panneau = async (nav) => {
  const p = await ouvre(nav, 6); await p.addStyleTag({ content: `${P}{width:${PANNEAU}px!important;transform:none!important}` }); await isole(p, P); await prend(p, "panneau", P); await place(p, "bouton", P + " button", 0, P);
  for (let k = 0; k < 5; k++) { await p.evaluate(([s, i]) => document.querySelectorAll(s + " dl>div").forEach((e, j) => Object.assign(e.style, j === i ? { background: "#f5f5f5", boxShadow: "0 0 0 4px #f5f5f5", borderRadius: "2px" } : { background: "", boxShadow: "" })), [P, k]); await prend(p, "ligne-" + (k + 1), P); await place(p, "l" + (k + 1), P + " dl>div", k, P); }
};
/** Son bouton seul, en très grand : douze points par pixel. Sa place est celle de « bouton », dans le panneau. */
const bouton = async (nav) => {
  const p = await ouvre(nav, 12), B = P + " button"; await p.addStyleTag({ content: `${P}{width:${PANNEAU}px!important;transform:none!important}` }); await isole(p, B); await prend(p, "bouton-0", B);
  await p.evaluate((s) => { const b = document.querySelector(s); b.style.width = b.getBoundingClientRect().width + "px"; b.lastChild.textContent = "Contrôle confirmé"; }, B); await prend(p, "bouton-1", B);
};
/** L'extrait pendant la lecture, en colonne étroite, vide puis rempli. */
const lecture = async (nav) => {
  const p = await ouvre(nav, 6); await p.addStyleTag({ content: `${P}{width:225px!important;transform:none!important} ${P} button{display:none!important} [data-vide] dd{opacity:0!important}` }); await p.evaluate((s) => { document.querySelector(s + " p").textContent = "Omega lit la facture reçue et relève ses champs."; }, P);
  await isole(p, P); await prend(p, "lu-1", P); for (let k = 0; k < 5; k++) await place(p, "v" + (k + 1), P + " dd", k, P); await p.evaluate((s) => { document.querySelector(s).dataset.vide = "1"; }, P); await prend(p, "lu-0", P);
};
/** L'écriture à valider, dans le même panneau. */
const ecriture = async (nav) => {
  const p = await ouvre(nav, 6);
  await p.evaluate(([s, l]) => { const e = document.querySelector(s), dl = e.querySelector("dl"), m = dl.children[0]; Object.assign(e.style, { width: l + "px", transform: "none" }); e.querySelector(".platform-agent-label").lastChild.textContent = " Écriture proposée"; e.querySelector("p").textContent = "Facture Papeteries Dumas, 12 nov. 2026."; dl.replaceChildren(...[["6064 · Fournitures", "Débit · 2 080,00 €"], ["44566 · TVA déductible", "Débit · 416,00 €"], ["401 · Papeteries Dumas", "Crédit · 2 496,00 €"]].map(([a, b]) => { const n = m.cloneNode(true); n.querySelector("dt").textContent = a; n.querySelector("dd").textContent = b; return n; })); e.querySelector("button").lastChild.textContent = "Valider l'écriture"; }, [P, PANNEAU]);
  await isole(p, P); await prend(p, "ecriture-1", P); for (let k = 0; k < 3; k++) await place(p, "e" + (k + 1), P + " dl>div", k, P); await place(p, "e4", P + " button", 0, P);
  await p.addStyleTag({ content: `${P} dl>div *,${P} button,${P} button *{visibility:hidden!important}` }); await prend(p, "ecriture-0", P);
};
(async () => { fs.mkdirSync(SORTIE, { recursive: true }); const nav = await chromium.launch(); await Promise.all([fenetre(nav), panneau(nav), bouton(nav), lecture(nav)]); await ecriture(nav); await nav.close();
  execFileSync("python3", ["-c", "import sys,glob,os\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'):\n  Image.open(f).save(f[:-4]+'.webp',method=4,lossless=True,quality=60); os.remove(f)", SORTIE]);
  fs.writeFileSync(path.join(SORTIE, "boites.json"), JSON.stringify(boites, null, 1) + "\n"); console.log(Object.entries(boites).map(([k, b]) => `${k} ${b.x},${b.y} ${b.l}x${b.h}`).join("\n")); })();
