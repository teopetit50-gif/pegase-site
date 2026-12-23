// Images fixes, un seul navigateur : node ../outils/images.mjs <Composition> <dossier> <image,image,…> [échelle]   (depuis kit/)
import { createRequire } from "node:module"; import path from "node:path"; import fs from "node:fs";
const kit = createRequire(path.resolve("package.json")), { bundle } = kit("@remotion/bundler"), { openBrowser, renderStill, selectComposition } = kit("@remotion/renderer");
const [, , id, dossier, liste, ech = "1"] = process.argv; fs.mkdirSync(dossier, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") }), puppeteerInstance = await openBrowser("chrome", { browserExecutable: process.env.CHROME ?? null });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance }); const file = liste.split(",").map(Number);
await Promise.all([0, 1, 2].map(async () => { while (file.length) { const frame = file.shift(); await renderStill({ composition, serveUrl, puppeteerInstance, frame, scale: Number(ech), imageFormat: "jpeg", jpegQuality: 95, output: `${dossier}/${String(frame).padStart(5, "0")}.jpg` }); } }));
await puppeteerInstance.close({ silent: true }); fs.rmSync(serveUrl, { recursive: true, force: true });
