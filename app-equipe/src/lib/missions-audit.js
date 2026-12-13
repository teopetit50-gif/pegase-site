// La mission d'audit sur site : qui part, quand, comment.
//
// Tout vient du plan « Omega : grandir et auditer sur site, de A à Z », décidé avec l'équipe le 03/12/2026 :
//   avant (J-10 à J-1), les jours sur place heure par heure, l'entretien de 45 minutes, après (J+1 à J+10),
//   et la liste « l'audit est fini quand… ». Un auditeur tient 5 entretiens par jour au plus (45 min + 15 min de notes).
//   Les J-10… J+10 se comptent en jours ouvrés : une étape ne tombe jamais un week-end.
//
// Une mission (table equipe_missions_audit) : client_id, debut (jour 1), jours, lieu, referent,
//   auditeurs [{ lettre, nom, renfort_id, role }], etapes { cle: { le, par, note } }, programme [créneau], notes.
// Lot 2 du 06/12/2026 (méthode terrain, point 41) : « role: 'constructeur' » nomme celui du binôme qui construit
// (le soir, pour montrer le lendemain) ; une mission sans constructeur est signalée sur la page Audits sur site.
// Un créneau : { jour, debut: 'HH:MM', fin: 'HH:MM', qui: 'A' | 'B' | … | 'tous', quoi, fiches: [id de fiche poste] }.
// Les cases des étapes se cochent dans l'app, par l'équipe, jamais par Claude. Les fiches poste restent dans
// equipe_fiches_poste (src/lib/fiches-poste.js) : la mission dit qui les mène, quand et dans quel ordre.
// Les écrans (src/ecrans/Mission.jsx, src/ecrans/SurSite.jsx) et le pont (lire_mission_audit, ranger_mission_audit) lisent ce fichier.

import { ajouterJours, cleJour, ecartJours, versDate } from './dates.js';
import { enOrdre, lireContenu, nomPole, parPole, plat, titrePoste } from './fiches-poste.js';

export const ENTRETIENS_PAR_JOUR = 5;
export const LETTRES = ['A', 'B', 'C', 'D'];

/** Avant l'audit : le décalage compte en jours avant le jour 1. */
export const AVANT = [
  { cle: 'j-10', decalage: -10, titre: 'Lancement avec le dirigeant', quoi: '1 h en visio : sociétés et sites couverts, pôles, dates, et un référent côté client qui tient le planning.' },
  { cle: 'j-7', decalage: -7, titre: 'Envoyer trois choses', quoi: 'Le planning des entretiens, la liste des documents à préparer, l’engagement de confidentialité.' },
  { cle: 'j-5', decalage: -5, titre: 'Recevoir les documents', quoi: 'L’organigramme, la liste des logiciels et leur coût, le contrat de l’intégrateur, des exports du logiciel, et un exemple réel de chaque document : devis, bon de livraison, facture, bon d’intervention, relance.' },
  { cle: 'j-3', decalage: -3, titre: 'Une fiche par poste à voir', quoi: 'Pré-remplie avec ce qu’on sait déjà : compte rendu de la R1, notes de la R2.' },
  { cle: 'j-1', decalage: -1, titre: 'Créneaux confirmés, brief interne', quoi: 'Le référent confirme les créneaux. Brief de 30 min : qui voit qui, matériel, tenue.' },
];

/** Après l'audit : le décalage compte en jours après le dernier jour sur place. */
export const APRES = [
  { cle: 'j+1', decalage: 1, titre: 'Mise en commun', quoi: '1 h : le binôme, Teo et Yacer en visio. On fusionne les problèmes et on liste les trous.' },
  { cle: 'j+2', decalage: 2, titre: 'Compte rendu d’audit', quoi: 'Les problèmes numérotés par pôle, chacun chiffré (temps × volume), et le schéma des circuits : vente, achats, atelier, compta.' },
  { cle: 'j+3', decalage: 3, titre: 'Deux ou trois réponses par problème', quoi: 'Avec la skill /reponses ; l’équipe coche.' },
  { cle: 'j+5', decalage: 5, titre: 'Plan de mise en place', quoi: 'Lots, ordre, dates, qui côté client. Les volumes relevés fixent l’IA à la pièce.' },
  { cle: 'j+7', decalage: 7, jusqua: 10, titre: 'Restitution sur place', quoi: '1 h 30 : circuits, problèmes, plan. Le client valide le plan par écrit.' },
];

