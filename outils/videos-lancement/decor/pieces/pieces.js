// Les quatre pièces d'une journée : vente, achat, virement, livraison. node pieces.js <dossier>
const { ico, art, base, capture } = require('./outils');
const css = base + `
.piece{width:1200px;height:800px;padding:52px 48px 48px 56px;display:grid;grid-template-columns:1fr 548px;gap:44px}
.tete{display:flex;align-items:center;gap:22px}
.tuile{width:76px;height:76px;border-radius:22px;display:grid;place-items:center;color:#fff;box-shadow:inset 0 1.5px 1px rgb(255 255 255/.6),inset 0 -3px 6px rgb(0 0 0/.14),0 14px 26px -12px var(--c)}
.nom{font-size:42px;font-weight:600;letter-spacing:-.02em;line-height:1.05}.ref{font-size:30px;font-weight:500;color:var(--g);margin-top:3px}
.gauche{display:flex;flex-direction:column}.bas{margin-top:auto}
.tiers{font-size:36px;font-weight:500;color:var(--g)}.somme{font-size:98px;font-weight:600;letter-spacing:-.045em;line-height:1.08;margin-left:-4px;white-space:nowrap}
.somme small{font-size:62px;font-weight:500;letter-spacing:-.02em;margin-left:12px;opacity:.72}
.puce{display:inline-flex;align-items:center;gap:12px;height:58px;padding:0 24px 0 18px;border-radius:29px;font-size:30px;font-weight:550;margin-top:26px;white-space:nowrap;
 background:linear-gradient(180deg,var(--p1),var(--p2));box-shadow:inset 0 1px 1px var(--pr),inset 0 0 0 1px var(--pb),0 8px 16px -10px rgb(60 20 10/.35)}
.pan{position:relative;border-radius:26px;overflow:hidden;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1.5px rgb(255 255 255/.4),inset 0 2px 2px rgb(255 255 255/.5),0 22px 44px -26px var(--c)}
.pan:after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1.5px rgb(255 255 255/.34),inset 0 1px 0 1px rgb(255 255 255/.4);pointer-events:none}
.papier{position:absolute;left:52px;right:52px;top:64px;bottom:-14px;background:linear-gradient(176deg,#fffefc,#fff7f0);border-radius:18px 18px 0 0;padding:38px 36px;box-shadow:0 1px 0 #fff inset,0 2px 4px rgb(120 40 0/.12),0 34px 60px -18px rgb(120 30 0/.5)}
.papier .h{display:flex;justify-content:space-between;align-items:center;font-size:32px;font-weight:650;letter-spacing:-.01em;padding-bottom:26px;border-bottom:2px solid #f0e2d8}
.papier .h i{width:44px;height:44px;border-radius:13px;background:url(${art(2)}) center/cover}
.papier .l{display:flex;justify-content:space-between;font-size:30px;font-weight:480;color:#5c4a42;padding:22px 0;border-bottom:1.5px solid #f5ebe4}
.papier .l b{font-weight:560;color:#2a2422}.papier .t{display:flex;justify-content:space-between;font-size:34px;font-weight:650;padding-top:30px;letter-spacing:-.015em}
#vente{--c:#f0560f;--g:#9a6a52;--p1:rgb(255 255 255/.86);--p2:rgb(255 255 255/.5);--pr:#fff;--pb:rgb(255 255 255/.5)}
#achat{--c:#4b1c5a;--g:rgb(240 214 250/.72);color:#fff;--p1:rgb(255 255 255/.26);--p2:rgb(255 255 255/.1);--pr:rgb(255 255 255/.55);--pb:rgb(255 255 255/.2)}
#virement{--c:#3c56d8;--g:#6b779c;color:#1e2542;--p1:rgb(255 255 255/.9);--p2:rgb(255 255 255/.55);--pr:#fff;--pb:rgb(110 130 220/.22)}
#livraison{--c:#0f8a8e;--g:#56807f;color:#15302f;--p1:rgb(255 255 255/.9);--p2:rgb(255 255 255/.55);--pr:#fff;--pb:rgb(40 140 140/.2)}
.et{position:absolute;left:52px;display:flex;align-items:center;gap:28px;font-size:38px;font-weight:560;letter-spacing:-.01em}
.et i{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#ffb98a,#fc6428);box-shadow:inset 0 1.5px 1px rgb(255 255 255/.7),0 10px 22px -8px #fc6428;color:#fff}
.et.a i{background:#3a1c47;box-shadow:inset 0 0 0 2.5px rgb(255 255 255/.34)}.et.a{color:rgb(255 255 255/.6)}
.jet{position:absolute;left:44px;right:44px;border-radius:22px;padding:28px 30px;background:linear-gradient(176deg,#fff,#f1f4ff);box-shadow:0 1px 0 #fff inset,0 2px 4px rgb(20 30 120/.1),0 30px 50px -18px rgb(20 30 130/.5)}
.jet .s{font-size:30px;color:#6b779c;font-weight:500}.jet .g{font-size:38px;font-weight:620;letter-spacing:-.02em;margin-top:4px;white-space:nowrap}
.noeud{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#8fa6ff,#4a63e6);box-shadow:inset 0 1.5px 1px rgb(255 255 255/.7),0 0 0 9px rgb(255 255 255/.34),0 18px 34px -10px #2a3fc0}
`;
const piece = (id, icone, nom, ref, tiers, somme, puceIco, puce, pan, degrade) => `<div class="piece" id="${id}"><div class="gauche"><div class="tete"><div class="tuile" style="background:${degrade}">${ico(icone, 40, 2.1)}</div><div><div class="nom">${nom}</div><div class="ref">${ref}</div></div></div><div class="bas"><div class="tiers">${tiers}</div><div class="somme">${somme}</div><div class="puce">${ico(puceIco, 30, 2.4, 'var(--ic,currentColor)')}${puce}</div></div></div>${pan}</div>`;
const etape = (y, t, fait) => `<div class="et ${fait ? '' : 'a'}" style="top:${y}px"><i>${fait ? ico('check', 34, 3) : ''}</i>${t}</div>`;
// plan de ville stylisé : îlots pâles, un fleuve, le trajet du camion
const plan = () => {
  let s = ''; const R = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  for (let i = -1; i < 9; i++) for (let j = -1; j < 11; j++) { const k = i * 13 + j * 7 + 31; if (R(k + 3) < .06) continue; const g = R(k) < .13; s += `<rect x="${i * 92 + 8}" y="${j * 92 + 8}" width="${R(k + 1) < .16 ? 168 : 76}" height="76" rx="13" fill="${g ? '#bfe6cf' : ['#ffffff', '#f6fbfa', '#eef8f7'][k % 3 < 0 ? 0 : k % 3]}" opacity="${g ? .95 : .92}"/>`; }
  return `<svg width="548" height="700" viewBox="0 0 548 700" style="position:absolute;inset:0"><defs><linearGradient id="r" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffb27a"/><stop offset="1" stop-color="#fc5a1e"/></linearGradient><filter id="o"><feGaussianBlur stdDeviation="9"/></filter></defs>
<g transform="rotate(-17 274 350)">${s}</g><path d="M-30 250C90 200 170 330 300 300S470 130 600 160" stroke="#86d3e6" stroke-width="66" fill="none"/><path d="M-30 250C90 200 170 330 300 300S470 130 600 160" stroke="#a5e2ef" stroke-width="44" fill="none"/>
<path d="M96 590L122 505L235 540L292 354L250 340L298 186L420 224" stroke="#0a5a5e" stroke-opacity=".34" stroke-width="16" fill="none" stroke-linejoin="round" stroke-linecap="round" filter="url(#o)" transform="translate(4 12)"/>
<path d="M96 590L122 505L235 540L292 354L250 340L298 186L420 224" stroke="#fff" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M96 590L122 505L235 540L292 354L250 340L298 186L420 224" stroke="url(#r)" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="96" cy="590" r="19" fill="#fff"/><circle cx="96" cy="590" r="10" fill="#ff9c5c"/></svg>`;
};
const html = `<meta charset="utf8"><style>${css}</style>`
 + piece('vente', 'receipt-text', 'Vente', 'Facture F-2055', 'Lemaire SAS', '421,20<small>€</small>', 'calendar', 'Règlement à 30 jours', `<div class="pan" style="background-image:url(${art(0)})"><div class="papier"><div class="h">F-2055<i></i></div><div class="l">Classeur à levier<b>138,00</b></div><div class="l">Ramette A4<b>124,00</b></div><div class="l">Encre noire<b>89,00</b></div><div class="l">TVA 20 %<b>70,20</b></div><div class="t"><span>Total TTC</span><span>421,20 €</span></div></div></div>`, 'linear-gradient(170deg,#ff9a5c,#f4581a)')
 + piece('achat', 'package', 'Achat', 'Commande BC-0119', 'Papeteries Dumas', '2 496,00<small>€</small>', 'warehouse', 'Dépôt nord', `<div class="pan" style="background:linear-gradient(200deg,rgb(120 50 130/.55),rgb(32 8 44/.9) 60%),url(${art(5)}) center/cover">`
 + `<div style="position:absolute;left:80px;top:118px;width:4px;height:464px;border-radius:2px;background:linear-gradient(180deg,#ff9a5c 0,#fc6428 34%,rgb(255 255 255/.22) 40%)"></div>` + etape(92, 'Commandée', 1) + etape(246, 'Confirmée', 1) + etape(400, 'Reçue', 0) + etape(554, 'Facturée', 0) + `</div>`, 'linear-gradient(170deg,#c58ae0,#7c3a9c)')
 + piece('virement', 'landmark', 'Virement', 'Compte courant', 'Roux Conseil', '3 860,40<small>€</small>', 'check', 'Rapproché', `<div class="pan" style="background-image:radial-gradient(60% 46% at 88% 6%,rgb(255 214 190/.95),transparent),radial-gradient(70% 60% at 8% 100%,rgb(70 96 240/.9),transparent),linear-gradient(170deg,#b9dcff,#7f9cff 55%,#5a78f0)"><div style="position:absolute;left:50%;top:200px;width:4px;height:300px;margin-left:-2px;background:rgb(255 255 255/.8)"></div><div class="jet" style="top:88px"><div class="s">Relevé bancaire</div><div class="g">+ 3 860,40 €</div></div><div class="jet" style="bottom:88px"><div class="s">Facture</div><div class="g">F-2049</div></div><div class="noeud">${ico('link-2', 42, 2.4)}</div></div>`, 'linear-gradient(170deg,#8ea4ff,#4560e2)')
 + piece('livraison', 'truck', 'Livraison', 'Bon BL-0871', 'Lemaire SAS', '38<small>articles</small>', 'check', 'Livrée', `<div class="pan" style="background:#d7eeee">${plan()}<div style="position:absolute;left:388px;top:120px;width:104px;height:104px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#ff9a5c,#f4551a);box-shadow:inset 0 2px 1px rgb(255 255 255/.7),0 0 0 9px #fff,0 26px 40px -10px rgb(10 70 74/.6)">${ico('truck', 50, 2.1)}</div></div>`, 'linear-gradient(170deg,#57c5c6,#128c90)');
module.exports = { css, plan }; if (require.main === module) capture(html, ['vente', 'achat', 'virement', 'livraison'], process.argv[2], 1.6);
