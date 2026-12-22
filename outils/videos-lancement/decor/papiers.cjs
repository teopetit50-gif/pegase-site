// Les mots imprimés sur le bloc et sur la fiche, en PNG transparents, posés ensuite sur les volumes par bloc.py. usage : node papiers.cjs <dossier de sortie>
const { chromium } = require("playwright"), { writeFileSync, mkdirSync, unlinkSync } = require("node:fs"), OUT = process.argv[2]; mkdirSync(OUT, { recursive: true });
const mot = (t) => [1200, 260, `<p style="font:560 176px/260px G;letter-spacing:-.035em">${t}</p>`];
const PAGES = {
  paiements: mot("Paiements"), factures: mot("Factures"), devis: mot("Devis"), contrats: mot("Contrats"),
  fiche: [1700, 460, `<p style="font:600 392px/460px G;letter-spacing:-.055em">1<s></s>032,48<b>€</b></p>`],
  valider: [1400, 420, `<p style="font:600 232px/420px G;letter-spacing:-.035em;color:#fff;text-align:center">Valider</p>`],
  embleme: [960, 960, `<img src="file://${__dirname}/../kit/public/logo/omega-blanc.png" style="position:absolute;width:1100px;left:-70px;top:-71px">`],
};
(async () => { const nav = await chromium.launch(), page = await nav.newPage();
  for (const [nom, [l, h, c]] of Object.entries(PAGES)) {
    writeFileSync(`${OUT}/p.html`, `<meta charset="utf-8"><style>@font-face{font-family:G;font-weight:100 900;src:url(file://${__dirname}/../kit/public/polices/Geist.woff2)}*{margin:0}body{width:${l}px;height:${h}px;overflow:hidden;position:relative;color:#232221;white-space:nowrap}s{display:inline-block;width:.16em}b{font-weight:500;margin-left:.12em;color:#8b857d}</style>${c}`);
    await page.setViewportSize({ width: l, height: h }); await page.goto(`file://${OUT}/p.html`); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(80); await page.screenshot({ path: `${OUT}/${nom}.png`, omitBackground: true }); }
  await nav.close(); unlinkSync(`${OUT}/p.html`); })();