/** « L'audit est fini quand… » : les trois premières se lisent dans les fiches, les autres se cochent. */
export const FINI_QUAND = [
  { cle: 'poles', titre: 'Chaque pôle a été vu', auto: true },
  { cle: 'fiches', titre: 'Chaque poste a sa fiche dans l’app', auto: true },
  { cle: 'durees', titre: 'Chaque tâche répétitive a une durée et un volume', auto: true },
  { cle: 'documents', titre: 'Au moins un document réel par circuit' },
  { cle: 'sensibles', titre: 'Les données sensibles sont repérées' },
  { cle: 'restitution-chaud', titre: 'La restitution à chaud a eu lieu le dernier jour' },
  { cle: 'cr-48h', titre: 'Le compte rendu d’audit est rangé sous 48 h' },
  { cle: 'plan-valide', titre: 'Le client a validé le plan par écrit' },
];

/** L'entretien de 45 minutes, puis 15 minutes pour finir ses notes. */
export const DEROULE = [
  { minutes: 5, titre: 'Se présenter', quoi: 'Pourquoi on est là, ce qu’on ne fait pas (juger), comment on prend les notes.' },
  { minutes: 15, titre: 'Sa journée d’hier', quoi: '« Racontez-moi votre journée d’hier, dans l’ordre. »' },
  { minutes: 15, titre: 'Montrez-moi', quoi: 'À l’écran, la tâche la plus longue et la plus répétitive : on chronomètre, on note chaque ressaisie.' },
  { minutes: 5, titre: 'Les volumes', quoi: 'Combien par jour, par semaine, par mois ; les exceptions ; ce qui bloque.' },
  { minutes: 5, titre: 'Une seule chose', quoi: '« Si vous pouviez changer une seule chose ? » On récupère un exemple de chaque document cité.' },
];
export const NOTES_APRES = 15;

export const REGLES = [
  'À l’ouverture : on vient comprendre le travail, pas juger les personnes.',
  'On ne promet rien sur place : ni solution, ni prix, ni date.',
  'On n’enregistre qu’avec l’accord de la personne. Pas de photo d’écran avec des données de clients sans accord.',
  'La restitution à chaud donne 3 constats, sans solution ni prix, et la date de la restitution complète.',
  'Tenue de rendez-vous, pas de t-shirt.',
  'Les fiches poste sont rangées dans l’app le soir même, avant 21 h. Jamais dans un téléphone ni sur WhatsApp.',
];

/** Les renforts à la journée (table equipe_renforts), décision du 03/12/2026 : freelances recrutés au fil des signatures. */
// lot 5 (point 80) : « constructeur » est la valeur `developpeur` de la table, seul le libellé change.
export const PROFILS = { auditeur: 'Auditeur terrain', consultant: 'Consultant mise en place et formation', developpeur: 'Constructeur' };
/** Qui forme qui : mission 1 il regarde, mission 2 il mène, seul après la mission 3 si ses fiches passent la liste de contrôle. */
export const NIVEAUX = { nouveau: 'Nouveau', regarde: 'Mission 1 · il regarde', mene: 'Mission 2 · il mène', seul: 'Habilité seul' };
export const STATUTS_RENFORT = { piste: 'Piste', accueilli: 'Journée d’accueil faite', actif: 'Actif', arrete: 'Arrêté' };
/** Le besoin estimé par le plan pour 5 à 6 clients en mise en place fin mars 2027 (hypothèse du plan, pas un engagement). */
export const BESOIN_FIN_MARS = [
  { profil: 'auditeur', nombre: 2, ou: 'Guadeloupe', forme_par: 'Timothée' },
  { profil: 'consultant', nombre: 2, ou: 'Guadeloupe', forme_par: 'Yacer' },
  { profil: 'developpeur', nombre: 1, ou: 'À distance', forme_par: 'Yacer' },
];

