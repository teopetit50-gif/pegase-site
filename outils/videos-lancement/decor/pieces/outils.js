// Petits outils communs aux textures de la vidéo 6 : icônes lucide, feuille de style, capture en fond transparent.
const fs = require('fs'), path = require('path');
const KIT = path.join(__dirname, '../../kit');
const ico = (n, t = 34, e = 2, c = 'currentColor') => {
  const lire = (f) => fs.readFileSync(`${KIT}/node_modules/lucide-react/dist/esm/icons/${f}.mjs`, 'utf8');
  let s = lire(n); const renvoi = s.match(/from '\.\/([\w-]+)\.mjs'/); if (renvoi) s = lire(renvoi[1]); // certains noms ne sont que des alias
  const noeuds = eval('(' + s.match(/const __iconData = (\{[\s\S]*?\});\s/)[1] + ')').node;
  return `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round">${noeuds.map(([b, a]) => `<${b} ${Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;
};
const art = (i) => `file://${KIT}/public/omega6/art${i}.webp`;
const base = `@font-face{font-family:Figtree;src:url(file://${KIT}/public/polices/Figtree.woff2);font-weight:300 900}
*{box-sizing:border-box;margin:0}body{font-family:Figtree;color:#2a2422;background:transparent;-webkit-font-smoothing:antialiased;font-feature-settings:'tnum','ss01'}
.piece{position:relative;overflow:hidden}`;
/** Rend chaque <… id> de la liste en PNG transparent, à l'échelle demandée. */
const capture = async (html, ids, dossier, ech) => {
  const { chromium } = require('playwright');
  const tmp = `/tmp/pieces-${process.pid}.html`; fs.writeFileSync(tmp, html);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: ech });
  await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  for (const id of ids) await p.locator('#' + id).screenshot({ path: `${dossier}/${id}.png`, omitBackground: true });
  await b.close(); fs.unlinkSync(tmp);
};
/** sélecteur Jour / Mois : le même sur la page et sur le solde, il bascule de l'un à l'autre */
const seg = (mois) => `<div class="seg">${['Jour', 'Mois'].map((t, i) => `<b class="${i === +mois ? 'on' : ''}">${t}</b>`).join('')}</div>`;
const segCss = `.seg{margin-left:auto;display:inline-flex;align-items:center;height:66px;padding:6px;border-radius:33px;background:rgb(92 54 44/.12);box-shadow:inset 0 1.5px 3px rgb(90 44 30/.22),inset 0 -1px 0 rgb(255 255 255/.7)}.seg b{height:54px;padding:0 25px;border-radius:27px;display:flex;align-items:center;font-size:32px;font-weight:560;letter-spacing:-.012em;color:#7a675e}.seg b.on{color:#2a2422;background:linear-gradient(180deg,#fff,#fdf7f4);box-shadow:inset 0 1.5px 1px #fff,0 1px 1px rgb(90 40 24/.12),0 8px 16px -8px rgb(110 50 28/.45)}`;
module.exports = { ico, art, base, capture, seg, segCss };
