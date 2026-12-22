// Les quatre pièces d'une journée, chacune avec son vrai papier : la facture, le bon signé, le relevé surligné, le plan de tournée.
// Ni pictogramme ni pastille : une feuille de verre, trois mots, un papier. node pieces.js <dossier>
const { base, capture } = require('./outils');
const css = base + `
.piece{width:1200px;height:800px;padding:62px 0 58px 66px}
.nom{font-size:66px;font-weight:620;letter-spacing:-.035em;line-height:1}
.bas{position:absolute;left:66px;bottom:60px}
.tiers{font-size:44px;font-weight:520;letter-spacing:-.018em;color:var(--g)}
.somme{font-size:104px;font-weight:620;letter-spacing:-.05em;line-height:1.06;margin:4px 0 0 -5px;white-space:nowrap;font-feature-settings:'ss01'}
.somme small{font-size:60px;font-weight:500;letter-spacing:-.02em;margin-left:12px;opacity:.7}
.papier{position:absolute;right:62px;top:74px;width:540px;height:760px;padding:52px 48px;color:#2b2523;border-radius:5px;transform:rotate(var(--r));transform-origin:50% 100%;
 background:radial-gradient(120% 60% at 20% 0,#fff,transparent),linear-gradient(174deg,#fffefd,#fbf6f2 60%,#f3ebe6);
 box-shadow:0 0 0 1px rgb(120 70 50/.05),0 1px 2px rgb(70 30 20/.14),-3px 10px 18px -6px rgb(80 34 22/.2),-14px 40px 70px -22px var(--o)}
.papier:before{content:"";position:absolute;inset:0;border-radius:inherit;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .2 0 0 0 .5 -.2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>");opacity:.13}
.t{font-size:44px;font-weight:640;letter-spacing:-.028em;white-space:nowrap}
.l{display:flex;justify-content:space-between;font-size:39px;font-weight:480;letter-spacing:-.012em;color:#4f423c;white-space:nowrap}.l b{font-weight:560;color:#2b2523}
#vente{--g:#7d4a33;--o:rgb(170 52 6/.55);--r:1.6deg}#achat{--g:#85465a;--o:rgb(150 30 70/.5);--r:-1.4deg}
#virement{--g:#4c5884;--o:rgb(24 40 150/.5);--r:1.2deg}#livraison{--g:#42637c;--o:rgb(16 76 130/.5);--r:-1.2deg}`;
const piece = (id, nom, tiers, somme, papier) => `<div class="piece" id="${id}"><div class="nom">${nom}</div><div class="bas"><div class="tiers">${tiers}</div><div class="somme">${somme}</div></div>${papier}</div>`;
// plan de ville stylisé : îlots pâles, un fleuve, le trajet
const plan = () => {
  let s = ''; const R = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  for (let i = -1; i < 6; i++) for (let j = -2; j < 8; j++) { const k = i * 13 + j * 7 + 31; if (R(k + 3) < .08) continue; s += `<rect x="${i * 128 + 10}" y="${j * 128 + 10}" width="${R(k + 1) < .18 ? 236 : 108}" height="108" rx="14" fill="${R(k) < .14 ? '#cfe8d5' : '#ffffff'}"/>`; }
  const t = 'M122 640L160 512L300 556L366 330L318 314L372 150';
  return `<svg width="540" height="760" viewBox="0 0 540 760" style="position:absolute;inset:0;border-radius:5px"><rect width="540" height="760" fill="#d9e3ec"/><g transform="rotate(-17 270 380)">${s}</g>
<path d="M-30 250C100 190 180 350 310 310S480 120 620 150" stroke="#a9d6f4" stroke-width="66" fill="none"/>
<path d="${t}" stroke="#fff" stroke-width="26" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${t}" stroke="#fb6529" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="122" cy="640" r="20" fill="#fff"/><circle cx="122" cy="640" r="11" fill="#fb6529"/>
<circle cx="372" cy="150" r="44" fill="#fb6529" opacity=".18"/><circle cx="372" cy="150" r="27" fill="#fff"/><circle cx="372" cy="150" r="18" fill="#fb6529"/></svg>`;
};
// signature : un trait de plume, sans nom
const plume = `<svg width="400" height="190" viewBox="0 0 400 190" style="position:absolute;left:62px;top:372px;overflow:visible" fill="none" stroke="#2b3fae" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="5.4" d="M18 128C44 60 78 8 96 20C116 34 58 120 44 152C38 164 52 158 66 138C84 112 100 92 112 98C122 104 98 138 112 140C128 142 138 100 152 100C164 100 146 138 160 138C176 138 184 96 200 98C212 100 196 134 210 136C230 138 240 60 262 44C274 36 270 62 258 92C248 116 244 138 258 138C276 138 286 108 304 110C318 112 330 124 372 104"/><path stroke-width="3.6" d="M34 172C130 150 250 150 356 160"/></svg>`;
const trait = (y) => `<div style="position:absolute;left:48px;right:48px;top:${y}px;height:2px;background:#d9ccc4"></div>`;
const facture = `<div class="papier"><div class="t">Facture F-2055</div><div style="margin-top:62px;display:grid;gap:42px"><div class="l">Classeur à levier<b>138,00</b></div><div class="l">Ramette A4<b>124,00</b></div><div class="l">Encre noire<b>89,00</b></div><div class="l">TVA 20 %<b>70,20</b></div></div>${trait(520)}<div class="l" style="position:absolute;left:48px;right:48px;top:556px"><b>Total TTC</b><b>421,20 €</b></div></div>`;
const bon = `<div class="papier"><div class="t">Commande BC-0119</div><div class="l" style="margin-top:62px">Livrer au dépôt nord.</div><div class="l" style="position:absolute;left:48px;top:306px;color:#8a7a72">Bon pour accord</div>${plume}${trait(578)}</div>`;
const ligne = (t, m, vu) => `<div class="l" style="${vu ? '' : 'opacity:.5'}"><span>${t}</span><b>${m}</b></div>`;
const releve = `<div class="papier" style="padding-left:44px;padding-right:44px"><svg width="540" height="120" viewBox="0 0 540 120" style="position:absolute;left:0;top:240px;mix-blend-mode:multiply"><defs><filter id="f" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".012 .06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="12"/></filter></defs><path d="M24 34L516 22L518 92L28 102Z" fill="#ffb07c" opacity=".78" filter="url(#f)"/></svg><div class="t">Relevé de compte</div><div style="position:relative;margin-top:62px;display:grid;gap:62px">${ligne('Carburant', '− 86,40')}${ligne('Roux Conseil', '+ 3 860,40', 1)}${ligne('Lemaire SAS', '+ 684,00')}${ligne('Loyer dépôt', '− 2 300,00')}</div></div>`;
const html = `<meta charset="utf8"><style>${css}</style>` + piece('vente', 'Vente', 'Lemaire SAS', '421,20<small>€</small>', facture) + piece('achat', 'Achat', 'Papeteries Dumas', '2 496,00<small>€</small>', bon)
 + piece('virement', 'Virement', 'Roux Conseil', '3 860,40<small>€</small>', releve) + piece('livraison', 'Livraison', 'Lemaire SAS', '38<small>articles</small>', `<div class="papier" style="padding:0;overflow:hidden">${plan()}</div>`);
if (require.main === module) capture(html, ['vente', 'achat', 'virement', 'livraison'], process.argv[2], 1.6);
