// L'étape Démarrage du parcours : de la veille de la bascule à la fin de l'accompagnement serré, confirmée par écrit
// (06/12/2026, Teo : « fais la recherche des étapes suivantes et lance la construction sans me demander »).
// Sans réseau ni écran : le go de la veille, les contrôles chiffrés du jour J, les agents passés en réel, le journal des
// questions et incidents, les points, les critères de sortie et les deux mails. Les écrans sont dans
// src/v2/daliro/DemarrageEquipe.tsx ; la table est base/025_demarrage.sql.
//
// Conçue d'après les guides d'intégrateurs relevés le 06/12/2026 (Panorama, Umbrex, LeverX, Microsoft Dynamics, Whatfix) :
//   la veille, un go / no-go court et objectif : on n'y découvre rien ;
//   le jour J, des contrôles chiffrés de la bascule : la balance reprise tombe sur les totaux de la veille, un échantillon
//     de factures ouvertes clients et fournisseurs s'affiche juste, la banque remonte, l'ancien logiciel reste en lecture ;
//   trente jours d'accompagnement serré : un point de quinze minutes chaque jour la première semaine, puis deux par
//     semaine ; un seul journal des questions et incidents, classés par geste, par personne et par gravité ; chaque
//     correction tracée ;
//   la fin se décide sur critères, jamais sur une date ; le client la confirme par écrit, et l'on passe au suivi mensuel.
// Propre à Omega : les agents préparent et une personne nommée valide ce qui part. Au démarrage, chaque agent passe
// d'« à blanc » au réel ; l'équipe le note, avec le nom de la personne qui valide chez le client.
//
// Claude prépare (ranger_demarrage) ; l'équipe seule note le go, un contrôle juste, un passage au réel, une résolution,
// un envoi et la fin confirmée. Jamais de compte à rebours ni de « retard » : ce qui attend se dit, avec sa date.

import { ajouterJours, cleJour, ecartJours, minuit, versDate } from './dates.js';
import { insecables } from './lancement.js';
import { dernierEssai, etatAgent, etatMiseEnPlace, leJour, nombre, nouvelId } from './mise-en-place.js';
import { etatFormation } from './formation.js';

export { leJour, nouvelId, nombre };

export const REGLAGES_DEMARRAGE = {
  accompagnementJours: 30,
  pointMinutes: 15,
  pointsQuotidiensJours: 7, // la première semaine : J0 à J+6
  pointsParSemaine: 2,
  sansBloquantJoursOuvres: 5,
  semainesEnBaisse: 2,
  lectureAncienJours: 90,
  echantillon: 5,
};

export const TYPES_ENTREE = [
  { cle: 'question', libelle: 'Question' },
  { cle: 'incident', libelle: 'Incident' },
];

export const GRAVITES = [
  { cle: 'bloquant', libelle: 'Bloquant', groupe: 'Bloquants' },
  { cle: 'gene', libelle: 'Gêne', groupe: 'Gênes' },
  { cle: 'question', libelle: 'Question', groupe: 'Questions' },
];

