// Tableau de concordance de la refonte efferd (12/12/2026).
//   node concordance-app.mjs <base de l'app> <dark|light> <mesures-ref-THEME-1440.json>
// Mesure, à 1440 px, les propriétés relevées sur la référence (mesures-ref.mjs) sur les éléments équivalents de la
// coquille d'Omega Équipe, puis compare : tailles, marges, rayons et typographie à l'identique (±0,5 px) ; couleurs
// rendues, c'est-à-dire composées sur les fonds des ancêtres, à ±3 près par canal sRGB (le même moteur calcule les deux).
import { readFileSync } from 'node:fs';
import { ouvrirSession } from './chrome.mjs';

const [base, schema = 'dark', fichierRef] = process.argv.slice(2);
const ref = JSON.parse(readFileSync(fichierRef, 'utf8'));

// clé du relevé → sélecteur dans l'app, propriétés comparées, chaîne de fonds de la référence (de la racine à l'élément)
const BARRE = ['body', 'wrapper', 'sidebarContainer', 'sidebarInner'];
const INSET = ['body', 'wrapper', 'inset'];
const PAIRES = [
  ['sidebarContainer', '.ef-barre', ['width'], BARRE],
  ['logo', '.ef-barre-haut .ef-logo', ['width', 'height', 'border-radius'], BARRE],
  ['toggle', '.ef-barre-haut .ef-btn--icone[aria-expanded]', ['width', 'height', 'border-radius', 'color'], BARRE],
  ['search', '.ef-recherche', ['width', 'height', 'padding', 'gap', 'border-radius', 'background-color', 'color', 'font-size', 'font-weight', 'line-height', 'box-shadow'], BARRE],
  ['kbd', '.ef-recherche .ef-kbd', ['width', 'height', 'border-radius', 'font-size', 'font-weight', 'background-color', 'color'], [...BARRE, 'search']],
  ['groupLabel', '.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre', ['height', 'padding', 'font-size', 'font-weight', 'color'], BARRE],
  ['menuActive', '.ef-menu-bouton[data-actif]', ['width', 'height', 'padding', 'gap', 'border-radius', 'background-color', 'color', 'font-size', 'font-weight', 'line-height'], BARRE],
  ['menuActiveSvg', '.ef-menu-bouton[data-actif] svg', ['width', 'height'], BARRE],
  ['menuInactive', '.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])', ['width', 'height', 'padding', 'font-size', 'font-weight', 'color'], BARRE],
  ['whatsNew', '.ef-carte-nouveau', ['width', 'padding', 'gap', 'border-radius', 'background-color', 'box-shadow'], BARRE],
  ['whatsNewTitle', '.ef-carte-nouveau-titre', ['font-size', 'font-weight', 'color'], [...BARRE, 'whatsNew']],
  ['whatsNewItem', '.ef-carte-nouveau-item', ['height', 'font-size', 'color'], [...BARRE, 'whatsNew']],
  ['footerSm', '.ef-menu-bouton--sm[aria-label="Aide"]', ['height', 'font-size', 'color', 'border-radius'], BARRE],
  ['user', '.ef-compte', ['width', 'height', 'padding', 'border-radius', 'font-size', 'color'], BARRE],
  ['userAvatar', '.ef-compte .ef-avatar', ['width', 'height', 'border-radius'], BARRE],
  ['inset', '.ef-inset', ['margin', 'padding', 'border-radius', 'background-color', 'box-shadow'], INSET],
  ['h1', '.ef-titre', ['height', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'color'], INSET],
  ['askAi', '.ef-btn--assistant', ['height', 'padding', 'gap', 'border-radius', 'font-size', 'font-weight', 'background-color', 'color'], [...INSET, 'askAi']],
  ['askMore', '.ef-groupe-boutons .ef-btn--icone', ['width', 'height', 'border-radius', 'background-color'], [...INSET, 'askMore']],
  ['body', 'body', ['font-family', 'font-size', 'background-color', 'color'], ['body']],
];

