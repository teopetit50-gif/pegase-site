// La page du jour : quatre bandes et leur en-tête. node page.js <dossier>
const { ico, base, capture, seg, segCss } = require('./outils');
const css = base + segCss + `
.bande{width:1060px;height:152px;padding:0 40px 0 44px;display:flex;align-items:center;gap:28px}
.tuile{width:78px;height:78px;border-radius:22px;display:grid;place-items:center;color:#fff;box-shadow:inset 0 1.5px 1px rgb(255 255 255/.65),inset 0 -3px 6px rgb(0 0 0/.12),0 12px 22px -10px var(--c)}
.n{font-size:42px;font-weight:620;letter-spacing:-.022em;line-height:1.12}.r{font-size:31px;font-weight:500;color:#76675f;margin-top:2px}
.m{margin-left:auto;font-size:46px;font-weight:620;letter-spacing:-.035em;white-space:nowrap}
.tete{width:1060px;height:120px;display:flex;align-items:center;font-size:58px;font-weight:640;letter-spacing:-.035em}
.tete sup{font-size:.56em;letter-spacing:0;vertical-align:.62em;line-height:0;margin-left:2px}
#p-tete .seg{margin-right:225px}
.clas{margin-left:auto;display:inline-flex;align-items:center;gap:12px;height:64px;padding:0 28px 0 20px;border-radius:32px;font-size:32px;font-weight:580;letter-spacing:-.01em;color:#23402f;background:linear-gradient(180deg,#e9f8ee,#cdeed8);box-shadow:inset 0 1.5px 1px #fff,inset 0 0 0 1px rgb(40 140 80/.16),0 10px 20px -12px rgb(20 90 50/.5)}
.clas i{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#5fd08a,#27a35a);box-shadow:inset 0 1px 1px rgb(255 255 255/.6)}`;
const b = (id, i, n, r, m, c, d) => `<div class="bande" id="b-${id}" style="--c:${c}"><div class="tuile" style="background:${d}">${ico(i, 42, 2.1)}</div><div><div class="n">${n}</div><div class="r">${r}</div></div><div class="m">${m}</div></div>`;
const html = `<meta charset="utf8"><style>${css}</style>` + b('vente', 'receipt-text', 'Vente', 'Lemaire SAS', '421,20 €', '#f0560f', 'linear-gradient(170deg,#ff9a5c,#f4581a)') + b('achat', 'package', 'Achat', 'Papeteries Dumas', '2 496,00 €', '#7c3a9c', 'linear-gradient(170deg,#c58ae0,#7c3a9c)') + b('virement', 'landmark', 'Virement', 'Roux Conseil', '3 860,40 €', '#4560e2', 'linear-gradient(170deg,#8ea4ff,#4560e2)') + b('livraison', 'truck', 'Livraison', 'Lemaire SAS', '38 articles', '#128c90', 'linear-gradient(170deg,#57c5c6,#128c90)')
 + `<div class="tete" id="p-tete"><span>Mardi 1<sup>er</sup> décembre</span>${seg(0)}</div><div style="width:260px"><div class="clas" id="p-classee"><i>${ico('check', 24, 3.4)}</i>Classée</div></div>`;
capture(html, ['b-vente', 'b-achat', 'b-virement', 'b-livraison', 'p-tete', 'p-classee'], process.argv[2], 1.8);
