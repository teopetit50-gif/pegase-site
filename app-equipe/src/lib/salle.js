// La salle de rendez-vous : ce que l'équipe note pendant une R1 (ou une R2), à côté de la fiche d'audit.
//
// Tout vit dans les réponses de la fiche d'audit (equipe_audits.reponses), sous des clés « salle.… »,
// qui ne se mêlent jamais aux clés des cartes (c3.q2…) :
//   salle.debut, salle.fin          le rendez-vous démarré et terminé (instants)
//   salle.contrat                    le contrat de départ a été dit (vrai)
//   salle.enregistrement             le client a accepté l'enregistrement (vrai)
//   salle.participants               qui est là, une personne par ligne
//   salle.q.<axe>                    la réponse sur l'un des douze points de qualification
//   salle.tri.<cle>                  le tri du problème : il grandit ou il est stable, quelqu'un le mesure ou non (un choix)
//   salle.tri.<cle>.note             ses mots sur ce point
//   salle.preuve                     la preuve qu'il demande pour se décider, avec ses mots
//   salle.chiffres, salle.promesses  des listes : { id, texte, minute, par, le }
// La transcription, elle, arrive après coup de Fathom (src/lib/transcriptions.js).

/**
 * Les douze points à savoir en sortant d'une R1. L'ordre est celui de l'écran.
 * Huit depuis le 04/12/2026 ; quatre ajoutés le 06/12/2026 par la charte terrain d'Omega (« La méthode terrain d'Omega :
 * charte et outils ») : ses trois priorités et où il gagne et perd de l'argent (règle 1, le problème du patron),
 * qui porte le projet et qui peut le freiner (règle 4, les trois noms avec qui signe). `regle` renvoie à la charte.
 */
export const AXES = [
  { cle: 'priorites', court: 'Priorités', titre: 'Ses trois priorités', question: 'Avant d’entrer dans le détail : quelles sont vos trois priorités pour l’année qui vient ?', regle: 1 },
  { cle: 'argent', court: 'Argent', titre: 'Où il gagne et perd de l’argent', question: 'Où est-ce que l’entreprise gagne vraiment de l’argent, et où est-ce qu’elle en perd ?', regle: 1 },
  { cle: 'douleur', court: 'Douleur', titre: 'La douleur, chiffrée', question: 'Qu’est-ce que ça vous coûte aujourd’hui, en temps ou en argent ?' },
  { cle: 'impact', court: 'Impact', titre: 'Qui est touché', question: 'Qui le subit, et que se passe-t-il si rien ne change cette année ?' },
  { cle: 'decideur', court: 'Qui signe', titre: 'Qui signe', question: 'Au bout du compte, qui signera ?', regle: 4 },
  { cle: 'porteur', court: 'Qui porte', titre: 'Qui porte le projet', question: 'Qui portera le projet chez vous au quotidien ?', regle: 4 },
  { cle: 'frein', court: 'Qui freine', titre: 'Qui peut freiner', question: 'Qui pourrait le freiner : l’informatique, l’intégrateur, un associé, l’expert-comptable ?', regle: 4 },
  { cle: 'budget', court: 'Budget', titre: 'Le budget', question: 'Combien payez-vous aujourd’hui pour vos logiciels, et quelle enveloppe avez-vous en tête ?', regle: 4 },
  { cle: 'decision', court: 'Décision', titre: 'Comment ils décident', question: 'Comment se passe une décision comme celle-là chez vous : qui, quelles étapes ?' },
  { cle: 'criteres', court: 'Critères', titre: 'Sur quoi ils choisiront', question: 'Qu’est-ce qui vous fera dire dans six mois que c’était le bon choix ?' },
  { cle: 'calendrier', court: 'Calendrier', titre: 'Pour quand', question: 'Avez-vous une date en tête pour changer de logiciel : une saison, une clôture, un contrat qui se termine ?', regle: 4 },
  { cle: 'concurrence', court: 'Concurrence', titre: 'Qui d’autre', question: 'Regardez-vous d’autres solutions, ou un projet en interne ?' },
];

/** Les douze points en trois gros points de quatre, repliables dans la fiche (Teo, 06/12/2026 : tenir sur une page). */
export const GROUPES_AXES = [
  { cle: 'patron', titre: 'Le problème du patron', axes: ['priorites', 'argent', 'douleur', 'impact'] },
  { cle: 'noms', titre: 'Les trois noms et le budget', axes: ['decideur', 'porteur', 'frein', 'budget'] },
  { cle: 'decision', titre: 'Comment ils décident', axes: ['decision', 'criteres', 'calendrier', 'concurrence'] },
];

