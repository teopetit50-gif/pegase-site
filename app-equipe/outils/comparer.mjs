// Compare l'app à l'image de référence (la fenêtre d'app de l'accueil d'omegaai.fr), élément par élément.
//
//   node outils/comparer.mjs --app <dossier construit> --sortie <dossier> [--ecran '#/agenda'] [--corps] [--nom <préfixe>]
//
// Pour chaque élément de la liste ci-dessous, le script lit TOUTES les propriétés du style calculé
// (getComputedStyle) sur la référence et sur l'app, puis écrit :
//   <préfixe>-styles.md       le tableau des écarts, propriété par propriété ;
//   <préfixe>-reference.png   la fenêtre de la référence, <préfixe>-app.png celle de l'app (même taille) ;
//   <préfixe>-coquille.png    la planche côte à côte, barre du haut et barre latérale seulement
//                             (aucune donnée client : c'est la seule planche qui va dans le dépôt) ;
//   <préfixe>-ecran.png       la planche côte à côte de l'écran entier (vraies données : hors du dépôt).
//
// Le navigateur est le Chromium sans tête de la méthode maison (~/.claude/skills/methode-site/scripts/chrome.mjs).
// L'app est servie le temps de la mesure par un petit serveur local, fermé à la fin.
import http from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const option = (nom, defaut = null) => (args.includes(nom) ? args[args.indexOf(nom) + 1] : defaut);
const dossierApp = path.resolve(option('--app') || '');
const sortie = path.resolve(option('--sortie') || '');
const ecran = option('--ecran', '#/agenda');
const prefixe = option('--nom', 'coquille');
const avecCorps = args.includes('--corps');
const REFERENCE = option('--reference', 'https://omegaai.fr/');
if (!option('--app') || !option('--sortie')) {
  console.error("usage : node outils/comparer.mjs --app <dossier construit> --sortie <dossier> [--ecran '#/agenda'] [--corps] [--nom <préfixe>]");
  process.exit(1);
}
const { ouvrirSession } = await import(pathToFileURL(process.env.METHODE_SITE || path.join(homedir(), '.claude/skills/methode-site/scripts/chrome.mjs')).href);

// La fenêtre de l'image mesure 1226 × 794 sur un écran de 1440 de large (DESIGN.md § 1).
const LARGEUR = 1226;
const HAUTEUR = 794;

