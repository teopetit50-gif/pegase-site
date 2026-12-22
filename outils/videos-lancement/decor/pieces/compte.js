// Le mois : la feuille du solde, les trois lignes de banque à traiter, la facture proposée, le bouton, le curseur. node compte.js <dossier>
const { base, capture } = require('./outils');
const coche = (t, c) => `<svg width="${t}" height="${t}" viewBox="0 0 40 40" fill="none" stroke="${c}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21.5L16.5 30L33 10.5"/></svg>`;
const css = base + `
.solde{width:1190px;height:960px;padding:70px 70px 66px;display:flex;flex-direction:column}
.h{display:flex;align-items:baseline;font-size:58px;font-weight:620;letter-spacing:-.04em}.h span{margin-left:auto;font-size:40px;font-weight:480;letter-spacing:-.02em;color:#7a5a4c}
.k{margin-top:auto;font-size:42px;font-weight:500;color:#6b4c40;letter-spacing:-.02em}.s{font-size:200px;font-weight:620;letter-spacing:-.062em;line-height:1.06;margin-left:-10px;white-space:nowrap;font-feature-settings:'ss01'}.s small{font-size:112px;font-weight:460;letter-spacing:-.02em;margin-left:24px;color:#8d6a5b}
.j{margin-top:auto;display:flex;gap:12px}.j i{flex:1;height:58px;border-radius:15px;background:linear-gradient(180deg,#ffa36a,#fb6529);box-shadow:inset 0 1.5px 1px rgb(255 255 255/.65),inset 0 -2px 4px rgb(160 40 0/.16),0 10px 18px -10px #fb6529}
.j i.a{background:rgb(255 255 255/.5);box-shadow:inset 0 1.5px 3px rgb(160 70 30/.16)}
.jl{margin-top:26px;font-size:40px;font-weight:500;letter-spacing:-.02em;color:#6b4c40}
.l{width:1060px;height:152px;padding:0 44px 0 52px;display:flex;align-items:center;gap:30px}
.n{font-size:42px;font-weight:620;letter-spacing:-.028em;line-height:1.16;white-space:nowrap}.r{font-size:36px;font-weight:460;letter-spacing:-.015em;color:#65554d;margin-top:2px}
.m{margin-left:auto;font-size:44px;font-weight:520;letter-spacing:-.03em;white-space:nowrap}
.e{width:58px;height:58px;border-radius:50%;margin-left:4px;display:grid;place-items:center;box-shadow:inset 0 0 0 3.5px rgb(90 60 50/.3);background:rgb(255 255 255/.5)}.e.ok{background:none;box-shadow:none}
#prop{width:1060px;height:214px;padding:0 48px 0 52px;display:flex;align-items:center}
.b{width:290px;height:104px;border-radius:52px;display:flex;align-items:center;justify-content:center;gap:14px;color:#fff;font-size:44px;font-weight:620;letter-spacing:-.02em;background:linear-gradient(180deg,rgb(255 255 255/.2) 0,transparent 80%),linear-gradient(180deg,#ff8a4c,#fb5a1c 70%);box-shadow:inset 0 2px 1.5px rgb(255 255 255/.65),inset 0 -3px 6px rgb(130 30 0/.2);text-shadow:0 1px 1px rgb(120 30 0/.25)}
#btn-ok{background:linear-gradient(180deg,rgb(255 255 255/.2) 0,transparent 80%),linear-gradient(180deg,#5fd08a,#24a058 70%);text-shadow:none}
#curseur{width:96px;height:110px}`;
// `pleins` : crans déjà remplis (dans la vidéo, ils se posent un à un, en relief)
const solde = (id, pleins) => `<div class="solde" id="${id}"><div class="h">Décembre<span>Compte courant</span></div><div class="k">Solde en banque</div><div class="s">54 210,36<small>€</small></div><div class="j">${Array.from({ length: 12 }, (_, i) => `<i class="${i >= pleins ? 'a' : ''}"></i>`).join('')}</div><div class="jl">9 lignes sur 12 rapprochées</div></div>`;
const l = (id, n, r, ok, m) => [0, 1].map((k) => `<div class="l" id="l-${id}${k ? '-ok' : ''}"><div><div class="n">${n}</div><div class="r">${k ? ok : r}</div></div><div class="m">${m}</div><div class="e ${k ? 'ok' : ''}">${k ? coche(54, '#22a35a') : ''}</div></div>`).join('');
const html = `<meta charset="utf8"><style>${css}</style>
${solde('solde', 0)}${solde('solde-plein', 9)}`
 + l('lemaire', 'Lemaire SAS', 'Proposée : facture F-2044', 'Rapprochée : facture F-2044', '+ 684,00 €') + l('carburant', 'Carburant', 'Proposée : note de frais', 'Rapprochée : note de frais', '− 86,40 €') + l('loyer', 'Loyer dépôt', 'À justifier : aucune pièce', 'Justifiée : quittance jointe', '− 2 300,00 €')
 + `<div id="prop"><div><div class="n">Facture F-2044</div><div class="r">Lemaire SAS</div></div></div>
<div class="b" id="btn">Valider</div><br><div class="b" id="btn-ok">${coche(42, '#fff')}Validée</div>
<svg id="curseur" viewBox="0 0 96 110"><defs><filter id="q" x="-40%" y="-30%" width="190%" height="190%"><feDropShadow dx="3" dy="9" stdDeviation="6" flood-color="#40160a" flood-opacity=".42"/></filter></defs><path filter="url(#q)" d="M20 12 L20 76 Q20 80 23.4 77.2 L37.5 64 Q39 62.6 40.6 65.4 L49.5 84.5 Q51 87.6 54 86.2 L61 83 Q64 81.6 62.6 78.4 L54.2 59.8 Q53 57 56 56.8 L74 55.8 Q78 55.4 75 52.6 L24.6 9.6 Q20 6 20 12Z" fill="#1d1917" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>`;
capture(html, ['solde', 'solde-plein', 'l-lemaire', 'l-lemaire-ok', 'l-carburant', 'l-carburant-ok', 'l-loyer', 'l-loyer-ok', 'prop', 'btn', 'btn-ok', 'curseur'], process.argv[2], 1.8);
