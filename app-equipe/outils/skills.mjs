// Les skills donnés à Claude sur ce Mac (~/.claude/skills/<dossier>/SKILL.md), lus à chaque construction de l'app
// pour la page Réglages › Skills de Claude (06/12/2026, Teo : « une page où il y a écrit tous les skills qu'on utilise
// et qu'on donne à Claude en instruction, avec sa phrase au-dessus »).
//
// Pour chaque skill : son nom (celui qui l'appelle, /nom), son dossier, sa phrase (la `description` de l'en-tête, que
// Claude lit au début de chaque session pour savoir quand s'en servir), ses instructions (le reste du fichier) et la
// date de la dernière modification du fichier, d'où il vient (origine), son dossier (chemin) et ce qu'on en montre (lieu).
import { readdir, readFile, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { lesPlusRecents, versSkill } from '../src/lib/skills-lecture.js';

/** Un SKILL.md lu : null s'il n'existe pas. */
async function lireUn(dossierSkill, nomDossier, origine, lieu) {
  const fichier = path.join(dossierSkill, 'SKILL.md');
  let texte;
  let maj;
  try {
    texte = await readFile(fichier, 'utf8');
    maj = (await stat(fichier)).mtime.toISOString();
  } catch {
    return null;
  }
  const chemin = dossierSkill.startsWith(os.homedir()) ? `~${dossierSkill.slice(os.homedir().length)}` : dossierSkill;
  return versSkill({ dossier: nomDossier, origine, chemin, lieu, texte, maj });
}

const sousDossiers = async (dossier) => {
  try {
    return (await readdir(dossier, { withFileTypes: true })).filter((e) => e.isDirectory() || e.isSymbolicLink()).map((e) => e.name);
  } catch {
    return [];
  }
};
const lireJson = async (fichier) => {
  try {
    return JSON.parse(await readFile(fichier, 'utf8'));
  } catch {
    return null;
  }
};

/* Trois endroits d'où Claude reçoit des skills sur ce Mac (07/12/2026, Teo : « c'est pas à jour, regarde tout ce
   qu'on a fait depuis » : la méthode Omega réécrite le 07/12 n'apparaissait pas, elle n'est pas dans ~/.claude/skills) :
     1. ~/.claude/skills/<dossier>            les skills de Claude Code ;
     2. ~/.claude/skills/synced/<compte>/…    les skills du compte Claude, synchronisés par l'app Claude ; ceux
                                              d'Anthropic (source « anthropic… » dans manifest.json) sont laissés ;
     3. les plugins envoyés par Teo sur son compte (« My Uploads », marketplaceKind « account_uploads » dans
        ~/Library/Application Support/Claude/local-agent-mode-sessions/…/rpm/manifest.json) : méthode Omega,
        motion design… ; ceux des catalogues (Anthropic, Remotion, Social Media Skills) sont laissés.
   Un même skill présent à plusieurs endroits (la méthode Omega en plugin et synchronisée) n'est montré qu'une fois,
   dans sa version la plus récente. La fenêtre de l'app Mac fait la même lecture à chaque ouverture de la page
   (mac/OmegaEquipe.swift, Skills.lire) : ce qui est lu ici n'est que la photo de secours, pour l'aperçu dans un
   navigateur. */
export async function lireSkills(dossier = path.join(os.homedir(), '.claude', 'skills')) {
  const trouves = [];
  for (const nom of await sousDossiers(dossier)) {
    if (nom === 'synced') continue;
    trouves.push(await lireUn(path.join(dossier, nom), nom, 'mac'));
  }
  for (const compte of await sousDossiers(path.join(dossier, 'synced'))) {
    const base = path.join(dossier, 'synced', compte);
    const manifeste = await lireJson(path.join(base, 'manifest.json'));
    const anthropic = new Set((manifeste?.skills ?? []).filter((s) => String(s.source || '').startsWith('anthropic')).map((s) => s.name));
    for (const nom of await sousDossiers(base)) if (!anthropic.has(nom)) trouves.push(await lireUn(path.join(base, nom), nom, 'compte', `Compte Claude › skills synchronisés › ${nom}`));
  }
  const sessions = path.join(os.homedir(), 'Library', 'Application Support', 'Claude', 'local-agent-mode-sessions');
  for (const a of await sousDossiers(sessions))
    for (const b of await sousDossiers(path.join(sessions, a))) {
      const rpm = path.join(sessions, a, b, 'rpm');
      const envoyes = new Set(((await lireJson(path.join(rpm, 'manifest.json')))?.plugins ?? []).filter((p) => p.marketplaceKind === 'account_uploads').map((p) => p.id));
      for (const plugin of await sousDossiers(rpm)) {
        if (!envoyes.has(plugin)) continue;
        for (const nom of await sousDossiers(path.join(rpm, plugin, 'skills'))) trouves.push(await lireUn(path.join(rpm, plugin, 'skills', nom), nom, 'plugin', `Compte Claude › plugins envoyés › ${nom}`));
      }
    }
  return lesPlusRecents(trouves);
}