// ——— les éléments comparés : nom → sélecteur (cherché dans la fenêtre .sb-app) ———
const COQUILLE = {
  'fenêtre .sb-app': ':racine',
  'coin des feux .sb-topbar': '.sb-topbar',
  '.sb-window-controls': '.sb-window-controls',
  'feux .sb-traffic': '.sb-traffic',
  'feu 1': '.sb-traffic i:nth-child(1)',
  'feu 2': '.sb-traffic i:nth-child(2)',
  'feu 3': '.sb-traffic i:nth-child(3)',
  'bascule .sb-topbar-toggle': '.sb-topbar-toggle',
  'flèches .sb-history': '.sb-history',
  'flèche gauche': '.sb-history svg:nth-child(1)',
  'flèche droite (inactive)': '.sb-history svg:nth-child(2)',
  'barre latérale .sb-sidebar': '.sb-sidebar',
  'espace .sb-workspace': '.sb-workspace',
  'carré .sb-workspace-mark': '.sb-workspace-mark',
  'nom de l’espace': '.sb-workspace strong',
  'chevrons de l’espace': '.sb-workspace svg',
  'recherche .sb-search': '.sb-search',
  'loupe': '.sb-search svg',
  'mot « Rechercher »': '.sb-search span',
  'touche ⌘K': '.sb-search kbd',
  'liste .sb-nav': '.sb-nav',
  'ligne active': '.sb-nav li.is-active',
  'ligne active, icône': '.sb-nav li.is-active svg',
  'ligne active, texte': '.sb-nav li.is-active span',
  'ligne au repos': '.sb-nav li:not(.is-active):not(.sb-nav-ai)',
  'ligne au repos, icône': '.sb-nav li:not(.is-active):not(.sb-nav-ai) svg',
  'ligne au repos, texte': '.sb-nav li:not(.is-active):not(.sb-nav-ai) span',
  'compteur de la ligne active': '.sb-nav li.is-active em:not(.is-badge)',
  'intertitre .sb-nav-label': '.sb-nav-label',
  'pied .sb-sidebar-foot': '.sb-sidebar-foot',
  'utilisateur .sb-user': '.sb-user',
  'avatar de l’utilisateur': '.sb-user-avatar',
  'bloc nom + rôle': '.sb-user > div',
  'nom de l’utilisateur': '.sb-user strong',
  'rôle de l’utilisateur': '.sb-user small',
  'zone principale .sb-app-main': '.sb-app-main',
  '.sb-record': '.sb-record',
  'barre du haut .sb-record-header': '.sb-record-header',
  'fil d’Ariane .sb-breadcrumb': '.sb-breadcrumb',
  'fil : maillon': '.sb-breadcrumb li:not([aria-current])',
  'fil : séparateur': '.sb-breadcrumb svg',
  'fil : page courante': '.sb-breadcrumb li[aria-current]',
  'outils .platform-payroll-tools': '.platform-payroll-tools',
  'bouton Partager': '.platform-payroll-tools button[aria-label="Partager"]',
  'bouton Partager, icône': '.platform-payroll-tools button[aria-label="Partager"] svg',
  'filet .platform-tool-divider': '.platform-tool-divider',
  'bouton Discussion': '.platform-payroll-tools button[aria-label="Discussion"]',
  'bouton Discussion, icône': '.platform-payroll-tools button[aria-label="Discussion"] svg',
  'bouton Aide': '.platform-payroll-tools button[aria-label="Aide"]',
  'bouton Plus d’options': '.platform-payroll-tools button[aria-label="Plus d\'options"]',
  'bouton Plus d’options, icône': '.platform-payroll-tools button[aria-label="Plus d\'options"] svg',
  'bouton Demander à l’IA': '.platform-ask-ai',
  'bouton Demander à l’IA, icône': '.platform-ask-ai svg',
};
const CORPS = {
  'barre d’identité .sb-record-bar': '.sb-record-bar',
  '.sb-record-identity': '.sb-record-identity',
  'avatar de la fiche': '.sb-record-avatar',
  '.sb-record-name': '.sb-record-name',
  'nom de la fiche': '.sb-record-name strong',
  'puce de statut': '.sb-record-name .platform-status',
  'puce de statut, point': '.sb-record-name .platform-status i',
  'ligne sous le nom': '.sb-record-identity p',
  'onglets .sb-record-tabs': '.sb-record-tabs',
  'onglet actif': '.sb-record-tabs span.is-active',
  'onglet au repos': '.sb-record-tabs span:not(.is-active)',
  'corps .sb-record-body': '.sb-record-body',
  'colonne .sb-record-main': '.sb-record-main',
  'bloc .sb-block': '.sb-record-main .sb-block',
  'titre de bloc h3': '.sb-record-main .sb-block h3',
  'cartes .sb-upcoming': '.sb-upcoming',
  'carte « à venir »': '.sb-upcoming li',
  'tuile .sb-icon-tile': '.sb-upcoming .sb-icon-tile',
  'carte : titre': '.sb-upcoming strong',
  'carte : détail': '.sb-upcoming p',
  'carte : échéance .sb-when': '.sb-upcoming .sb-when',
  'grille .sb-cards': '.sb-cards',
  'carte .sb-card': '.sb-card',
  'carte : titre h3': '.sb-card h3',
  'carte : icône du titre': '.sb-card h3 svg',
  'liste .sb-terms': '.sb-terms',
  'ligne de .sb-terms': '.sb-terms > div',
  'terme dt': '.sb-terms dt',
  'valeur dd': '.sb-terms dd',
  'colonne .sb-record-side': '.sb-record-side',
  'tête d’activité': '.sb-activity-head',
  'titre « Activité »': '.sb-activity-head h3',
  'titre « Activité », icône': '.sb-activity-head h3 svg',
  'historique .sb-timeline': '.sb-timeline',
  'entrée d’historique': '.sb-timeline li',
  'pastille .sb-timeline-dot': '.sb-timeline-dot',
  'entrée : texte': '.sb-timeline p',
  'entrée : gras': '.sb-timeline p strong',
  'entrée : date': '.sb-timeline small',
};
const ELEMENTS = avecCorps ? { ...COQUILLE, ...CORPS } : COQUILLE;

