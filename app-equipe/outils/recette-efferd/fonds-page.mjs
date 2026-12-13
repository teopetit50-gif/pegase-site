// Recette de la refonte efferd (12/12/2026) : les blocs qui couvrent presque toute la page avec un autre fond que
// celui du panneau (.ef-inset). Dans la référence, la page est posée sur le panneau ; seules les cartes ont un fond.
//   node fonds-page.mjs <base> <dark|light> [largeur]   (ROUTES=<expression régulière> pour restreindre)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, schema = 'light', l = '1440'] = process.argv.slice(2);
const L = Number(l);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;

const SONDE = `(() => {
  const inset = document.querySelector('.ef-inset');
  if (!inset) return ['pas de panneau'];
  const ri = inset.getBoundingClientRect();
  const aire = ri.width * (Math.min(ri.bottom, innerHeight) - ri.top);
  const fondInset = getComputedStyle(inset).backgroundColor;
  const out = [];
  for (const e of inset.querySelectorAll('*')) {
    const f = getComputedStyle(e).backgroundColor;
    if (!f || f === 'rgba(0, 0, 0, 0)' || f === 'transparent' || f === fondInset) continue;
    const r = e.getBoundingClientRect();
    const w = Math.max(0, Math.min(r.right, ri.right) - Math.max(r.left, ri.left));
    const h = Math.max(0, Math.min(r.bottom, innerHeight, ri.bottom) - Math.max(r.top, ri.top));
    if (w * h >= aire * 0.45) out.push(e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 3).join('.') + ' ' + f + ' ' + Math.round((100 * w * h) / aire) + '%');
  }
  return out;
})()`;

let n = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, screencast: false, marque: 'fonds' });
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
console.log('BILAN-FONDS', JSON.stringify({ pages: routes.length, avecFond: n }));
process.exit(0);
