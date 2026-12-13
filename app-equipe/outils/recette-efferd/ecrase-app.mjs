// Recette de la refonte efferd (12/12/2026) : les mises en page écrasées que la recherche de débordement ne voit pas.
//   node ecrase-app.mjs <base> <dark|light> <largeurs séparées par des virgules> [ROUTES=<expression régulière>]
// ÉCRASÉ : un texte de plusieurs mots réduit à une colonne étroite (moins de 140 px, au moins 4 lignes, presque un mot
// par ligne). ROGNÉ : un bloc qui coupe son contenu (overflow hidden ou clip) d'au moins 4 px sans le dire (pas de
// points de suspension), sans pouvoir défiler ni se déplacer à la main (un canevas qu'on glisse n'est pas rogné).
// RÉDUIT : un texte tronqué par des points de suspension à moins de 48 px (« Abc… »), qu'une colonne voisine écrase.
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, schema = 'dark', ls = '390'] = process.argv.slice(2);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;

const SONDE = `(() => {
  const out = [];
  const nom = (e) => e.tagName.toLowerCase() + (e.classList.length ? '.' + [...e.classList].slice(0, 2).join('.') : '');
  for (const e of document.querySelectorAll('#contenu *')) {
    const t = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim();
    if (t.length < 9) continue;
    const r = e.getBoundingClientRect();
    if (!r.height) continue; // une largeur nulle avec une hauteur, c'est justement le texte écrasé
    const c = getComputedStyle(e);
    if (c.visibility === 'hidden' || c.writingMode !== 'horizontal-tb' || c.display === 'none') continue;
    if (e.closest('.v2-sr, .sr-only, [aria-hidden="true"]')) continue;
    if (!parseFloat(c.fontSize)) continue; // texte masqué par une taille nulle (bouton-icône)
    const lh = parseFloat(c.lineHeight) || parseFloat(c.fontSize) * 1.3;
    const lignes = Math.round(r.height / lh);
    const mots = t.split(/\\s+/).length;
    if (mots >= 3 && lignes >= 4 && r.width < 140 && lignes >= mots * 0.6) out.push('ÉCRASÉ ' + nom(e) + ' w' + Math.round(r.width) + ' ' + lignes + ' lignes « ' + t.slice(0, 40) + ' »');
  }
  for (const e of document.querySelectorAll('#contenu *')) {
    const c = getComputedStyle(e);
    if (!/hidden|clip/.test(c.overflowX) || c.textOverflow === 'ellipsis') continue;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) continue; // un champ fait défiler sa propre valeur
    if (/grab/.test(c.cursor)) continue; // un canevas qu'on déplace en le glissant (l'éditeur des circuits)
    if (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 4) {
      const r = e.getBoundingClientRect();
      if (r.width < 40) continue;
      out.push('ROGNÉ ' + nom(e) + ' ' + e.clientWidth + ' < ' + e.scrollWidth);
    }
  }
  for (const e of document.querySelectorAll('#contenu *')) {
    const c = getComputedStyle(e);
    if (c.textOverflow !== 'ellipsis' || c.display === 'none' || e.closest('.v2-sr, .sr-only, [aria-hidden="true"]')) continue;
    const t = e.textContent.trim();
    if (t.length >= 6 && e.clientWidth > 0 && e.clientWidth < 48 && e.scrollWidth > e.clientWidth + 8) out.push('RÉDUIT ' + nom(e) + ' w' + e.clientWidth + ' « ' + t.slice(0, 30) + ' »');
  }
  return [...new Set(out)].slice(0, 8);
})()`;

let n = 0, pages = 0;
for (const L of ls.split(',').map(Number)) {
  const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : (L < 900 ? 1024 : 900), screencast: false, marque: 'ecrase' });
  try {
    await s.envoyer('Page.navigate', { url: base + '#/' }); await s.dormir(1200);
    await s.evaluer(`localStorage.setItem('espace2.theme', ${JSON.stringify(schema === 'dark' ? 'sombre' : 'clair')}); 1`);
    for (const r of routes) {
      await s.envoyer('Page.navigate', { url: base + '#/' + r }); await s.evaluer('location.reload()');
      for (let i = 0; i < 30; i++) { await s.dormir(250); if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80`)) break; }
      await s.dormir(700);
      const o = await s.evaluer(SONDE); pages++;
      if (o.length) { n++; console.log(`${schema} ${L} ${r || 'accueil'} :: ${o.join(' ; ')}`); }
    }
  } finally { s.fermer(); }
}
console.log('BILAN-ECRASE', JSON.stringify({ pages, avecDefaut: n }));
process.exit(0);
