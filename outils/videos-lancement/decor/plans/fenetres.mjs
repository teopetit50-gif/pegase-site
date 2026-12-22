// Les fenêtres de travail, une image par fenêtre, dans fenetres/ : node plans/fenetres.mjs
import { createRequire } from "module"; import path from "path"; import { fileURLToPath } from "url"; import { serveur } from "./serveur.mjs";
const { chromium } = createRequire(import.meta.url)("playwright"), ici = path.dirname(fileURLToPath(import.meta.url)), s = await serveur(ici), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1040, height: 900 } });
p.on("pageerror", e => console.log("erreur", e.message)); await p.goto(s.url + "/fenetres.html"); await p.waitForFunction("window.pret");
for (const e of await p.$$(".f")) await e.screenshot({ path: path.join(ici, "fenetres", await e.getAttribute("id") + ".png"), omitBackground: true });
await b.close(); s.fin();
