#!/usr/bin/env node
// omega/prod/embarquer.mjs — embarque dans chaque coquille Edge (omega/prod/coquilles/<nom>/) le code qu'elle sert.
//
// Jusqu'au 12/12/2026, une coquille tenait en une ligne : elle importait son code depuis l'adresse publique du dépôt
// sur GitHub, à un commit figé. Cette adresse ne répond plus dès que le dépôt est privé. Le code est donc copié dans
// la coquille, octet pour octet, sous src/<8 premiers caractères du commit>/<chemin d'origine>. SOURCES.json en garde
// la trace : commit de l'entrée, commit du dossier partagé, taille et empreinte de chaque fichier.
//
// Seule retouche possible : un source qui importait lui-même une adresse GitHub du dépôt (le lecteur le fait pour le
// coffre de Tamila) voit cette adresse remplacée par le chemin relatif du fichier embarqué, dans ses imports seulement.
// SOURCES.json le note (imports_reecrits) et garde l'empreinte du fichier d'origine.
//
// Usage :
//   node omega/prod/embarquer.mjs <nom> <sha40> [--partage <sha40>] [--entree <chemin>]
//       (ré)embarque la coquille <nom> au commit <sha40>, lu dans les objets git locaux (`git cat-file blob`).
//       --partage : commit de omega/functions/_partage/ (défaut : <sha40>). À donner si le dossier partagé de la
//                   coquille était figé à un autre commit que son entrée : l'outil le demande plutôt que de deviner.
//       --entree  : fichier d'entrée (défaut : celui de SOURCES.json, sinon omega/functions/<nom>/index.ts).
//   node omega/prod/embarquer.mjs --verifier [--git]
//       contrôle toutes les coquilles : rien d'autre à la racine que index.ts, deno.json, SOURCES.json et src/ ;
//       index.ts et deno.json octet pour octet tels que l'outil les écrit ; empreintes, fichiers en trop ou manquants ;
//       graphe d'imports fermé, aux dépendances externes du manifeste ; aucune lecture de fichier non suivie ; plus
//       aucune adresse de téléchargement GitHub. Sans --git, les fichiers ne sont comparés qu'aux empreintes de
//       SOURCES.json, et le verdict le rappelle. --git les compare en plus à leur commit (`git cat-file blob`) : un
//       commit absent du dépôt local est alors un écart. Code de sortie 1 au moindre écart.
// Code de sortie 2 : commande refusée ou en échec. Tout est lu, calculé et contrôlé avant la première écriture, puis la
// coquille est écrite dans coquilles/<nom>.tmp et mise en place par renommage : jamais à moitié écrite.
//
// Ne touche à aucune base ni à aucun service : lit le dépôt git local, écrit des fichiers.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
const COQUILLES = join(ICI, 'coquilles');
const CLE_PARTAGE = '@partage/';
const DOSSIER_PARTAGE = 'omega/functions/_partage/';
const ADRESSE_DU_DEPOT = /^https:\/\/raw\.githubusercontent\.com\/teopetit50-gif\/pegase-site\/([0-9a-f]{40})\/(.+)$/;
// Ce qui téléchargerait du code sur GitHub : l'adresse qu'avaient les coquilles, le dépôt sous toute autre forme, les
// relais jsDelivr et github.com/…/raw/. Toute casse, comme un nom d'hôte. L'en-tête que l'outil écrit dans index.ts
// nomme « pegase-site » sans son propriétaire : il n'est pas visé.
const ADRESSE_GITHUB =
  /raw\.githubusercontent\.com|teopetit50-gif\/pegase-site|cdn\.jsdelivr\.net\/gh\/|github\.com\/[^/\s]+\/[^/\s]+\/raw\//i;
const AUTRE_COMMIT = /^\.\.\/([0-9a-f]{8})\/(.+)$/;
const EXTERNE = /^(?:npm:|jsr:|node:|https?:\/\/)/;
const PAQUET = /^(?:npm:|jsr:)/;
const SANS_ADRESSE = /^(?:npm:|jsr:|node:)/;
const SOURCE_A_LIRE = /\.(?:ts|tsx|mts|js|jsx|mjs)$/;
const SHA40 = /^[0-9a-f]{40}$/;
const NOM = /^[a-z0-9][a-z0-9-]*$/;
const RACINE = new Set(['index.ts', 'deno.json', 'SOURCES.json', 'src']);
// Ce que le Finder de macOS dépose de lui-même dans un dossier ouvert ; git l'ignore déjà (.gitignore).
const DEPOTS_DU_SYSTEME = new Set(['.DS_Store']);
const TAMPON_GIT = 256 * 1024 * 1024;

const dire = (texte) => process.stdout.write(`${texte}\n`);
const sha256 = (octets) => createHash('sha256').update(octets).digest('hex');
const court = (sha) => sha.slice(0, 8);
const cheminEmbarque = (module) => `src/${court(module.sha)}/${module.chemin}`;
const surDisque = (dossier, chemin) => join(dossier, ...chemin.split('/'));

// ── Lecture d'un source : où sont ses imports ? ──────────────────────────────────────────────────────────────────

const MOTS_AVANT_REGEX = new Set([
  'return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await',
]);

// Après un nom, un nombre, une chaîne, « ) », « ] » ou « } », une barre oblique est une division ; sinon elle ouvre
// une expression régulière.
function regexPossible(avant) {
  if (avant === '' || MOTS_AVANT_REGEX.has(avant)) return true;
  return !/[\w$)\]}'"`]$/.test(avant);
}

function finDeLigne(src, i) {
  const j = src.indexOf('\n', i);
  return j < 0 ? src.length : j;
}

function apres(src, marque, i) {
  const j = src.indexOf(marque, i);
  return j < 0 ? src.length : j + marque.length;
}

