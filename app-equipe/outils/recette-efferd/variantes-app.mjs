// Recette de la refonte efferd (12/12/2026) : un bouton garde sa variante dans les deux thèmes. Dans efferd
// dashboard-12, chaque variante de nova est dessinée pour le clair et pour le sombre : « outline » a un fond et un bord
// dans les deux (sombre : fond input à 30 %, bord input), « secondary » un fond, « ghost » ni l'un ni l'autre. Ce
// contrôle charge chaque page dans les deux thèmes et compare, bouton par bouton (button, lien, role=button ou tab),
// ce qui le détache de ce qui l'entoure : son bord (bordure ou anneau d'ombre de 1 px) et son fond, mesurés en
// rapport de contraste après composition sur le fond réel. Un bouton qui se détache dans un thème et pas dans l'autre
// est signalé (le bouton « Problèmes et chiffrage » des circuits, sans contour en sombre, le 12/12).
//   node variantes-app.mjs <base> [largeur]   (ROUTES=<expression régulière> pour restreindre)
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';

const [base, l = '1440'] = process.argv.slice(2);
const L = Number(l);
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;
// se détache : rapport ≥ 1,1 ; se fond : rapport < 1,04 ; entre les deux, on ne tranche pas (un anneau à 1,09 d'un côté
// et 1,10 de l'autre n'est pas un changement de variante)
const SEUIL = 1.1;
const EFFACE = 1.04;

const SONDE = `(() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const peindre = (couleurs) => {
    cx.globalCompositeOperation = 'copy'; cx.fillStyle = '#000'; cx.fillRect(0, 0, 1, 1);
    cx.globalCompositeOperation = 'source-over';
    for (const c of couleurs) { cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); }
    const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
  };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const vide = (c) => !c || c === 'transparent' || /^rgba\\(.*,\\s*0\\)$/.test(c) || /\\/\\s*0\\)$/.test(c);
  const fondsSous = (e) => {
    const pile = [];
    for (let p = e.parentElement; p; p = p.parentElement) {
      const c = getComputedStyle(p).backgroundColor;
      if (!vide(c)) { pile.unshift(c); if (peindre([c]) && /^(rgb\\(|oklch\\([^/]*\\)$|oklab\\([^/]*\\)$|#)/.test(c)) break; }
    }
    if (!pile.length) pile.push(getComputedStyle(document.documentElement).backgroundColor || '#fff');
    return pile;
  };
  // les anneaux d'une ombre : flou 0, étalement ≥ 0,5 px
  const anneaux = (s) => {
    if (!s || s === 'none') return [];
    const out = [];
    for (const part of s.split(/,(?![^()]*\\))/)) {
      const couleur = (part.match(/(rgba?\\([^)]*\\)|oklch\\([^)]*\\)|oklab\\([^)]*\\)|color\\([^)]*\\)|#[0-9a-f]{3,8})/i) || [])[0];
      const nombres = part.replace(couleur || '', '').replace('inset', '').trim().split(/\\s+/).map(parseFloat);
      const [x = 0, y = 0, flou = 0, etal = 0] = nombres;
      if (couleur && flou === 0 && etal >= 0.5 && Math.abs(x) < 0.5 && Math.abs(y) < 0.5) out.push({ couleur, inset: /inset/.test(part) });
    }
    return out;
  };
  const res = [];
  for (const e of document.querySelectorAll('#contenu :is(button, a, [role="button"], [role="tab"], summary)')) {
    const r = e.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) continue;
    const c = getComputedStyle(e);
    if (c.visibility === 'hidden' || c.display === 'none' || parseFloat(c.opacity) === 0) continue;
    const pile = fondsSous(e);
    const dessous = peindre(pile);
    const fond = vide(c.backgroundColor) ? dessous : peindre([...pile, c.backgroundColor]);
    let bord = 1;
    const w = parseFloat(c.borderTopWidth);
    if (w >= 0.5 && c.borderTopStyle !== 'none' && !vide(c.borderTopColor)) bord = Math.max(bord, ratio(peindre([...pile, c.backgroundColor, c.borderTopColor].filter((x) => !vide(x))), fond));
    for (const a of anneaux(c.boxShadow)) {
      const sous = a.inset ? [...pile, c.backgroundColor].filter((x) => !vide(x)) : pile;
      bord = Math.max(bord, ratio(peindre([...sous, a.couleur]), a.inset ? fond : dessous));
    }
    const f = ratio(fond, dessous);
    const nom = e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 2).join('.');
    res.push({ nom, t: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 30), bord: +bord.toFixed(2), fond: +f.toFixed(2) });
  }
  return res;
})()`;

const charger = async (s, r, schema) => {
  await s.evaluer(`localStorage.setItem('espace2.theme', ${JSON.stringify(schema === 'dark' ? 'sombre' : 'clair')}); 1`);
  await s.envoyer('Page.navigate', { url: base + '#/' + r });
  await s.evaluer('location.reload()');
  for (let i = 0; i < 30; i++) {
    await s.dormir(250);
    if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80 && document.documentElement.dataset.v2Theme === ${JSON.stringify(schema)}`)) break;
  }
  await s.dormir(600);
  return s.evaluer(SONDE);
};

let n = 0, total = 0, decales = 0;
const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : 900, screencast: false, marque: 'variantes' });
try {
  await s.envoyer('Page.navigate', { url: base + '#/' });
  await s.dormir(1200);
  for (const r of routes) {
    const clair = await charger(s, r, 'light');
    const sombre = await charger(s, r, 'dark');
    if (clair.length !== sombre.length) { decales++; console.log(`${L} ${r || 'accueil'} :: LISTES ${clair.length} en clair, ${sombre.length} en sombre`); }
    const lignes = [];
    for (let i = 0; i < Math.min(clair.length, sombre.length); i++) {
      const a = clair[i], b = sombre[i];
      total++;
      const vu = (x) => x.bord >= SEUIL || x.fond >= SEUIL, efface = (x) => x.bord < EFFACE && x.fond < EFFACE;
      const vA = vu(a), vB = vu(b);
      if ((vA && efface(b)) || (vB && efface(a))) lignes.push(`${vA ? 'EFFACÉ-EN-SOMBRE' : 'EFFACÉ-EN-CLAIR'} ${a.nom} « ${a.t} » clair bord ${a.bord} fond ${a.fond} / sombre bord ${b.bord} fond ${b.fond}`);
    }
    if (lignes.length) { n++; console.log(`${L} ${r || 'accueil'} :: ${[...new Set(lignes)].slice(0, 8).join(' ; ')}`); }
  }
} finally { s.fermer(); }
console.log('BILAN-VARIANTES', JSON.stringify({ pages: routes.length, boutons: total, avecEcart: n, listesDecalees: decales, seuil: SEUIL, efface: EFFACE }));
process.exit(0);
