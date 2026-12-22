// node cadres/monter.mjs <dossier des rendus> <dossier de sortie> : pose la phrase sur chaque image, toujours au même endroit
import { createRequire } from "module"; import path from "path"; import fs from "fs"; import { fileURLToPath } from "url";
const ici = path.dirname(fileURLToPath(import.meta.url)), { chromium } = createRequire(import.meta.url)("playwright"), [, , src, out] = process.argv; fs.mkdirSync(out, { recursive: true });
const PHRASES = ["Vos équipes ont<br>un métier.<br><i>Ce n’est pas celui-là.</i>", "Il lit.", "Il rapproche.", "Rien ne part<br>sans votre accord.", "Il range.", "Il leur reste<br>l’essentiel :<br>leur métier."];
// le soir reste clair : un peu moins de couleur, un peu plus de lumière, de moins en moins jusqu'au matin
const CLAIR = [[.78, 1.05], [.78, 1.055], [.8, 1.045], [.88, 1.025], [1, 1.01], [1, 1.01]];
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }), police = fs.readFileSync(path.join(ici, "../../kit/public/polices/Inter.woff2")).toString("base64");
for (let k = 1; k <= 6; k++) {
  if (!fs.existsSync(path.join(src, `${k}.png`))) continue;
  await p.setContent(`<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${police});font-weight:100 900}*{margin:0}img{position:absolute;width:1920px;height:1080px}h1{position:absolute;left:132px;top:0;height:1080px;display:flex;align-items:center;font:560 54px/1.22 T;font-optical-sizing:auto;letter-spacing:-.032em;color:#242123;white-space:nowrap}i{font-style:normal}</style><img style="filter:saturate(${CLAIR[k - 1][0]}) brightness(${CLAIR[k - 1][1]})" src="data:image/png;base64,${fs.readFileSync(path.join(src, `${k}.png`)).toString("base64")}"><h1><span>${PHRASES[k - 1]}</span></h1>`);
  await p.evaluate(() => Promise.all([document.fonts.load("560 54px T"), ...[...document.images].map(i => i.decode())])); await p.screenshot({ path: path.join(out, `${k}.png`) });
}
await b.close();
