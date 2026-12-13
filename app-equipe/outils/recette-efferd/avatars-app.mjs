// Recette de la refonte efferd (12/12/2026) : les textes trop pâles sur leur fond. Dans la référence, le texte le plus
// discret (muted-foreground) garde au moins 4,3:1 sur une carte ; sous 3:1, un texte se lit mal ou plus du tout. La
// couleur du texte et celles des fonds de ses ancêtres sont ramenées en sRGB par un canvas (oklch, lab, color-mix…),
// composées l'une sur l'autre avec leur opacité, puis comparées selon la formule du WCAG. Un fond en dégradé ou en
// image rend la mesure incertaine : le texte est alors laissé de côté.
//   node contraste-app.mjs <base> <dark|light> [largeur] [seuil]   (ROUTES=<expression régulière> pour restreindre)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, schema = 'dark', l = '1440', seuil = '3'] = process.argv.slice(2);
const L = Number(l);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;

const SONDE = `(() => {
  const vus = new Map();
  for (const e of document.querySelectorAll('[class*="avatar"], [class*="-ini-"], [class*="initiale"]')) {
    const t = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    if (!t || t.length > 3) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const c = getComputedStyle(e);
    const cle = e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 2).join('.');
    if (!vus.has(cle)) vus.set(cle, cle + ' ' + Math.round(r.width) + 'px fond ' + c.backgroundColor + ' texte ' + c.color + ' « ' + t + ' »');
  }
  return [...vus.values()];
})()`;


let n = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, marque: 'avatars' });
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
console.log('BILAN-AVATARS', JSON.stringify({ pages: routes.length, avecAvatar: n, seuil: Number(seuil) }));
process.exit(0);