// Propriétés qui ne font que répéter la taille de la boîte (elle est comparée à part).
const TAILLE = new Set(['width', 'height', 'inline-size', 'block-size', 'perspective-origin', 'transform-origin']);
// La couleur des ascenseurs est celle de la page d'accueil (fond sombre), pas de l'image : aucun ascenseur n'y est visible.
const HORS_IMAGE = new Set(['scrollbar-color']);
// Marges automatiques (margin: auto) : la valeur calculée est l'espace restant, qui dépend du contenu.
const AUTO = { 'pied .sb-sidebar-foot': /^margin-(top|block-start)$/, 'outils .platform-payroll-tools': /^margin-(left|inline-start)$/, 'onglets .sb-record-tabs': /^margin-(left|inline-start)$/, 'carte : échéance .sb-when': /^margin-(left|inline-start)$/ };
// Ajouts voulus de l'app, proposés au § 8 de DESIGN.md : le curseur et la transition des états au survol.
const SURVOL = /^(cursor|transition(-.*)?)$/;

const mesure = `(() => {
  const racine = [...document.querySelectorAll('.platform-illustration .sb-app')]
    .filter((e) => e.querySelector('.sb-record-header') && e.offsetWidth > 0)
    .sort((a, b) => b.offsetWidth - a.offsetWidth)[0];
  if (!racine) return null;
  const r0 = racine.getBoundingClientRect();
  // Les variables CSS (--…) ne dessinent rien par elles-mêmes : seules les propriétés réelles sont lues.
  const lire = (cs) => { const s = {}; for (const p of cs) if (!p.startsWith('--')) s[p] = cs.getPropertyValue(p); return s; };
  const elements = {};
  for (const [nom, sel] of Object.entries(${JSON.stringify(ELEMENTS)})) {
    const el = sel === ':racine' ? racine : racine.querySelector(sel);
    if (!el) { elements[nom] = null; continue; }
    const b = el.getBoundingClientRect();
    const pseudos = {};
    for (const ps of ['::before', '::after']) {
      const c = getComputedStyle(el, ps);
      if (c.content && c.content !== 'none' && c.content !== 'normal') pseudos[ps] = lire(c);
    }
    elements[nom] = {
      boite: [b.x - r0.x, b.y - r0.y, b.width, b.height].map((v) => Math.round(v * 100) / 100),
      style: lire(getComputedStyle(el)),
      pseudos,
    };
  }
  return {
    fenetre: { x: r0.x + scrollX, y: r0.y + scrollY, largeur: r0.width, hauteur: r0.height, sansZoom: racine.offsetWidth },
    police: document.fonts.check('500 12px "Google Sans"'),
    elements,
  };
})()`;

function servir(dossier) {
  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png' };
  return new Promise((pret) => {
    const serveur = http.createServer(async (requete, reponse) => {
      const chemin = decodeURIComponent(new URL(requete.url, 'http://local').pathname);
      const fichier = path.join(dossier, chemin === '/' ? 'index.html' : chemin);
      if (!fichier.startsWith(dossier)) return reponse.writeHead(403).end();
      try {
        const contenu = await readFile(fichier);
        reponse.writeHead(200, { 'content-type': TYPES[path.extname(fichier)] || 'application/octet-stream', 'cache-control': 'no-store' });
        reponse.end(contenu);
      } catch {
        reponse.writeHead(404).end();
      }
    });
    serveur.listen(0, '127.0.0.1', () => pret({ url: `http://127.0.0.1:${serveur.address().port}/`, fermer: () => serveur.close() }));
  });
}

async function capturer(session, fenetre) {
  const { result } = await session.envoyer('Page.captureScreenshot', {
    format: 'png',
    clip: { x: fenetre.x, y: fenetre.y, width: fenetre.largeur, height: fenetre.hauteur, scale: 1 },
    captureBeyondViewport: true,
  });
  return Buffer.from(result.data, 'base64');
}