/**
 * Le tri du problème (méthode, point 101 ; trame de la R1, phase 2, question 3) : deux réponses qui disent quand et
 * comment le traiter. Elles se notent à côté des douze points sans en faire partie : ni compte, ni alerte, ni appel court,
 * et une fiche écrite avant le 07/12/2026 n'a simplement rien à cet endroit.
 * salle.tri.<cle> porte la clé du choix ; salle.tri.<cle>.note, ses mots.
 */
export const TRI = [
  {
    cle: 'grandit',
    court: 'Grandit ou stable',
    titre: 'Il grandit ou il est stable',
    question: 'Ce problème, il grandit ou il est stable ?',
    choix: [{ cle: 'grandit', texte: 'Il grandit' }, { cle: 'stable', texte: 'Il est stable' }],
    suite: { grandit: 'Il se traite cette année.', stable: 'Il peut attendre : on le dit dans le plan.' },
  },
  {
    cle: 'mesure',
    court: 'Mesuré ou suivi',
    titre: 'Quelqu’un le mesure ou le suit',
    question: 'Et aujourd’hui, quelqu’un le mesure ou le suit ?',
    choix: [{ cle: 'oui', texte: 'Quelqu’un le mesure ou le suit' }, { cle: 'non', texte: 'Personne' }],
    suite: { oui: 'Demander le chiffre et qui le tient.', non: 'Ni mesuré ni suivi : on le chiffre d’abord avec lui, dans les cartes « Flux ».' },
  },
];

/**
 * La preuve qu'il demande (méthode, point 103 ; trame de la R1, « Pour écrire la proposition », question 7). On cherche la
 * preuve la plus légère qui suffit : un appel à un client installé, le logiciel sur ses données en R2, puis un test payé et borné.
 */
export const PREUVE = {
  titre: 'La preuve qu’il demande',
  question: 'Pour vous décider, qu’est-ce qu’il vous faudrait voir ?',
  aide: 'La preuve la plus légère qui suffit : parler à un client installé, voir le logiciel sur ses données en R2, puis un test payé et borné. Jamais d’essai long offert.',
};

/**
 * Ce qui, resté vide à la fin de la R1, part à l'appel court dans la semaine (charte terrain, règle 4 ;
 * trame dans la skill fiche-audit, references/trame-appel-court.md). On ne propose rien sans le budget et les trois noms.
 */
export const APPEL_COURT = ['decideur', 'porteur', 'frein', 'budget', 'calendrier'];
export const JOURS_APPEL_COURT = 7;

/**
 * La grille du dirigeant (charte terrain d'Omega, 06/12/2026, règle 2 « On choisit ses clients » ; la grille de Sankar,
 * entretien avec Lonsdale) : trois questions que l'équipe tranche après la R1. Elle dit où va le temps du terrain : les
 * trois à oui, la voie lourde, avec l'audit sur place ; tant qu'elle ne passe pas, la démo commune chargée de son export.
 * Rangée dans les réponses de la fiche de la R1 : salle.grille.<cle> = { oui, par, le }. Elle s'affiche et se coche en
 * haut de la fiche client (Aperçu, rangée « Le dirigeant »).
 */
export const GRILLE_DIRIGEANT = [
  { cle: 'decide', court: 'Il décide', titre: 'Un dirigeant qui décide', question: 'Celui qu’on a vu décide-t-il lui-même, sans groupe ni comité au-dessus de lui ?' },
  { cle: 'probleme', court: 'Problème reconnu', titre: 'Un problème reconnu', question: 'A-t-il nommé lui-même son problème, avec ses chiffres ?' },
  { cle: 'envie', court: 'Veut changer', titre: 'L’envie de tout revoir', question: 'Veut-il changer sa façon de travailler, et pas seulement de logiciel ?' },
];

const estJuge = (v) => Boolean(v) && typeof v === 'object' && typeof v.oui === 'boolean';

/** La grille telle que notée : chaque question avec oui (vrai), non (faux) ou pas jugée (null), qui et quand. */
export function lireGrille(reponses = {}) {
  return GRILLE_DIRIGEANT.map((g) => {
    const v = reponses[CLE.grille(g.cle)];
    return estJuge(v) ? { ...g, oui: v.oui, par: v.par || null, le: v.le || null } : { ...g, oui: null, par: null, le: null };
  });
}

