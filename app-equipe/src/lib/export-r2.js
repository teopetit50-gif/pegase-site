// Lot 6 · la vente (point 24, « Ses données, pas les nôtres ») : l'export réel du prospect, attendu cinq jours avant la R2.
//
// La démo de la R2 se construit sur ses données, pas sur les nôtres ; demander l'export avant la R2 sert aussi de test
// d'engagement (McGrew, Qureshi). Ce test reste interne : le mail ne le dit jamais.
//
// Où ça vit, sans table nouvelle :
//   la ligne    Pièces › À recevoir (table equipe_pieces_attendues) : « L'export réel, à J-5 de la R2 », pôle « Avant la R2 ».
//               Elle se dépose et se coche comme les autres documents attendus (src/v2/daliro/DocumentsAttendus.tsx).
//   la relance  une relance « à valider » du module Relances (table equipe_relances, motif action_en_retard), dont le
//               « pourquoi » commence par POURQUOI_EXPORT_R2. Elle s'ouvre dans la page Mail (mail?relance=<id>) : la
//               personne relit, envoie de sa boîte, et l'envoi est noté dans le suivi comme toute relance.
//   la porte    « Prêts pour la R2 » (src/lib/r2.js) lit exportR2 pour son point « L'export réel reçu ».
// L'encart de la page (src/v2/daliro/ExportR2.tsx) et le test du lot (omega-recettes/outils/test-lot-6.mjs) lisent ce fichier.
import { faitsDuDossier } from './parcours.js';
import { estRecu } from './lancement.js';
import { ajouterJours, capitale, cleJour, ecartJours, jourLong, versDate } from './dates.js';

export const QUOI_EXPORT_R2 = "L'export réel, à J-5 de la R2";
export const DETAIL_EXPORT_R2 = 'Toutes les données de son logiciel (clients, articles, stock, commandes, factures), en Excel ou en CSV, et non un échantillon : la démo de la R2 se construit dessus.';
export const POLE_EXPORT_R2 = 'Avant la R2';
/** L'export arrive au plus tard cinq jours avant la R2 : le temps de construire la démo sur ses données. */
export const JOURS_EXPORT_R2 = 5;
/** La relance se prépare deux jours avant cette échéance (J-7), puis chaque jour de retard. */
export const JOURS_RELANCE_EXPORT = 2;
/** Le début du « pourquoi » des relances de l'export : c'est ainsi qu'on les retrouve parmi les autres. */
export const POURQUOI_EXPORT_R2 = "L'export réel attendu à J-5 de la R2";

const plat = (texte) => String(texte || '').replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase().trim();
const le = (valeur) => jourLong(valeur);

/** La ligne « L'export réel, à J-5 de la R2 » de la liste des documents attendus. */
export const estExportR2 = (a) => plat(a?.quoi) === plat(QUOI_EXPORT_R2);
/** La ligne à ajouter dans Pièces › À recevoir. */
export const ligneExportR2 = () => ({ quoi: QUOI_EXPORT_R2, detail: DETAIL_EXPORT_R2, pole: POLE_EXPORT_R2 });
/** Une relance de l'export (à faire, faite ou écartée), d'après son « pourquoi ». */
export const estRelanceExport = (r) => plat(r?.pourquoi).startsWith(plat(POURQUOI_EXPORT_R2));

/**
 * Où en est l'export réel d'un client :
 * { etat, titre, detail, rdv, echeance (Date du J-5) | null, jours (jours jusqu'à l'échéance) | null, ligne, relances,
 *   aFaire (la relance à valider, s'il y en a une), demande (une demande ou une relance est déjà partie) }.
 * etat : 'sans_r2' (pas de R2 prévue ni de ligne), 'a_demander' (R2 prévue, rien demandé), 'demande', 'a_relancer'
 * (deux jours avant l'échéance), 'retard' (l'échéance est passée) ou 'recu'.
 */
export function exportR2(client, dossier, relances = [], maintenant = new Date()) {
  const f = dossier ? faitsDuDossier(client, dossier, maintenant) : {};
  const rdv = f.r2Prevue || null;
  const ligne = (dossier?.attendus || []).find((a) => !a.supprime_le && estExportR2(a)) || null;
  const siennes = (relances || []).filter((r) => r.client_id === client?.id && !r.supprime_le && estRelanceExport(r)).sort((a, b) => String(b.cree_le || b.jour).localeCompare(String(a.cree_le || a.jour)));
  const aFaire = siennes.find((r) => r.statut === 'a_valider') || null;
  const demande = siennes.some((r) => r.statut === 'faite');
  const echeance = rdv ? ajouterJours(versDate(rdv.debut), -JOURS_EXPORT_R2) : null;
  const jours = echeance ? ecartJours(echeance, maintenant) : null;
  const base = { rdv, echeance, jours, ligne, relances: siennes, aFaire, demande };
  const quand = echeance ? `le ${le(echeance)}` : null;

  if (ligne && estRecu(ligne)) {
    return { ...base, etat: 'recu', titre: 'Reçu', detail: `Reçu le ${le(ligne.recu_le)}${ligne.recu_par ? ` (noté par ${ligne.recu_par})` : ''} : la démo se construit sur ses données.` };
  }
  if (!ligne) {
    if (!rdv) return { ...base, etat: 'sans_r2', titre: 'Pas de R2 prévue', detail: 'Il se demande dès que la R2 a une date : la démo se construira sur ses données.' };
    return { ...base, etat: 'a_demander', titre: 'À demander', detail: `R2 ${le(rdv.debut)} : l'export est à recevoir ${quand}. Ajoutez-le à « À recevoir », puis préparez la demande.` };
  }
  if (!rdv) return { ...base, etat: 'demande', titre: 'Demandé', detail: 'Demandé. La R2 n’a pas encore de date : l’échéance (J-5) se calcule dès qu’elle en a une.' };
  if (jours < 0) {
    return { ...base, etat: 'retard', titre: 'En retard', detail: `Attendu ${quand}, toujours pas reçu (R2 ${le(rdv.debut)}). Relancez, ou proposez d'appeler son informatique ; sans export, la démo se fait sur un exemple et la R2 en perd.` };
  }
  if (jours <= JOURS_RELANCE_EXPORT) {
    return { ...base, etat: 'a_relancer', titre: 'À relancer', detail: `${capitale(jours === 0 ? "aujourd'hui" : jours === 1 ? 'demain' : `dans ${jours} jours`)}, l'échéance (${quand}) : préparez la relance.` };
  }
  return { ...base, etat: 'demande', titre: demande ? 'Demandé' : 'À demander', detail: `${demande ? 'Demandé' : 'Dans la liste, pas encore demandé'} : à recevoir ${quand}, cinq jours avant la R2 du ${le(rdv.debut)}.` };
}

