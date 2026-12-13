// node instantane-plus.mjs <instantané.json> <sortie/instantane.js>
// L'instantané de recette enrichi de données fictives (12/12/2026) : un groupe et deux sociétés, un renfort, un document
// d'Omega, un faux Google (agenda et boîte, src/google/faux.js) et un faux WhatsApp relié (src/whatsapp/lien.js). Les
// pages de détail que l'instantané laisse vides s'y chargent (routes.mjs, PLUS=1). Rien de réel : des noms « Exemple »,
// des adresses en exemple.test. La sortie remplace instantane.js dans une copie de la recette, hors du dépôt.
import { readFileSync, writeFileSync } from 'node:fs';

const [entree, sortie] = process.argv.slice(2);
if (!entree || !sortie) {
  console.error('usage : node instantane-plus.mjs <instantané.json> <sortie/instantane.js>');
  process.exit(1);
}
const d = JSON.parse(readFileSync(entree, 'utf8'));
const CLIENT = '77777777-7777-4777-8777-777777777777';
const T = '2026-12-10T12:00:00.000Z';
const commun = { auteur: 'recette', source: 'app', cree_le: T, maj_le: T, supprime_le: null };
const G = 'aaaaaaaa-0000-4000-8000-000000000001';
const A = 'aaaaaaaa-0000-4000-8000-000000000002';

d.equipe_groupes = [{ id: G, nom: 'Groupe Exemple', territoire: 'Guadeloupe', siege: 'Baie-Mahault', site: null, dirigeant: 'Dirigeant Exemple',
  presentation: 'Un groupe fictif pour la recette : deux sociétés et une enseigne.', sources: null, client_id: CLIENT, ...commun }];
const societe = (id, parent, nom, genre, activite, territoire, client, rang) => ({ id, groupe_id: G, parent_id: parent, nom, genre, activite, territoire,
  contact: null, telephone: null, siren: null, note: null, sources: null, client_id: client, rang, ...commun });
d.equipe_groupe_societes = [
  societe(A, null, 'Société Exemple A', 'societe', 'Négoce de matériaux', 'Guadeloupe', CLIENT, 0),
  societe('aaaaaaaa-0000-4000-8000-000000000003', A, 'Enseigne Exemple', 'enseigne', 'Comptoir', 'Martinique', null, 1),
];
d.equipe_renforts = [{ id: 'aaaaaaaa-0000-4000-8000-000000000010', nom: 'Renfort Exemple', profil: 'auditeur', niveau: 'regarde', statut: 'accueilli',
  tarif_jour: null, zone: 'Guadeloupe', contact: null, forme_par: null, notes: 'Un renfort fictif.', ...commun }];
d.equipe_documents_omega = [{ id: 'aaaaaaaa-0000-4000-8000-000000000020', cle: 'document-exemple', titre: 'Document exemple', ordre: 1,
  resume: 'Un document fictif pour la recette.',
  contenu: "# Document exemple\n\nCe document sert à vérifier la page d'un document.\n\n## Première partie\n\nUn paragraphe de texte, assez long pour passer à la ligne sur un téléphone.\n\n- un premier point\n- un second point\n\n## Deuxième partie\n\nUn autre paragraphe.",
  couverture: {}, schemas: {}, source_url: null, source_version: null, pdf: null, auteur: 'recette', source: 'claude', cree_le: T, maj_le: T, supprime_le: null }];

const evenement = (i, titre, debut, fin) => ({ id: `evtrecette${i}`, status: 'confirmed', summary: titre, start: { dateTime: debut }, end: { dateTime: fin },
  htmlLink: 'https://calendar.google.com/calendar/', updated: T });
const message = (i, fil, de, a, sujet, date, ms, texte, libelles) => ({ id: `msgrecette${i}`, threadId: fil, labelIds: libelles, snippet: texte.slice(0, 120),
  internalDate: String(ms), payload: { mimeType: 'text/plain', headers: [{ name: 'From', value: de }, { name: 'To', value: a }, { name: 'Subject', value: sujet },
    { name: 'Date', value: date }], body: { size: texte.length, data: Buffer.from(texte).toString('base64url') } } });
