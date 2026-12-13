// node apercu-routes.mjs <base> <dark|light> <largeur> : pour chaque route, le titre et le début du texte de #contenu
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';
const [base, schema = 'dark', l = '1440'] = process.argv.slice(2);
const L = Number(l);
const s = await ouvrirSession({ largeur: L, hauteur: 900, marque: 'apercu-routes' });
try {
  await s.envoyer('Page.navigate', { url: base + '#/' }); await s.dormir(1000);
  await s.evaluer(`localStorage.setItem('espace2.theme', ${JSON.stringify(schema === 'dark' ? 'sombre' : 'clair')}); 1`);
  for (const r of ROUTES) {
    await s.envoyer('Page.navigate', { url: base + '#/' + r }); await s.evaluer('location.reload()');
    for (let i = 0; i < 30; i++) { await s.dormir(250); if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80`)) break; }
    await s.dormir(900);
    const t = await s.evaluer(`(() => { const c = document.querySelector('#contenu'); const h = c?.querySelector('h1, h2'); return (h ? '[' + h.innerText.trim().slice(0, 60) + '] ' : '') + (c?.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 230); })()`);
    console.log(`${r || 'accueil'} :: ${t}`);
  }
} finally { s.fermer(); }
process.exit(0);
