// Images isolées en un seul navigateur, bien plus rapide que images.sh quand il y en a plusieurs. À lancer depuis kit/.
// usage : node ../outils/images.mjs <Composition> <dossier> <seconde> <seconde> …     → <dossier>/f<image base 30>.jpg
import { createRequire } from "node:module"; import path from "node:path"; import fs from "node:fs";
const req = createRequire(path.resolve("package.json")); const { bundle } = req("@remotion/bundler"), { openBrowser, renderStill, selectComposition } = req("@remotion/renderer");
const [comp, out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const exe = fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, chromiumOptions = { gl: "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: `/tmp/paquet-${comp}-${process.pid}` });
const nav = await openBrowser("chrome", { browserExecutable: exe, chromiumOptions });
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: nav }); const file = [...ts]; let ko = 0;
await Promise.all(Array.from({ length: Number(process.env.N ?? 3) }, async () => { while (file.length) { const s = file.shift(), n = Math.round(Number(s) * 30);
  try { await renderStill({ composition, serveUrl, puppeteerInstance: nav, output: path.join(out, `f${n}.jpg`), frame: Math.min(composition.durationInFrames - 1, Math.round(Number(s) * composition.fps)), imageFormat: "jpeg", jpegQuality: 92, chromiumOptions, overwrite: true, logLevel: "error" }); }
  catch (e) { ko++; console.log(`${s} s : échec`, String(e).slice(0, 400)); } } }));
await nav.close({ silent: true }); fs.rmSync(`/tmp/paquet-${comp}-${process.pid}`, { recursive: true, force: true }); console.log(`${ts.length - ko} images dans ${out}`); process.exit(ko ? 1 : 0);
