// Les pièces d'un client : documents, exports, photos, captures et vocaux récoltés pendant l'audit (Teo, 04/12/2026).
//
// Une pièce (table equipe_pieces, base/013_pieces.sql) : client_id, fiche_id (le poste de l'audit sur site, ou rien),
// titre, type, nom_fichier, chemin, mime, taille, sensible, origine, etat, note, auteur.
// Le fichier est dans l'espace privé « audit-pieces », au chemin <client_id>/<id>/<nom nettoyé>. Qui peut le lire
// se décide sur la ligne : voir le client, et avoir le droit « sensible » si la pièce est sensible.
// L'écran (src/ecrans/Pieces.jsx), le dépôt (ajouterPiece) et le pont (lire_pieces) lisent ce fichier.

export const PLAFOND = 50 * 1024 * 1024; // 50 Mo par fichier, comme l'espace de stockage
export const ESPACE = 'audit-pieces';

export const TYPES_PIECE = [
  ['document', 'Document'],
  ['export', 'Export ou tableau'],
  ['photo', 'Photo'],
  ['capture', "Capture d'écran"],
  ['vocal', 'Vocal'],
  ['autre', 'Autre'],
];
export const DIT_TYPE = Object.fromEntries(TYPES_PIECE);

export const ORIGINES = [
  ['sur_place', 'Récupérée sur place'],
  ['mail', 'Reçue par mail'],
  ['whatsapp', 'Reçue par WhatsApp'],
  ['autre', 'Autre'],
];
export const DIT_ORIGINE = Object.fromEntries(ORIGINES);

export const ETATS_PIECE = { envoi: 'Envoi en cours', recue: 'Reçue', echec: "L'envoi a échoué" };

const EXTENSIONS = {
  document: ['pdf', 'doc', 'docx', 'odt', 'rtf', 'txt', 'md', 'pages', 'ppt', 'pptx', 'key', 'odp', 'eml', 'msg'],
  export: ['xls', 'xlsx', 'xlsm', 'ods', 'csv', 'tsv', 'numbers', 'json', 'xml', 'fec'],
  photo: ['jpg', 'jpeg', 'png', 'heic', 'heif', 'gif', 'webp', 'tif', 'tiff'],
  vocal: ['m4a', 'mp3', 'wav', 'aac', 'ogg', 'opus', 'caf', 'aiff', 'flac', 'webm'],
};
/** Ce qui se lit comme une capture d'écran du Mac ou de l'iPhone, d'après son nom. */
const CAPTURE = /^(capture d.?[eé]cran|screenshot|screen shot|cleanshot)/i;
/** Les mots qui font proposer « sensible » : la paie, les salaires, les identifiants des personnes. */
const SENSIBLE = /(bulletin|fiche de paie|paie|salaire|salari[eé]s|nir|s[eé]curit[eé] sociale|iban|\brib\b|contrat de travail|arr[eê]t (de travail|maladie)|mutuelle|pr[eé]voyance|dsn|registre du personnel|entretien annuel|licenciement|rupture conventionnelle)/i;
/** Les pôles dont les pièces sont proposées sensibles d'office. */
const POLES_SENSIBLES = /(\brh\b|ressources humaines|paie|personnel|social)/i;

const chaine = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
export const sansAccents = (texte) => chaine(texte).normalize('NFD').replace(/\p{Mn}/gu, '');

/** L'extension d'un nom de fichier, en minuscules, sans le point (« pdf »), ou rien. */
export function extension(nom) {
  const m = /\.([a-z0-9]{1,8})$/i.exec(chaine(nom).trim());
  return m ? m[1].toLowerCase() : '';
}

/** Le type d'une pièce d'après son nom et son type MIME. */
export function typeDuFichier(nom, mime = '') {
  const ext = extension(nom);
  const m = chaine(mime).toLowerCase();
  if (CAPTURE.test(chaine(nom).trim())) return 'capture';
  if (EXTENSIONS.vocal.includes(ext) || m.startsWith('audio/')) return 'vocal';
  if (EXTENSIONS.photo.includes(ext) || m.startsWith('image/')) return 'photo';
  if (EXTENSIONS.export.includes(ext) || /spreadsheet|excel|csv/.test(m)) return 'export';
  if (EXTENSIONS.document.includes(ext) || m === 'application/pdf' || m.startsWith('text/') || /word|presentation|document/.test(m)) return 'document';
  return 'autre';
}