export const PHASES = {
  a_dater: 'Dates à fixer',
  avant: 'Préparation',
  sur_place: 'Sur place',
  apres: 'Synthèse et plan',
  finie: 'Audit fini',
};

const plein = (v) => typeof v === 'string' && v.trim() !== '';
const estJour = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const estHeure = (v) => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const minutes = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
const versHeure = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** « 9 h », « 13 h 30 » pour « 09:00 », « 13:30 ». */
export function direHeure(h) {
  if (!estHeure(h)) return '';
  const [hh, mm] = [Number(h.slice(0, 2)), h.slice(3)];
  return mm === '00' ? `${hh} h` : `${hh} h ${mm}`;
}

/** Une mission lue telle que les écrans s'en servent, quoi que contienne la ligne. */
export function lireMission(m) {
  const auditeurs = (Array.isArray(m?.auditeurs) ? m.auditeurs : [])
    .filter((a) => a && LETTRES.includes(a.lettre))
    .map((a) => ({ lettre: a.lettre, nom: plein(a.nom) ? a.nom.trim() : '', renfort_id: a.renfort_id || null, role: a.role === ROLE_CONSTRUCTEUR ? ROLE_CONSTRUCTEUR : null }));
  const programme = (Array.isArray(m?.programme) ? m.programme : [])
    .filter((c) => c && Number.isInteger(c.jour) && estHeure(c.debut))
    .map((c) => ({ jour: c.jour, debut: c.debut, fin: estHeure(c.fin) ? c.fin : c.debut, qui: c.qui || 'tous', quoi: plein(c.quoi) ? c.quoi.trim() : '', fiches: Array.isArray(c.fiches) ? c.fiches.filter(Boolean) : [] }))
    .sort((a, b) => a.jour - b.jour || minutes(a.debut) - minutes(b.debut) || a.qui.localeCompare(b.qui));
  return {
    ...m,
    debut: estJour(m?.debut) ? m.debut : null,
    jours: Number.isInteger(m?.jours) && m.jours > 0 ? m.jours : 2,
    auditeurs,
    etapes: m?.etapes && typeof m.etapes === 'object' ? m.etapes : {},
    programme,
  };
}

// ——— lot 2 : le constructeur du binôme (point 41) ———
export const ROLE_CONSTRUCTEUR = 'constructeur';
/** L'auditeur qui construit, ou null : une mission sans constructeur est signalée. */
export const constructeurDe = (mission) => lireMission(mission).auditeurs.find((a) => a.role === ROLE_CONSTRUCTEUR) || null;
/** Les jours sur place de la mission (clés AAAA-MM-JJ), vides tant que la date n'est pas fixée. */
export function joursSurPlace(mission) {
  const m = lireMission(mission);
  return m.debut ? Array.from({ length: m.jours }, (_, i) => dateDuJour(m, i + 1)) : [];
}

/** La mission en cours d'un client (la plus récente qui n'est pas à la corbeille), ou null. */
export const missionDuClient = (missions, clientId) =>
  (missions || []).filter((m) => m.client_id === clientId && !m.supprime_le).sort((a, b) => String(b.cree_le).localeCompare(String(a.cree_le)))[0] || null;

/** Jours sur place = entretiens ÷ (5 × auditeurs), arrondi au-dessus. */
export const joursConseilles = (entretiens, auditeurs) => (entretiens ? Math.ceil(entretiens / (ENTRETIENS_PAR_JOUR * Math.max(1, auditeurs))) : 0);

