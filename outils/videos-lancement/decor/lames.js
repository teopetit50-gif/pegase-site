// Ce qui est imprimé sur les lames du store (vidéo 10) : encre noire sur fond transparent, une image par lame.
// usage : node lames.js <dossier de sortie>
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
const S = path.resolve(process.argv[2]), K = path.resolve(__dirname, "../kit/public"); fs.mkdirSync(S, { recursive: true });
const b64 = (f) => fs.readFileSync(path.join(K, f)).toString("base64");
const css = `@font-face{font-family:I;src:url(data:font/woff2;base64,${b64("polices/Inter.woff2")});font-weight:100 900}*{margin:0}body{font-family:I;font-optical-sizing:auto;color:#1b1c21;position:relative;overflow:hidden}
.n{position:absolute;left:150px;top:0;bottom:0;display:flex;align-items:center;font-size:246px;font-weight:600;letter-spacing:-.045em;white-space:nowrap}.v{position:absolute;right:170px;top:0;bottom:0;display:flex;align-items:center;font-size:150px;font-weight:500;letter-spacing:-.03em;color:#6f625c;white-space:nowrap}`;
const lames = { factures: ["12 factures", "à lire"], messages: ["8 messages", "à rédiger"], articles: ["38 articles", "à vérifier"], relances: ["6 relances", "à écrire"], reponses: ["3 réponses", "à préparer"] };
(async () => {
  const nav = await chromium.launch(), p = await nav.newPage();
  const rendre = async (nom, l, h, corps) => { await p.setViewportSize({ width: l, height: h }); await p.setContent(`<style>${css}</style>${corps}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); await p.screenshot({ path: path.join(S, nom + ".png"), omitBackground: true }); };
  for (const [nom, [n, v]] of Object.entries(lames)) await rendre(nom, 3600, 524, `<div class="n" style="top:10px">${n}</div><div class="v" style="top:22px">${v}</div>`);
  await rendre("omega", 3600, 280, `<div class="n" style="left:0;font-size:190px;gap:44px"><img src="data:image/png;base64,${b64("logo/omega-noir.png")}" style="height:176px">Omega</div>`);
  await nav.close();
})();
