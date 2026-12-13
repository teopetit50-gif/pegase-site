// Recette de la refonte efferd (12/12/2026) : deux textes posés l'un sur l'autre. La recherche de débordement et
// ecrase-app.mjs ne les voient pas : chaque texte tient dans sa boîte, mais deux boîtes absolues se recouvrent (le
// repère « ← 28 nov. » de la frise des audits sur le texte de fin de la barre, le 12/12). Pour chaque paire de textes
// dont les lignes se recouvrent (au moins 20 px² et 15 % de la plus petite), on regarde au centre du recouvrement si
// les deux sont réellement visibles : un fond opaque posé au-dessus de l'un d'eux (en-tête collant, menu) le cache.
//   node chevauche-app.mjs <base> <dark|light> [largeur]   (ROUTES=<expression régulière> pour restreindre)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, schema = 'dark', l = '1440'] = process.argv.slice(2);
const L = Number(l);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;

const SONDE = `(() => {
  const vide = (c) => !c || c === 'transparent' || /^rgba\\(.*,\\s*0\\)$/.test(c) || /\\/\\s*0\\)$/.test(c);
  const textes = [];
  const it = document.createTreeWalker(document.querySelector('#contenu') || document.body, NodeFilter.SHOW_TEXT);
  for (let n = it.nextNode(); n; n = it.nextNode()) {
    if (!n.textContent.trim()) continue;
    const e = n.parentElement; const c = getComputedStyle(e);
    if (c.visibility !== 'visible') continue;
    // la part visible du texte : coupée par chaque ancêtre qui rogne (overflow), nulle sous un clip ou un clip-path
    // qui masque (texte réservé aux lecteurs d'écran) ou sous une opacité nulle
    let cache = false; const boites = [];
    for (let p = e; p && p !== document.documentElement; p = p.parentElement) {
      const cp = getComputedStyle(p);
      if (parseFloat(cp.opacity) === 0 || (cp.clip && cp.clip !== 'auto') || /inset\\(50%/.test(cp.clipPath)) { cache = true; break; }
      if (cp.overflowX !== 'visible' || cp.overflowY !== 'visible') boites.push(p.getBoundingClientRect());
    }
    if (cache) continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    for (const r0 of rg.getClientRects()) {
      let r = { left: r0.left, right: r0.right, top: r0.top, bottom: r0.bottom };
      for (const k of boites) r = { left: Math.max(r.left, k.left), right: Math.min(r.right, k.right), top: Math.max(r.top, k.top), bottom: Math.min(r.bottom, k.bottom) };
      r.width = r.right - r.left; r.height = r.bottom - r.top;
      if (r.width > 2 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) textes.push({ e, r, t: n.textContent.trim() });
    }
  }
  const visible = (e, x, y) => {
    const pile = document.elementsFromPoint(x, y);
    for (const p of pile) {
      if (p === e || p.contains(e)) return true;
      if (e.contains(p)) continue;
      const c = getComputedStyle(p);
      if (!vide(c.backgroundColor) || c.backgroundImage !== 'none') return false;
    }
    return false;
  };
  const out = [];
  for (let i = 0; i < textes.length; i++) for (let j = i + 1; j < textes.length; j++) {
    const a = textes[i], b = textes[j];
    if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const x0 = Math.max(a.r.left, b.r.left), x1 = Math.min(a.r.right, b.r.right), y0 = Math.max(a.r.top, b.r.top), y1 = Math.min(a.r.bottom, b.r.bottom);
    if (x1 <= x0 || y1 <= y0) continue;
    const aire = (x1 - x0) * (y1 - y0), petite = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
    if (aire < 20 || aire < 0.15 * petite) continue;
    const x = (x0 + x1) / 2, y = (y0 + y1) / 2;
    if (!visible(a.e, x, y) || !visible(b.e, x, y)) continue;
    const nom = (e) => e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 2).join('.');
    out.push('CHEVAUCHE ' + nom(a.e) + ' « ' + a.t.slice(0, 24) + ' » / ' + nom(b.e) + ' « ' + b.t.slice(0, 24) + ' » ' + Math.round(aire) + ' px²');
    if (out.length > 6) return out;
  }
  return out;
})()`;

let n = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, screencast: false, marque: 'chevauche' });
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
    await s.dormir(700);
    const o = await s.evaluer(SONDE);
    if (o.length) { n++; console.log(`${schema} ${L} ${r || 'accueil'} :: ${o.join(' ; ')}`); }
  }
} finally { s.fermer(); }
console.log('BILAN-CHEVAUCHE', JSON.stringify({ pages: routes.length, avecChevauchement: n }));
process.exit(0);