/** Le dernier jour sur place (clé de jour), ou null tant que la date n'est pas fixée. */
export function finMission(mission) {
  const m = lireMission(mission);
  return m.debut ? cleJour(ajouterJours(versDate(m.debut), m.jours - 1)) : null;
}
/** La date du jour n de la mission (1 = premier jour sur place). */
export function dateDuJour(mission, n) {
  const m = lireMission(mission);
  return m.debut ? cleJour(ajouterJours(versDate(m.debut), n - 1)) : null;
}
/** Avance ou recule de n jours ouvrés (lundi à vendredi) : une étape ne tombe jamais un samedi ni un dimanche. */
export function ajouterOuvres(date, n) {
  let d = versDate(date);
  let reste = Math.abs(n);
  const pas = n < 0 ? -1 : 1;
  while (reste > 0) {
    d = ajouterJours(d, pas);
    if (d.getDay() !== 0 && d.getDay() !== 6) reste -= 1;
  }
  return d;
}
/** La date d'une étape d'avant (en jours ouvrés avant le jour 1) ou d'après (en jours ouvrés après le dernier jour). */
export function dateEtape(mission, etape) {
  const m = lireMission(mission);
  if (!m.debut) return null;
  const depart = etape.decalage < 0 ? m.debut : finMission(m);
  return cleJour(ajouterOuvres(depart, etape.decalage));
}
/** Le numéro du jour sur place que tombe la date donnée (aujourd'hui par défaut), ou null hors des jours sur place. */
export function jourDeMission(mission, reference = new Date()) {
  const m = lireMission(mission);
  if (!m.debut) return null;
  const n = -ecartJours(m.debut, reference) + 1;
  return n >= 1 && n <= m.jours ? n : null;
}

/** Les constats de « l'audit est fini quand… » : lus dans les fiches pour les trois premiers, cochés pour les autres. */
export function constatsFini(mission, fiches) {
  const m = lireMission(mission);
  const vivantes = (fiches || []).filter((f) => !f.supprime_le);
  const groupes = parPole(vivantes);
  const polesVus = groupes.filter((g) => g.fiches.some((f) => f.statut === 'faite')).length;
  const faites = vivantes.filter((f) => f.statut === 'faite').length;
  const taches = vivantes.flatMap((f) => lireContenu(f.contenu).taches.filter((t) => plein(t.tache)));
  const chiffrees = taches.filter((t) => plein(t.duree) && plein(t.volume)).length;
  const sensibles = vivantes.filter((f) => plein(lireContenu(f.contenu).sensibles)).length;
  const auto = {
    poles: { fait: groupes.length > 0 && polesVus === groupes.length, detail: `${polesVus} pôle${polesVus > 1 ? 's' : ''} vu${polesVus > 1 ? 's' : ''} sur ${groupes.length}` },
    fiches: { fait: vivantes.length > 0 && faites === vivantes.length, detail: `${faites} fiche${faites > 1 ? 's' : ''} faite${faites > 1 ? 's' : ''} sur ${vivantes.length}` },
    durees: { fait: taches.length > 0 && chiffrees === taches.length, detail: taches.length ? `${chiffrees} tâche${chiffrees > 1 ? 's' : ''} chiffrée${chiffrees > 1 ? 's' : ''} sur ${taches.length}` : 'Aucune tâche notée pour l’instant' },
  };
  return FINI_QUAND.map((x) => {
    if (x.auto) return { ...x, ...auto[x.cle] };
    const coche = m.etapes[`fini:${x.cle}`];
    const detail = x.cle === 'sensibles' && sensibles ? `Notées dans ${sensibles} fiche${sensibles > 1 ? 's' : ''}` : '';
    return { ...x, fait: Boolean(coche), coche: coche || null, detail };
  });
}

