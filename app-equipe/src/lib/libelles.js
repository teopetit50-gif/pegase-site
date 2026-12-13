// Les mots de l'app. Les clés sont celles de la base ; les étapes reprennent le pipeline du tableau des associés.

export const STATUTS = {
  nouveau: 'Nouveau',
  contacte: 'Contacté',
  rdv: 'Rendez-vous',
  pilote: 'Pilote',
  client: 'Client',
  perdu: 'Perdu',
};
export const ORDRE_STATUTS = ['nouveau', 'contacte', 'rdv', 'pilote', 'client', 'perdu'];
/** Variante de la puce de statut (les trois de l'image, plus bleu et rouge de sa palette). */
export const TON_STATUT = { nouveau: 'is-muted', contacte: 'is-info', rdv: 'is-warning', pilote: '', client: '', perdu: 'is-danger' };

export const ETAPES = {
  nouveau: 'Nouveau lead',
  appel1: '1er appel de prospection',
  appel2: '2e appel de prospection',
  appel3: '3e appel et +',
  r1: 'R1',
  r2: 'R2',
  r3: 'R3',
  complique: 'Compliqué',
  signe: 'Signé',
  perdu: 'Perdu',
  rc1: 'À recontacter dans 1 mois',
  rc2: 'À recontacter dans 2 mois',
  rc4: 'À recontacter dans 4 mois',
  rc6: 'À recontacter dans 6 mois',
};
export const etape = (cle) => (cle ? ETAPES[cle] || cle : '');

export const TYPES_SUIVI = {
  note: { nom: 'Note', icone: 'notebook-outline' },
  appel: { nom: 'Appel', icone: 'phone-outline' },
  action: { nom: 'Prochaine action', icone: 'clipboard-check-outline' },
  statut: { nom: 'Statut', icone: 'transfer-horizontal-outline' },
};
export const TYPES_RDV = {
  rdv: { nom: 'Rendez-vous', icone: 'calendar-mark-outline' },
  call: { nom: 'Appel ou visio', icone: 'phone-outline' },
  recontact: { nom: 'Rappel', icone: 'history-outline' },
};
export const TYPES_DOCUMENT = { preparation: 'Préparation', audit: 'Audit', proposition: 'Proposition', demo: 'Démo' };

/** Couleur posée sur la fiche dans le tableau des associés, rendue avec la palette de l'image. */
export const COULEURS = { vert: '#16a34a', jaune: '#febc2e', orange: '#f06a00', rouge: '#f4001d', bleu: '#2d00f7' };

/** Initiales d'un avatar, comme sur l'image : première lettre du premier mot et du dernier (« Anne-Marie Roux » → AR).
 *  Un seul mot : ses deux premières lettres. Ce qui est entre parenthèses ne compte pas. */
export function initiales(nom) {
  const mots = (nom || '')
    .replace(/\([^)]*\)/g, ' ')
    .split(/\s+/)
    .map((mot) => mot.replace(/[^\p{L}\p{N}]/gu, ''))
    .filter(Boolean);
  if (!mots.length) return '';
  const lettres = mots.length === 1 ? mots[0].slice(0, 2) : mots[0][0] + mots[mots.length - 1][0];
  return lettres.toUpperCase();
}

/** Recherche sans accents ni majuscules. */
export const normaliser = (texte) => (texte || '').toString().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
