// Recette de la refonte efferd (13/12/2026) : les routes où se trouvent des éléments donnés, pour ne repasser les
// contrôles que là où une règle vient de changer.
//   node presence-app.mjs <base> "<sélecteur>"   (ROUTES, SOUS_VUES, PLUS comme les autres contrôles)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, selecteur] = process.argv.slice(2);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;
const s = await ouvrirSession({ largeur: 1440, hauteur: 900, screencast: false, marque: 'presence' });
const trouvees = [];
try {
  for (const r of routes) {
    await s.envoyer('Page.navigate', { url: base + '#/' + r });
    await s.evaluer('location.reload()');
    for (let i = 0; i < 30; i++) { await s.dormir(250); if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80`)) break; }
    await s.dormir(500);
    const n = await s.evaluer(`new RegExp(${JSON.stringify(selecteur)}).test(document.body.innerText) ? 1 : 0`);
    if (n) trouvees.push(r || 'accueil');
  }
} finally { s.fermer(); }
console.log('PRESENCE', JSON.stringify({ pages: routes.length, avec: trouvees.length, routes: trouvees }));
process.exit(0);