/** Où en est la mission : la phase, l'étape qui vient, les comptes. */
export function etatMission(mission, fiches, reference = new Date()) {
  const m = lireMission(mission);
  const vivantes = (fiches || []).filter((f) => !f.supprime_le);
  const fini = constatsFini(m, vivantes);
  const compte = (liste) => ({ faites: liste.filter((e) => m.etapes[e.cle]).length, total: liste.length });
  const avant = compte(AVANT);
  const apres = compte(APRES);
  const finiCompte = { faites: fini.filter((x) => x.fait).length, total: fini.length };
  const conseilles = joursConseilles(vivantes.length, m.auditeurs.length || 1);
  const fin = finMission(m);
  let phase = 'a_dater';
  if (finiCompte.faites === finiCompte.total) phase = 'finie';
  else if (m.debut) {
    if (ecartJours(m.debut, reference) > 0) phase = 'avant';
    else if (ecartJours(fin, reference) >= 0) phase = 'sur_place';
    else phase = 'apres';
  }
  const liste = phase === 'apres' || phase === 'finie' ? APRES : AVANT;
  const suivante = liste.find((e) => !m.etapes[e.cle]) || null;
  return {
    phase,
    libelle: PHASES[phase],
    jour: jourDeMission(m, reference),
    fin,
    avant,
    apres,
    fini: finiCompte,
    fiches: { faites: vivantes.filter((f) => f.statut === 'faite').length, total: vivantes.length },
    jours: { prevus: m.jours, conseilles },
    prochaine: suivante ? { ...suivante, date: dateEtape(m, suivante) } : null,
  };
}

/** La lettre de l'auditeur qui porte ce nom (la personne connectée), ou null. */
export function lettreDe(mission, nom) {
  if (!plein(nom)) return null;
  const cible = plat(nom).split(' ')[0];
  return lireMission(mission).auditeurs.find((a) => plat(a.nom).split(' ')[0] === cible)?.lettre || null;
}
/** Les créneaux d'un auditeur pour un jour : les siens et ceux de tout le monde, dans l'ordre. */
export const creneauxDe = (mission, lettre, jour) =>
  lireMission(mission).programme.filter((c) => c.jour === jour && (c.qui === 'tous' || !lettre || c.qui === lettre));

/** Les fiches qu'aucun créneau ne place encore. */
export function fichesHorsProgramme(mission, fiches) {
  const placees = new Set(lireMission(mission).programme.flatMap((c) => c.fiches));
  return enOrdre((fiches || []).filter((f) => !f.supprime_le && !placees.has(f.id)));
}

/**
 * Un programme proposé d'après le plan (exemple Sodimat) : arrivée 7 h 45, ouverture 8 h – 8 h 45,
 * entretiens d'une heure (45 min + 15 min de notes) à 9 h, 10 h, 11 h, 13 h 30 et 14 h 30, déjeuner et point à deux,
 * point avec le référent à 16 h 30, restitution à chaud le dernier jour, fiches rangées avant 21 h.
 * Les pôles restent entiers chez un même auditeur autant que possible ; ce qui ne tient pas reste hors programme.
 */
