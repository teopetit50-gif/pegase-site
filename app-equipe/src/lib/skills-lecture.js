// Lire un SKILL.md, et ne garder qu'une version de chaque skill (07/12/2026).
// Partagé par la construction (outils/skills.mjs, la photo rangée dans skills.js) et par la page Réglages › Skills
// de Claude, qui relit les skills à chaque ouverture : dans l'app Mac, la fenêtre lit les fichiers
// (mac/OmegaEquipe.swift, Skills.lire, par le relais « omegaSkills ») et la page les met en forme ici.

/** L'en-tête YAML d'un SKILL.md : seulement les clés simples, les blocs « > » et « | », et les chaînes entre guillemets. */
export function lireEnTete(texte) {
  const lignes = texte.split('\n');
  const champs = {};
  for (let i = 0; i < lignes.length; i++) {
    const m = lignes[i].match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (!m) continue;
    const [, cle, brut] = m;
    let valeur = brut.trim();
    if (/^[>|][+-]?$/.test(valeur)) {
      const plie = valeur.startsWith('>');
      const bloc = [];
      while (i + 1 < lignes.length && (lignes[i + 1].startsWith(' ') || lignes[i + 1].trim() === '')) bloc.push(lignes[++i].trim());
      while (bloc.length && bloc[bloc.length - 1] === '') bloc.pop();
      valeur = plie ? bloc.join('\n').replace(/([^\n])\n(?=[^\n])/g, '$1 ').replace(/\n{2,}/g, '\n') : bloc.join('\n');
    } else if (/^".*"$/.test(valeur)) {
      valeur = valeur.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\\\/g, '\\');
    } else if (/^'.*'$/.test(valeur)) {
      valeur = valeur.slice(1, -1).replace(/''/g, "'");
    }
    champs[cle] = valeur;
  }
  return champs;
}

/** Un skill brut ({ dossier, origine, chemin, lieu, texte, maj }) mis en forme pour la page. */
export function versSkill({ dossier, origine, chemin, lieu, texte, maj }) {
  const propre = String(texte).replace(/\r\n/g, '\n');
  const m = propre.match(/^---\n([\s\S]*?)\n---\n?/);
  const enTete = m ? lireEnTete(m[1]) : {};
  const corps = (m ? propre.slice(m[0].length) : propre).trim();
  return { dossier, nom: enTete.name || dossier, phrase: enTete.description || '', corps, maj, origine, chemin, lieu: lieu || chemin };
}

/** Un même skill présent à plusieurs endroits n'est gardé qu'une fois, dans sa version la plus récente ; tri par nom. */
export function lesPlusRecents(skills) {
  const parDossier = new Map();
  for (const s of skills) if (s && (!parDossier.has(s.dossier) || parDossier.get(s.dossier).maj < s.maj)) parDossier.set(s.dossier, s);
  return [...parDossier.values()].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}