/** Ce que dit la grille : elle passe (trois oui), elle ne passe pas (un non) ou elle est à finir. */
export function verdictGrille(grille) {
  const non = grille.filter((g) => g.oui === false);
  const oui = grille.filter((g) => g.oui === true);
  if (non.length) return { cle: 'non', texte: `Elle ne passe pas (${non.map((g) => g.court.toLowerCase()).join(', ')} : non) : la démo commune, chargée de son export, sans voie lourde.` };
  if (oui.length === grille.length) return { cle: 'passe', texte: 'Elle passe : la voie lourde est ouverte, avec l’audit sur place.' };
  return { cle: 'a-finir', texte: `${oui.length} sur ${grille.length} à oui : à trancher après la R1. Tant qu’elle ne passe pas, la démo commune.` };
}

/** Les réponses après un jugement : oui (vrai), non (faux) ou effacé (null). */
export function noterGrille(reponses = {}, cle, oui, par = null, instant = new Date()) {
  const suite = { ...reponses };
  if (oui == null) delete suite[CLE.grille(cle)];
  else suite[CLE.grille(cle)] = { oui: Boolean(oui), par: par || null, le: new Date(instant).toISOString() };
  return suite;
}

/** Un clic sur la pilule : pas jugée, puis oui, puis non, puis de nouveau pas jugée. */
export const suivantGrille = (oui) => (oui == null ? true : oui ? false : null);

/** Passé ce temps, les points encore vides se signalent. */
export const ALERTE_MIN = 40;

export const CLE = {
  debut: 'salle.debut',
  fin: 'salle.fin',
  contrat: 'salle.contrat',
  enregistrement: 'salle.enregistrement',
  participants: 'salle.participants',
  chiffres: 'salle.chiffres',
  promesses: 'salle.promesses',
  axe: (cle) => `salle.q.${cle}`,
  tri: (cle) => `salle.tri.${cle}`,
  triNote: (cle) => `salle.tri.${cle}.note`,
  preuve: 'salle.preuve',
  grille: (cle) => `salle.grille.${cle}`,
};

/** Ce qu'on dit en ouvrant, mot pour mot ou presque, avant la première question. */
export const CONTRAT = [
  'Merci de nous recevoir. On a prévu une heure : ça vous va toujours ?',
  'L’idée : comprendre comment vous travaillez et ce qui vous coûte le plus, puis vous dire franchement si Omega peut vous aider.',
  'Omega peut remplacer votre logiciel actuel, ou se brancher dessus et commencer par ce qui coûte le plus : on en parlera ensemble.',
  'À la fin, on décide ensemble s’il y a une suite. Si ce n’est pas pour vous, vous nous le dites, sans problème.',
  'Nous enregistrons l’échange pour ne rien perdre de ce que vous dites. Ça vous convient ?',
];

/**
 * Les réponses validées aux questions qui reviennent, pour ne pas improviser.
 * Les engagements sur les données sont ceux du site omegaai.fr (section Sécurité et FAQ) : rien de plus.
 */
export const REPONSES_PRETES = [
  {
    titre: 'Où vont nos données ?',
    dire: 'Vos données sont chiffrées, en transit et au repos, dans un espace réservé à votre entreprise, hébergé à Francfort, dans l’Union européenne. Le fournisseur du modèle d’IA les garde 30 jours au plus, et elles ne servent jamais à entraîner un modèle. Si votre politique l’exige, elles peuvent rester dans vos locaux.',
    eviter: '« En France », « à Paris », « zéro rétention » : ce n’est pas ce que dit le site.',
  },
  {
    titre: 'Combien de temps pour tout mettre en place ?',
    dire: 'On vous donne les délais étape par étape, après avoir vu votre organisation sur place, chacun avec ses conditions. La première étape démarre sur ce qui vous coûte le plus.',
    eviter: 'Un délai global lancé en rendez-vous (« 3 semaines à 4 mois »).',
  },
  {
    titre: 'Il faut remplacer notre logiciel ?',
    dire: 'Pas forcément. Omega peut remplacer votre logiciel, ou se brancher dessus et prendre en charge d’abord ce qui vous fait perdre du temps. Vous décidez du rythme.',
    eviter: 'Laisser croire qu’on ne parle que d’un outil en plus, ou que tout change d’un coup.',
  },
  {
    titre: 'Vous l’avez déjà fait chez qui ?',
    dire: 'On ne cite qu’un client qui a accepté qu’on donne son nom et qu’on puisse l’appeler.',
    eviter: 'Un nom de grande marque ou « des clients sur Paris » qu’on ne peut pas faire appeler.',
  },
  {
    titre: 'Et la facture électronique ?',
    dire: 'La réception est obligatoire depuis le 1er septembre 2026 ; l’émission le devient au 1er septembre 2027 pour les PME. On vous dira par écrit comment et quand nous la prenons en charge chez vous.',
    eviter: 'Une date de mise en place promise à l’oral (« quelques jours »).',
  },
  {
    titre: 'Combien ça coûte ?',
    // Aucun prix ne se dit en rendez-vous, pas même le prix par utilisateur (méthode, point 27 ; trame R1 du 08/12/2026).
    dire: 'Le prix dépend de ce qu’on met en place chez vous. Il est écrit en entier, avec son calcul, dans la proposition.',
    eviter: 'Un montant, même le prix par utilisateur : aucun prix ne se dit en rendez-vous.',
  },
];

