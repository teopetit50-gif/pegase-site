// Les groupes de sociétés : lire le schéma d'un groupe et ce que les écrans en tirent.
// Un groupe est une ligne de equipe_groupes. Son schéma est un arbre de cases (equipe_groupe_societes) :
//   - « parent_id » vide : la case est directement sous le groupe ;
//   - « genre » : pole, societe, enseigne ou direction (une direction du groupe : DSI, direction générale) ;
//   - « client_id » : la fiche client qui suit cette case. Plusieurs cases peuvent mener à la même fiche,
//     et le groupe lui-même peut en porter une (equipe_groupes.client_id).
// Aucune case n'est inventée : « sources » dit d'où vient chacune.
import { ORDRE_STATUTS, STATUTS } from './libelles.js';

export const GENRES = { pole: 'Pôle', societe: 'Société', enseigne: 'Enseigne', direction: 'Direction' };
export const ORDRE_GENRES = ['pole', 'societe', 'enseigne', 'direction'];

const parRang = (a, b) => (a.rang || 0) - (b.rang || 0) || a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' });
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;

/** Le nom d'une personne sans sa fonction : « Anne Roux (directrice) » → « Anne Roux ». */
export const sansFonction = (contact) => (contact || '').replace(/\s*\(.*$/, '').trim();

/**
 * Le schéma d'un groupe, prêt à dessiner.
 *   cases      toutes les cases du groupe, rangées
 *   sous(id)   les cases filles d'une case (null : celles du groupe)
 *   directions les directions du groupe, dessinées à côté de lui
 *   branches   les colonnes du schéma : chaque pôle, et toute case du groupe qui a des filles
 *   isolees    les sociétés posées sous le groupe sans pôle connu : elles partagent une dernière colonne
 */
export function lireSchema(groupe, societes) {
  const cases = societes.filter((s) => s.groupe_id === groupe.id).sort(parRang);
  const parId = new Map(cases.map((s) => [s.id, s]));
  const parent = (s) => (s.parent_id && parId.has(s.parent_id) ? s.parent_id : null);
  const filles = new Map();
  for (const s of cases) {
    // Une case dont le parent est à la corbeille remonte sous le groupe. Une boucle (A sous B, B sous A) aussi :
    // rien ne disparaît du schéma parce qu'un lien est faux.
    let cle = parent(s);
    const vus = new Set([s.id]);
    for (let p = cle; p; p = parent(parId.get(p))) {
      if (p === s.id) { cle = null; break; }
      if (vus.has(p)) break;
      vus.add(p);
    }
    if (!filles.has(cle)) filles.set(cle, []);
    filles.get(cle).push(s);
  }
  const sous = (id) => filles.get(id ?? null) || [];
  const racines = sous(null);
  const directions = racines.filter((s) => s.genre === 'direction' && !sous(s.id).length);
  const branches = racines.filter((s) => !directions.includes(s) && (s.genre === 'pole' || sous(s.id).length));
  const isolees = racines.filter((s) => !directions.includes(s) && !branches.includes(s));
  return { cases, parId, sous, directions, branches, isolees };
}

/** Toutes les cases dans l'ordre du schéma : chaque case, puis ses filles. */
export function casesEnOrdre(schema) {
  const suite = (cases) => cases.flatMap((c) => [c, ...suite(schema.sous(c.id))]);
  return suite(schema.sous(null));
}

/** Le chemin d'une case, du pôle jusqu'à son parent : « Distribution › Leader Mat ». Vide sous le groupe. */
export function cheminCase(c, schema) {
  const noms = [];
  const vus = new Set([c.id]);
  for (let p = schema.parId.get(c.parent_id); p && !vus.has(p.id); p = schema.parId.get(p.parent_id)) {
    noms.unshift(p.nom);
    vus.add(p.id);
  }
  return noms.join(' › ');
}

/** Les fiches clients d'un groupe, sans doublon : celle du groupe, puis celles de ses cases, dans l'ordre du schéma. */
export function fichesDuGroupe(groupe, schema, parClient) {
  const fiches = new Map();
  for (const id of [groupe.client_id, ...schema.cases.map((c) => c.client_id)]) {
    const fiche = id && parClient.get(id);
    if (fiche) fiches.set(fiche.id, fiche);
  }
  return [...fiches.values()];
}

/** Où en sont les fiches d'un groupe : [['rdv', 1], ['contacte', 1], ['nouveau', 6]], du plus avancé au moins avancé. */
export function avancement(fiches) {
  const comptes = {};
  for (const f of fiches) comptes[f.statut] = (comptes[f.statut] || 0) + 1;
  const ordre = ['client', 'pilote', 'rdv', 'contacte', 'nouveau', 'perdu'];
  return [...ordre, ...ORDRE_STATUTS.filter((s) => !ordre.includes(s))].filter((s) => comptes[s]).map((s) => [s, comptes[s]]);
}

/** « 4 pôles · 21 sociétés et enseignes » : ce que compte le schéma, en une ligne. */
export function compteSchema(schema) {
  const n = (genre) => schema.cases.filter((c) => c.genre === genre).length;
  const societes = n('societe') + n('enseigne');
  return [
    n('pole') && pluriel(n('pole'), 'pôle', 'pôles'),
    societes && pluriel(societes, 'société ou enseigne', 'sociétés et enseignes'),
    n('direction') && pluriel(n('direction'), 'direction', 'directions'),
  ].filter(Boolean).join(' · ');
}

/** La prochaine action datée la plus proche parmi les fiches d'un groupe, ou à défaut la première sans date. */
export function prochaineAction(fiches) {
  const avec = fiches.filter((f) => f.prochaine_action);
  const datees = avec.filter((f) => f.prochaine_action_le).sort((a, b) => a.prochaine_action_le.localeCompare(b.prochaine_action_le));
  return datees[0] || avec[0] || null;
}

/** Les groupes où une fiche client apparaît, avec la case qui la porte (vide quand c'est la fiche du groupe lui-même). */
export function groupesDuClient(clientId, groupes, societes) {
  return groupes
    .map((g) => {
      const cases = societes.filter((s) => s.groupe_id === g.id && s.client_id === clientId);
      return g.client_id === clientId || cases.length ? { groupe: g, cases } : null;
    })
    .filter(Boolean);
}

/** Ce que « Partager » copie : le groupe et son schéma, en texte simple et en retrait. */
export function texteGroupe(groupe, schema, parClient) {
  const ligne = (c, niveau) => {
    const fiche = parClient.get(c.client_id);
    const suite = [
      c.genre !== 'societe' && GENRES[c.genre]?.toLowerCase(),
      fiche ? `${sansFonction(fiche.contact) || fiche.nom}, ${STATUTS[fiche.statut] || fiche.statut}` : sansFonction(c.contact),
    ].filter(Boolean).join(' · ');
    return [`${'  '.repeat(niveau)}${c.nom}${suite ? ` (${suite})` : ''}`, ...schema.sous(c.id).flatMap((f) => ligne(f, niveau + 1))];
  };
  const fiches = fichesDuGroupe(groupe, schema, parClient);
  return [
    groupe.nom,
    groupe.territoire,
    [compteSchema(schema), fiches.length && pluriel(fiches.length, 'fiche suivie', 'fiches suivies')].filter(Boolean).join(' · '),
    '',
    ...schema.sous(null).flatMap((c) => ligne(c, 0)),
  ].filter((l, i) => l || i === 3).join('\n');
}
