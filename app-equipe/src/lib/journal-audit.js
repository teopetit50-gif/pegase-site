// Le journal de l'audit sur site (lot 2 du 06/12/2026, méthode terrain, points 42, 52 et 76).
//
// Une table à part, equipe_audit_journal (base/032_audit_journal.sql), clé « auditJournal » de TABLES_LOTS (depot.js).
// Trois sortes de lignes :
//   boucle     : construire le soir, montrer le lendemain (Qureshi). { texte: construit, montre_a, reste: à corriger }
//   remontee   : ce qui remonte au socle, à la mise en commun. { texte: la demande, socle: 'bricolage'|'brique'|null, reste: détail }
//   mal_marche : ce qui a mal marché, à la même mise en commun (McGrew). { texte: quoi, reste: ce qu'on change }
// Le registre du socle (lot 3) lit les remontées par remonteesAuSocle (socle-remontees.js), jamais la table.
// Sans la table (migration pas appliquée), etat.auditJournal vaut [] et etat.tablesPosees.auditJournal est faux :
// l'écran le dit et ne propose pas d'écrire.

export const CLE_JOURNAL = 'auditJournal';
export const SORTES_JOURNAL = {
  boucle: 'Boucle',
  remontee: 'Remonte au socle',
  mal_marche: 'A mal marché',
};
export const SORTES_SOCLE = [
  ['bricolage', 'Bricolage signalé'],
  ['brique', 'Brique déjà prête'],
];
export const DIT_SOCLE = Object.fromEntries(SORTES_SOCLE);
const PLAFONDS = { texte: 2000, montre_a: 300, reste: 2000 };

const chaine = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
const estJour = (v) => /^\d{4}-\d{2}-\d{2}$/.test(chaine(v));
const deux = (n) => String(n).padStart(2, '0');
export const jourDe = (d = new Date()) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
export const direJour = (jour) => (estJour(jour) ? jour.split('-').reverse().slice(0, 2).join('/') : '');

/** Vrai si la table répond : on peut y écrire. */
export const journalPose = (etat) => Boolean(etat?.tablesPosees?.[CLE_JOURNAL]);

/** Une ligne lue telle que les écrans s'en servent, quoi que contienne la base. */
export function lireLigne(l) {
  return {
    id: l.id,
    client_id: l.client_id,
    mission_id: l.mission_id || null,
    sorte: Object.hasOwn(SORTES_JOURNAL, l.sorte) ? l.sorte : 'boucle',
    le: estJour(l.le) ? l.le : chaine(l.cree_le).slice(0, 10),
    par: chaine(l.par || l.auteur).trim(),
    texte: chaine(l.texte).trim(),
    montre_a: chaine(l.montre_a).trim(),
    reste: chaine(l.reste).trim(),
    socle: l.socle === 'bricolage' || l.socle === 'brique' ? l.socle : null,
    cree_le: l.cree_le || null,
    source: l.source || 'app',
  };
}

/** Les lignes d'un client (et d'une sorte), les plus récentes d'abord. */
export function lignesDu(etat, clientId, sorte) {
  return (etat?.[CLE_JOURNAL] || [])
    .filter((l) => !l.supprime_le && l.client_id === clientId && (!sorte || l.sorte === sorte))
    .map(lireLigne)
    .sort((a, b) => b.le.localeCompare(a.le) || chaine(b.cree_le).localeCompare(chaine(a.cree_le)));
}

/** Les boucles groupées par jour : [{ jour, lignes }], le plus récent d'abord. */
export function bouclesParJour(etat, clientId) {
  const groupes = new Map();
  for (const l of lignesDu(etat, clientId, 'boucle')) {
    if (!groupes.has(l.le)) groupes.set(l.le, []);
    groupes.get(l.le).push(l);
  }
  return [...groupes.entries()].map(([jour, lignes]) => ({ jour, lignes }));
}

/** Où en sont les boucles : combien, combien montrées à quelqu'un, combien laissent quelque chose à corriger. */
export function resumeBoucles(etat, clientId) {
  const lignes = lignesDu(etat, clientId, 'boucle');
  return {
    total: lignes.length,
    montrees: lignes.filter((l) => l.montre_a).length,
    aCorriger: lignes.filter((l) => l.reste).length,
    jours: new Set(lignes.map((l) => l.le)).size,
  };
}

/**
 * Les champs d'une ligne à écrire, vérifiés. Rend { champs } ou { refus }.
 * `brut` : { sorte, texte, montre_a, reste, socle, le, mission_id } ; l'auteur et la source sont posés par le dépôt.
 */
export function champsLigne(brut, { clientId = '', missionId = null, par = '', aujourdhui = jourDe() } = {}) {
  const sorte = brut?.sorte;
  if (!Object.hasOwn(SORTES_JOURNAL, sorte)) return { refus: '« sorte » vaut boucle, remontee ou mal_marche.' };
  const texte = chaine(brut.texte).replace(/\s+/g, ' ').trim();
  if (!texte) {
    const quoi = { boucle: 'ce qui a été construit', remontee: 'la demande', mal_marche: 'ce qui a mal marché' }[sorte];
    return { refus: `Écrivez ${quoi}.` };
  }
  const montre = sorte === 'boucle' ? chaine(brut.montre_a).replace(/\s+/g, ' ').trim() : '';
  const reste = chaine(brut.reste).trim();
  if (texte.length > PLAFONDS.texte || montre.length > PLAFONDS.montre_a || reste.length > PLAFONDS.reste) return { refus: 'Trop long : une ou deux phrases par case.' };
  const socle = sorte === 'remontee' && (brut.socle === 'bricolage' || brut.socle === 'brique') ? brut.socle : null;
  const le = estJour(brut.le) ? brut.le : aujourdhui;
  return {
    champs: {
      client_id: clientId,
      mission_id: brut.mission_id || missionId || null,
      sorte,
      le,
      par: chaine(par).trim() || null,
      texte,
      montre_a: montre || null,
      reste: reste || null,
      socle,
    },
  };
}

/** Le journal en texte, pour la synthèse ou un message à l'équipe. */
export function texteJournal(etat, clientId) {
  const sortie = [];
  const boucles = bouclesParJour(etat, clientId);
  if (boucles.length) {
    sortie.push('Le journal des boucles');
    for (const g of boucles) {
      for (const l of g.lignes) sortie.push(`- ${direJour(g.jour)} · ${l.texte}${l.montre_a ? ` · montré à ${l.montre_a}` : ' · pas encore montré'}${l.reste ? ` · à corriger : ${l.reste}` : ''}`);
    }
  }
  const remontees = lignesDu(etat, clientId, 'remontee');
  if (remontees.length) {
    sortie.push('', 'Ce qui remonte au socle');
    for (const l of remontees) sortie.push(`- ${l.texte}${l.socle ? ` (${DIT_SOCLE[l.socle].toLowerCase()})` : ' (à trancher)'}${l.reste ? ` : ${l.reste}` : ''}`);
  }
  const mal = lignesDu(etat, clientId, 'mal_marche');
  if (mal.length) {
    sortie.push('', 'Ce qui a mal marché');
    for (const l of mal) sortie.push(`- ${l.texte}${l.reste ? ` → ${l.reste}` : ''}`);
  }
  return sortie.join('\n').trim();
}
