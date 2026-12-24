// nus.mjs <n> <Composition> <image>… : images du premier plan sur transparent → nus/<n>-<image>.png
import { createRequire } from "module"; const [n, comp, ...I] = process.argv.slice(2), S = "/tmp/claude-0/s/405638185804/scratchpad/da", D = S + "/f" + n;
const { openBrowser, renderStill, selectComposition } = createRequire(D + "/outils/videos-lancement/kit/package.json")("@remotion/renderer");
const b = await openBrowser("chrome", { logLevel: "error", browserExecutable: "/usr/bin/google-chrome", chromiumOptions: { gl: "swangle" } }), inputProps = { nu: true }, serveUrl = D + "/paquet", composition = await selectComposition({ serveUrl, id: comp, inputProps, puppeteerInstance: b, logLevel: "error" });
for (const f of I) await renderStill({ composition, serveUrl, inputProps, puppeteerInstance: b, frame: +f, scale: 1, output: `${S}/nus/${n}-${f}.png`, imageFormat: "png", overwrite: true, logLevel: "error" });
console.log("film", n, I.length); process.exit(0);