export function programmePropose(mission, fiches) {
  const m = lireMission(mission);
  const lettres = m.auditeurs.length ? m.auditeurs.map((a) => a.lettre) : ['A'];
  const places = Object.fromEntries(lettres.map((l) => [l, []]));
  const capacite = m.jours * ENTRETIENS_PAR_JOUR;
  // Les groupes les plus gros d'abord, chacun chez l'auditeur le moins chargé : les pôles restent entiers.
  const groupes = parPole((fiches || []).filter((f) => !f.supprime_le)).map((g, rang) => ({ ...g, rang }));
  const direction = groupes.filter((g) => plat(g.pole).startsWith('direction'));
  const autres = groupes.filter((g) => !direction.includes(g)).sort((a, b) => b.fiches.length - a.fiches.length || a.rang - b.rang);
  for (const g of [...direction, ...autres]) {
    for (const f of g.fiches) {
      const libre = lettres.filter((l) => places[l].length < capacite);
      if (!libre.length) break;
      const tenant = libre.find((l) => places[l].some((x) => nomPole(x) === nomPole(f)) && places[l].length < capacite);
      const choisi = tenant || libre.sort((a, b) => places[a].length - places[b].length)[0];
      places[choisi].push(f);
    }
  }
  const heures = ['09:00', '10:00', '11:00', '13:30', '14:30'];
  const programme = [];
  for (let jour = 1; jour <= m.jours; jour += 1) {
    const dernier = jour === m.jours;
    programme.push({ jour, debut: '07:45', fin: '08:00', qui: 'tous', quoi: 'Arrivée, installation', fiches: [] });
    if (jour === 1) programme.push({ jour, debut: '08:00', fin: '08:45', qui: 'tous', quoi: 'Réunion d’ouverture avec la direction et les responsables de pôle', fiches: [] });
    for (const l of lettres) {
      const duJour = places[l].slice((jour - 1) * ENTRETIENS_PAR_JOUR, jour * ENTRETIENS_PAR_JOUR);
      duJour.forEach((f, i) => {
        const debut = heures[i];
        programme.push({ jour, debut, fin: versHeure(minutes(debut) + 60), qui: l, quoi: `${nomPole(f)} · ${titrePoste(f)}`, fiches: [f.id] });
      });
    }
    programme.push({ jour, debut: '12:30', fin: '13:30', qui: 'tous', quoi: lettres.length > 1 ? 'Déjeuner et point à deux (15 min) : ce qu’on a vu, ce qui manque' : 'Déjeuner, puis relire ses notes du matin', fiches: [] });
    programme.push(dernier
      ? { jour, debut: '16:30', fin: '17:30', qui: 'tous', quoi: 'Restitution à chaud avec la direction : 3 constats, sans solution ni prix', fiches: [] }
      : { jour, debut: '16:30', fin: '17:00', qui: 'tous', quoi: 'Point avec le référent : on ajuste le planning du lendemain', fiches: [] });
    programme.push({ jour, debut: '20:00', fin: '21:00', qui: 'tous', quoi: 'Fiches poste rangées dans l’app, avant 21 h', fiches: [] });
  }
  return lireMission({ ...m, programme }).programme;
}

