/* Images d'un film en hauteur, vite : quatre navigateurs de front, 1080 × 1920.
   Depuis kit/ :  npx remotion bundle src/index.ts --out-dir /tmp/paquet-v --log=error
                  node ../outils/vertical/vues.mjs /tmp/paquet-v <Composition> <dossier> <image> <image> …   (images à 60 par seconde) */
import { createRequire } from "module"; import fs from "fs"; import path from "path"; const [serveUrl, id, S, ...I] = process.argv.slice(2); fs.mkdirSync(S, { recursive: true });
const { openBrowser, renderStill, selectComposition } = createRequire(path.resolve("package.json"))("@remotion/renderer"), exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find(fs.existsSync), o = { logLevel: "error", browserExecutable: exe, chromiumOptions: { gl: "swangle" } };
await Promise.all([0, 1, 2, 3].map(async (w) => { const L = I.filter((_, i) => i % 4 === w); if (!L.length) return; const b = await openBrowser("chrome", o), composition = await selectComposition({ serveUrl, id, puppeteerInstance: b, logLevel: "error" });
  for (const f of L) await renderStill({ composition, serveUrl, puppeteerInstance: b, frame: +f, scale: 1, output: `${S}/${f}.png`, imageFormat: "png", overwrite: true, logLevel: "error" }); await b.close({ silent: true }).catch(() => {}); }));
console.log(I.length, "images"); process.exit(0);