const MOI = 'Personne Test <recette@exemple.test>';
const CLI = 'Client Exemple <client@exemple.test>';
d.google = { compte: 'recette@exemple.test', relie: true,
  evenements: [evenement(1, 'Point équipe', '2026-12-10T13:00:00-04:00', '2026-12-10T13:30:00-04:00'),
    evenement(2, 'Appel Client Exemple', '2026-12-11T10:00:00-04:00', '2026-12-11T10:45:00-04:00'),
    evenement(3, 'Préparation de la R2', '2026-12-12T09:00:00-04:00', '2026-12-12T10:00:00-04:00'),
    evenement(4, 'Point du lundi', '2026-12-14T09:00:00-04:00', '2026-12-14T09:30:00-04:00')],
  fils: [{ id: 'filrecette1', messages: [
    message(1, 'filrecette1', CLI, MOI, 'Question sur la proposition', 'Thu, 10 Dec 2026 18:00:00 +0000', 1797012000000,
      "Bonjour, j'ai une question sur le calendrier de la mise en place. Pouvez-vous me rappeler ?", ['INBOX']),
    message(2, 'filrecette1', MOI, CLI, 'Re: Question sur la proposition', 'Thu, 10 Dec 2026 19:00:00 +0000', 1797015600000,
      'Bonjour, oui bien sûr, je vous appelle demain à 10 h.', ['SENT'])] },
  { id: 'filrecette2', messages: [
    message(3, 'filrecette2', 'Fournisseur Exemple <fournisseur@exemple.test>', MOI, 'Export des données', 'Fri, 11 Dec 2026 15:00:00 +0000', 1797087600000,
      "Voici l'export demandé, en pièce jointe dans le prochain envoi.", ['INBOX', 'UNREAD'])] }] };
d.whatsapp = { phase: 'relie', non_lus: 1, discussions: [
  { nom: 'Client Exemple', numero: '+590 000 00 00', non_lus: 1, messages: [{ de: 'Client Exemple', heure: '09:12', texte: 'Bonjour, on se voit lundi ?', sortant: false }] },
  { nom: 'Équipe Exemple', numero: '', non_lus: 0, messages: [{ de: 'Vous', heure: '08:30', texte: 'Compte rendu rangé.', sortant: true }] }] };

// Le suivi (13/12) : l'instantané n'en a aucune ligne, et la page Activité, l'onglet Suivi et les actions de l'accueil
// restaient vides. Six lignes fictives des quatre types, dans les trente derniers jours, sur la fiche de recette.
const suivi = (i, type, contenu, date_le, extra = {}) => ({ id: `aaaaaaaa-0000-4000-8000-0000000001${String(i).padStart(2, '0')}`,
  client_id: CLIENT, type, contenu, date_le, echeance: null, fait_le: null, ancien_statut: null, nouveau_statut: null,
  ...commun, auteur: 'Personne Test', ...extra });
d.equipe_suivi = [
  suivi(1, 'note', 'Le dirigeant veut voir la démo sur son propre export avant la R2.', '2026-12-02T14:00:00.000Z'),
  suivi(2, 'appel', 'Appel de quinze minutes avant la R2 : le comptable sera là.', '2026-12-07T15:30:00.000Z'),
  suivi(3, 'statut', null, '2026-12-08T13:00:00.000Z', { ancien_statut: 'contacte', nouveau_statut: 'rdv' }),
  suivi(4, 'action', 'Envoyer le récapitulatif de la R2', '2026-12-09T12:00:00.000Z', { echeance: '2026-12-10', fait_le: '2026-12-10T16:00:00.000Z' }),
  suivi(5, 'action', "Relancer pour l'export des données", '2026-12-10T12:00:00.000Z', { echeance: '2026-12-11' }),
  suivi(6, 'action', 'Préparer la proposition', '2026-12-11T12:00:00.000Z', { echeance: '2026-12-16' }),
];
for (const c of d.equipe_clients) if (c.id === CLIENT) Object.assign(c, { prochaine_action: 'Préparer la proposition', prochaine_action_le: '2026-12-16' });

writeFileSync(sortie, `window.__INSTANTANE__ = ${JSON.stringify(d).replace(/</g, '\\u003c')};\n`);
console.log(`instantané enrichi écrit dans ${sortie}`);
