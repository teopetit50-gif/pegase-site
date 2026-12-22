// La page du jour : quatre lignes d'une seule phrase et leur en-tête. Pas de pictogramme : la couleur de la bande suffit. node page.js <dossier>
const { base, capture } = require('./outils');
const css = base + `
.bande{width:1060px;height:152px;padding:0 48px 0 52px;display:flex;align-items:baseline;line-height:152px;white-space:nowrap;letter-spacing:-.028em}
.n{font-size:46px;font-weight:620}.r{font-size:40px;font-weight:460;color:#6b5b53;margin-left:20px;letter-spacing:-.02em}
.m{margin-left:auto;font-size:46px;font-weight:520}
.tete{width:1060px;height:120px;display:flex;align-items:center;font-size:58px;font-weight:620;letter-spacing:-.038em}
.tete sup{font-size:.56em;letter-spacing:0;vertical-align:.62em;line-height:0;margin-left:2px}
.clas{width:230px;height:64px;display:flex;align-items:center;justify-content:flex-end;gap:13px;font-size:40px;font-weight:520;letter-spacing:-.02em;color:#2c7a4c}`;
const b = (id, n, r, m) => `<div class="bande" id="b-${id}"><span class="n">${n}</span><span class="r">${r}</span><span class="m">${m}</span></div>`;
const html = `<meta charset="utf8"><style>${css}</style>` + b('vente', 'Vente', 'Lemaire SAS', '421,20 €') + b('achat', 'Achat', 'Papeteries Dumas', '2 496,00 €') + b('virement', 'Virement', 'Roux Conseil', '3 860,40 €') + b('livraison', 'Livraison', 'Lemaire SAS', '38 articles')
 + `<div class="tete" id="p-tete"><span>Mardi 1<sup>er</sup> décembre</span></div><div class="clas" id="p-classee"><svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#2fa362" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21.5L16 30.5L34 10"/></svg>Classée</div>`;
capture(html, ['b-vente', 'b-achat', 'b-virement', 'b-livraison', 'p-tete', 'p-classee'], process.argv[2], 1.8);
