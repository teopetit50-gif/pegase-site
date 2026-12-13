// Construit l'app : un fichier JS, un fichier CSS, les deux polices et index.html.
//
//   node build.mjs                              → dist/ (l'app livrée, branchée sur Supabase)
//   node build.mjs --recette <instantané.json> --sortie <dossier hors du dépôt>
//                                               → la même app sur une copie des données en mémoire,
//                                                 pour vérifier les écrans sans compte ni écriture.
// L'instantané contient de vraies fiches : il ne vit jamais dans le dépôt, la sortie de recette non plus.
import { build } from 'esbuild';
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { habillageEfferd } from './outils/habillage-efferd.mjs';
import { lireSkills } from './outils/skills.mjs';

const ici = path.dirname(fileURLToPath(import.meta.url));
const depot = path.resolve(ici, '..');
const args = process.argv.slice(2);
const option = (nom) => (args.includes(nom) ? args[args.indexOf(nom) + 1] : null);
const instantane = option('--recette');
const sortie = path.resolve(option('--sortie') || path.join(ici, 'dist'));
const dedans = (dossier, chemin) => chemin === dossier || chemin.startsWith(dossier + path.sep);

if (instantane && (dedans(depot, sortie) || dedans(depot, path.resolve(instantane)))) {
  console.error("Recette : l'instantané et le dossier de sortie doivent être hors du dépôt (ils contiennent de vraies fiches).");
  process.exit(1);
}

await rm(sortie, { recursive: true, force: true });
await mkdir(sortie, { recursive: true });
await build({
  entryPoints: { app: path.join(ici, 'src/main.jsx') },
  outdir: sortie,
  assetNames: 'polices/[name]',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['safari16', 'chrome110'],
  jsx: 'automatic',
  minify: true,
  legalComments: 'none',
  loader: { '.woff2': 'file', '.png': 'file' },
  // L'habit d'espace2 (couleurs de styles/*.css rebranchées sur ses jetons, outils/habillage-v2.mjs), puis la DA
  // d'efferd sur toutes les feuilles : couleurs, police, tailles, rayons, ombres (outils/habillage-efferd.mjs, 12/12/2026).
  plugins: [habillageEfferd()],
  define: { __RECETTE__: String(Boolean(instantane)), 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
});

let page = await readFile(path.join(ici, 'public/index.html'), 'utf8');
if (instantane) {
  const donnees = JSON.parse(await readFile(instantane, 'utf8'));
  await writeFile(path.join(sortie, 'instantane.js'), `window.__INSTANTANE__ = ${JSON.stringify(donnees).replace(/</g, '\\u003c')};\n`);
  page = page.replace('<!--instantane-->', '<script src="instantane.js"></script>');
} else {
  page = page.replace(/\n\s*<!--instantane-->/, '');
}
// Les skills donnés à Claude sur ce Mac, pour Réglages › Skills de Claude : lus à chaque construction, à part du bundle.
const skills = await lireSkills();
await writeFile(path.join(sortie, 'skills.js'), `window.__SKILLS__ = ${JSON.stringify(skills).replace(/</g, '\\u003c')};\n`);
page = page.replace('<script src="app.js"></script>', '<script src="skills.js"></script>\n    <script src="app.js"></script>');
await writeFile(path.join(sortie, 'index.html'), page);
// Le vrai logo Omega (public/logo-omega.png, sorti de outils/icone.py) part avec l'app.
await copyFile(path.join(ici, 'public/logo-omega.png'), path.join(sortie, 'logo-omega.png'));
// Les PDF des documents d'Omega (page Documents, 10/12/2026) : ils citent des prospects, donc ils vivent hors du dépôt, dans
// « Omega - documents/App Omega Équipe/ » (ou le dossier de OMEGA_DOCUMENTS_PDF). Copiés dans dist/documents/ s'ils y sont ;
// la colonne pdf du document (base/039) donne le nom. Sans eux, l'app se construit et le bouton PDF dit où les mettre.
const dossierPdf = process.env.OMEGA_DOCUMENTS_PDF || path.join(os.homedir(), 'Desktop', 'all in ', 'Omega - documents', 'App Omega Équipe');
const pdfs = (await readdir(dossierPdf).catch(() => [])).filter((nom) => /^[a-z0-9]+(-[a-z0-9]+)*\.pdf$/.test(nom));
if (pdfs.length) {
  await mkdir(path.join(sortie, 'documents'), { recursive: true });
  for (const nom of pdfs) await copyFile(path.join(dossierPdf, nom), path.join(sortie, 'documents', nom));
}
// Les dossiers (13/12/2026) : un document trop long pour la feuille s'ouvre comme une fiche (src/v2/efferd/pages/Dossier.tsx).
// Son texte, qui cite aussi des prospects, est un fichier <cle>.json rangé au même endroit que les PDF et copié de la même façon ;
// la colonne dossier du document (base/040) donne le nom.
const dossiers = (await readdir(dossierPdf).catch(() => [])).filter((nom) => /^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(nom));
if (dossiers.length) {
  await mkdir(path.join(sortie, 'documents'), { recursive: true });
  for (const nom of dossiers) await copyFile(path.join(dossierPdf, nom), path.join(sortie, 'documents', nom));
}
console.log(`Documents : ${pdfs.length ? pdfs.join(', ') : 'aucun PDF'}${dossiers.length ? ` ; dossiers : ${dossiers.join(', ')}` : ''} (${dossierPdf})`);
console.log(`${instantane ? 'Recette' : 'App'} construite dans ${sortie}`);