function finDeChaine(src, i) {
  const guillemet = src[i];
  let j = i + 1;
  while (j < src.length && src[j] !== guillemet && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1;
  return Math.min(j + 1, src.length);
}

function finDeRegex(src, i) {
  let j = i + 1;
  let dansUneClasse = false;
  while (j < src.length && src[j] !== '\n' && (dansUneClasse || src[j] !== '/')) {
    if (src[j] === '\\') j += 1;
    else if (src[j] === '[') dansUneClasse = true;
    else if (src[j] === ']') dansUneClasse = false;
    j += 1;
  }
  return Math.min(j + 1, src.length);
}

function finDeMot(src, i) {
  let j = i;
  while (j < src.length && /[\w$]/.test(src[j])) j += 1;
  return j;
}

// i : juste après « ${ » dans un gabarit. Rend l'indice qui suit l'accolade fermante.
function finDExpression(src, i) {
  let profondeur = 1;
  let j = i;
  let avant = '{';
  while (j < src.length && profondeur > 0) {
    const { genre, fin } = lexemeA(src, j, avant);
    if (genre === 'signe' && src[j] === '{') profondeur += 1;
    if (genre === 'signe' && src[j] === '}') profondeur -= 1;
    avant = suivantAvant(avant, genre, src.slice(j, fin));
    j = fin;
  }
  return j;
}

function finDeGabarit(src, i) {
  let j = i + 1;
  while (j < src.length && src[j] !== '`') {
    if (src[j] === '\\') j += 2;
    else if (src[j] === '$' && src[j + 1] === '{') j = finDExpression(src, j + 2);
    else j += 1;
  }
  return Math.min(j + 1, src.length);
}

function lexemeA(src, i, avant) {
  const c = src[i];
  const d = src[i + 1];
  if (c === '/' && d === '/') return { genre: 'commentaire', fin: finDeLigne(src, i) };
  if (c === '/' && d === '*') return { genre: 'commentaire', fin: apres(src, '*/', i + 2) };
  if (c === '"' || c === "'") return { genre: 'chaine', fin: finDeChaine(src, i) };
  if (c === '`') return { genre: 'gabarit', fin: finDeGabarit(src, i) };
  if (c === '/' && regexPossible(avant)) return { genre: 'regex', fin: finDeRegex(src, i) };
  if (/\s/.test(c)) return { genre: 'blanc', fin: i + 1 };
  if (/[\w$]/.test(c)) return { genre: 'mot', fin: finDeMot(src, i) };
  return { genre: 'signe', fin: i + 1 };
}

// Le dernier lexème significatif : un mot entier, ou un caractère (« ) » après une expression régulière).
function suivantAvant(avant, genre, texte) {
  if (genre === 'blanc' || genre === 'commentaire') return avant;
  if (genre === 'mot') return texte;
  if (genre === 'regex') return ')';
  return texte[texte.length - 1];
}

// Rend le source avec commentaires, gabarits et expressions régulières remplacés par des espaces, à longueur égale.
// Les chaînes '…' et "…" restent : ce sont elles qui portent les adresses des imports.
function masquer(src) {
  let sortie = '';
  let i = 0;
  let avant = '';
  while (i < src.length) {
    const { genre, fin } = lexemeA(src, i, avant);
    const texte = src.slice(i, fin);
    const aEffacer = genre === 'commentaire' || genre === 'gabarit' || genre === 'regex';
    sortie += aEffacer ? texte.replace(/[^\n]/g, ' ') : texte;
    avant = suivantAvant(avant, genre, texte);
    i = fin;
  }
  return sortie;
}

const RE_IMPORT = /(?:^|[;{}\n])[ \t]*(?:import|export)(?=[\s"'{*])(?:[^"';]*?\bfrom\b)?\s*(["'])([^"'\n]+)\1/g;
// La chaîne d'un import dynamique peut être suivie d'options : import("./x.json", { with: { type: "json" } }).
const RE_IMPORT_DYNAMIQUE = /\bimport\s*\(\s*(?:(["'])([^"'\n]+)\1(?=\s*[,)]))?/g;
// Une lecture de fichier à côté du code (import.meta.url, Deno.readFile…) : l'outil ne la suit pas, le fichier lu
// manquerait. Cherchée dans tout le texte, commentaires compris : mieux vaut un écart de trop qu'une lecture manquée.
const RE_LECTURE = /\bimport\.meta\.(?:url|resolve|dirname|filename)\b|\bDeno\.(?:readFile|readTextFile|open)(?:Sync)?\b/g;

// Rend les imports d'un source : { adresse, debut, ligne, dynamique }, debut étant l'indice du premier caractère de
// l'adresse dans le source. L'adresse vaut null pour un import dynamique dont l'argument n'est pas une chaîne : on ne
// peut pas le suivre, on le signale.
export function importsDe(source) {
  const texte = masquer(source);
  const ligne = (indice) => texte.slice(0, indice).split('\n').length;
  const debut = (m) => m.index + m[0].length - 1 - (m[2]?.length ?? 0);
  const statiques = [...texte.matchAll(RE_IMPORT)].map((m) => ({
    adresse: m[2],
    debut: debut(m),
    ligne: ligne(m.index + m[0].length),
    dynamique: false,
  }));
  const dynamiques = [...texte.matchAll(RE_IMPORT_DYNAMIQUE)].map((m) => ({
    adresse: m[2] ?? null,
    debut: debut(m),
    ligne: ligne(m.index),
    dynamique: true,
  }));
  return [...statiques, ...dynamiques];
}

// ── Résolution d'une adresse d'import ────────────────────────────────────────────────────────────────────────────

// Un import relatif reste dans son commit. Seule exception, dans une coquille déjà embarquée : un import réécrit
// passe d'un dossier src/<commit>/ à l'autre.
function resoudreRelatif(adresse, module, carte) {
  const cible = posix.normalize(posix.join(posix.dirname(module.chemin), adresse));
  const ailleurs = AUTRE_COMMIT.exec(cible);
  if (ailleurs && carte.commits?.has(ailleurs[1])) return { sha: carte.commits.get(ailleurs[1]), chemin: ailleurs[2] };
  if (cible === '..' || cible.startsWith('../')) {
    throw new Error(`import hors du dépôt : « ${adresse} » dans ${module.chemin}`);
  }
  return { sha: module.sha, chemin: cible };
}

// Les imports de deno.json : clé exacte, sinon le plus long préfixe en « / », sinon un paquet npm: ou jsr: dont on
// vise un sous-chemin (Deno accepte « paquet/sous-chemin » dès que « paquet » est déclaré).
function parLaCarte(adresse, imports) {
  if (Object.hasOwn(imports, adresse)) return imports[adresse];
  const prefixes = Object.keys(imports).filter((cle) => cle.endsWith('/') && adresse.startsWith(cle));
  if (prefixes.length > 0) {
    const cle = prefixes.sort((a, b) => b.length - a.length)[0];
    return imports[cle] + adresse.slice(cle.length);
  }
  const paquet = Object.keys(imports).find((cle) => adresse.startsWith(`${cle}/`) && PAQUET.test(imports[cle]));
  return paquet ? imports[paquet] + adresse.slice(paquet.length) : null;
}

// Rend { sha, chemin } pour un fichier à embarquer (avec adresseGitHub si le source le visait par son adresse
// publique), ou { externe } pour une dépendance que Deno résout lui-même.
function resoudre(adresse, module, carte) {
  if (adresse.startsWith('./') || adresse.startsWith('../')) return resoudreRelatif(adresse, module, carte);
  const duDepot = ADRESSE_DU_DEPOT.exec(adresse);
  if (duDepot) return { sha: duDepot[1], chemin: duDepot[2], adresseGitHub: adresse };
  if (ADRESSE_GITHUB.test(adresse)) {
    throw new Error(`${module.chemin} importe une adresse GitHub qu'on ne sait pas embarquer : ${adresse}`);
  }
  if (EXTERNE.test(adresse)) return { externe: adresse };
  if (adresse.startsWith(CLE_PARTAGE)) {
    if (!carte.partage) throw new Error(`${module.chemin} importe « ${adresse} » sans dossier partagé : passer --partage`);
    return { sha: carte.partage, chemin: DOSSIER_PARTAGE + adresse.slice(CLE_PARTAGE.length) };
  }
  const cible = parLaCarte(adresse, carte.imports);
  if (cible && EXTERNE.test(cible)) return { externe: cible };
  throw new Error(`import non résolu « ${adresse} » dans ${module.chemin} : l'ajouter aux imports de deno.json`);
}

// Lit les imports d'un fichier : ceux à embarquer (chemin du dépôt exigé, d'où qu'il vienne), les dépendances
// externes, ceux qu'on ne peut pas suivre, les adresses GitHub à réécrire, et les lectures de fichier.
function analyser(module, octets, carte) {
  const bilan = { cibles: [], externes: [], nonSuivis: [], aReecrire: [], lectures: [] };
  if (!SOURCE_A_LIRE.test(module.chemin)) return bilan;
  const texte = octets.toString('utf8');
  const ligneDe = (indice) => texte.slice(0, indice).split('\n').length;
  bilan.lectures = [...texte.matchAll(RE_LECTURE)].map((m) => `${module.chemin}:${ligneDe(m.index)} (${m[0]})`);
  for (const imp of importsDe(texte)) {
    if (imp.adresse === null) {
      bilan.nonSuivis.push(`${module.chemin}:${imp.ligne}`);
      continue;
    }
    const cible = resoudre(imp.adresse, module, carte);
    if (cible.externe) {
      bilan.externes.push(cible.externe);
      continue;
    }
    exigerCheminDuDepot(cible.chemin, `l'import « ${imp.adresse} » de ${module.chemin}`);
    bilan.cibles.push({ sha: cible.sha, chemin: cible.chemin });
    if (cible.adresseGitHub) bilan.aReecrire.push({ adresse: imp.adresse, debut: imp.debut, cible, ligne: imp.ligne });
  }
  return bilan;
}

// Parcourt le graphe des imports depuis l'entrée. `lire(sha, chemin)` rend les octets d'un fichier.
function parcourir(entree, carte, lire) {
  const modules = new Map();
  const externes = new Set();
  const nonSuivis = [];
  const lectures = [];
  const aVoir = [entree];
  while (aVoir.length > 0) {
    const courant = aVoir.pop();
    const cle = `${courant.sha}:${courant.chemin}`;
    if (modules.has(cle)) continue;
    const octets = lire(courant.sha, courant.chemin);
    const bilan = analyser(courant, octets, carte);
    modules.set(cle, { ...courant, octets, aReecrire: bilan.aReecrire });
    bilan.externes.forEach((externe) => externes.add(externe));
    nonSuivis.push(...bilan.nonSuivis);
    lectures.push(...bilan.lectures);
    aVoir.push(...bilan.cibles);
  }
  return { modules: [...modules.values()], externes: [...externes].sort(), nonSuivis, lectures };
}

// Les octets à écrire dans la coquille : ceux du commit, sauf les adresses GitHub du dépôt, remplacées par le chemin
// relatif du fichier embarqué. Seuls les spécifiants d'import changent, à leur place exacte : la même adresse ailleurs
// (chaîne, commentaire) reste telle quelle, et le contrôle des adresses GitHub refuse alors d'embarquer.
function octetsEmbarques(module) {
  if (module.aReecrire.length === 0) return module.octets;
  const texte = module.octets.toString('utf8');
  if (!Buffer.from(texte, 'utf8').equals(module.octets)) {
    throw new Error(`${module.chemin} n'est pas en UTF-8 : ses imports ne peuvent pas être réécrits`);
  }
  const parLaFin = [...module.aReecrire].sort((a, b) => b.debut - a.debut);
  const reecrit = parLaFin.reduce((avant, { adresse, debut, cible }) => {
    const fin = debut + adresse.length;
    if (avant.slice(debut, fin) !== adresse) throw new Error(`${module.chemin} : import introuvable à sa place`);
    const relatif = posix.relative(posix.dirname(cheminEmbarque(module)), cheminEmbarque(cible));
    return avant.slice(0, debut) + (relatif.startsWith('.') ? relatif : `./${relatif}`) + avant.slice(fin);
  }, texte);
  return Buffer.from(reecrit, 'utf8');
}

// ── Lecture du dépôt git et des fichiers ─────────────────────────────────────────────────────────────────────────

function git(args) {
  return execFileSync('git', args, { cwd: ICI, maxBuffer: TAMPON_GIT, stdio: ['ignore', 'pipe', 'pipe'] });
}

// Un commit complet de 40 caractères. Contrôlé aussi au pied de chaque appel à git : l'argument commence alors par un
// chiffre hexadécimal, jamais par « - », que git lirait comme une option (`git show --output=…` écrit un fichier).
function exigerSha(sha, lieu) {
  if (typeof sha !== 'string' || !SHA40.test(sha)) {
    throw new Error(`${lieu} attend un commit complet (40 caractères), reçu « ${sha} »`);
  }
}

function commitPresent(sha) {
  exigerSha(sha, 'git cat-file');
  try {
    git(['cat-file', '-e', `${sha}^{commit}`]);
    return true;
  } catch {
    return false;
  }
}

// `git cat-file blob` plutôt que `git show` : aucune de ses options n'écrit, et il refuse ce qui n'est pas un fichier.
function lireAuCommit(sha, chemin) {
  exigerSha(sha, 'git cat-file');
  try {
    return git(['cat-file', 'blob', `${sha}:${chemin}`]);
  } catch {
    if (!commitPresent(sha)) throw new Error(`commit ${sha} absent du dépôt local : git fetch origin ${sha}`);
    throw new Error(`fichier introuvable au commit ${court(sha)} : ${chemin}`);
  }
}

function lireJson(fichier) {
  try {
    return JSON.parse(readFileSync(fichier, 'utf8'));
  } catch (erreur) {
    throw new Error(`${fichier} illisible : ${erreur.message}`);
  }
}

function ecrire(fichier, contenu) {
  mkdirSync(dirname(fichier), { recursive: true });
  writeFileSync(fichier, contenu);
}

function fichiersSous(dossier, prefixe) {
  if (!existsSync(dossier)) return [];
  return readdirSync(dossier, { withFileTypes: true }).filter((e) => !DEPOTS_DU_SYSTEME.has(e.name)).flatMap((e) => {
    const chemin = `${prefixe}/${e.name}`;
    return e.isDirectory() ? fichiersSous(join(dossier, e.name), chemin) : [chemin];
  });
}

// ── Embarquer une coquille ───────────────────────────────────────────────────────────────────────────────────────

// deno.json tel que l'outil sait le reprendre : « imports » et « compilerOptions » (réglages vrai/faux) seulement ; hors
// « @partage/ », chaque import vise un paquet npm:, jsr: ou node:, jamais une adresse, que rien ne fige ni ne contrôle.
// Rend ces imports.
function importsExternes(deno, nom) {
  const lieu = `${nom}/deno.json`;
  if (deno === null || typeof deno !== 'object' || Array.isArray(deno)) throw new Error(`${lieu} : objet JSON attendu`);
  const inattendue = Object.keys(deno).find((cle) => cle !== 'imports' && cle !== 'compilerOptions');
  if (inattendue) throw new Error(`${lieu} : clé « ${inattendue} » inattendue (seules imports et compilerOptions)`);
  if (Object.values(deno.compilerOptions ?? {}).some((valeur) => typeof valeur !== 'boolean')) {
    throw new Error(`${lieu} : compilerOptions n'admet que des réglages vrai/faux`);
  }
  const autres = Object.entries(deno.imports ?? {}).filter(([cle]) => cle !== CLE_PARTAGE);
  for (const [cle, valeur] of autres) {
    if (typeof valeur !== 'string' || !SANS_ADRESSE.test(valeur)) {
      throw new Error(`${lieu} : l'import « ${cle} » vise ${valeur} ; seuls les paquets npm:, jsr: et node: sont admis`);
    }
  }
  return Object.fromEntries(autres);
}

function denoJsonEmbarque(deno, partage) {
  const cible = partage ? `./src/${court(partage)}/${DOSSIER_PARTAGE}` : null;
  const imports = Object.entries(deno.imports ?? {}).filter(([cle]) => cle !== CLE_PARTAGE || cible);
  const avecPartage = imports.map(([cle, valeur]) => [cle, cle === CLE_PARTAGE ? cible : valeur]);
  if (cible && !avecPartage.some(([cle]) => cle === CLE_PARTAGE)) avecPartage.unshift([CLE_PARTAGE, cible]);
  return { ...deno, imports: Object.fromEntries(avecPartage) };
}

function enTete(nom, entree) {
  return [
    `// Coquille de PRODUCTION (${nom}) : son code est embarqué ici, sous src/, tel qu'il était dans le dépôt`,
    `// pegase-site au commit ${entree.sha} (${entree.chemin}).`,
    "// Rien n'est lu sur GitHub au déploiement. Ne pas modifier à la main : node omega/prod/embarquer.mjs",
    '// (commits figés et empreinte de chaque fichier : SOURCES.json).',
    '',
  ].join('\n');
}

// index.ts et deno.json, tels que l'outil les écrit et que le vérificateur les attend.
const indexTs = (nom, entree) => `${enTete(nom, entree)}import "./${cheminEmbarque(entree)}";\n`;
const denoJsonTexte = (deno, partage) => `${JSON.stringify(denoJsonEmbarque(deno, partage), null, 2)}\n`;

function ligneDuManifeste(module) {
  const embarques = octetsEmbarques(module);
  const ligne = {
    chemin: cheminEmbarque(module),
    sha: module.sha,
    origine: module.chemin,
    octets: embarques.length,
    sha256: sha256(embarques),
  };
  if (module.aReecrire.length === 0) return ligne;
  return { ...ligne, imports_reecrits: module.aReecrire.length, sha256_origine: sha256(module.octets) };
}

function manifeste(nom, entree, partage, graphe) {
  return {
    coquille: nom,
    entree,
    partage: partage ? { sha: partage, dossier: DOSSIER_PARTAGE } : null,
    externes: graphe.externes,
    fichiers: graphe.modules.map(ligneDuManifeste).sort((a, b) => (a.chemin < b.chemin ? -1 : 1)),
  };
}

// Tout le contenu de la coquille, en [chemin, contenu], calculé avant la première écriture.
function contenuDeLaCoquille(nom, entree, partage, deno, graphe) {
  return [
    ...graphe.modules.map((m) => [cheminEmbarque(m), octetsEmbarques(m)]),
    ['index.ts', indexTs(nom, entree)],
    ['deno.json', denoJsonTexte(deno, partage)],
    ['SOURCES.json', `${JSON.stringify(manifeste(nom, entree, partage, graphe), null, 2)}\n`],
  ];
}

// La coquille entière est écrite dans coquilles/<nom>.tmp, puis prend la place de l'ancienne, qui passe sous
// <nom>.ancien le temps du renommage et revient s'il échoue. Un échec en cours d'écriture laisse l'ancienne intacte :
// jamais de coquille à moitié écrite. (exigerPlaceLibre a vérifié qu'aucun <nom>.ancien ne traînait.)
function ecrireCoquille(dossier, contenu) {
  const [neuve, ancienne] = [`${dossier}.tmp`, `${dossier}.ancien`];
  rmSync(neuve, { recursive: true, force: true });
  try {
    for (const [chemin, octets] of contenu) ecrire(surDisque(neuve, chemin), octets);
    if (existsSync(dossier)) renameSync(dossier, ancienne);
    renameSync(neuve, dossier);
  } catch (erreur) {
    if (existsSync(ancienne) && !existsSync(dossier)) renameSync(ancienne, dossier);
    rmSync(neuve, { recursive: true, force: true });
    throw erreur;
  }
  rmSync(ancienne, { recursive: true, force: true });
}

// Rien de ce qui va être écrit ne doit nommer une adresse GitHub : contrôlé sur le contenu, avant toute écriture.
function exigerSansAdresseGitHub(contenu) {
  const fautifs = contenu.map(([chemin, octets]) => [chemin, adresseGitHub(octets)]).filter(([, trouvee]) => trouvee);
  if (fautifs.length > 0) {
    throw new Error(`adresse GitHub dans la coquille : ${fautifs.map(([c, t]) => `${c} (${t})`).join(', ')}`);
  }
}

// Le premier texte, dans des octets ou une chaîne, qui téléchargerait du code sur GitHub, ou null.
function adresseGitHub(octets) {
  const texte = typeof octets === 'string' ? octets : octets.toString('latin1');
  return ADRESSE_GITHUB.exec(texte)?.[0] ?? null;
}

function exigerCommits(shas) {
  for (const sha of shas) {
    if (!commitPresent(sha)) throw new Error(`commit ${sha} absent du dépôt local : git fetch origin ${sha}`);
  }
}

// Deux commits au même préfixe de 8 caractères partageraient le même dossier src/ : on refuse.
function exigerPrefixesDistincts(modules) {
  const courts = new Map();
  for (const { sha } of modules) {
    if (courts.has(court(sha)) && courts.get(court(sha)) !== sha) {
      throw new Error(`deux commits partagent le préfixe ${court(sha)} : dossiers src/ indistincts`);
    }
    courts.set(court(sha), sha);
  }
}

// Un chemin du dépôt, tel que git l'écrit : relatif, sans segment vide, « . » ni « .. », sans caractère de contrôle ni
// saut de ligne (le chemin de l'entrée est recopié dans l'en-tête de index.ts : un saut de ligne en sortirait).
function exigerCheminDuDepot(chemin, lieu) {
  const segments = typeof chemin === 'string' ? chemin.split('/') : [''];
  if (segments.some((s) => s === '' || s === '.' || s === '..') || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(chemin)) {
    throw new Error(`${lieu} attend un chemin du dépôt (omega/functions/…), reçu « ${chemin} »`);
  }
}

// À la racine d'une coquille, tout ce qui n'est ni index.ts, ni deno.json, ni SOURCES.json, ni src/.
function etrangersALaRacine(dossier) {
  return readdirSync(dossier).filter((nom) => !RACINE.has(nom) && !DEPOTS_DU_SYSTEME.has(nom)).sort();
}

// Avant d'embarquer : pas de reste d'un embarquement interrompu, ni de fichier que l'outil n'écrit pas, et qu'il
// effacerait en remplaçant la coquille.
function exigerPlaceLibre(dossier, nom) {
  if (existsSync(`${dossier}.ancien`)) {
    throw new Error(`coquilles/${nom}.ancien reste d'un embarquement interrompu : le remettre en place ou le supprimer`);
  }
  const etrangers = existsSync(dossier) ? etrangersALaRacine(dossier) : [];
  if (etrangers.length > 0) {
    throw new Error(`coquilles/${nom} contient ${etrangers.join(', ')}, que l'outil n'écrit pas : le déplacer d'abord`);
  }
}

// Le commit du dossier partagé. Sans --partage, il suit celui de l'entrée ; si la coquille les tenait à deux
// commits différents, on refuse de choisir à la place de la personne.
function partageChoisi(options, ancien, sha, deno) {
  const aUnPartage = options.partage !== undefined || Object.hasOwn(deno.imports ?? {}, CLE_PARTAGE);
  if (!aUnPartage) return null;
  if (options.partage !== undefined) return options.partage;
  const avant = ancien?.partage?.sha;
  if (avant && avant !== ancien.entree?.sha) {
    throw new Error(
      `le dossier partagé de cette coquille est figé à un autre commit que son entrée (${avant}) : ` +
        'préciser --partage <sha40>',
    );
  }
  return sha;
}

// Le dossier partagé n'existe dans la coquille que si un de ses fichiers au moins est importé. Sinon « @partage/ »
// sort de deno.json : au déploiement, la CLI Supabase s'arrête sur une carte d'imports qui vise un dossier absent.
function partageEmbarque(modules, partage) {
  const present = modules.some((m) => m.sha === partage && m.chemin.startsWith(DOSSIER_PARTAGE));
  return present ? partage : null;
}

function embarquer(nom, sha, options) {
  const dossier = join(COQUILLES, nom);
  exigerPlaceLibre(dossier, nom);
  const ancien = existsSync(join(dossier, 'SOURCES.json')) ? lireJson(join(dossier, 'SOURCES.json')) : null;
  const deno = existsSync(join(dossier, 'deno.json'))
    ? lireJson(join(dossier, 'deno.json'))
    : { imports: {}, compilerOptions: { strict: true } };
  const imports = importsExternes(deno, nom);
  const entree = { sha, chemin: options.entree ?? ancien?.entree?.chemin ?? `omega/functions/${nom}/index.ts` };
  exigerCheminDuDepot(entree.chemin, options.entree === undefined ? `${nom}/SOURCES.json (entree.chemin)` : '--entree');
  const demande = partageChoisi(options, ancien, sha, deno);
  exigerCommits(new Set([sha, demande].filter(Boolean)));
  const graphe = parcourir(entree, { partage: demande, imports }, lireAuCommit);
  exigerPrefixesDistincts(graphe.modules);
  if (graphe.lectures.length > 0) {
    throw new Error(`lecture de fichier que l'outil ne suit pas (le fichier lu manquerait) : ${graphe.lectures.join(', ')}`);
  }
  const partage = partageEmbarque(graphe.modules, demande);
  const contenu = contenuDeLaCoquille(nom, entree, partage, deno, graphe);
  exigerSansAdresseGitHub(contenu);
  ecrireCoquille(dossier, contenu);
  return { entree, partage, partageEcarte: demande !== partage, graphe };
}

// ── Vérifier les coquilles ───────────────────────────────────────────────────────────────────────────────────────

function ecartsDesFichiers(dossier, manifesteLu) {
  const ecarts = [];
  for (const f of manifesteLu.fichiers) {
    const fichier = surDisque(dossier, f.chemin);
    if (!existsSync(fichier)) {
      ecarts.push(`manquant : ${f.chemin}`);
      continue;
    }
    const octets = readFileSync(fichier);
    if (octets.length !== f.octets || sha256(octets) !== f.sha256) ecarts.push(`modifié : ${f.chemin}`);
  }
  const attendus = new Set(manifesteLu.fichiers.map((f) => f.chemin));
  const enTrop = fichiersSous(join(dossier, 'src'), 'src').filter((chemin) => !attendus.has(chemin));
  return [...ecarts, ...enTrop.map((chemin) => `en trop : ${chemin}`)];
}

// Le manifeste, avant toute lecture qu'il commande : commits complets, chemins du dépôt, chaque fichier rangé sous
// src/<8 caractères de son commit>/<son chemin d'origine>.
function exigerManifeste(m, nom) {
  const lieu = `${nom}/SOURCES.json`;
  if (m?.coquille !== nom) throw new Error(`${lieu} : « coquille » devrait valoir ${nom}`);
  exigerSha(m.entree?.sha, `${lieu} (entree.sha)`);
  exigerCheminDuDepot(m.entree.chemin, `${lieu} (entree.chemin)`);
  if (m.partage !== null) exigerSha(m.partage?.sha, `${lieu} (partage.sha)`);
  if (!Array.isArray(m.fichiers) || !Array.isArray(m.externes)) throw new Error(`${lieu} : fichiers et externes manquent`);
  m.fichiers.forEach((f, i) => {
    exigerSha(f?.sha, `${lieu} (fichiers[${i}].sha)`);
    exigerCheminDuDepot(f.origine, `${lieu} (fichiers[${i}].origine)`);
    exigerCheminDuDepot(f.chemin, `${lieu} (fichiers[${i}].chemin)`);
    const attendu = cheminEmbarque({ sha: f.sha, chemin: f.origine });
    if (f.chemin !== attendu) throw new Error(`${lieu} : fichiers[${i}].chemin devrait valoir ${attendu}`);
  });
}

// null si le fichier vaut le texte attendu octet pour octet, sinon le numéro de la première ligne qui diffère.
function ligneQuiDiffere(fichier, attendu) {
  const lu = readFileSync(fichier);
  if (lu.equals(Buffer.from(attendu))) return null;
  const [a, b] = [lu.toString('utf8').split('\n'), attendu.split('\n')];
  const i = a.findIndex((ligne, k) => ligne !== b[k]);
  return (i < 0 ? Math.min(a.length, b.length) : i) + 1;
}

// index.ts tel que l'outil l'écrit : son en-tête, puis l'import de l'entrée, et rien d'autre.
function ecartsDeLEntree(dossier, manifesteLu, nom) {
  if (!existsSync(join(dossier, 'index.ts'))) return ['index.ts absent'];
  const ligne = ligneQuiDiffere(join(dossier, 'index.ts'), indexTs(nom, manifesteLu.entree));
  if (ligne === null) return [];
  const entree = `./${cheminEmbarque(manifesteLu.entree)}`;
  return [`index.ts doit importer ${entree} et rien d'autre, sous l'en-tête de l'outil (écart ligne ${ligne})`];
}

// deno.json tel que l'outil l'écrit, « @partage/ » visant la copie du dossier partagé s'il y en a une.
function ecartsDuDenoJson(dossier, manifesteLu, deno) {
  const partage = manifesteLu.partage ? `./src/${court(manifesteLu.partage.sha)}/${DOSSIER_PARTAGE}` : undefined;
  if ((deno.imports ?? {})[CLE_PARTAGE] !== partage) {
    return [`deno.json : « ${CLE_PARTAGE} » devrait ${partage ? `valoir ${partage}` : 'être absent'}`];
  }
  const ecarts = [];
  if (partage && !manifesteLu.fichiers.some((f) => `./${f.chemin}`.startsWith(partage))) {
    ecarts.push(`deno.json : « ${CLE_PARTAGE} » vise un dossier sans fichier, le déploiement s'y arrêterait`);
  }
  const ligne = ligneQuiDiffere(join(dossier, 'deno.json'), denoJsonTexte(deno, manifesteLu.partage?.sha ?? null));
  if (ligne !== null) ecarts.push(`deno.json diffère de ce que l'outil écrit (écart ligne ${ligne})`);
  return ecarts;
}

function carteDuManifeste(manifesteLu, deno, nom) {
  return {
    partage: manifesteLu.partage?.sha ?? null,
    imports: importsExternes(deno, nom),
    commits: new Map(manifesteLu.fichiers.map((f) => [court(f.sha), f.sha])),
  };
}

// Refait le parcours sur les fichiers embarqués : tout import doit aboutir, tout fichier doit être atteint, les
// dépendances externes doivent être celles du manifeste, et aucun fichier ne doit en lire un autre à côté de lui.
// Rend { ecarts, notes } : les notes signalent les imports dynamiques que le parcours ne peut pas suivre.
function controleDuGraphe(dossier, manifesteLu, carte) {
  const lire = (sha, chemin) => {
    const fichier = surDisque(dossier, cheminEmbarque({ sha, chemin }));
    if (!existsSync(fichier)) throw new Error(`importé mais non embarqué : ${cheminEmbarque({ sha, chemin })}`);
    return readFileSync(fichier);
  };
  try {
    const graphe = parcourir(manifesteLu.entree, carte, lire);
    const atteints = new Set(graphe.modules.map(cheminEmbarque));
    const orphelins = manifesteLu.fichiers.filter((f) => !atteints.has(f.chemin));
    const annoncees = manifesteLu.externes;
    return {
      ecarts: [
        ...orphelins.map((f) => `jamais importé : ${f.chemin}`),
        ...graphe.externes.filter((e) => !annoncees.includes(e)).map((e) => `externe absent de SOURCES.json : ${e}`),
        ...annoncees.filter((e) => !graphe.externes.includes(e)).map((e) => `externe de SOURCES.json non importé : ${e}`),
        ...graphe.lectures.map((lieu) => `lecture de fichier que l'outil ne suit pas : ${lieu}`),
      ],
      notes: graphe.nonSuivis.map((lieu) => `import dynamique non suivi : ${lieu}`),
    };
  } catch (erreur) {
    return { ecarts: [erreur.message], notes: [] };
  }
}

function ecartsDAdresse(dossier) {
  return fichiersSous(dossier, '.').flatMap((chemin) => {
    const trouvee = adresseGitHub(readFileSync(surDisque(dossier, chemin.slice(2))));
    return trouvee ? [`contient ${trouvee} : ${chemin.slice(2)}`] : [];
  });
}

// Ce que le fichier embarqué doit contenir d'après le commit : ses octets, imports GitHub réécrits.
function attenduDApresGit(f, carte) {
  const fichier = { sha: f.sha, chemin: f.origine };
  const octets = lireAuCommit(f.sha, f.origine);
  return octetsEmbarques({ ...fichier, octets, aReecrire: analyser(fichier, octets, carte).aReecrire });
}

// Chaque fichier comparé à ce que l'outil écrirait d'après son commit. Un commit absent du dépôt local est un écart :
// rien ne prouve alors que la copie soit fidèle.
function comparerAGit(dossier, manifesteLu, carte) {
  const absents = [...new Set(manifesteLu.fichiers.map((f) => f.sha))].filter((sha) => !commitPresent(sha));
  const presents = manifesteLu.fichiers.filter((f) => !absents.includes(f.sha));
  const lisibles = presents.filter((f) => existsSync(surDisque(dossier, f.chemin)));
  const differents = lisibles.filter((f) => !attenduDApresGit(f, carte).equals(readFileSync(surDisque(dossier, f.chemin))));
  return [
    ...absents.map((sha) => `commit ${sha} absent du dépôt local, fichiers non comparés : git fetch origin ${sha}`),
    ...differents.map((f) => `diffère du commit ${court(f.sha)} : ${f.chemin}`),
  ];
}

function verifierCoquille(nom, avecGit) {
  const dossier = join(COQUILLES, nom);
  if (!existsSync(join(dossier, 'SOURCES.json'))) return { ecarts: ['SOURCES.json absent'], notes: [], resume: '' };
  const manifesteLu = lireJson(join(dossier, 'SOURCES.json'));
  exigerManifeste(manifesteLu, nom);
  const deno = lireJson(join(dossier, 'deno.json'));
  const carte = carteDuManifeste(manifesteLu, deno, nom);
  const selonLeGraphe = controleDuGraphe(dossier, manifesteLu, carte);
  const ecarts = [
    ...etrangersALaRacine(dossier).map((etranger) => `inattendu à la racine de la coquille : ${etranger}`),
    ...ecartsDesFichiers(dossier, manifesteLu),
    ...ecartsDeLEntree(dossier, manifesteLu, nom),
    ...ecartsDuDenoJson(dossier, manifesteLu, deno),
    ...selonLeGraphe.ecarts,
    ...ecartsDAdresse(dossier),
    ...(avecGit ? comparerAGit(dossier, manifesteLu, carte) : []),
  ];
  const octets = manifesteLu.fichiers.reduce((somme, f) => somme + f.octets, 0);
  const partage = manifesteLu.partage ? court(manifesteLu.partage.sha) : 'aucun';
  const entree = court(manifesteLu.entree.sha);
  const resume = `${manifesteLu.fichiers.length} fichiers, ${octets} octets, entrée ${entree}, partage ${partage}`;
  return { ecarts, notes: selonLeGraphe.notes, resume };
}

function nomsDeLaListe() {
  const liste = readFileSync(join(COQUILLES, 'LISTE.txt'), 'utf8');
  return liste.split('\n').map((ligne) => ligne.trim().split(/\s+/)[0]).filter((nom) => nom && !nom.startsWith('#'));
}

// Une coquille illisible (manifeste abîmé, deno.json absent) compte pour un écart : les autres sont quand même vues.
function verifierSansArret(nom, avecGit) {
  try {
    return verifierCoquille(nom, avecGit);
  } catch (erreur) {
    return { ecarts: [erreur.message], notes: [], resume: '' };
  }
}

function verifierUne(nom, dossiers, liste, avecGit) {
  const ecarts = [];
  if (!dossiers.includes(nom)) ecarts.push('dans LISTE.txt mais sans dossier');
  if (!liste.includes(nom)) ecarts.push('absente de LISTE.txt');
  const resultat = dossiers.includes(nom) ? verifierSansArret(nom, avecGit) : { ecarts: [], notes: [], resume: '' };
  ecarts.push(...resultat.ecarts);
  dire(`${ecarts.length === 0 ? 'ok   ' : 'ÉCART'} ${nom.padEnd(22)} ${resultat.resume}`);
  for (const texte of [...ecarts, ...resultat.notes.map((note) => `note : ${note}`)]) dire(`        ${texte}`);
  return { ecarts: ecarts.length, notes: resultat.notes.length };
}

// Les fichiers posés directement dans coquilles/ (LISTE.txt) : eux non plus ne nomment aucune adresse GitHub.
function ecartsALaRacine(entrees) {
  const fichiers = entrees.filter((e) => !e.isDirectory()).map((e) => e.name);
  const fautifs = fichiers.map((nom) => [nom, adresseGitHub(readFileSync(join(COQUILLES, nom)))]).filter(([, a]) => a);
  for (const [nom, trouvee] of fautifs) dire(`ÉCART coquilles/${nom} contient ${trouvee}`);
  return fautifs.length;
}

const SANS_GIT = 'Contrôle par empreintes du manifeste seulement ; relancer avec --git pour comparer aux commits.';

function verifierTout(avecGit) {
  const entrees = readdirSync(COQUILLES, { withFileTypes: true });
  const dossiers = entrees.filter((e) => e.isDirectory()).map((e) => e.name);
  const liste = nomsDeLaListe();
  const noms = [...new Set([...liste, ...dossiers])].sort();
  const bilans = noms.map((nom) => verifierUne(nom, dossiers, liste, avecGit));
  const nombreDEcarts = bilans.reduce((somme, bilan) => somme + bilan.ecarts, 0) + ecartsALaRacine(entrees);
  const nombreDeNotes = bilans.reduce((somme, bilan) => somme + bilan.notes, 0);
  const verdict = nombreDEcarts === 0 ? 'Aucun écart.' : `${nombreDEcarts} écart(s).`;
  const portee = avecGit ? '' : ` ${SANS_GIT}`;
  const reserve = nombreDeNotes === 0 ? '' : ` ${nombreDeNotes} note(s) ci-dessus : ce qui n'a pas pu être contrôlé.`;
  dire(verdict + portee + reserve);
  return nombreDEcarts === 0 ? 0 : 1;
}

// ── Ligne de commande ────────────────────────────────────────────────────────────────────────────────────────────

const USAGE = [
  'usage : node omega/prod/embarquer.mjs <nom> <sha40> [--partage <sha40>] [--entree <chemin>]',
  '        node omega/prod/embarquer.mjs --verifier [--git]',
].join('\n');

function valeurDe(args, option) {
  const i = args.indexOf(option);
  if (i < 0) return undefined;
  if (i + 1 >= args.length) throw new Error(`${option} attend une valeur\n${USAGE}`);
  return args[i + 1];
}

const OPTIONS = new Set(['--partage', '--entree', '--verifier', '--git']);
const AVEC_VALEUR = new Set(['--partage', '--entree']);

// Rien n'est ignoré en silence : une option inconnue ou répétée est refusée.
function exigerOptionsConnues(args) {
  const inconnue = args.find((arg) => arg.startsWith('--') && !OPTIONS.has(arg));
  if (inconnue) throw new Error(`option inconnue : ${inconnue}\n${USAGE}`);
  const repetee = args.find((arg, i) => OPTIONS.has(arg) && args.indexOf(arg) !== i);
  if (repetee) throw new Error(`option répétée : ${repetee}\n${USAGE}`);
}

// Les arguments qui ne sont ni une option ni la valeur d'une option.
const positionnels = (args) => args.filter((arg, i) => !arg.startsWith('--') && !AVEC_VALEUR.has(args[i - 1]));

function lireArguments(args) {
  const [nom, sha] = args;
  const partage = valeurDe(args, '--partage');
  const entree = valeurDe(args, '--entree');
  if (!nom || !NOM.test(nom)) throw new Error(`nom de coquille attendu\n${USAGE}`);
  if (!sha || !SHA40.test(sha)) throw new Error(`commit complet (40 caractères) attendu\n${USAGE}`);
  if (partage !== undefined) exigerSha(partage, '--partage');
  const enTrop = [...positionnels(args).slice(2), ...args.filter((arg) => arg === '--git')];
  if (enTrop.length > 0) throw new Error(`argument en trop : ${enTrop.join(' ')}\n${USAGE}`);
  return { nom, sha, options: { partage, entree } };
}

// --verifier n'admet que --git.
function lireVerification(args) {
  const enTrop = args.filter((arg) => arg !== '--verifier' && arg !== '--git');
  if (enTrop.length > 0) throw new Error(`argument en trop pour --verifier : ${enTrop.join(' ')}\n${USAGE}`);
  return args.includes('--git');
}

function direLeBilan(nom, { entree, partage, partageEcarte, graphe }) {
  const octets = graphe.modules.reduce((somme, m) => somme + octetsEmbarques(m).length, 0);
  dire(`${nom} : ${graphe.modules.length} fichiers, ${octets} octets, entrée ${court(entree.sha)} (${entree.chemin}),`);
  dire(`  partage ${partage ? court(partage) : 'aucun'} ; externes : ${graphe.externes.join(', ') || 'aucun'}`);
  if (partageEcarte) dire(`  « ${CLE_PARTAGE} » absent de deno.json : aucun fichier du dossier partagé n'est importé`);
  for (const m of graphe.modules) {
    for (const { cible, ligne } of m.aReecrire) {
      dire(`  réécrit : ${m.chemin}:${ligne} importait par son adresse GitHub ${cible.chemin} (commit ${court(cible.sha)})`);
    }
  }
  for (const lieu of graphe.nonSuivis) dire(`  attention, import dynamique non suivi : ${lieu}`);
}

function principal(args) {
  exigerOptionsConnues(args);
  if (args.includes('--verifier')) return verifierTout(lireVerification(args));
  const { nom, sha, options } = lireArguments(args);
  direLeBilan(nom, embarquer(nom, sha, options));
  return 0;
}

// Lancé comme programme (et non importé par un essai) : on exécute la commande.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // Si le lecteur ferme la sortie (« … | head »), on s'arrête sans trace d'erreur : le verdict reste le code de sortie.
  process.stdout.on('error', (erreur) => {
    if (erreur.code !== 'EPIPE') throw erreur;
    process.exit(process.exitCode ?? 1);
  });
  try {
    process.exitCode = principal(process.argv.slice(2));
  } catch (erreur) {
    process.stderr.write(`embarquer : ${erreur.message}\n`);
    process.exitCode = 2;
  }
}