/** Le titre proposé : le nom du fichier sans son extension, les tirets et soulignés remplacés par des espaces. */
export function titreDuFichier(nom) {
  const sans = chaine(nom).trim().replace(/\.[a-z0-9]{1,8}$/i, '');
  const titre = sans.replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
  return (titre || chaine(nom).trim() || 'Pièce').slice(0, 200);
}

/**
 * Le nom du fichier dans l'espace de stockage : sans accents ni signes que le stockage refuse, l'extension gardée.
 * Le nom d'origine reste dans nom_fichier, pour l'affichage.
 */
export function nomRange(nom) {
  const ext = extension(nom);
  const base = sansAccents(chaine(nom).trim().replace(/\.[a-z0-9]{1,8}$/i, ''))
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '')
    .slice(0, 100);
  return `${base || 'piece'}${ext ? `.${ext}` : ''}`;
}

/** Le chemin du fichier : <client_id>/<id de la pièce>/<nom rangé>. La base refuse tout autre chemin. */
export const cheminPiece = (clientId, id, nom) => `${clientId}/${id}/${nomRange(nom)}`;

/** Vrai quand l'app doit proposer « sensible » : le nom du fichier ou le pôle du poste le laissent penser. */
export function sensibleProbable(nom, fiche) {
  return SENSIBLE.test(sansAccents(nom)) || POLES_SENSIBLES.test(sansAccents(fiche?.pole)) || POLES_SENSIBLES.test(sansAccents(fiche?.poste));
}

/**
 * Le compte connecté a-t-il le droit de voir et de ranger les pièces sensibles de ce client ?
 * Un membre « tous » : sa case sensible. Un membre « clients » : la case sensible de son accès à ce client.
 * Une ligne de membre sans ces colonnes (instantané de recette d'avant) compte comme un associé.
 */
export function droitSensible(membre, acces, clientId) {
  if (!membre) return false;
  if ((membre.portee ?? 'tous') === 'tous') return membre.sensible ?? true;
  return (acces || []).some((a) => a.client_id === clientId && a.user_id === membre.user_id && a.sensible && !a.supprime_le);
}

/** « 2,4 Mo », « 830 ko », « 12 o ». */
export function tailleLisible(octets) {
  const n = Number(octets);
  if (!Number.isFinite(n) || n < 0) return '';
  if (n < 1000) return `${n} o`;
  if (n < 1000 * 1000) return `${Math.round(n / 1000)} ko`;
  return `${(n / (1000 * 1000)).toFixed(n < 10 * 1000 * 1000 ? 1 : 0).replace('.', ',')} Mo`;
}

/** La pastille d'une pièce : son extension en capitales (« PDF »), sinon le début de son type. */
export function pastille(piece) {
  const ext = extension(piece.nom_fichier);
  return (ext || DIT_TYPE[piece.type] || 'Pièce').slice(0, 4).toUpperCase();
}

const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const NOMS_PLURIEL = { document: ['document', 'documents'], export: ['export', 'exports'], photo: ['photo', 'photos'], capture: ['capture', 'captures'], vocal: ['vocal', 'vocaux'], autre: ['autre', 'autres'] };

/** « 4 pièces : 2 documents, 1 photo, 1 export · 1 sensible », ou « Aucune pièce ». */
export function resumePieces(pieces) {
  if (!pieces.length) return 'Aucune pièce';
  const parType = TYPES_PIECE.map(([cle]) => [cle, pieces.filter((p) => p.type === cle).length]).filter(([, n]) => n);
  const detail = parType.map(([cle, n]) => pluriel(n, ...NOMS_PLURIEL[cle])).join(', ');
  const sensibles = pieces.filter((p) => p.sensible).length;
  const echecs = pieces.filter((p) => p.etat === 'echec').length;
  return [`${pluriel(pieces.length, 'pièce', 'pièces')} : ${detail}`, sensibles ? pluriel(sensibles, 'sensible', 'sensibles') : null, echecs ? pluriel(echecs, 'envoi échoué', 'envois échoués') : null]
    .filter(Boolean)
    .join(' · ');
}

/** Les pièces les plus récentes d'abord. */
export const recentes = (pieces) => [...pieces].sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le));

