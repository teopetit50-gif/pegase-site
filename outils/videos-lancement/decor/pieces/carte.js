// Le calendrier de décembre posé sur le bureau, imprimé en très grand pour les gros plans. node carte.js <sortie.jpg> [dégradé, art1 par défaut]
const { chromium } = require('playwright'), path = require('path'), P = (f) => 'file://' + path.resolve(__dirname, '../../kit/public', f);
const art = process.argv[3] ? 'file://' + path.resolve(process.argv[3]) : P('omega6/art1.webp');
const jours = Array.from({ length: 35 }, (_, i) => i < 1 || i > 31 ? '<div></div>' : `<div class="${i === 1 ? 'u' : i % 7 > 4 ? 'w' : ''}"><b>${i}</b></div>`).join('');
const html = `<meta charset="utf8"><style>
@font-face{font-family:Fig;src:url(${P('polices/Figtree.woff2')});font-weight:300 900}@font-face{font-family:Ins;src:url(${P('polices/InstrumentSerif.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1536px;height:2048px;background:#fbf9f6;font-family:Fig;color:#1b1412;position:relative}
.art{position:absolute;left:84px;top:84px;width:1368px;height:760px;background:url(${art}) center/cover}
h1{position:absolute;left:84px;top:868px;font:400 232px/1 Ins;letter-spacing:-.03em}
.j{position:absolute;left:84px;top:1168px;width:1368px;display:grid;grid-template-columns:repeat(7,1fr);font-size:32px;font-weight:650;color:#6d625d;letter-spacing:.04em}.j span{padding-left:18px}
.g{position:absolute;left:84px;top:1222px;width:1368px;height:742px;display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:148.4px;border-top:4px solid #1b1412}
.g div{position:relative;border-bottom:2px solid #cfc5bf;border-right:2px solid #cfc5bf;padding:12px 0 0 18px;font-size:58px;letter-spacing:-.03em}.g div:nth-child(7n){border-right:0}.g b{position:relative;font-weight:600}.g .w{color:#8d827c}
.g .u{color:#c93403}.g .u b{font-weight:800}.g .u:before{content:"";position:absolute;inset:6px 5px 5px 5px;border-radius:16px;background:linear-gradient(170deg,#ffc7a4,#ffb386)}
</style><div class="art"></div><h1>décembre</h1><div class="j">${[...'LMMJVSD'].map((x) => `<span>${x}</span>`).join('')}</div><div class="g">${jours}</div>`;
(async () => {
  const fs = require('fs'), os = require('os'), f = path.join(os.tmpdir(), `carte-${process.pid}.html`); fs.writeFileSync(f, html);
  const n = await chromium.launch(), p = await n.newPage({ viewport: { width: 1536, height: 2048 }, deviceScaleFactor: 4 }); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: process.argv[2], type: 'jpeg', quality: 95 }); await n.close(); fs.unlinkSync(f);
})();
