// Photographie des pages HTML : node page.js <page.html> <image.png> <largeur> <hauteur> [<page> <image> <l> <h> …]
const { chromium } = require("playwright");
(async () => {
  const nav = await chromium.launch(), a = process.argv.slice(2);
  for (let i = 0; i + 3 < a.length; i += 4) {
    const p = await nav.newPage({ viewport: { width: +a[i + 2], height: +a[i + 3] } });
    await p.goto("file://" + a[i]); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.screenshot({ path: a[i + 1] }); await p.close();
  }
  await nav.close();
})();
