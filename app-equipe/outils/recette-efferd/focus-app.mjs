// Recette de la refonte efferd (12/12/2026) : la marque du focus. Dans efferd dashboard-12, un bouton ou un champ qui
// a le focus prend un anneau de 3 px couleur ring à 50 % (et un bord ring) ; tout autre élément, le contour par défaut
// en ring à 50 % (couche de base de shadcn : outline-ring/50). Ring est gris : oklch(0.708) en clair, oklch(0.556) en
// sombre. Ce contrôle donne le focus à chaque élément focalisable de la page (au plus 80 par page), relève ce qui
// change (contour, ombre, bord) et signale toute couleur de cette marque qui n'est pas ring, à 100 % ou à 50 %
// (le vert « fait » de Linear sur les champs des réglages, le 12/12).
//   node focus-app.mjs <base> <dark|light> [largeur]   (ROUTES=<expression régulière> pour restreindre)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, schema = 'dark', l = '1440'] = process.argv.slice(2);
const L = Number(l);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;

const SONDE = `(async () => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = 'rgba(1,2,3,0)'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const ring = rgba(getComputedStyle(document.documentElement).getPropertyValue('--ef-ring').trim() || 'gray');
  const estRing = (c) => { const x = rgba(c); if (x[3] < 0.02) return true; const proche = Math.abs(x[0] - ring[0]) + Math.abs(x[1] - ring[1]) + Math.abs(x[2] - ring[2]) <= 12; return proche && (Math.abs(x[3] - 1) < 0.08 || Math.abs(x[3] - 0.5) < 0.08); };
  const couleurs = (s) => (s && s !== 'none' ? s.match(/(rgba?\\([^)]*\\)|oklch\\([^)]*\\)|oklab\\([^)]*\\)|lab\\([^)]*\\)|lch\\([^)]*\\)|color\\([^)]*\\)|#[0-9a-f]{3,8})/gi) || [] : []);
  // l'élément et ses pseudo-éléments (::before porte la marque de certaines lignes)
  const etat = (e) => { const c = getComputedStyle(e), av = getComputedStyle(e, '::before'), ap = getComputedStyle(e, '::after'); return { o: c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0 ? c.outlineColor : '', s: [c.boxShadow, av.boxShadow, ap.boxShadow].join(' | '), b: c.borderTopColor }; };
  const out = new Map();
  const els = [...document.querySelectorAll('#contenu :is(a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [contenteditable="true"])')]
    .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.disabled; }).slice(0, 80);
  for (const e of els) {
    const avant = etat(e);
    e.focus({ preventScroll: true });
    if (document.activeElement !== e) continue;
    // attendre la fin des transitions (bord et anneau s'animent en 150 ms) : on lit la marque posée, pas un état passager
    await new Promise((r) => requestAnimationFrame(() => r()));
    await Promise.race([Promise.all(e.getAnimations({ subtree: false }).map((a) => a.finished.catch(() => 0))), new Promise((r) => setTimeout(r, 600))]);
    const apres = etat(e);
    // la marque peut aussi être portée par un parent (:focus-within, :has(:focus-visible))
    let p = e.parentElement, pa = null, pb = null;
    if (p) { pb = etat(p); }
    const fautives = [];
    if (apres.o && apres.o !== avant.o && !estRing(apres.o)) fautives.push('contour ' + apres.o);
    if (apres.s !== avant.s) for (const c of couleurs(apres.s)) if (!estRing(c) && !couleurs(avant.s).includes(c)) fautives.push('anneau ' + c);
    if (apres.b !== avant.b && !estRing(apres.b)) fautives.push('bord ' + apres.b);
    e.blur();
    await Promise.race([Promise.all([e, p].filter(Boolean).flatMap((x) => x.getAnimations({ subtree: false })).map((a) => a.finished.catch(() => 0))), new Promise((r) => setTimeout(r, 600))]);
    if (p) { pa = etat(p); if (pb && pb.s !== pa.s) { /* l'ombre du parent changeait avec le focus */ e.focus({ preventScroll: true }); await Promise.race([Promise.all(p.getAnimations({ subtree: false }).map((a) => a.finished.catch(() => 0))), new Promise((r) => setTimeout(r, 600))]); const pf = etat(p); e.blur(); for (const c of couleurs(pf.s)) if (!estRing(c) && !couleurs(pa.s).includes(c)) fautives.push('anneau du parent ' + c); } }
    if (fautives.length) {
      const nom = e.tagName.toLowerCase() + (e.type && e.tagName === 'INPUT' ? '[' + e.type + ']' : '') + '.' + [...e.classList].slice(0, 2).join('.');
      const k = nom + ' :: ' + [...new Set(fautives)].join(', ');
      out.set(k, (out.get(k) || 0) + 1);
    }
  }
  return [...out.entries()].map(([k, n]) => k + (n > 1 ? ' (×' + n + ')' : ''));
})()`;

let n = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, screencast: false, marque: 'focus' });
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
    if (o && o.length) { n++; console.log(`${schema} ${L} ${r || 'accueil'} :: ${o.join(' ; ')}`); }
  }
} finally { s.fermer(); }
console.log('BILAN-FOCUS', JSON.stringify({ pages: routes.length, avecFocusHorsRing: n }));
process.exit(0);