const temps = (valeur) => {
  const t = valeur ? new Date(valeur).getTime() : NaN;
  return Number.isFinite(t) ? t : null;
};

/** La minute du rendez-vous à un instant donné (0 au démarrage), ou null s'il n'a pas démarré. */
export function minuteDe(reponses, instant = Date.now()) {
  const debut = temps(reponses?.[CLE.debut]);
  if (debut == null) return null;
  return Math.max(0, Math.floor((temps(instant) - debut) / 60000));
}

/** « 12:05 » pour 725 secondes ; les heures seulement s'il y en a. */
export function chrono(secondes) {
  const s = Math.max(0, Math.floor(secondes));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
}

const rempli = (v) => typeof v === 'string' && v.trim() !== '';
export const liste = (v) => (Array.isArray(v) ? v.filter((x) => x && rempli(x.texte)) : []);

/** Le tri tel que noté : pour chaque question, le choix retenu (ou null), ce qu'il entraîne et ses mots. */
export function lireTri(reponses = {}) {
  return TRI.map((t) => {
    const choix = t.choix.find((c) => c.cle === reponses?.[CLE.tri(t.cle)]) || null;
    const note = rempli(reponses?.[CLE.triNote(t.cle)]) ? reponses[CLE.triNote(t.cle)].trim() : '';
    return { ...t, choisi: choix, suiteChoisie: choix ? t.suite[choix.cle] : '', note, fait: Boolean(choix) || Boolean(note) };
  });
}

/** La preuve qu'il a demandée en R1, telle que notée dans la salle ('' si rien). */
export const preuveSalle = (reponses = {}) => (rempli(reponses?.[CLE.preuve]) ? reponses[CLE.preuve].trim() : '');

/** Où en est la salle : démarrée, terminée, minutes écoulées, points faits et manquants, alerte des 40 minutes. */
export function etatSalle(reponses = {}, instant = Date.now()) {
  const debut = temps(reponses[CLE.debut]);
  const fin = temps(reponses[CLE.fin]);
  const maintenant = fin ?? temps(instant);
  const secondes = debut == null ? 0 : Math.max(0, (maintenant - debut) / 1000);
  const faits = AXES.filter((a) => rempli(reponses[CLE.axe(a.cle)]));
  const manquants = AXES.filter((a) => !rempli(reponses[CLE.axe(a.cle)]));
  return {
    demarre: debut != null,
    termine: fin != null,
    secondes,
    minutes: Math.floor(secondes / 60),
    faits,
    manquants,
    alerte: debut != null && fin == null && secondes >= ALERTE_MIN * 60 && manquants.length > 0,
    // Terminé avec des points vides : ils se signalent jusqu'à ce qu'on les remplisse (à l'appel court).
    vides: fin != null ? manquants : [],
    appelCourt: fin != null ? manquants.filter((a) => APPEL_COURT.includes(a.cle)) : [],
    chiffres: liste(reponses[CLE.chiffres]),
    promesses: liste(reponses[CLE.promesses]),
  };
}

/** Le titre de la tâche d'appel court d'un client : une seule tâche ouverte par client. */
export const titreAppelCourt = (client) => `Appel court : ${client?.nom || 'client'}`;

/**
 * La tâche « Appel court » à créer en terminant une R1 où le budget, un des trois noms ou la date est resté vide,
 * ou null s'il n'y a rien à rattraper ou qu'une tâche ouverte existe déjà. Échéance : sept jours après la fin.
 */
