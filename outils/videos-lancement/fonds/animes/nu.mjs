// nu.mjs <n> <Composition> <de> <a> : le premier plan seul, sur transparent, 3840×2160 réduit à la volée en 1920×1080 (VERT=1 : 1080×1920, paquet-v, nu/<n>v), alpha prémultiplié, sans perte → nu/<n>/<de>.mkv
import { createRequire } from "module"; import { spawn } from "child_process"; import fs from "fs";
const [n, comp, de, a] = process.argv.slice(2), S = "/tmp/claude-0/s/405638185804/scratchpad/da", D = S + "/f" + n, V = !!process.env.VERT, O = `${S}/nu/${n}${V ? "v" : ""}`, sortie = `${O}/${de.padStart(5, "0")}.mkv`;
if (fs.existsSync(sortie)) process.exit(0); fs.mkdirSync(O, { recursive: true });
const req = createRequire(D + "/outils/videos-lancement/kit/package.json"), { openBrowser, renderFrames, selectComposition } = req("@remotion/renderer");
const b = await openBrowser("chrome", { logLevel: "error", browserExecutable: "/usr/bin/google-chrome", chromiumOptions: { gl: "swangle" } }), inputProps = { nu: true }, serveUrl = D + (V ? "/paquet-v" : "/paquet"), composition = await selectComposition({ serveUrl, id: comp, inputProps, puppeteerInstance: b, logLevel: "error" });
const fin = Math.min(+a, composition.durationInFrames - 1);
const f = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", "60", "-c:v", "png", "-i", "-", "-vf", `format=gbrap,premultiply=inplace=1,scale=${V ? "1080:1920" : "1920:1080"}:flags=area+accurate_rnd,format=gbrap`, "-c:v", "ffv1", "-level", "3", "-g", "1", "-threads", "1", "-f", "matroska", sortie + ".tmp"], { stdio: ["pipe", "inherit", "inherit"] });
const pret = new Map(); let suite = +de, t0 = Date.now(); const pousse = async () => { while (pret.has(suite)) { const x = pret.get(suite); pret.delete(suite++); if (!f.stdin.write(x)) await new Promise((r) => f.stdin.once("drain", r)); } };
let file = Promise.resolve();
await renderFrames({ composition, serveUrl, inputProps, puppeteerInstance: b, outputDir: null, frameRange: [+de, fin], imageFormat: "png", scale: 2, concurrency: 1, muted: true, logLevel: "error", onStart: () => {}, onFrameUpdate: () => {}, onFrameBuffer: (x, k) => { pret.set(k, x); file = file.then(pousse); } });
await file; f.stdin.end(); const c = await new Promise((r) => f.on("close", r)); await b.close({ silent: true }).catch(() => {});
if (c || suite !== fin + 1) { console.log(`ÉCHEC film ${n} ${de} (${suite}/${fin + 1})`); process.exit(1); }
fs.renameSync(sortie + ".tmp", sortie); console.log(`film ${n} ${de}-${fin} ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(0);
