// Recette de la refonte efferd (12/12/2026) : node recette-complete.mjs <base> <dark|light> <largeurs, ex. 390,768> <controle: plein|compte>
// plein : débordement, erreurs, et à 1440 couleurs/polices/rayons hors jetons + compte des éléments actionnables.
import { ouvrirSession } from './chrome.mjs';
import { ROUTES } from './routes.mjs';
const [base, schema = 'dark', ls = '1440', mode = 'plein'] = process.argv.slice(2);
const SONDE = `(() => {
  const iw = innerWidth, sw = document.documentElement.scrollWidth;
  const deb = [];
  if (sw > iw + 1) for (const e of document.querySelectorAll('body *')) {
    const r = e.getBoundingClientRect(); if (r.right <= iw + 1 || r.width === 0) continue;
    let p = e.parentElement, rogne = false;
    while (p && p !== document.body) { const o = getComputedStyle(p); if (/(hidden|auto|scroll|clip)/.test(o.overflowX)) { const pr = p.getBoundingClientRect(); if (pr.right <= iw + 1) { rogne = true; break; } } p = p.parentElement; }
    if (!rogne) { deb.push((e.tagName + '.' + String(e.className).split(' ')[0]).slice(0, 40) + '→' + Math.round(r.right)); if (deb.length > 2) break; }
  }
  const out = { deb: sw > iw + 1 ? (sw - iw) + 'px ' + deb.join(' ') : '' };
  if (${mode === 'plein' ? 'innerWidth === 1440' : 'false'} || ${mode === 'compte' ? 'true' : 'false'}) {
    const act = 'button, a[href], input, select, textarea, [role=button], [role=tab], [role=menuitem], [role=link], [role=checkbox], [role=switch]';
    const contenu = document.querySelector('#contenu');
    out.n = contenu ? contenu.querySelectorAll(act).length : -1;
    out.nTotal = document.querySelectorAll(act).length;
  }
  if (${mode === 'plein' ? 'innerWidth === 1440' : 'false'}) {
    const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); cv.canvas.width = cv.canvas.height = 1;
    const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    const okl = (txt) => {
      let m = /okl(ch|ab)\\(([\\d.]+)%? ([-\\d.e]+) ([-\\d.e]+|none)/.exec(txt);
      if (m) { const L = +m[2]; if (m[1] === 'ch') return { C: +m[3], h: m[4] === 'none' ? 0 : +m[4] }; const a = +m[3], b = +m[4]; return { C: Math.hypot(a, b), h: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 }; }
      cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = txt; cv.fillRect(0, 0, 1, 1); const [r, g, bb, al] = cv.getImageData(0, 0, 1, 1).data; if (!al) return null;
      const R = lin(r), G = lin(g), B = lin(bb);
      const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B), mm = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B), s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
      const a = 1.9779984951 * l - 2.4285922050 * mm + 0.4505937099 * s, b = 0.0259040371 * l + 0.7827717662 * mm - 0.8086757660 * s;
      return { C: Math.hypot(a, b), h: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 };
    };
    const permis = (h) => (h >= 140 && h <= 185) || (h >= 45 && h <= 100) || h <= 40 || h >= 355; // emerald, amber, red
    const coul = new Map(), pol = new Map(), ray = new Map();
    for (const e of document.querySelectorAll('body *')) {
      const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
      // le document montré par la page Documents (cadre .bn, dessin « Bleu nuit » du PDF) n'est pas l'app : ses couleurs,
      // ses polices et ses rayons sont ceux du document que le client reçoit (exception écrite dans la recette du 13/12)
      if (e.closest('.bn')) continue;
      const c = getComputedStyle(e); if (c.visibility === 'hidden' || +c.opacity === 0) continue;
      const props = [['color', c.color], ['bg', c.backgroundColor]];
      if (parseFloat(c.borderTopWidth) > 0) props.push(['bord', c.borderTopColor]);
      if (e instanceof SVGElement) { props.push(['fill', c.fill], ['stroke', c.stroke]); }
      for (const [k, v] of props) { if (!v || v === 'none' || /^rgba\\(0, 0, 0, 0\\)$/.test(v) || /url\\(/.test(v)) continue;
        const o = okl(v); if (o && o.C > 0.035 && !permis(o.h)) { const cle = k + ' ' + v; if (!coul.has(cle)) coul.set(cle, (e.tagName + '.' + String(e.className?.baseVal ?? e.className).split(' ')[0]).slice(0, 36)); } }
      if (e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { const f = c.fontFamily.split(',')[0].replace(/["']/g, '').trim(); if (!/^Geist/.test(f)) pol.set(f, (e.tagName + '.' + String(e.className).split(' ')[0]).slice(0, 36)); }
      const rr = parseFloat(c.borderTopLeftRadius); if (rr > 3.5 && rr < 40 && ![5, 6, 8, 10, 14].includes(Math.round(rr)) && !/%/.test(c.borderTopLeftRadius)) ray.set(Math.round(rr), (e.tagName + '.' + String(e.className?.baseVal ?? e.className).split(' ')[0]).slice(0, 36));
    }
    out.coul = [...coul].slice(0, 6); out.nCoul = coul.size; out.pol = [...pol].slice(0, 3); out.ray = [...ray].slice(0, 4);
  }
  return out;
})()`;
// ROUTES=<expression régulière> restreint la liste (ex. ROUTES='^$|^clients/7' pour l'accueil et la fiche)
const filtre = process.env.ROUTES ? new RegExp(process.env.ROUTES) : null;
const routes = filtre ? ROUTES.filter((r) => filtre.test(r)) : ROUTES;
const largeurs = ls.split(',').map(Number);
const bilan = { deb: 0, err: 0, coul: 0, pol: 0, ray: 0, pages: 0 };
for (const L of largeurs) {
  const s = await ouvrirSession({ largeur: L, hauteur: L < 600 ? 844 : (L < 900 ? 1024 : 900), screencast: false, marque: 'recette' });
  try {
    await s.envoyer('Page.navigate', { url: base + '#/' }); await s.dormir(1200);
    await s.evaluer(`localStorage.setItem('espace2.theme', ${JSON.stringify(schema === 'dark' ? 'sombre' : 'clair')}); 1`);
    for (const r of routes) {
      s.soucis.length = 0;
      await s.envoyer('Page.navigate', { url: base + '#/' + r }); await s.evaluer('location.reload()');
      for (let i = 0; i < 30; i++) { await s.dormir(250); if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80`)) break; }
      await s.dormir(700);
      const o = await s.evaluer(SONDE); bilan.pages++;
      const lig = [];
      if (o.deb) { lig.push('DEBORDE ' + o.deb); bilan.deb++; }
      if (s.soucis.length) { lig.push('ERREURS ' + s.soucis.slice(0, 2).join(' | ')); bilan.err++; }
      if (o.nCoul) { lig.push('COULEURS ' + o.nCoul + ' ' + JSON.stringify(o.coul)); bilan.coul++; }
      if (o.pol?.length) { lig.push('POLICES ' + JSON.stringify(o.pol)); bilan.pol++; }
      if (o.ray?.length) { lig.push('RAYONS ' + JSON.stringify(o.ray)); bilan.ray++; }
      if (o.n !== undefined) lig.push(`n=${o.n}/${o.nTotal}`);
      console.log(`${schema} ${L} ${r || 'accueil'} ${lig.join(' ; ')}`);
    }
  } finally { s.fermer(); }
}
console.log('BILAN', JSON.stringify(bilan));
process.exit(0);
