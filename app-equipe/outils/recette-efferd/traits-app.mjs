// Recette de la refonte efferd (12/12/2026) : les traits plus épais que ceux de la référence. Dans efferd dashboard-12,
// toutes les bordures font 1 px ; l'anneau de focus est une ombre, pas une bordure. Une bordure dont la couleur vient
// d'une variable absente retombe sur « medium » (3 px) dès qu'une autre règle lui donne un style : c'est ce que ce
// contrôle attrape (la carte vide « Aucun rendez-vous à venir » de la fiche, 3 px tiretés, le 12/12).
//   node traits-app.mjs <base> <dark|light> [largeur]   (ROUTES=<expression régulière> pour restreindre)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, schema = 'dark', l = '1440'] = process.argv.slice(2);
const L = Number(l);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;

const SONDE = `(() => {
  const out = [];
  const transparent = (c) => !c || c === 'transparent' || /^rgba\\(.*,\\s*0\\)$/.test(c) || /\\/\\s*0\\)$/.test(c);
  for (const e of document.querySelectorAll('body *')) {
    const r = e.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    const c = getComputedStyle(e);
    if (c.visibility === 'hidden' || c.display === 'none') continue;
    const cotes = [];
    for (const k of ['Top', 'Right', 'Bottom', 'Left']) {
      const w = parseFloat(c['border' + k + 'Width']);
      const st = c['border' + k + 'Style'];
      if (w > 1.5 && st !== 'none' && st !== 'hidden' && !transparent(c['border' + k + 'Color'])) cotes.push(k[0] + w + st[0]);
    }
    if (cotes.length) out.push(e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 3).join('.') + ' ' + cotes.join('') + ' ' + c.borderTopColor);
  }
  return [...new Set(out)].slice(0, 12);
})()`;

let n = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, screencast: false, marque: 'traits' });
try {
  await s.envoyer('Page.navigate', { url: base + '#/' });
  await s.dormir(1200);
  await s.evaluer(`localStorage.setItem('espace2.theme', ${JSON.stringify(schema === 'dark' ? 'sombre' : 'clair')}); 1`);
  for (const r of routes) {
    await s.envoyer('Page.navigate', { url: base + '#/' + r });
    await s.evaluer('location.reload()');
    for (let i = 0; i < 30; i++) {
      await s.dormir(250);
      if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80`)) break;
    }
    await s.dormir(600);
    const o = await s.evaluer(SONDE);
    if (o.length) { n++; console.log(`${schema} ${L} ${r || 'accueil'} :: ${o.join(' ; ')}`); }
  }
} finally { s.fermer(); }
console.log('BILAN-TRAITS', JSON.stringify({ pages: routes.length, avecTrait: n }));
process.exit(0);
