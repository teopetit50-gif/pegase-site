// Captures des états de la coquille : node etats-app.mjs <base> <dossier> <dark|light>
import { writeFileSync, mkdirSync } from 'node:fs';
import { ouvrirSession } from './chrome.mjs';
const [base, dossier, schema = 'dark'] = process.argv.slice(2);
mkdirSync(dossier, { recursive: true });
const theme = schema === 'dark' ? 'sombre' : 'clair';
async function etat(nom, largeur, barre, route, geste) {
  const s = await ouvrirSession({ largeur, hauteur: largeur < 600 ? 844 : 900, marque: 'etats' });
  try {
    await s.envoyer('Page.navigate', { url: base + '#/' }); await s.dormir(1000);
    await s.evaluer(`localStorage.setItem('espace2.theme', '${theme}'); localStorage.setItem('omega-equipe.barre', '${barre}'); 1`);
    await s.envoyer('Page.navigate', { url: base + '#/' + route }); await s.evaluer('location.reload()');
    for (let i = 0; i < 30; i++) { await s.dormir(250); if (await s.evaluer(`!!document.querySelector('#contenu') && document.body.innerText.length > 80`)) break; }
    await s.dormir(600);
    await geste(s); await s.dormir(700);
    const c = await s.envoyer('Page.captureScreenshot', { format: 'png' });
    writeFileSync(`${dossier}/${nom}-${schema}.png`, Buffer.from(c.result.data, 'base64'));
    console.log(nom, schema, 'soucis', s.soucis.slice(0, 2));
  } finally { s.fermer(); }
}
const cliquer = (sel) => async (s) => {
  const r = await s.evaluer(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
  if (!r) { console.log('introuvable', sel); return; }
  for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await s.envoyer('Input.dispatchMouseEvent', { type, x: r[0], y: r[1], button: 'left', clickCount: 1 });
};
const survoler = (sel) => async (s) => {
  const r = await s.evaluer(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
  await s.envoyer('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r[0], y: r[1] });
};
await etat('palette', 1440, 'ouverte', '', async (s) => { await s.envoyer('Input.dispatchKeyEvent', { type: 'keyDown', key: 'k', code: 'KeyK', windowsVirtualKeyCode: 75, modifiers: 4 }); await s.envoyer('Input.dispatchKeyEvent', { type: 'keyUp', key: 'k', code: 'KeyK', windowsVirtualKeyCode: 75, modifiers: 4 }); });
await etat('compte', 1440, 'ouverte', '', cliquer('.ef-compte'));
await etat('nouveau-menu', 1440, 'ouverte', '', cliquer('.ef-groupe-boutons .ef-btn--icone'));
await etat('dialogue', 1440, 'ouverte', '', async (s) => { await cliquer('.ef-groupe-boutons .ef-btn--icone')(s); await s.dormir(500); await cliquer('[role=menuitem]')(s); });
await etat('repliee', 1440, 'repliee', '', survoler('.ef-menu-item:nth-child(2) .ef-menu-bouton'));
await etat('mobile', 390, 'ouverte', '', async () => {});
await etat('feuille', 390, 'ouverte', '', cliquer('.ef-entete-mobile button'));
process.exit(0);
