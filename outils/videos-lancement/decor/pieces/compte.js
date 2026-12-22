// Le mois : la feuille du solde, les trois lignes de banque à traiter, la pièce proposée, le bouton, le curseur. node compte.js <dossier>
const { ico, base, capture, seg, segCss } = require('./outils');
const OR = 'linear-gradient(170deg,#ff9a5c,#f4581a)', BL = 'linear-gradient(170deg,#8ea4ff,#4560e2)', PR = 'linear-gradient(170deg,#c58ae0,#7c3a9c)';
const css = base + segCss + `
.solde{width:1190px;height:960px;padding:64px 68px 62px;display:flex;flex-direction:column}
.h{display:flex;align-items:center;font-size:58px;font-weight:640;letter-spacing:-.035em}
.p{margin-left:18px;display:inline-flex;align-items:center;gap:14px;height:66px;padding:0 28px 0 22px;border-radius:33px;font-size:32px;font-weight:560;letter-spacing:-.01em;background:linear-gradient(180deg,rgb(255 255 255/.95),rgb(255 255 255/.6));box-shadow:inset 0 1.5px 1px #fff,inset 0 0 0 1px rgb(160 90 60/.14),0 10px 22px -14px rgb(120 50 20/.5)}
.k{margin-top:auto;font-size:44px;font-weight:540;color:#6b544a;letter-spacing:-.015em}.s{font-size:186px;font-weight:620;letter-spacing:-.06em;line-height:1.06;margin-left:-9px;white-space:nowrap}.s small{font-size:112px;font-weight:480;letter-spacing:-.02em;margin-left:22px;color:#8d7468}
.j{margin-top:auto;display:flex;gap:12px}.j i{flex:1;height:58px;border-radius:15px;background:linear-gradient(180deg,#ffa36a,#fb6529);box-shadow:inset 0 1.5px 1px rgb(255 255 255/.65),inset 0 -2px 4px rgb(160 40 0/.16),0 10px 18px -10px #fb6529}
.j i.a{background:rgb(255 255 255/.55);box-shadow:inset 0 0 0 2.5px rgb(251 101 41/.5)}
.jl{margin-top:26px;font-size:36px;font-weight:540;letter-spacing:-.015em;color:#5d4a42}
.l{width:1060px;height:152px;padding:0 38px 0 44px;display:flex;align-items:center;gap:28px}
.tuile{width:78px;height:78px;border-radius:22px;display:grid;place-items:center;color:#fff;box-shadow:inset 0 1.5px 1px rgb(255 255 255/.65),inset 0 -3px 6px rgb(0 0 0/.12),0 12px 22px -10px var(--c)}
.n{font-size:40px;font-weight:620;letter-spacing:-.02em;line-height:1.14;white-space:nowrap}.r{font-size:31px;font-weight:500;color:#76675f;margin-top:2px}
.m{margin-left:auto;font-size:46px;font-weight:620;letter-spacing:-.035em;white-space:nowrap}
.e{width:58px;height:58px;border-radius:50%;margin-left:4px;display:grid;place-items:center;box-shadow:inset 0 0 0 4px rgb(252 100 40/.55);background:rgb(255 255 255/.6)}.e.ok{color:#fff;background:linear-gradient(180deg,#5fd08a,#27a35a);box-shadow:inset 0 1.5px 1px rgb(255 255 255/.65),0 10px 20px -8px #27a35a}
#prop{width:1060px;height:214px;padding:0 44px;display:flex;align-items:center;gap:28px}
.b{width:290px;height:104px;border-radius:52px;display:flex;align-items:center;justify-content:center;gap:14px;color:#fff;font-size:42px;font-weight:620;letter-spacing:-.02em;background:linear-gradient(180deg,rgb(255 255 255/.2) 0,transparent 80%),linear-gradient(180deg,#ff8a4c,#fb5a1c 70%);box-shadow:inset 0 2px 1.5px rgb(255 255 255/.65),inset 0 -3px 6px rgb(130 30 0/.2);text-shadow:0 1px 1px rgb(120 30 0/.25)}
#btn-ok{background:linear-gradient(180deg,rgb(255 255 255/.2) 0,transparent 80%),linear-gradient(180deg,#5fd08a,#24a058 70%);text-shadow:none}
#curseur{width:96px;height:110px}`;
// `pleins` : crans déjà remplis (dans la vidéo, ils se posent un à un, en relief)
const solde = (id, pleins) => `<div class="solde" id="${id}"><div class="h">Décembre${seg(1)}<span class="p">${ico('landmark', 34, 2.1, '#f4581a')}Compte courant</span></div><div class="k">Solde en banque</div><div class="s">54 210,36<small>€</small></div><div class="j">${Array.from({ length: 12 }, (_, i) => `<i class="${i >= pleins ? 'a' : ''}"></i>`).join('')}</div><div class="jl">9 lignes sur 12 rapprochées</div></div>`;
const l = (id, i, n, r, ok, m, c, d) => [0, 1].map((k) => `<div class="l" id="l-${id}${k ? '-ok' : ''}" style="--c:${c}"><div class="tuile" style="background:${d}">${ico(i, 42, 2.1)}</div><div><div class="n">${n}</div><div class="r">${k ? ok : r}</div></div><div class="m">${m}</div><div class="e ${k ? 'ok' : ''}">${k ? ico('check', 34, 3.2) : ''}</div></div>`).join('');
const html = `<meta charset="utf8"><style>${css}</style>
${solde('solde', 0)}${solde('solde-plein', 9)}`
 + l('lemaire', 'arrow-down-left', 'VIR LEMAIRE SAS', 'Proposée : facture F-2044', 'Rapprochée : facture F-2044', '+ 684,00 €', '#4560e2', BL) + l('carburant', 'fuel', 'CB CARBURANT', 'Proposée : note de frais', 'Rapprochée : note de frais', '− 86,40 €', '#f0560f', OR) + l('loyer', 'warehouse', 'PRLV LOYER DEPOT', 'À justifier : aucune pièce', 'Justifiée : quittance jointe', '− 2 300,00 €', '#7c3a9c', PR)
 + `<div id="prop" style="--c:#4560e2"><div class="tuile" style="background:${OR}">${ico('file-text', 42, 2.1)}</div><div><div class="n">Facture F-2044</div><div class="r">Lemaire SAS · 684,00 €</div></div></div>
<div class="b" id="btn">Valider</div><br><div class="b" id="btn-ok">${ico('check', 42, 3)}Validée</div>
<svg id="curseur" viewBox="0 0 96 110"><defs><filter id="q" x="-40%" y="-30%" width="190%" height="190%"><feDropShadow dx="3" dy="9" stdDeviation="6" flood-color="#40160a" flood-opacity=".42"/></filter></defs><path filter="url(#q)" d="M20 12 L20 76 Q20 80 23.4 77.2 L37.5 64 Q39 62.6 40.6 65.4 L49.5 84.5 Q51 87.6 54 86.2 L61 83 Q64 81.6 62.6 78.4 L54.2 59.8 Q53 57 56 56.8 L74 55.8 Q78 55.4 75 52.6 L24.6 9.6 Q20 6 20 12Z" fill="#1d1917" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>`;
capture(html, ['solde', 'solde-plein', 'l-lemaire', 'l-lemaire-ok', 'l-carburant', 'l-carburant-ok', 'l-loyer', 'l-loyer-ok', 'prop', 'btn', 'btn-ok', 'curseur'], process.argv[2], 1.8);
