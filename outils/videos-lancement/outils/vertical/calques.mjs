/* Les calques que Chrome crée pendant un rendu en continu. Il en faut un seul, du début à la fin : au-delà, un texte posé peut sauter d'un demi-pixel, et une image sortir trouée.
   Depuis kit/ :  npx remotion bundle src/index.ts --out-dir /tmp/paquet-v --log=error
                  node ../outils/vertical/calques.mjs /tmp/paquet-v <Composition> <première image> <dernière image> [nu]   (images à 60 par seconde ; « nu » : fond transparent) */
import { createRequire } from "module"; import fs from "fs"; import os from "os"; import path from "path";
const [serveUrl, id, de, a, nu] = process.argv.slice(2), { openBrowser, renderFrames, selectComposition } = createRequire(path.resolve("package.json"))("@remotion/renderer");
const b = await openBrowser("chrome", { logLevel: "error", browserExecutable: ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find(fs.existsSync), chromiumOptions: { gl: "swangle" } }), inputProps = nu ? { nu: true } : {};
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: b, inputProps, logLevel: "error" }), vus = new Set(), clients = [], trop = new Map(), sortie = fs.mkdtempSync(path.join(os.tmpdir(), "calques-")); let image = -1, releves = 0;
const suit = async () => { for (const p of await b.pages("error", false)) { if (vus.has(p)) continue; vus.add(p); const c = p._client(); clients.push(c);
  c.on("LayerTree.layerTreeDidChange", (e) => { const n = (e.layers || []).filter((x) => x.drawsContent && x.width && x.height).length; if (!n) return; releves++; if (n > 1) trop.set(image, Math.max(n, trop.get(image) || 0)); }); } };
const h = setInterval(() => suit().catch(() => {}), 30);
await renderFrames({ composition, serveUrl, inputProps, puppeteerInstance: b, frameRange: [+de, +a], concurrency: 1, imageFormat: "png", outputDir: sortie, logLevel: "error", onStart: () => {},
  onFrameUpdate: async (_, i) => { image = i; for (const c of clients) { try { await c.send("LayerTree.disable"); await c.send("DOM.enable"); await c.send("LayerTree.enable"); } catch { /* page fermée */ } } } });
clearInterval(h); await new Promise((r) => setTimeout(r, 300)); fs.rmSync(sortie, { recursive: true, force: true });
console.log(releves, "relevés ;", trop.size ? "PLUS D'UN CALQUE (image:nombre) " + [...trop].map(([i, n]) => i + ":" + n).join(" ") : "un seul calque partout"); process.exit(0);