const s = await ouvrirSession({ largeur: 1440, hauteur: 900, screencast: false, marque: 'concordance' });
try {
  await s.envoyer('Page.navigate', { url: base + '#/' }); await s.dormir(1200);
  await s.evaluer(`localStorage.setItem('espace2.theme', ${JSON.stringify(schema === 'dark' ? 'sombre' : 'clair')}); localStorage.setItem('omega-equipe.barre', 'ouverte'); 1`);
  await s.evaluer('location.reload()');
  for (let i = 0; i < 40; i++) { await s.dormir(250); if (await s.evaluer(`!!document.querySelector('.ef-titre') && document.body.innerText.length > 80`)) break; }
  await s.dormir(900);
  const res = await s.evaluer(`(() => {
    const PAIRES = ${JSON.stringify(PAIRES)};
    const REF = ${JSON.stringify(ref)};
    const cv = document.createElement('canvas'); cv.width = cv.height = 1;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    // couleur rendue : on peint les fonds de la racine vers l'élément, puis la couleur voulue
    const rendu = (pile) => {
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, 1, 1);
      for (const c of pile) { if (!c || c === 'transparent') continue; cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); }
      const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
    };
    const fondsApp = (e) => { const l = []; for (let x = e; x; x = x.parentElement) l.unshift(getComputedStyle(x).backgroundColor); return l; };
    const ombre = (v) => (v || 'none').split(/,(?![^(]*\\))/).map((x) => x.trim())
      .filter((x) => x && x !== 'none' && !/rgba\\([^)]*,\\s*0\\)|\\/ 0\\)|oklab\\([^)]*\\/ 0\\.0?3\\) 0px 0px 0px 0px/.test(x) && !/^\\S+(?:\\([^)]*\\))? 0px 0px 0px 0px$/.test(x))
      .join(', ') || 'none';
    const lignes = [];
    for (const [cle, sel, props, chaine] of PAIRES) {
      const e = [...document.querySelectorAll(sel)].find((x) => x.getClientRects().length);
      const r = REF[cle];
      if (!e || !r) { lignes.push({ cle, sel, prop: '—', ref: r ? 'présent' : 'absent', app: e ? 'présent' : 'ABSENT', ok: false }); continue; }
      const c = getComputedStyle(e); const b = e.getBoundingClientRect();
      const pileRef = chaine.map((k) => REF[k] && REF[k]['background-color']).filter(Boolean);
      const pileApp = fondsApp(e).slice(0, -1);
      for (const p of props) {
        let vr = r[p], va;
        if (p === 'width') va = b.width + 'px'; else if (p === 'height') va = b.height + 'px'; else va = c.getPropertyValue(p);
        if (vr === undefined) vr = (p === 'padding' || p === 'margin' || p === 'gap') ? '0px' : (p === 'box-shadow' ? 'none' : (p === 'background-color' ? 'rgba(0, 0, 0, 0)' : '—'));
        let ok, aff_r = vr, aff_a = va;
        if (p === 'background-color' || p === 'color') {
          const rr = p === 'color' ? rendu([...pileRef, r['background-color'], vr]) : rendu([...pileRef.slice(0, -1), vr]);
          const ra = p === 'color' ? rendu([...pileApp, c.backgroundColor, va]) : rendu([...pileApp, va]);
          ok = rr.every((x, i) => Math.abs(x - ra[i]) <= 3);
          aff_r = vr + ' → ' + rr.join(','); aff_a = va + ' → ' + ra.join(',');
        } else if (p === 'box-shadow') {
          aff_r = ombre(vr); aff_a = ombre(va); ok = aff_r.replace(/\\s+/g, '') === aff_a.replace(/\\s+/g, '');
        } else if (p === 'font-family') {
          ok = vr.split(',')[0].replace(/"/g, '').trim() === va.split(',')[0].replace(/"/g, '').trim();
        } else {
          const nr = vr.split(/\\s+/).map(parseFloat), na = va.split(/\\s+/).map(parseFloat);
          // une valeur abrégée (« 8px ») vaut ses quatre côtés
          const plein = (n) => n.length === 1 ? [n[0], n[0], n[0], n[0]] : n.length === 2 ? [n[0], n[1], n[0], n[1]] : n.length === 3 ? [n[0], n[1], n[2], n[1]] : n;
          const A = (p === 'padding' || p === 'margin') ? plein(nr) : nr, B = (p === 'padding' || p === 'margin') ? plein(na) : na;
          ok = A.length === B.length && A.every((x, i) => (isNaN(x) && isNaN(B[i]) && vr === va) || Math.abs(x - B[i]) <= 0.5);
          if (!ok && vr === va) ok = true;
          // un rond se note « 9999px », « 999px » ou « 3.35544e+07px » : au-delà de 40 px, c'est le même dessin
          if (!ok && p === 'border-radius' && A[0] >= 40 && B[0] >= 40) ok = true;
        }
        lignes.push({ cle, sel, prop: p, ref: aff_r, app: aff_a, ok });
      }
    }
    return lignes;
  })()`);
  let nOk = 0;
  console.log(`| Élément (relevé → app) | Propriété | Référence | Omega Équipe | |`);
  console.log(`|---|---|---|---|---|`);
  for (const l of res) {
    if (l.ok) nOk++;
    console.log(`| ${l.cle} → \`${l.sel}\` | ${l.prop} | ${String(l.ref).replace(/\|/g, '/')} | ${String(l.app).replace(/\|/g, '/')} | ${l.ok ? '=' : '≠'} |`);
  }
  console.log(`\nCONCORDANCE ${schema} ${nOk}/${res.length}`);
} finally { s.fermer(); }
