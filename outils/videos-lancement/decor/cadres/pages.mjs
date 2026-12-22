// node decor/cadres/pages.mjs : photographie chaque feuille de pages.html vers decor/objets/pages/c-<nom>.png
import { createRequire } from "module"; import path from "path"; import { fileURLToPath } from "url";
const ici = path.dirname(fileURLToPath(import.meta.url)), { chromium } = createRequire(import.meta.url)("playwright");
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 3440, height: 2200 } }); await p.goto("file://" + path.join(ici, "pages.html")); await p.evaluate(() => document.fonts.ready);
for (const s of await p.$$("section")) await s.screenshot({ path: path.join(ici, "../objets/pages", `c-${await s.getAttribute("id")}.png`) });
await b.close();