/** Ce que Claude peut écrire d'une mission (ranger_mission_audit) : jamais les cases cochées. */
export function completerMission(actuel, brut, { fiches = [] } = {}) {
  const m = lireMission(actuel || {});
  const suite = {};
  const ids = new Set(fiches.filter((f) => !f.supprime_le).map((f) => f.id));
  if (brut.debut !== undefined) {
    if (brut.debut !== null && !estJour(brut.debut)) throw new Error('debut : une date AAAA-MM-JJ, ou null tant qu’elle n’est pas fixée.');
    suite.debut = brut.debut;
  }
  if (brut.jours !== undefined) {
    if (!Number.isInteger(brut.jours) || brut.jours < 1 || brut.jours > 10) throw new Error('jours : un entier de 1 à 10.');
    suite.jours = brut.jours;
  }
  for (const cle of ['lieu', 'referent', 'notes']) {
    if (brut[cle] !== undefined) suite[cle] = plein(brut[cle]) ? String(brut[cle]).trim().slice(0, 2000) : null;
  }
  // Le coût d'une heure chez le client, charges comprises, donné à la visio de lancement (src/lib/lancement.js).
  if (brut.cout_horaire !== undefined) {
    const c = brut.cout_horaire === null || brut.cout_horaire === '' ? null : Number(String(brut.cout_horaire).replace(',', '.'));
    if (c !== null && !(c > 0 && c < 1000)) throw new Error('cout_horaire : le coût d’une heure chez le client, en euros (entre 1 et 999), ou null.');
    suite.cout_horaire = c;
  }
  if (brut.auditeurs !== undefined) {
    if (!Array.isArray(brut.auditeurs) || brut.auditeurs.length > LETTRES.length) throw new Error('auditeurs : une liste de 1 à 4 personnes.');
    if (brut.auditeurs.filter((a) => a?.role === ROLE_CONSTRUCTEUR).length > 1) throw new Error('auditeurs : un seul constructeur par mission (role: \'constructeur\').');
    suite.auditeurs = brut.auditeurs.map((a, i) => {
      if (!plein(a?.nom)) throw new Error('auditeurs : chaque auditeur a un nom.');
      if (a.role != null && a.role !== ROLE_CONSTRUCTEUR) throw new Error('auditeurs : « role » vaut \'constructeur\' pour celui qui construit, ou s\'omet.');
      return { lettre: LETTRES[i], nom: a.nom.trim().slice(0, 80), renfort_id: a.renfort_id || null, role: a.role === ROLE_CONSTRUCTEUR ? ROLE_CONSTRUCTEUR : null };
    });
  }
  if (brut.programme !== undefined) {
    if (!Array.isArray(brut.programme) || brut.programme.length > 120) throw new Error('programme : une liste de créneaux (120 au plus).');
    const jours = suite.jours ?? m.jours;
    const lettres = (suite.auditeurs ?? m.auditeurs).map((a) => a.lettre);
    suite.programme = brut.programme.map((c) => {
      if (!Number.isInteger(c?.jour) || c.jour < 1 || c.jour > jours) throw new Error(`programme : « jour » va de 1 à ${jours}.`);
      if (!estHeure(c.debut) || !estHeure(c.fin) || minutes(c.fin) < minutes(c.debut)) throw new Error('programme : « debut » et « fin » en HH:MM, la fin après le début.');
      const qui = c.qui || 'tous';
      if (qui !== 'tous' && !lettres.includes(qui)) throw new Error(`programme : « qui » vaut « tous » ou la lettre d’un auditeur (${lettres.join(', ') || 'aucun auditeur noté'}).`);
      const liees = Array.isArray(c.fiches) ? c.fiches : [];
      const inconnue = liees.find((id) => !ids.has(id));
      if (inconnue) throw new Error(`programme : la fiche ${inconnue} n’est pas une fiche poste de ce client.`);
      return { jour: c.jour, debut: c.debut, fin: c.fin, qui, quoi: plein(c.quoi) ? c.quoi.trim().slice(0, 200) : '', fiches: liees };
    });
  }
  return suite;
}

/** La mission en texte, pour Claude et pour le pont. */
export function texteMission(mission, client, fiches) {
  const m = lireMission(mission);
  const e = etatMission(m, fiches);
  const lignes = [`Mission d'audit sur site · ${client?.nom || 'client'} · ${e.libelle}`];
  lignes.push(m.debut ? `Sur place : ${m.jours} jour${m.jours > 1 ? 's' : ''} à partir du ${m.debut}${m.lieu ? `, ${m.lieu}` : ''}.` : `Dates à fixer (${m.jours} jour${m.jours > 1 ? 's' : ''} prévus).`);
  lignes.push(m.auditeurs.length ? `Auditeurs : ${m.auditeurs.map((a) => `${a.lettre} ${a.nom}${a.role === ROLE_CONSTRUCTEUR ? ' (constructeur)' : ''}`).join(', ')}.` : 'Auditeurs à désigner.');
  if (m.auditeurs.length && !constructeurDe(m)) lignes.push('Aucun constructeur nommé dans le binôme : à désigner avant de partir.');
  if (m.referent) lignes.push(`Référent côté client : ${m.referent}.`);
  if (m.cout_horaire) lignes.push(`Coût d'une heure chez le client (donné au lancement) : ${m.cout_horaire} €.`);
  lignes.push(`Fiches poste : ${e.fiches.faites} faite${e.fiches.faites > 1 ? 's' : ''} sur ${e.fiches.total} ; jours conseillés : ${e.jours.conseilles || '—'}.`);
  lignes.push(`Avant : ${e.avant.faites}/${e.avant.total} · Après : ${e.apres.faites}/${e.apres.total} · Fini quand : ${e.fini.faites}/${e.fini.total}.`);
  if (e.prochaine) lignes.push(`Étape suivante : ${e.prochaine.titre}${e.prochaine.date ? ` (${e.prochaine.date})` : ''}.`);
  return lignes.join('\n');
}
