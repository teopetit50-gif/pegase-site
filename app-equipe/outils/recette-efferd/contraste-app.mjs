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
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgba = (c) => {
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
  };
  const sur = (h, b) => [0, 1, 2].map((i) => h[i] * h[3] + b[i] * (1 - h[3])).concat(1);
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const fondDe = (e) => {
    const pile = [];
    for (let x = e; x; x = x.parentElement) {
      const c = getComputedStyle(x);
      if (c.backgroundImage && c.backgroundImage !== 'none') return null;
      const b = rgba(c.backgroundColor);
      if (b[3] > 0) { pile.push(b); if (b[3] >= 0.999) break; }
    }
    let f = [255, 255, 255, 1];
    for (let i = pile.length - 1; i >= 0; i--) f = sur(pile[i], f);
    return f;
  };
  const opacite = (e) => { let o = 1; for (let x = e; x; x = x.parentElement) o *= parseFloat(getComputedStyle(x).opacity); return o; };
  const groupes = new Map();
  let badges = 0;
  let masques = 0;
  for (const e of document.querySelectorAll('body *')) {
    // un élément aria-hidden reste visible (initiales d'un avatar, tuile de date) : il est mesuré comme les autres
    if (e.closest('.v2-sr, .sr-only, [disabled], [aria-disabled="true"], svg')) continue;
    const t = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    if (!t) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.right < 0 || r.top > innerHeight * 3) continue;
    const c = getComputedStyle(e);
    if (c.visibility === 'hidden' || parseFloat(c.fontSize) === 0) continue;
    if (/transparent|rgba\\(0, 0, 0, 0\\)/.test(c.webkitTextFillColor) && c.webkitTextFillColor !== c.color) continue;
    const f = fondDe(e);
    if (!f) continue;
    const o = opacite(e);
    // une action qui n'apparaît qu'au survol ou au focus (opacité 0 au repos, 1 sur un écran tactile) n'est pas un texte
    // visible : elle est comptée à part, comme le « ··· » des lignes de la référence (relevé du 13/12)
    if (o < 0.05) { masques++; continue; }
    const tc = rgba(c.color); tc[3] *= o;
    // le badge d'état de la référence (« Open » : texte amber-500 sur amber-500/10) est à 1,97:1 en clair dans la
    // référence elle-même : un texte coloré posé sur une teinte de sa propre couleur est compté à part, pas signalé
    // la teinte du fond propre se lit opaque : relue sur un canevas vide à 10 % d'alpha, une couleur perd jusqu'à dix
    // niveaux par canal (stockage prémultiplié sur 8 bits) et le badge de la référence n'était plus reconnu
    const opaque = (x) => x.replace(/\\s*\\/\\s*[\\d.]+%?\\s*\\)$/, ')').replace(/^rgba\\(([^,]+,[^,]+,[^,]+),[^)]+\\)$/, 'rgb($1)');
    const propre = [...rgba(opaque(c.backgroundColor)).slice(0, 3), rgba(c.backgroundColor)[3]];
    const ecart = (x) => Math.max(x[0], x[1], x[2]) - Math.min(x[0], x[1], x[2]);
    if (propre[3] > 0 && propre[3] <= 0.25 && ecart(tc) > 60 && [0, 1, 2].every((i) => Math.abs(propre[i] - tc[i]) <= 3)) { badges++; continue; }
    const k = ratio(sur(tc, f), f);
    if (k >= ${Number(seuil)}) continue;
    const cle = e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 3).join('.') + ' ' + c.color + (o < 1 ? ' op ' + o.toFixed(2) : '');
    const g = groupes.get(cle) || { n: 0, min: 99, ex: t.slice(0, 24) };
    g.n++; g.min = Math.min(g.min, k); groupes.set(cle, g);
  }
  return { badges, masques, lignes: [...groupes].slice(0, 12).map(([cle, g]) => cle + ' « ' + g.ex + ' »' + (g.n > 1 ? ' ×' + g.n : '') + ' ' + g.min.toFixed(2)) };
})()`;

let n = 0;
let nBadges = 0;
let nMasques = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, screencast: false, marque: 'contraste' });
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
    const { lignes, badges, masques } = await s.evaluer(SONDE);
    nBadges += badges;
    nMasques += masques;
    if (lignes.length) { n++; console.log(`${schema} ${L} ${r || 'accueil'} :: ${lignes.join(' ; ')}`); }
  }
} finally { s.fermer(); }
console.log('BILAN-CONTRASTE', JSON.stringify({ pages: routes.length, avecTexteIlisible: n, seuil: Number(seuil), badgesReference: nBadges, masquesAuRepos: nMasques }));
process.exit(0);