const tableau = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const plein = (v) => typeof v === 'string' && v.trim() !== '';
const minuscule = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const sansPoint = (t) => String(t || '').trim().replace(/[.\s]+$/, '');
const majuscule = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
/* une seule apostrophe dans ce qui part chez le client, ’, même dans les noms venus des données (relecteur, 06/12/2026) */
const apostrophes = (t) => String(t || '').replace(/'/g, '’');
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const normal = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const ouvre = (d) => d.getDay() !== 0 && d.getDay() !== 6;

/** Les jours ouvrés (lundi à vendredi) passés depuis une date, sans la compter. */
export function joursOuvresDepuis(depuis, maintenant = new Date()) {
  if (!depuis) return 0;
  let d = minuit(versDate(depuis));
  const fin = minuit(maintenant);
  let n = 0;
  while (d < fin) {
    d = ajouterJours(d, 1);
    if (ouvre(d)) n++;
  }
  return n;
}

/** « J-2 », « J0 », « J+12 ». */
export const jourDit = (n) => (n == null ? '' : n === 0 ? 'J0' : n > 0 ? `J+${n}` : `J${n}`);

export const demarrageDuClient = (demarrages, clientId) =>
  tableau(demarrages)
    .filter((d) => d.client_id === clientId && !d.supprime_le)
    .sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;

/** La ligne de la table, ses colonnes toujours présentes. */
export function lireDemarrage(d) {
  if (!d) return null;
  return {
    ...d,
    le: plein(d.le) ? String(d.le).slice(0, 10) : null,
    go: objet(d.go),
    controles: tableau(d.controles),
    agents: tableau(d.agents),
    journal: tableau(d.journal),
    points: tableau(d.points),
    utilisateurs: tableau(d.utilisateurs),
    cloture: objet(d.cloture),
    mails: objet(d.mails),
    fin: objet(d.fin),
  };
}

/* ——— la formation (src/lib/formation.js, étape 12) : sa date de démarrage et si elle est prête, quand elle existe ——— */
function formationDe(client, dossier, maintenant) {
  const f = etatFormation(client, dossier || {}, maintenant);
  return f.fo ? f : null;
}

/* ——— le jour J : les contrôles chiffrés de la bascule ——— */
const essaiDe = (mep, cle, quoi) => {
  const d = tableau(mep?.donnees).find((x) => x.cle === cle);
  const c = tableau(dernierEssai(d)?.controles).find((x) => x.quoi === quoi);
  return c && plein(String(c.source ?? '')) ? `Au dernier essai de la reprise : ${c.source}` : '';
};

/** La liste des contrôles du jour J. « repere » : le chiffre du dernier essai de la reprise, un repère, pas l'attendu. */
export function controlesType(mep, le) {
  const lecture = le ? `Ouvert en lecture jusqu'au ${leJour(cleJour(ajouterJours(versDate(le), REGLAGES_DEMARRAGE.lectureAncienJours)))}` : `Ouvert en lecture ${REGLAGES_DEMARRAGE.lectureAncienJours} jours après la bascule`;
  const n = REGLAGES_DEMARRAGE.echantillon;
  return [
    { cle: 'balance-debit', quoi: 'La balance reprise : total débit', attendu: '', repere: essaiDe(mep, 'soldes', 'Total débit'), aide: "Le total de l'ancien logiciel, la veille au soir" },
    { cle: 'balance-credit', quoi: 'La balance reprise : total crédit', attendu: '', repere: essaiDe(mep, 'soldes', 'Total crédit'), aide: "Le total de l'ancien logiciel, la veille au soir" },
    { cle: 'factures-clients', quoi: 'Les factures clients ouvertes : total dû', attendu: '', repere: essaiDe(mep, 'factures-clients', 'Total dû par les clients'), aide: 'La balance âgée clients, la veille au soir' },
    { cle: 'echantillon-clients', quoi: `${n} factures clients ouvertes, une par une`, attendu: "Montant et échéance identiques à l'ancien logiciel", repere: '' },
    { cle: 'factures-fournisseurs', quoi: 'Les factures fournisseurs ouvertes : total dû', attendu: '', repere: essaiDe(mep, 'factures-fournisseurs', 'Total dû aux fournisseurs'), aide: 'La balance âgée fournisseurs, la veille au soir' },
    { cle: 'echantillon-fournisseurs', quoi: `${n} factures fournisseurs ouvertes, une par une`, attendu: "Montant et échéance identiques à l'ancien logiciel", repere: '' },
    { cle: 'banque', quoi: 'La banque remonte : le solde du jour', attendu: '', repere: '', aide: 'Le solde lu sur le site de la banque' },
    { cle: 'lecture', quoi: "L'ancien logiciel reste ouvert en lecture", attendu: lecture, repere: '' },
  ].map((c) => ({ id: nouvelId(), ...c, constate: '', juste: null, le: null }));
}

/** Les deux nombres d'un contrôle chiffré : égaux, différents, ou rien à comparer. */
export function comparaison(c) {
  const a = nombre(c?.attendu);
  const b = nombre(c?.constate);
  if (a == null || b == null) return null;
  return a === b ? 'egaux' : 'differents';
}

export function etatBascule(dem) {
  const cs = tableau(dem?.controles);
  const notes = cs.filter((c) => c.juste === true || c.juste === false);
  const justes = cs.filter((c) => c.juste === true);
  const faux = cs.filter((c) => c.juste === false);
  return { controles: cs, notes, justes, faux, total: cs.length, faite: cs.length > 0 && justes.length === cs.length, prets: cs.length > 0 && cs.every((c) => plein(String(c.attendu ?? ''))) };
}

/* ——— les agents : d'« à blanc » au réel ——— */
export function agentsDuDemarrage(dem, mep, maintenant = new Date()) {
  const deMep = tableau(mep?.agents);
  return tableau(dem?.agents).map((a) => {
    const m = deMep.find((x) => (a.id && x.id === a.id) || normal(x.nom) === normal(a.nom));
    const blanc = m ? etatAgent(m, maintenant) : null;
    return { ...a, reel: Boolean(a.reel_le), seuil: blanc?.seuil ?? null, taux: blanc?.taux ?? null, auSeuil: blanc ? blanc.pret : null, lot: a.lot ?? m?.lot ?? null };
  });
}

/* ——— le journal ——— */
export const ouverte = (j) => !j?.resolu_le;
export function journalParSemaine(dem, maintenant = new Date()) {
  if (!dem?.le) return [];
  const jour = -ecartJours(dem.le, maintenant);
  if (jour < 0) return [];
  const n = Math.floor(jour / 7) + 1;
  const semaines = Array.from({ length: n }, (_, i) => ({ numero: i + 1, debut: cleJour(ajouterJours(versDate(dem.le), i * 7)), compte: 0, finie: (i + 1) * 7 <= jour }));
  for (const j of tableau(dem.journal)) {
    if (!j.cree_le) continue;
    const k = Math.floor(-ecartJours(dem.le, versDate(j.cree_le)) / 7);
    if (k >= 0 && k < semaines.length) semaines[k].compte++;
  }
  return semaines;
}

/* ——— les points de l'accompagnement ——— */
export function etatPoints(dem, maintenant = new Date()) {
  const aujourd = cleJour(maintenant);
  const points = tableau(dem?.points);
  const jour = dem?.le ? -ecartJours(dem.le, maintenant) : null;
  const quotidien = jour != null && jour >= 0 && jour < REGLAGES_DEMARRAGE.pointsQuotidiensJours;
  const lundi = cleJour(ajouterJours(maintenant, -((maintenant.getDay() + 6) % 7)));
  const cetteSemaine = points.filter((p) => p.le && String(p.le).slice(0, 10) >= lundi && String(p.le).slice(0, 10) <= aujourd).length;
  const fait = points.some((p) => String(p.le || '').slice(0, 10) === aujourd);
  const enCours = jour != null && jour >= 0;
  const aFaire = enCours && ouvre(maintenant) && !fait && (quotidien || cetteSemaine < REGLAGES_DEMARRAGE.pointsParSemaine);
  return {
    points,
    rythme: !enCours
      ? `${REGLAGES_DEMARRAGE.pointMinutes} minutes chaque jour la première semaine, puis deux par semaine`
      : quotidien
        ? `chaque jour, ${REGLAGES_DEMARRAGE.pointMinutes} minutes`
        : `deux par semaine, ${REGLAGES_DEMARRAGE.pointMinutes} minutes`,
    quotidien,
    cetteSemaine,
    fait,
    aFaire,
  };
}

/* ——— la veille : le go, sur une courte liste objective ——— */
export function criteresGo(dem, mepEtat, formation) {
  const lot1 = mepEtat?.lots?.[0];
  const agents = tableau(dem?.agents);
  const b = etatBascule(dem);
  const retour = objet(mepEtat?.mep?.retour);
  const liste = [
    { cle: 'feu-vert', libelle: 'Le lot 1 de la mise en place a son feu vert', ok: Boolean(lot1?.feuVert), detail: lot1?.feuVert ? `Donné le ${leJour(lot1.feuVert.le)}` : 'Pas encore donné' },
    formation
      ? { cle: 'formation', libelle: 'Ses utilisateurs sont formés', ok: Boolean(formation.pret), detail: formation.pret ? 'Formation prête' : 'La formation se termine avant la bascule' }
      : { cle: 'formation', libelle: 'Ses utilisateurs sont formés', ok: true, sans_objet: true, detail: 'Se vérifie dans la Formation' },
    { cle: 'date', libelle: 'La date de bascule est fixée', ok: Boolean(dem?.le), detail: dem?.le ? `Le ${leJour(dem.le)}` : 'À fixer' },
    { cle: 'controles', libelle: 'Les contrôles du jour J ont leurs chiffres attendus', ok: b.prets, detail: b.total ? `${b.controles.filter((c) => plein(String(c.attendu ?? ''))).length}/${b.total} avec leur attendu` : 'Aucun contrôle préparé' },
    {
      cle: 'valideurs',
      libelle: 'Chaque agent a la personne qui validera ce qui part',
      ok: agents.every((a) => plein(a.valideur)),
      sans_objet: agents.length === 0,
      detail: agents.length ? `${agents.filter((a) => plein(a.valideur)).length}/${agents.length} nommées` : 'Aucun agent au démarrage',
    },
    { cle: 'retour', libelle: `L'ancien logiciel reste en lecture ${REGLAGES_DEMARRAGE.lectureAncienJours} jours`, ok: Boolean(retour.prevu_le), detail: retour.prevu_le ? 'Prévu dans le retour arrière de la mise en place' : 'Le retour arrière reste à prévoir' },
  ];
  return liste;
}

/* ——— la fin de l'accompagnement : sur critères, jamais sur une date ——— */
export function criteresSortie(dem, mep, maintenant = new Date()) {
  const R = REGLAGES_DEMARRAGE;
  const journal = tableau(dem?.journal);
  const jour = dem?.le ? -ecartJours(dem.le, maintenant) : null;
  const commence = jour != null && jour >= 0;
  const bloquants = journal.filter((j) => j.gravite === 'bloquant');
  const ouvertsB = bloquants.filter(ouverte);
  const derniere = bloquants.map((j) => j.resolu_le).filter(Boolean).sort().slice(-1)[0];
  const depuis = derniere && dem?.le && String(derniere).slice(0, 10) > dem.le ? derniere : dem?.le;
  const calmes = commence && !ouvertsB.length ? joursOuvresDepuis(depuis, maintenant) : 0;
  const semaines = journalParSemaine(dem, maintenant).filter((s) => s.finie);
  const trois = semaines.slice(-(R.semainesEnBaisse + 1)).map((s) => s.compte);
  const enBaisse = trois.length === R.semainesEnBaisse + 1 && (trois.every((n, i) => i === 0 || n < trois[i - 1]) || trois.slice(1).every((n) => n === 0));
  const us = tableau(dem?.utilisateurs);
  const autonomes = us.filter((u) => u.autonome_le);
  const agents = agentsDuDemarrage(dem, mep, maintenant);
  const reels = agents.filter((a) => a.reel);
  const sousSeuil = agents.filter((a) => a.auSeuil === false);
  const cl = objet(dem?.cloture);
  return [
    {
      cle: 'bloquants',
      libelle: `Aucun incident bloquant ouvert depuis ${R.sansBloquantJoursOuvres} jours ouvrés`,
      ok: commence && !ouvertsB.length && calmes >= R.sansBloquantJoursOuvres,
      detail: !commence ? 'Après la bascule' : ouvertsB.length ? pluriel(ouvertsB.length, 'incident bloquant ouvert', 'incidents bloquants ouverts') : `${pluriel(Math.min(calmes, R.sansBloquantJoursOuvres), 'jour ouvré', 'jours ouvrés')} sur ${R.sansBloquantJoursOuvres} sans incident bloquant`,
    },
    {
      cle: 'questions',
      libelle: 'Les questions baissent deux semaines de suite',
      ok: enBaisse,
      detail: semaines.length ? `Par semaine : ${semaines.map((s) => s.compte).join(' → ')}` : 'Après la première semaine',
    },
    {
      cle: 'autonomie',
      libelle: 'Chaque utilisateur est autonome sur ses gestes',
      ok: us.length > 0 && autonomes.length === us.length,
      detail: us.length ? `${autonomes.length}/${us.length} autonomes` : 'Aucun utilisateur noté',
    },
    {
      cle: 'agents',
      libelle: 'Les agents sont passés en réel, au seuil',
      ok: agents.length > 0 && reels.length === agents.length && !sousSeuil.length,
      sans_objet: agents.length === 0,
      detail: agents.length ? `${reels.length}/${agents.length} en réel${sousSeuil.length ? `, ${pluriel(sousSeuil.length, 'sous le seuil', 'sous le seuil')}` : ''}` : 'Aucun agent au démarrage',
    },
    {
      cle: 'cloture',
      libelle: 'La première clôture du mois est faite dans Omega',
      ok: Boolean(cl.faite_le),
      detail: cl.faite_le ? `${cl.mois ? `${cl.mois}, n` : 'N'}otée le ${leJour(cl.faite_le)}` : 'Pas encore faite',
    },
  ];
}

/** La phrase de ce qui manque au go, dans l'ordre. */
function suiteGo(c) {
  return {
    'feu-vert': 'Le feu vert du lot 1 se donne dans la mise en place',
    formation: 'Terminer la formation',
    date: 'Fixer la date de bascule',
    controles: 'Écrire les chiffres attendus des contrôles du jour J',
    valideurs: 'Nommer, pour chaque agent, qui valide chez le client',
    retour: "Prévoir le retour arrière (l'ancien logiciel en lecture)",
  }[c.cle];
}

function suiteSortie(c, dem, mep, maintenant) {
  if (c.cle === 'bloquants') {
    const b = tableau(dem?.journal).find((j) => j.gravite === 'bloquant' && ouverte(j));
    return b ? `Résoudre l'incident bloquant : ${minuscule(sansPoint(b.texte))}` : "Suivre l'accompagnement : aucun incident bloquant en ce moment";
  }
  if (c.cle === 'questions') return 'Suivre les questions de la semaine';
  if (c.cle === 'autonomie') return tableau(dem?.utilisateurs).length ? 'Accompagner les utilisateurs pas encore autonomes' : 'Noter ses utilisateurs et leurs gestes';
  if (c.cle === 'agents') {
    const a = agentsDuDemarrage(dem, mep, maintenant).find((x) => !x.reel);
    return a ? `Passer en réel : ${a.nom}` : 'Agents sous le seuil : ajuster avec le client';
  }
  return 'Faire la première clôture du mois dans Omega';
}

/**
 * Où en est le démarrage : { mepEtat, formation, dem, le, jour, jourTexte, phase, finAccompagnement, lectureJusquau,
 * go, goPret, bascule, agents, points, semaines, criteres, pret, fini, prochaine, depuis }.
 */
export function etatDemarrage(client, dossier = {}, maintenant = new Date()) {
  const { audits = [], syntheses = [], missions = [], mises = [], demarrages = [] } = dossier || {};
  const mepEtat = etatMiseEnPlace(client, { audits, syntheses, missions, mises }, maintenant);
  const mep = mepEtat.mep;
  const feuVert = mepEtat.lots[0]?.feuVert || null;
  const formation = formationDe(client, dossier, maintenant);
  const dem = lireDemarrage(demarrageDuClient(demarrages, client?.id));
  const le = dem?.le || null;
  const jour = le ? -ecartJours(le, maintenant) : null;
  const R = REGLAGES_DEMARRAGE;
  const go = dem?.go?.le ? dem.go : null;
  const criteresG = criteresGo(dem, mepEtat, formation);
  const goPret = criteresG.every((c) => c.ok || c.sans_objet);
  const bascule = etatBascule(dem);
  const agents = agentsDuDemarrage(dem, mep, maintenant);
  const points = etatPoints(dem, maintenant);
  const criteres = criteresSortie(dem, mep, maintenant);
  const pret = criteres.every((c) => c.ok || c.sans_objet);
  const fin = dem?.fin?.confirme_le ? dem.fin : null;
  const mails = objet(dem?.mails);
  const phase = !dem ? 'a_preparer' : fin ? 'fini' : !le ? 'a_dater' : jour < -1 ? 'avant' : jour === -1 ? 'veille' : jour === 0 ? 'jour_j' : jour <= R.accompagnementJours ? 'accompagnement' : 'apres';
  const ouvertsB = tableau(dem?.journal).filter((j) => j.gravite === 'bloquant' && ouverte(j));

  let prochaine;
  if (!feuVert) prochaine = 'La mise en place doit avoir le feu vert du lot 1';
  else if (!dem) prochaine = 'Préparer le démarrage';
  else if (fin) prochaine = 'Accompagnement terminé : place au suivi mensuel';
  else if (!le) prochaine = 'Fixer la date de bascule';
  else if (!go) {
    const manque = criteresG.find((c) => !c.ok && !c.sans_objet);
    prochaine = manque ? suiteGo(manque) : jour < -1 ? `Le go se donne la veille, le ${leJour(cleJour(ajouterJours(versDate(le), -1)))}` : 'Donner le go, ou reporter la bascule';
  } else if (jour < 0) prochaine = mails.veille?.envoye_le ? `Bascule le ${leJour(le)}` : "Envoyer le mail de la veille à l'équipe du client";
  else if (bascule.faux.length) prochaine = `Contrôle faux : ${minuscule(bascule.faux[0].quoi)}, à corriger puis contrôler de nouveau`;
  else if (!bascule.faite) prochaine = 'Faire les contrôles de la bascule';
  else if (ouvertsB.length) prochaine = `Résoudre l'incident bloquant : ${minuscule(sansPoint(ouvertsB[0].texte))}`;
  else if (points.aFaire) prochaine = `Le point du jour, ${R.pointMinutes} minutes`;
  else if (!pret) {
    /* d'abord ce qui se fait (un agent, un utilisateur, la clôture), puis ce qui se constate (les questions qui baissent) */
    const manque = ['bloquants', 'agents', 'autonomie', 'cloture', 'questions'].map((k) => criteres.find((c) => c.cle === k)).find((c) => c && !c.ok && !c.sans_objet);
    prochaine = suiteSortie(manque, dem, mep, maintenant);
  }
  else if (!mails.fin?.envoye_le) prochaine = "Envoyer le mail de fin de l'accompagnement";
  else prochaine = 'En attente de sa confirmation écrite';

  return {
    mepEtat,
    mep,
    feuVert,
    formation,
    dem,
    le,
    jour,
    jourTexte: jourDit(jour),
    phase,
    finAccompagnement: le ? cleJour(ajouterJours(versDate(le), R.accompagnementJours)) : null,
    lectureJusquau: le ? cleJour(ajouterJours(versDate(le), R.lectureAncienJours)) : null,
    go,
    criteresGo: criteresG,
    goPret,
    bascule,
    agents,
    points,
    semaines: journalParSemaine(dem, maintenant),
    criteres,
    pret,
    fin,
    fini: Boolean(fin),
    prochaine,
    depuis: dem?.cree_le || feuVert?.le || null,
  };
}

/* ——— préparer : ce qu'on pose quand on crée le démarrage ——— */
export function preparerDemarrage({ mep = null, formation = null } = {}) {
  const le = formation?.demarrageLe ? String(formation.demarrageLe).slice(0, 10) : null;
  const agents = tableau(mep?.agents).map((a) => ({ id: a.id || nouvelId(), nom: a.nom || '', lot: a.lot ?? null, reel_le: null, par: null, valideur: '' }));
  return {
    mise_en_place_id: mep?.id || null,
    le,
    go: {},
    controles: controlesType(mep, le),
    agents,
    journal: [],
    points: [],
    utilisateurs: [],
    cloture: {},
    mails: {},
    fin: {},
  };
}

/* ——— les deux mails, préparés pour Mail, que Teo relit et envoie lui-même ——— */
const prenomDe = (client) => String(client?.contact || '').trim().split(/\s+/)[0] || '';
const jourLongDe = (v) => new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(versDate(v)).replace(/ 1 /, ' 1er ');

export function mailVeille({ client, e, signataire = '' }) {
  const lots = tableau(e?.mepEtat?.lots).filter((l) => l.feuVert);
  const lot1 = e?.mepEtat?.lots?.[0] || {};
  const agents = tableau(e?.agents).filter((a) => plein(a.nom));
  const blocs = [];
  blocs.push('Bonjour à tous,');
  blocs.push(e?.le ? `À partir du ${jourLongDe(e.le)}, vous travaillez dans Omega.` : 'Vous travaillez bientôt dans Omega.');
  const change = [];
  for (const l of lots) {
    /* ce qu'il reçoit (la réponse retenue), pas l'intitulé du problème */
    const recoit = tableau(l.problemes).map((p) => sansPoint(p.recoit)).filter(Boolean);
    change.push(`- ${l.nom}${recoit.length ? ' :' : ''}`);
    for (const r of recoit) change.push(`  ${majuscule(r)}.`);
  }
  if (agents.length) {
    change.push('- Les agents préparent le travail ; rien ne part sans la validation de la personne nommée chez vous :');
    for (const a of agents) change.push(`  ${a.nom}${plein(a.valideur) ? ` : ${a.valideur}` : ''}`);
  }
  if (e?.lectureJusquau) change.push(`- Votre ancien logiciel reste ouvert en lecture jusqu'au ${leJour(e.lectureJusquau)} : vous y retrouvez votre historique.`);
  if (change.length) blocs.push(['Ce qui change', ...change].join('\n'));
  const referents = [plein(lot1.qui_client) ? `- Chez vous : ${lot1.qui_client}` : null, plein(lot1.qui_omega) ? `- Chez Omega : ${lot1.qui_omega}` : plein(signataire) ? `- Chez Omega : ${signataire}` : null].filter(Boolean);
  if (referents.length) blocs.push([referents.length > 1 ? 'Vos référents' : 'Votre référent', ...referents].join('\n'));
  blocs.push(
    [
      'Pour poser une question',
      `- La première semaine, nous faisons chaque jour un point de ${REGLAGES_DEMARRAGE.pointMinutes} minutes${plein(lot1.qui_client) ? ` avec ${lot1.qui_client}` : ''}, puis nous passons à deux points par semaine.`,
      '- Entre deux points, répondez simplement à ce message : chaque question est notée et reçoit sa réponse.',
    ].join('\n'),
  );
  blocs.push(['Bien à vous,', signataire, 'Omega'].filter(Boolean).join('\n'));
  const objetMail = `Omega démarre${e?.le ? ` le ${leJour(e.le)}` : ''}${client?.nom ? ` chez ${client.nom}` : ''}`;
  return { objet: apostrophes(insecables(objetMail)), texte: apostrophes(insecables(blocs.join('\n\n'))) };
}

export function mailFin({ client, e, signataire = '' }) {
  const dem = e?.dem;
  const journal = tableau(dem?.journal);
  const resolus = journal.filter((j) => j.resolu_le);
  const incidents = resolus.filter((j) => j.type === 'incident' || j.gravite === 'bloquant' || j.gravite === 'gene');
  const restent = journal.filter(ouverte);
  const reels = tableau(e?.agents).filter((a) => a.reel);
  const utilisateurs = tableau(dem?.utilisateurs).filter((u) => plein(u.nom));
  const autonomes = utilisateurs.filter((u) => u.autonome_le);
  const cl = objet(dem?.cloture);
  const prenom = prenomDe(client);
  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push(`${e?.le ? `Vous travaillez dans Omega depuis le ${leJour(e.le)}.` : 'Vous travaillez désormais dans Omega.'} Voici le bilan de ces premières semaines.`);
  const fait = [];
  /* relu par le relecteur le 06/12/2026 : les questions et les incidents se comptent à part, chaque incident se cite
     tel qu'il a été signalé, avec le jour où il a été réglé */
  const nI = incidents.length;
  const nQ = resolus.length - nI;
  const traite = [nQ ? `répondu à ${nQ === 1 ? 'une question' : `${nQ} questions`}` : null, nI ? `traité ${nI === 1 ? 'un incident' : `${nI} incidents`}` : null].filter(Boolean);
  if (traite.length) fait.push(`- Nous avons ${traite.join(' et ')}${nI > 6 ? ', dont ceux-ci :' : nI ? ' :' : '.'}`);
  for (const j of incidents.slice(0, 6)) fait.push(`  « ${sansPoint(j.texte)} », réglé le ${leJour(j.resolu_le)}.`);
  for (const a of reels) fait.push(`- ${a.nom} travaille désormais en conditions réelles${plein(a.valideur) ? `, et ${a.valideur} valide ce qui part` : ''}.`);
  const nA = autonomes.length;
  if (nA)
    fait.push(
      nA === utilisateurs.length
        ? nA === 1
          ? '- Votre utilisateur est autonome sur les tâches qui le concernent.'
          : `- Vos ${nA} utilisateurs sont autonomes sur les tâches qui les concernent.`
        : nA === 1
          ? `- Un utilisateur sur ${utilisateurs.length} est autonome sur les tâches qui le concernent.`
          : `- ${nA} utilisateurs sur ${utilisateurs.length} sont autonomes sur les tâches qui les concernent.`,
    );
  if (cl.faite_le) fait.push(`- La clôture${plein(cl.mois) ? ` de ${cl.mois}` : ' du mois'} est faite dans Omega.`);
  if (fait.length) blocs.push(['Ce qui a été fait', ...fait].join('\n'));
  if (restent.length)
    blocs.push(
      [
        'Ce qui reste à suivre',
        ...restent.map((j) => `- ${sansPoint(j.texte)}`),
        restent.length === 1 ? 'Nous continuons de suivre ce point jusqu’à ce qu’il soit réglé.' : 'Nous continuons de suivre ces points jusqu’à ce qu’ils soient réglés.',
      ].join('\n'),
    );
  blocs.push(['La suite', 'Après votre confirmation, nous passons au suivi mensuel : chaque mois, nous faisons un point avec vous et nous y examinons vos nouvelles demandes.'].join('\n'));
  blocs.push("Si ce bilan vous convient, une simple réponse à ce message suffit pour confirmer la fin de l'accompagnement du démarrage. Si un point doit encore être suivi de près avant cette fin, dites-le-nous dans votre réponse.");
  blocs.push(['Bien à vous,', signataire, 'Omega'].filter(Boolean).join('\n'));
  const objetMail = `Démarrage d’Omega${client?.nom ? ` chez ${client.nom}` : ''} : le bilan de l’accompagnement`;
  return { objet: apostrophes(insecables(objetMail)), texte: apostrophes(insecables(blocs.join('\n\n'))) };
}