export function tacheAppelCourt({ client, reponses = {}, taches = [], qui = null, fin = new Date() }) {
  const vides = AXES.filter((a) => APPEL_COURT.includes(a.cle) && !rempli(reponses[CLE.axe(a.cle)]));
  if (!client || !vides.length) return null;
  const titre = titreAppelCourt(client);
  if (taches.some((t) => t.titre === titre && !t.fait_le && !t.supprime_le)) return null;
  const echeance = new Date(new Date(fin).getTime() + JOURS_APPEL_COURT * 86400000);
  const jour = `${echeance.getFullYear()}-${String(echeance.getMonth() + 1).padStart(2, '0')}-${String(echeance.getDate()).padStart(2, '0')}`;
  return {
    genre: 'tache',
    titre,
    details: `Dix minutes au téléphone, dans les sept jours qui suivent la R1. Il manque : ${vides.map((a) => a.titre.toLowerCase()).join(', ')}. Les réponses se notent dans la salle de la fiche R1 (onglet Audit).`,
    sujet: client.nom || null,
    qui,
    echeance: jour,
  };
}

/** Une entrée « Chiffre » ou « Promesse », datée dans le rendez-vous. */
export function nouvelleEntree(reponses, texte, par, instant = new Date()) {
  return { id: crypto.randomUUID(), texte: String(texte).trim().slice(0, 600), minute: minuteDe(reponses, instant), par: par || null, le: new Date(instant).toISOString() };
}

/** Vrai si quelque chose a été noté dans la salle. */
export const aDesNotesSalle = (reponses = {}) =>
  Object.entries(reponses).some(([cle, v]) => cle.startsWith('salle.') && (v === true || rempli(v) || liste(v).length > 0 || estJuge(v)));

const ligneEntree = (e) => `- ${e.minute != null ? `[${e.minute} min] ` : ''}${e.texte}${e.par ? ` (${e.par})` : ''}`;

/** La salle en texte clair : pour « Copier les notes » et pour Claude (lire_fiche_audit), matière du compte rendu. */
export function texteSalle(reponses = {}) {
  if (!aDesNotesSalle(reponses)) return '';
  const e = etatSalle(reponses);
  const sortie = ['## La salle de rendez-vous'];
  if (e.demarre) sortie.push(`Durée notée : ${e.minutes} min${e.termine ? '' : ' (rendez-vous non terminé dans l’app)'}`);
  sortie.push(`Contrat de départ dit : ${reponses[CLE.contrat] ? 'oui' : 'non noté'}`);
  sortie.push(`Enregistrement accepté par le client : ${reponses[CLE.enregistrement] ? 'oui' : 'non noté'}`);
  if (rempli(reponses[CLE.participants])) sortie.push('', 'Participants :', ...reponses[CLE.participants].trim().split('\n').map((l) => `- ${l.trim()}`));
  sortie.push('', `Qualification (${e.faits.length} sur ${AXES.length}) :`);
  for (const a of AXES) {
    const v = reponses[CLE.axe(a.cle)];
    sortie.push(`- ${a.titre} : ${rempli(v) ? v.trim().replace(/\n+/g, ' / ') : 'pas encore su'}`);
  }
  const tri = lireTri(reponses).filter((t) => t.fait);
  if (tri.length) {
    sortie.push('', 'Le tri du problème :', ...tri.map((t) => `- ${t.titre} : ${[t.choisi?.texte.toLowerCase(), t.note.replace(/\n+/g, ' / ')].filter(Boolean).join(' — ')}`));
  }
  const preuve = preuveSalle(reponses);
  if (preuve) sortie.push('', `${PREUVE.titre} : ${preuve.replace(/\n+/g, ' / ')}`);
  if (e.chiffres.length) sortie.push('', 'Chiffres cités :', ...e.chiffres.map(ligneEntree));
  if (e.promesses.length) sortie.push('', 'Ce que nous avons promis (à confirmer ou corriger par écrit) :', ...e.promesses.map(ligneEntree));
  const grille = lireGrille(reponses);
  if (grille.some((g) => g.oui != null)) {
    sortie.push('', 'La grille du dirigeant (règle 2) :', ...grille.map((g) => `- ${g.titre} : ${g.oui == null ? 'pas encore jugé' : g.oui ? 'oui' : 'non'}${g.par ? ` (${g.par})` : ''}`), verdictGrille(grille).texte);
  }
  return sortie.join('\n');
}
