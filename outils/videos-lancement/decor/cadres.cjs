// Pose la phrase sur chaque image fixe : même place, même taille, d'un bout à l'autre. usage : node cadres.cjs <dossier des images> <dossier de sortie>
const { chromium } = require("playwright"), { writeFileSync, mkdirSync, existsSync } = require("node:fs"), [, , IN, OUT] = process.argv; mkdirSync(OUT, { recursive: true });
const TEXTES = { 1: ["Un ERP", "range."], 2: ["Un ERX", "exécute."], 3: ["La facture trouve", "son paiement."], 4: ["Le travail avance", "sans vous."], 5: ["Vous décidez."], 6: ["Parlons de", "votre entreprise."] }, NUIT = [2, 3];
(async () => { const nav = await chromium.launch(), page = await nav.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [n, t] of Object.entries(TEXTES)) { if (!existsSync(`${IN}/cadre-${n}.png`)) continue;
    writeFileSync(`${OUT}/c.html`, `<meta charset="utf-8"><style>@font-face{font-family:G;font-weight:100 900;src:url(file://${__dirname}/../kit/public/polices/Geist.woff2)}*{margin:0}body{width:1920px;height:1080px;overflow:hidden;background:url(file://${IN}/cadre-${n}.png) 0 0/1920px 1080px}
      p{position:absolute;left:132px;top:0;height:1080px;display:flex;flex-direction:column;justify-content:center;font:570 88px/98px G;letter-spacing:-.045em;color:${NUIT.includes(+n) ? "#fff" : "#1b1b1d"};white-space:nowrap}</style><p>${t.map((x) => `<span>${x}</span>`).join("")}</p>`);
    await page.goto(`file://${OUT}/c.html`); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(120); await page.screenshot({ path: `${OUT}/cadre-${n}.png` }); }
  await nav.close(); require("node:fs").unlinkSync(`${OUT}/c.html`); })();