await mkdir(sortie, { recursive: true });
const serveur = await servir(dossierApp);
let reference;
let app;
try {
  // ——— la référence, à 1440 de large : la fenêtre y mesure 1226 × 794 ———
  let session = await ouvrirSession({ largeur: 1440, hauteur: 1000, marque: 'equipe-ref' });
  try {
    if (!(await session.aller(REFERENCE, { signe: "!!document.querySelector('.platform-illustration .sb-app .sb-record-header')" }))) throw new Error('La référence ne s\'est pas chargée : ' + REFERENCE);
    await session.evaluer(`[...document.querySelectorAll('.platform-illustration .sb-app')].filter((e) => e.querySelector('.sb-record-header') && e.offsetWidth > 0).sort((a, b) => b.offsetWidth - a.offsetWidth)[0].scrollIntoView({ block: 'center' })`);
    await session.dormir(2500);
    await session.evaluer('document.fonts.ready.then(() => true)');
    reference = await session.evaluer(mesure);
    await writeFile(path.join(sortie, `${prefixe}-reference.png`), await capturer(session, reference.fenetre));
  } finally {
    session.fermer();
  }

  // ——— l'app, dans une fenêtre de la même taille ———
  session = await ouvrirSession({ largeur: LARGEUR, hauteur: HAUTEUR, marque: 'equipe-app' });
  try {
    if (!(await session.aller(serveur.url, { signe: "!!document.querySelector('.sb-app .sb-record-header')" }))) throw new Error("L'app ne s'est pas affichée. " + session.soucis.join(' | '));
    // Une navigation, pour retrouver l'état de l'image : flèche gauche active, flèche droite inactive.
    await session.evaluer(`location.hash = ${JSON.stringify(ecran)}`);
    await session.dormir(900);
    await session.evaluer('document.fonts.ready.then(() => true)');
    app = await session.evaluer(mesure);
    await writeFile(path.join(sortie, `${prefixe}-app.png`), await capturer(session, app.fenetre));
    if (session.soucis.length) console.log('Soucis relevés dans l\'app :', session.soucis.join(' | '));
  } finally {
    session.fermer();
  }

  // ——— le tableau des écarts ———
  const lignes = [
    `# Styles calculés : app contre référence (${prefixe})`,
    '',
    `Référence : ${REFERENCE}, fenêtre ${reference.fenetre.largeur} × ${reference.fenetre.hauteur}. App : écran \`${ecran.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/, '<id>')}\`, fenêtre ${app.fenetre.largeur} × ${app.fenetre.hauteur}.`,
    `Police Google Sans chargée : référence ${reference.police ? 'oui' : 'non'}, app ${app.police ? 'oui' : 'non'}.`,
    'Toutes les propriétés du style calculé sont lues (près de 400 par élément, variables CSS exclues). « Survol » regroupe le curseur et la transition, ajoutés par l\'app pour les états au survol.',
    '',
    '| Élément | Propriétés lues | Écarts de style | Survol | Boîte référence (x, y, l, h) | Boîte app | Verdict |',
    '|---|---|---|---|---|---|---|',
  ];
  const details = [];
  let identiques = 0;
  let avecEcart = 0;
  let absents = 0;
  for (const nom of Object.keys(ELEMENTS)) {
    const r = reference.elements[nom];
    const a = app.elements[nom];
    if (!r || !a) {
      absents += 1;
      lignes.push(`| ${nom} | – | – | – | ${r ? r.boite.join(', ') : 'absent'} | ${a ? a.boite.join(', ') : 'absent'} | **absent ${r ? "de l'app" : 'de la référence'}** |`);
      continue;
    }
    const ecarts = [];
    const survol = [];
    const comparer = (prefixeProp, sr, sa) => {
      for (const prop of new Set([...Object.keys(sr), ...Object.keys(sa)])) {
        if (TAILLE.has(prop) || HORS_IMAGE.has(prop) || AUTO[nom]?.test(prop) || sr[prop] === sa[prop]) continue;
        (SURVOL.test(prop) ? survol : ecarts).push(`${prefixeProp}${prop} : \`${sr[prop]}\` → \`${sa[prop]}\``);
      }
    };
    comparer('', r.style, a.style);
    for (const ps of new Set([...Object.keys(r.pseudos), ...Object.keys(a.pseudos)])) {
      if (!r.pseudos[ps] || !a.pseudos[ps]) ecarts.push(`${ps} : présent seulement sur ${r.pseudos[ps] ? 'la référence' : "l'app"}`);
      else comparer(ps + ' ', r.pseudos[ps], a.pseudos[ps]);
    }
    const memeBoite = r.boite.every((v, i) => Math.abs(v - a.boite[i]) <= 0.5);
    if (ecarts.length) avecEcart += 1;
    else identiques += 1;
    lignes.push(`| ${nom} | ${Object.keys(r.style).length} | ${ecarts.length} | ${survol.length} | ${r.boite.join(', ')} | ${a.boite.join(', ')} | ${ecarts.length ? '**écart**' : memeBoite ? 'identique' : 'style identique, boîte différente'} |`);
    if (ecarts.length || !memeBoite) {
      details.push(`### ${nom}`, ...(ecarts.length ? ecarts.map((e) => `- ${e}`) : ['- aucun écart de style ; seule la boîte diffère (contenu différent).']), '');
    }
  }
  lignes.push('', `**Bilan : ${identiques} éléments au style identique, ${avecEcart} avec écart, ${absents} absents.**`, '', '## Détail des écarts', '', ...details);
  await writeFile(path.join(sortie, `${prefixe}-styles.md`), lignes.join('\n') + '\n');
  console.log(`${identiques} identiques, ${avecEcart} avec écart, ${absents} absents → ${path.join(sortie, `${prefixe}-styles.md`)}`);

  // ——— les planches côte à côte ———
  const image = async (nom) => 'data:image/png;base64,' + (await readFile(path.join(sortie, nom))).toString('base64');
  const ref64 = await image(`${prefixe}-reference.png`);
  const app64 = await image(`${prefixe}-app.png`);
  const rognure = (src, l, h) => `<div class="r" style="width:${l}px;height:${h}px;background-image:url(${src})"></div>`;
  const page = (corps, largeur) => `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:24px;width:${largeur}px;box-sizing:border-box;background:#f4f4f4;font:500 13px/1.4 -apple-system,Helvetica,Arial,sans-serif;color:#171717}
    h2{font-size:13px;margin:0 0 8px;font-weight:600} h2 small{color:#737373;font-weight:400}
    .r{background-size:${LARGEUR}px ${HAUTEUR}px;background-repeat:no-repeat;background-color:#fff;box-shadow:0 0 0 1px #d4d4d4}
    .rang{display:flex;gap:24px;margin-bottom:24px} img{display:block;width:${LARGEUR}px;height:${HAUTEUR}px;box-shadow:0 0 0 1px #d4d4d4;background:#fff}
  </style>${corps}`;
  const planches = {
    coquille: [
      page(
        `<h2>Barre du haut <small>référence (omegaai.fr)</small></h2>${rognure(ref64, LARGEUR, 45)}<div style="height:16px"></div>
         <h2>Barre du haut <small>app</small></h2>${rognure(app64, LARGEUR, 45)}<div style="height:24px"></div>
         <div class="rang"><div><h2>Barre latérale <small>référence</small></h2>${rognure(ref64, 217, HAUTEUR)}</div><div><h2>Barre latérale <small>app</small></h2>${rognure(app64, 217, HAUTEUR)}</div></div>`,
        LARGEUR + 48,
      ),
      LARGEUR + 48,
    ],
    ecran: [page(`<div class="rang"><div><h2>Référence <small>omegaai.fr</small></h2><img src="${ref64}"></div><div><h2>App</h2><img src="${app64}"></div></div>`, LARGEUR * 2 + 72), LARGEUR * 2 + 72],
  };
  for (const [nom, [html, largeur]] of Object.entries(planches)) {
    const fichier = path.join(sortie, `${prefixe}-planche-${nom}.html`);
    await writeFile(fichier, html);
    session = await ouvrirSession({ largeur, hauteur: 900, marque: 'equipe-planche' });
    try {
      await session.aller(pathToFileURL(fichier).href, { signe: "document.readyState === 'complete'" });
      const hauteur = await session.evaluer('document.documentElement.scrollHeight');
      const { result } = await session.envoyer('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: largeur, height: hauteur, scale: nom === 'ecran' ? 0.5 : 1 }, captureBeyondViewport: true });
      await writeFile(path.join(sortie, `${prefixe}-${nom}.png`), Buffer.from(result.data, 'base64'));
    } finally {
      session.fermer();
    }
  }
  console.log('Planches écrites dans', sortie);
} finally {
  serveur.fermer();
}
