/** Trouve un Chromium pilotable et ouvre une session CDP.
 *  Aucune dépendance : Node ≥ 22 expose WebSocket en global, on parle CDP
 *  directement. Ni puppeteer ni playwright à installer.
 */
import { spawn } from 'node:child_process';
import { setTimeout as dormir } from 'node:timers/promises';
import { readdirSync, existsSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

/** Le binaire de Playwright est versionné dans son chemin : le découvrir,
 *  jamais le coder en dur — il change à chaque mise à jour. */
export function trouverChrome() {
  const cache = join(homedir(), 'Library/Caches/ms-playwright');
  if (existsSync(cache)) {
    const dossiers = readdirSync(cache)
      .filter((d) => d.startsWith('chromium'))
      .sort()
      .reverse();
    for (const d of dossiers) {
      for (const sous of ['chrome-headless-shell-mac-arm64/chrome-headless-shell',
                          'chrome-headless-shell-mac-x64/chrome-headless-shell',
                          'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
        const p = join(cache, d, sous);
        if (existsSync(p)) return p;
      }
    }
  }
  for (const p of [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ]) if (existsSync(p)) return p;
  throw new Error("Aucun Chromium trouvé (ni cache Playwright, ni /Applications).");
}

/** Ouvre une session CDP attachée à un onglet neuf.
 *  `screencast` par défaut : sans production d'images, aucune transition CSS
 *  n'avance et tout ce qui est révélé au défilement se mesure à zéro. */
export async function ouvrirSession({ largeur = 1440, hauteur = 900,
                                      port = 9300 + Math.floor(Math.random() * 400),
                                      screencast = true, marque = 'site' } = {}) {
  const binaire = trouverChrome();
  // Le profil est effacé à la fermeture : 1 Go s'en était accumulé dans /tmp le 12/12/2026 (159 profils).
  const profil = `/tmp/cdp-${marque}-${port}`;
  const effacerProfil = () => { try { rmSync(profil, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch { /* il en restera un */ } };
  const proc = spawn(binaire, [
    `--remote-debugging-port=${port}`, '--headless=new',
    '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    `--user-data-dir=${profil}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  proc.stderr.on('data', () => {});

  let version;
  for (let i = 0; i < 100; i++) {
    try { version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; }
    catch { await dormir(250); }
  }
  if (!version) { proc.kill('SIGKILL'); effacerProfil(); throw new Error(`Chromium n'a pas répondu sur ${port}`); }

  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));

  let id = 0;
  const attente = new Map();
  const soucis = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.method === 'Runtime.exceptionThrown')
      soucis.push('EXC ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text || '').slice(0, 200));
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error')
      soucis.push('ERR ' + d.params.entry.text.slice(0, 200));
    if (d.method === 'Network.loadingFailed' && !/ERR_ABORTED/.test(d.params.errorText || ''))
      soucis.push('NET ' + d.params.errorText);
    if (d.method === 'Page.screencastFrame')
      ws.send(JSON.stringify({ id: ++id, method: 'Page.screencastFrameAck',
                               params: { sessionId: d.params.sessionId }, sessionId: d.sessionId }));
    if (d.id && attente.has(d.id)) { attente.get(d.id)(d); attente.delete(d.id); }
  };

  const brut = (methode, params = {}, sessionId) =>
    new Promise((r) => { const i = ++id; attente.set(i, r); ws.send(JSON.stringify({ id: i, method: methode, params, sessionId })); });

  /* Le screencast doit être ACQUITTÉ image par image. Sans accusé de
     réception, Chrome cesse d'en produire au bout de quelques trames : le
     compositeur se fige, et `Page.captureScreenshot` attend alors un commit
     qui n'arrivera jamais — l'appel ne rend plus la main. Le symptôme est
     silencieux (« unsettled top-level await »), et il ne se déclenche que
     sur une page assez lente pour remplir la file avant la 1re capture :
     tout marche en local, tout bloque sur une page distante. */

  const { result: { targetId } } = await brut('Target.createTarget', { url: 'about:blank' });
  const { result: { sessionId } } = await brut('Target.attachToTarget', { targetId, flatten: true });
  const envoyer = (methode, params) => brut(methode, params, sessionId);

  for (const d of ['Page', 'Runtime', 'Log', 'Network']) await envoyer(d + '.enable', {});
  if (screencast) await envoyer('Page.startScreencast', { format: 'jpeg', quality: 5, everyNthFrame: 1 });
  await envoyer('Emulation.setDeviceMetricsOverride',
    { width: largeur, height: hauteur, deviceScaleFactor: 2, mobile: largeur < 768 });

  /** Évalue une expression dans la page ; `await` de haut niveau accepté.
   *  Plafond de 30 s : une évaluation lancée pendant qu'un `location.reload()` emporte le document peut ne jamais
   *  recevoir de réponse, et la recette entière attendait alors sans fin (relevé du 13/12, sur une page de la fiche
   *  client à 1440 px). Passé le plafond, la valeur est `undefined` et la boucle d'attente de l'appelant réessaie. */
  const evaluer = async (expression) => {
    let minuterie;
    const plafond = new Promise((r) => { minuterie = setTimeout(() => r({}), 30000); });
    const reponse = await Promise.race([envoyer('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }), plafond]);
    clearTimeout(minuterie);
    return reponse.result?.result?.value;
  };

  /** Naviguer PUIS attendre que la page soit réellement là.
   *  Un délai fixe ment : un serveur de développement qui recompile rend un
   *  document vide, on le mesure, et on croit avoir trouvé un défaut.
   *  `signe` est une expression évaluée dans la page ; par défaut, la présence
   *  d'un titre et d'un peu de contenu. */
  const aller = async (url, { signe = null, plafond = 40 } = {}) => {
    await envoyer('Page.navigate', { url });
    const test = signe
      || `!!document.querySelector('h1,h2') && document.body.scrollHeight > 400`;
    for (let essai = 0; essai < plafond; essai++) {
      await dormir(400);
      if (await evaluer(test)) {
        await dormir(600);       // laisser les polices et la mise en page finir
        return true;
      }
    }
    return false;
  };

  /* Le WebSocket global de Node ne retient pas la boucle d'événements : si le Mac est chargé et qu'une capture met
     plus de quelques secondes, Node sort en « unsettled top-level await » au lieu d'attendre. Une minuterie la retient. */
  const garde = setInterval(() => {}, 1000);
  const fermer = () => { clearInterval(garde); try { ws.close(); } catch {} proc.kill('SIGKILL'); effacerProfil(); };

  return { envoyer, evaluer, aller, fermer, soucis, dormir };
}