/**
 * Le point « L'export réel reçu » de la porte « Prêts pour la R2 » : { etat: 'ok' | 'a_faire' | 'retard', detail }.
 * Un export demandé à temps reste « à faire » ; passé le J-5, il passe en retard.
 */
export function pointExportR2(e) {
  if (e.etat === 'recu') return { etat: 'ok', detail: e.detail };
  if (e.etat === 'retard') return { etat: 'retard', detail: e.detail };
  return { etat: 'a_faire', detail: e.detail };
}

const prenomDe = (client) => String(client?.contact || '').trim().split(/\s+/)[0] || '';

/** Les espaces insécables de la typographie française : avant « : ; ? ! » et dans les guillemets. */
const insecables = (texte) => String(texte).replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

/**
 * Le mail qui demande l'export (relance = false), puis celui qui le relance (relance = true) : { objet, texte }.
 * Il parle de ce qu'il verra en R2, sur ses propres données ; il ne dit jamais que c'est aussi un test d'engagement.
 */
export function mailExportR2({ client, rdv = null, relance = false, signataire = '', maintenant = new Date() }) {
  const prenom = prenomDe(client);
  const jourR2 = rdv ? jourLong(rdv.debut) : null;
  const echeance = rdv ? ajouterJours(versDate(rdv.debut), -JOURS_EXPORT_R2) : null;
  const avant = echeance && ecartJours(echeance, maintenant) >= 0 ? `d'ici le ${jourLong(echeance)}` : 'dès que possible';
  const blocs = [`Bonjour${prenom ? ` ${prenom}` : ''},`];
  if (!relance) {
    blocs.push(`${jourR2 ? `Pour notre rendez-vous du ${jourR2}` : 'Pour notre prochain rendez-vous'}, nous préparons la démonstration sur vos propres données : vous verrez vos clients, vos articles et vos factures, et non un exemple inventé.`);
    blocs.push(`Pourriez-vous nous envoyer ${avant} un export complet de votre logiciel (clients, articles, stock, commandes, factures), en Excel ou en CSV ? Votre service informatique ou votre intégrateur peut s'en charger. Si c'est plus simple pour vous, indiquez-nous leurs coordonnées et nous les contactons directement.`);
    blocs.push('Ces fichiers restent dans un espace réservé à votre entreprise et ne servent qu’à préparer ce rendez-vous.');
  } else {
    blocs.push(`Nous préparons ${jourR2 ? `notre rendez-vous du ${jourR2}` : 'notre prochain rendez-vous'} et n'avons pas encore reçu l'export de votre logiciel. C'est lui qui nous permet de vous faire la démonstration sur vos clients et vos factures.`);
    blocs.push(`L'idéal serait de le recevoir ${avant}. Si votre service informatique ou votre intégrateur s'en charge, indiquez-nous leurs coordonnées et nous les contactons directement.`);
  }
  // Relu par l'agent relecteur (lot 6) : la signature porte le nom d'Omega.
  blocs.push(['Bien à vous,', signataire, 'Omega'].filter(Boolean).join('\n'));
  const objet = relance
    ? `Votre export, pour notre rendez-vous${jourR2 ? ` du ${jourR2}` : ''}`
    : `La démonstration sur vos données${jourR2 ? `, le ${jourR2}` : ''}`;
  return { objet: insecables(objet), texte: insecables(blocs.join('\n\n')) };
}

/**
 * La relance « à valider » à ranger dans le module Relances (equipe_relances), pour la demande ou pour la relance :
 * les champs de depot.creerRelance. Elle s'ouvre ensuite dans la page Mail (mail?relance=<id>).
 */
export function relanceExportR2({ client, e, signataire = '', maintenant = new Date() }) {
  const relance = Boolean(e?.demande);
  const mail = mailExportR2({ client, rdv: e?.rdv || null, relance, signataire, maintenant });
  const echeance = e?.echeance ? cleJour(e.echeance) : null;
  return {
    client_id: client.id,
    jour: cleJour(maintenant),
    pour: signataire || null,
    motif: 'action_en_retard',
    geste: 'message',
    canal: 'mail',
    objet: mail.objet.slice(0, 150),
    texte: mail.texte.slice(0, 2000),
    pourquoi: `${POURQUOI_EXPORT_R2} : ${relance ? 'relance' : 'demande'}${e?.rdv ? `, R2 le ${cleJour(versDate(e.rdv.debut))}` : ''}`.slice(0, 200),
    suite: relance ? null : "Vérifier que l'export réel est arrivé",
    suite_le: relance ? null : echeance,
    statut: 'a_valider',
  };
}
