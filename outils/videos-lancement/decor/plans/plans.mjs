// Les plans en images fixes, 1920 × 1080 : node plans/plans.mjs <dossier> <plan>[,…] [échelle] (vitres, bandes, matinee, porte, accord, phrase, fin). Avant : node plans/fenetres.mjs
import { createRequire } from "module"; import path from "path"; import fs from "fs"; import { fileURLToPath } from "url"; import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright"), ici = path.dirname(fileURLToPath(import.meta.url)), [, , out, noms, ech = "1"] = process.argv; fs.mkdirSync(out, { recursive: true });
const s = await serveur(ici), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: +ech }); p.on("pageerror", e => console.log("erreur", e.message));
for (const n of noms.split(",")) { await p.goto(`${s.url}/plans.html?plan=${n}`); await p.waitForFunction("window.pret", null, { timeout: 60000 }); await p.screenshot({ path: path.join(out, n + ".png") }); }
await b.close(); s.fin();
