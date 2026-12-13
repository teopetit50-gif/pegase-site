// L'étape Suivi mensuel du parcours, la dernière : une fois Omega en service chez le client, un point par mois et
// ses nouvelles demandes (06/12/2026, Teo : faire la recherche des étapes suivantes et lancer la construction).
// Sans réseau ni écran : ce que ça rapporte contre la base chiffrée à l'audit, ce qui tourne, ce qui coince, la santé
// du client (interne), les améliorations du mois, les demandes en plus, le lot suivant du plan, et les deux mails.
// Les écrans sont dans src/v2/daliro/SuiviMensuelEquipe.tsx ; la table est base/026_suivi_mensuel.sql.
//
// Conçue d'après les méthodes relevées le 06/12/2026 (Gainsight, GitLab, Rework, Planhat, Panorama, SAPinsider) :
//   prouver la valeur contre une base convenue au début : la synthèse de l'audit chiffre chaque problème en heures par
//     mois (en euros si le client a donné le coût d'une heure) ; chaque mois, on note avec lui les heures réellement
//     passées sur ces problèmes, avec leur source. Rien ne se devine : un chiffre absent reste absent ;
//   un point court chaque mois (30 minutes avec le dirigeant), un bilan plus complet tous les trois mois, qui reprend
//     le retour sur investissement ;
//   une santé en trois états, lue sur la tendance (une baisse compte plus qu'un niveau bas), les incidents, un changement
//     d'interlocuteur chez lui, l'absence de point et une note de satisfaction de 0 à 10 posée en une question.
//     Chaque état a son action. Elle reste interne : jamais montrée au client, jamais écrite dans un mail ;
//   une seule liste d'améliorations, d'où l'on tire une à trois améliorations par mois ;
//   une demande en plus du plan est chiffrée par Teo et construite après l'accord écrit du client (du sur-mesure) ;
//   le lot suivant du plan, quand il démarre, repasse par la mise en place.
// Les réglages retenus : un point par mois, un bilan tous les trois mois, trois états de santé.
//
// Claude range des améliorations, des notes, ce qui coince et des demandes dictées par Teo, et prépare le point du mois
// (ranger_suivi_mensuel). Il ne note jamais une mesure, une note de satisfaction, un montant, un point tenu, un envoi
// ni un accord : l'équipe le fait dans l'app, et Teo envoie les mails depuis la page Mail. Aucune pression sur le client.

import { cleJour, ecartJours, versDate } from './dates.js';
import { demarrageDuClient, lireDemarrage } from './demarrage.js';
import { insecables } from './lancement.js';
import { etatMiseEnPlace, leJour, nombre, nouvelId } from './mise-en-place.js';
import { eurosLisibles, heuresLisibles, retenueDe } from './synthese-audit.js';

export const REGLAGES_SUIVI = {
  pointParMois: 1,
  bilanTousLes: 3,
  etatsSante: 3,
  dureePoint: 30, // minutes, avec le dirigeant
  ameliorationsParMois: 3,
  nouvelInterlocuteur: 90, // jours pendant lesquels un changement d'interlocuteur se surveille
  incidentLong: 30, // jours au-delà desquels un incident ouvert pèse plus
  baisse: 0.2, // une baisse de 20 % des heures rendues d'un mois sur l'autre se surveille
};

/** Les trois états de la santé, chacun avec son action (interne). */
export const ETATS_SANTE = [
  { cle: 'bon', libelle: 'Bon', action: 'Tenir le point du mois. Au bilan du trimestre, parler avec lui du lot suivant du plan.' },
  { cle: 'surveiller', libelle: 'À surveiller', action: 'Appeler le dirigeant avant le prochain point pour comprendre ce qui coince, puis le traiter en premier dans les améliorations du mois.' },
  { cle: 'risque', libelle: 'À risque', action: 'Teo appelle le dirigeant cette semaine ; trois actions de reprise, revues ensemble au point suivant.' },
];

export const ORIGINES = [
  { cle: 'point', libelle: 'Dit au point du mois' },
  { cle: 'incident', libelle: 'Après un incident' },
  { cle: 'agent', libelle: 'Un agent à ajuster' },
  { cle: 'equipe', libelle: "Vu par l'équipe" },
];

export const ETATS_DEMANDE = [
  { cle: 'a_chiffrer', libelle: 'À chiffrer par Teo' },
  { cle: 'chiffree', libelle: 'Chiffrées, en attente de son accord écrit' },
  { cle: 'validee', libelle: 'Accord écrit, à construire' },
  { cle: 'close', libelle: 'Construites ou abandonnées' },
];

/** La question unique de la satisfaction, posée au point du mois. */
export const QUESTION_SATISFACTION = 'De 0 à 10, recommanderiez-vous Omega à un dirigeant comme vous ?';

const tableau = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const plein = (v) => typeof v === 'string' && v.trim() !== '';
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const dixieme = (n) => (n == null ? null : Math.round(n * 10) / 10);

/* ——— les mois ——— */
const MOIS = /^(\d{4})-(\d{2})$/;
export const cleMois = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
export const moisDe = (valeur) => (valeur ? cleMois(versDate(valeur)) : null);
export const estMois = (v) => typeof v === 'string' && MOIS.test(v) && Number(v.slice(5)) >= 1 && Number(v.slice(5)) <= 12;
export function moisSuivant(cle, n = 1) {
  const [, a, m] = MOIS.exec(cle);
  const d = new Date(Number(a), Number(m) - 1 + n, 1);
  return cleMois(d);
}
/** Le nombre de mois de a à b (b après a : positif). */
export function ecartMois(a, b) {
  const [, ya, ma] = MOIS.exec(a);
  const [, yb, mb] = MOIS.exec(b);
  return (Number(yb) - Number(ya)) * 12 + (Number(mb) - Number(ma));
}
/** « novembre », ou « novembre 2025 » quand ce n'est pas l'année de référence. */
export function nomMois(cle, reference = new Date()) {
  if (!estMois(cle)) return '';
  const [, a, m] = MOIS.exec(cle);
  const annee = Number(a) !== reference.getFullYear();
  return new Intl.DateTimeFormat('fr-FR', { month: 'long', ...(annee ? { year: 'numeric' } : {}) }).format(new Date(Number(a), Number(m) - 1, 1));
}
/** « de septembre à novembre » : la période d'un bilan, sans l'année (elle se comprend). */
export const leTrimestre = (debut, fin) => `${deMois(debut)} à ${nomSeul(fin)}`;
/** « janvier » : le nom du mois sans l'année, comme on l'écrit au client. */
export const nomSeul = (cle) => (estMois(cle) ? nomMois(cle, new Date(Number(cle.slice(0, 4)), 0, 1)) : '');
/** « de janvier », « d’octobre » : l'élision devant avril, août et octobre. */
export const deMois = (cle, reference) => {
  const n = reference ? nomMois(cle, reference) : nomSeul(cle);
  return /^[aeiouyéh]/i.test(n) ? `d’${n}` : `de ${n}`;
};

/* ——— lire ——— */
export const suiviDuClient = (suivis, clientId) =>
  tableau(suivis)
    .filter((s) => s.client_id === clientId && !s.supprime_le)
    .sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;

const lireEntree = (x) => ({
  ...x,
  mesures: tableau(x.mesures).map((m) => ({ ...m, heures_mois: nombre(m.heures_mois), source: m.source || '' })),
  volumes: tableau(x.volumes).map((v) => ({ ...v, traites: nombre(v.traites), accords: nombre(v.accords) })),
  satisfaction: nombre(x.satisfaction),
  notes: x.notes || '',
});

/** La ligne de la table, ses colonnes toujours présentes, les mois dans l'ordre. */
export function lireSuiviMensuel(sm) {
  if (!sm) return null;
  return {
    ...sm,
    mois: tableau(sm.mois).filter((x) => estMois(x?.mois)).map(lireEntree).sort((a, b) => a.mois.localeCompare(b.mois)),
    ameliorations: tableau(sm.ameliorations),
    demandes: tableau(sm.demandes),
    incidents: tableau(sm.incidents),
    interlocuteur: objet(sm.interlocuteur),
    abonnement: nombre(sm.abonnement),
  };
}

export const entreeDuMois = (sm, cle) => tableau(sm?.mois).find((x) => x.mois === cle) || null;

export function etatDemande(d) {
  if (d?.clos_le) return 'close';
  if (d?.validee_le) return 'validee';
  if (nombre(d?.montant) != null) return 'chiffree';
  return 'a_chiffrer';
}

/* ——— la base : les problèmes des lots en service, chiffrés à l'audit ——— */
/** Les problèmes suivis : ceux des lots qui ont leur feu vert (le lot 1 seul, en attendant). */
export function perimetreDe(mep) {
  const lots = tableau(mep?.lots);
  const livres = lots.filter((l) => l.feuVert);
  const suivis = livres.length ? livres : lots.slice(0, 1);
  return {
    lots: suivis,
    provisoire: !livres.length,
    problemes: suivis.flatMap((l) =>
      tableau(l.problemes).map((p) => ({ code: p.code, titre: p.titre, recu: (mep?.synthese?.choix && retenueDe(mep.synthese, p.code)?.titre) || '', lot: l.numero, base: p.heures ?? null })),
    ),
  };
}

/** Ce que rapporte un mois contre la base : problème par problème, puis le total des problèmes mesurés. */
export function valeurDuMois(entree, perimetre, cout) {
  if (!entree) return null;
  const lignes = perimetre.problemes.map((p) => {
    const m = entree.mesures.find((x) => x.code === p.code);
    const mesure = m ? m.heures_mois : null;
    return { ...p, mesure, source: m?.source || '', gain: p.base != null && mesure != null ? p.base - mesure : null };
  });
  const mesurees = lignes.filter((l) => l.gain != null);
  const base = mesurees.reduce((n, l) => n + l.base, 0);
  const mesure = mesurees.reduce((n, l) => n + l.mesure, 0);
  const gain = mesurees.reduce((n, l) => n + l.gain, 0);
  return {
    mois: entree.mois,
    lignes,
    mesurees,
    base: dixieme(base),
    mesure: dixieme(mesure),
    gain: mesurees.length ? dixieme(gain) : null,
    euros: mesurees.length && cout > 0 ? Math.round(gain * cout) : null,
    manquent: lignes.filter((l) => l.base != null && l.mesure == null).map((l) => l.code),
    sansBase: lignes.filter((l) => l.base == null).map((l) => l.code),
    sansSource: mesurees.filter((l) => !plein(l.source)).map((l) => l.code),
  };
}

/** Ce que les agents ont traité un mois : par agent, et le taux d'accord (proposés acceptés tels quels). */
export function volumesDe(entree) {
  const lignes = tableau(entree?.volumes)
    .filter((v) => plein(v.agent))
    .map((v) => ({ agent: v.agent, traites: v.traites, accords: v.accords, taux: v.traites > 0 && v.accords != null ? Math.round((v.accords / v.traites) * 100) : null }));
  const comptes = lignes.filter((v) => v.traites != null);
  const traites = comptes.reduce((n, v) => n + v.traites, 0);
  const accords = comptes.filter((v) => v.accords != null).reduce((n, v) => n + v.accords, 0);
  const base = comptes.filter((v) => v.accords != null).reduce((n, v) => n + v.traites, 0);
  return { lignes, traites: comptes.length ? traites : null, taux: base > 0 ? Math.round((accords / base) * 100) : null };
}

/** Le n-ième mois du suivi (1 pour le premier point) ; tous les trois, c'est le bilan du trimestre. */
export const rangDuMois = (premier, cle) => (premier && estMois(cle) ? ecartMois(premier, cle) + 1 : null);
export const estBilan = (premier, cle) => {
  const n = rangDuMois(premier, cle);
  return n != null && n > 0 && n % REGLAGES_SUIVI.bilanTousLes === 0;
};

/* ——— la santé (interne) ——— */
export function santeDuClient({ sm, serie, moisCourant, premier, maintenant = new Date() }) {
  const signaux = [];
  /* texte : la phrase entière ; court : ce qui tient sur une ligne de la carte Santé */
  const signal = (cle, ton, texte, court) => signaux.push({ cle, ton, texte, court: court || texte });
  // la note de satisfaction : son niveau, et surtout sa baisse
  const notes = serie.filter((x) => x.satisfaction != null);
  const derniere = notes[notes.length - 1];
  const avant = notes[notes.length - 2];
  if (derniere) {
    if (derniere.satisfaction <= 6) signal('satisfaction', 'rouge', `Note de satisfaction : ${derniere.satisfaction}/10 en ${nomMois(derniere.mois, maintenant)}`, `Satisfaction ${derniere.satisfaction}/10`);
    else if (derniere.satisfaction <= 8) signal('satisfaction', 'ambre', `Note de satisfaction : ${derniere.satisfaction}/10 en ${nomMois(derniere.mois, maintenant)}`, `Satisfaction ${derniere.satisfaction}/10`);
    if (avant && avant.satisfaction - derniere.satisfaction >= 2) signal('satisfaction-baisse', 'ambre', `La note baisse : de ${avant.satisfaction} à ${derniere.satisfaction}/10`, 'Note en baisse');
  }
  // la tendance des heures rendues
  const mesures = serie.filter((x) => x.valeur?.gain != null);
  const m2 = mesures[mesures.length - 1];
  const m1 = mesures[mesures.length - 2];
  if (m2 && m2.valeur.gain < 0) signal('valeur', 'rouge', `Plus d'heures passées qu'à l'audit en ${nomMois(m2.mois, maintenant)} : ${heuresLisibles(-m2.valeur.gain)} de plus`, "Plus d'heures qu'à l'audit");
  else if (m2 && m1 && m1.valeur.gain > 0 && m2.valeur.gain < m1.valeur.gain * (1 - REGLAGES_SUIVI.baisse))
    signal('valeur', 'ambre', `Les heures rendues baissent : ${heuresLisibles(m2.valeur.gain)} en ${nomMois(m2.mois, maintenant)}, contre ${heuresLisibles(m1.valeur.gain)} en ${nomMois(m1.mois, maintenant)}`, 'Heures rendues en baisse');
  // ce qui coince
  const ouverts = tableau(sm?.incidents).filter((x) => !x.clos_le);
  if (ouverts.length) {
    const long = ouverts.some((x) => x.le && -ecartJours(x.le, maintenant) >= REGLAGES_SUIVI.incidentLong);
    const texte = `${pluriel(ouverts.length, 'incident ouvert', 'incidents ouverts')}${long ? ", dont un depuis plus d'un mois" : ''}`;
    signal('incidents', ouverts.length >= 3 || long ? 'rouge' : 'ambre', texte);
  }
  // un changement d'interlocuteur chez lui : l'une des premières causes de départ
  const it = objet(sm?.interlocuteur);
  const precedent = objet(it.precedent);
  if (plein(precedent.nom) && it.depuis && -ecartJours(it.depuis, maintenant) <= REGLAGES_SUIVI.nouvelInterlocuteur)
    signal('interlocuteur', 'ambre', `Nouvel interlocuteur depuis le ${leJour(it.depuis)} : ${plein(it.nom) ? it.nom : 'à nommer'} (avant : ${precedent.nom})`, 'Nouvel interlocuteur');
  // l'absence de point : un mois passé sans point tenu, deux de suite
  if (premier && moisCourant) {
    const tenu = (cle) => Boolean(entreeDuMois(sm, cle)?.point_le);
    const m_1 = moisSuivant(moisCourant, -1);
    const m_2 = moisSuivant(moisCourant, -2);
    if (premier <= m_2 && !tenu(m_1) && !tenu(m_2)) signal('sans-point', 'rouge', `Aucun point tenu en ${nomMois(m_2, maintenant)} ni en ${nomMois(m_1, maintenant)}`, 'Deux mois sans point');
    else if (premier <= m_1 && !tenu(m_1)) signal('sans-point', 'ambre', `Pas de point tenu en ${nomMois(m_1, maintenant)}`, `Pas de point en ${nomMois(m_1, maintenant)}`);
  }
  const rouges = signaux.filter((x) => x.ton === 'rouge').length;
  const ambres = signaux.filter((x) => x.ton === 'ambre').length;
  const cle = rouges || ambres >= 3 ? 'risque' : ambres ? 'surveiller' : 'bon';
  return { ...ETATS_SANTE.find((x) => x.cle === cle), etat: cle, signaux };
}

/**
 * Où en est le suivi mensuel d'un client :
 * { sm, mep, synthese, perimetre, moisCourant, entree, premier, rang, bilan, valeur, valeurMois, serie, volumes, cumul,
 *   trimestre, sante, prochaine, depuis, enService, ameliorations, demandes, incidents, lotSuivant, cout }.
 * `valeur` est celle du dernier mois mesuré (le mois courant s'il l'est) ; `depuis`, la date où Omega est en service
 * (le feu vert du lot 1), sinon celle où le suivi a été préparé.
 */
export function etatSuiviMensuel(client, dossier = {}, maintenant = new Date()) {
  const m = etatMiseEnPlace(client, { audits: dossier.audits || [], syntheses: dossier.syntheses || [], missions: dossier.missions || [], mises: dossier.mises || [] }, maintenant);
  const sm = lireSuiviMensuel(suiviDuClient(dossier.suivis, client?.id));
  const cout = nombre(m.synthese?.cout_horaire);
  const perimetre = perimetreDe(m);
  const moisCourant = cleMois(maintenant);
  const entree = entreeDuMois(sm, moisCourant);
  const premier = sm ? sm.mois[0]?.mois || moisDe(sm.cree_le) || moisCourant : null;
  const rang = rangDuMois(premier, moisCourant);
  const bilan = estBilan(premier, moisCourant);
  const serie = tableau(sm?.mois).map((x) => {
    const v = volumesDe(x);
    return { mois: x.mois, entree: x, valeur: valeurDuMois(x, perimetre, cout), satisfaction: x.satisfaction, traites: v.traites, taux: v.taux, bilan: estBilan(premier, x.mois) };
  });
  const valeurMois = valeurDuMois(entree, perimetre, cout);
  const mesures = serie.filter((x) => x.valeur?.gain != null);
  const valeur = valeurMois?.gain != null ? valeurMois : mesures[mesures.length - 1]?.valeur || null;
  const cumul = {
    heures: mesures.length ? dixieme(mesures.reduce((n, x) => n + x.valeur.gain, 0)) : null,
    euros: mesures.some((x) => x.valeur.euros != null) ? mesures.reduce((n, x) => n + (x.valeur.euros || 0), 0) : null,
    mois: mesures.length,
  };
  // le trimestre qui finit ce mois-ci, pour le bilan (il commence au premier point s'il est plus récent)
  const fin = moisCourant;
  const debut = premier && premier > moisSuivant(fin, -2) ? premier : moisSuivant(fin, -2);
  const dansTrimestre = serie.filter((x) => x.mois <= fin && x.mois >= debut);
  const tMesures = dansTrimestre.filter((x) => x.valeur?.gain != null);
  const tEuros = tMesures.some((x) => x.valeur.euros != null) ? tMesures.reduce((n, x) => n + (x.valeur.euros || 0), 0) : null;
  const trimestre = {
    debut,
    fin,
    mois: dansTrimestre,
    heures: tMesures.length ? dixieme(tMesures.reduce((n, x) => n + x.valeur.gain, 0)) : null,
    euros: tEuros,
    abonnement: sm?.abonnement != null ? sm.abonnement * REGLAGES_SUIVI.bilanTousLes : null,
    rapport: tEuros != null && sm?.abonnement > 0 ? tEuros / (sm.abonnement * REGLAGES_SUIVI.bilanTousLes) : null,
    rendement: tEuros != null && sm?.abonnement > 0 ? Math.round((tEuros / (sm.abonnement * REGLAGES_SUIVI.bilanTousLes)) * 10) / 10 : null,
  };
  const lot1 = m.lots[0];
  /* en service : le jour de la bascule du démarrage (son go donné, le jour venu) ; pour un client sans démarrage, le
     feu vert du lot 1 */
  const dem = lireDemarrage(demarrageDuClient(dossier.demarrages, client?.id));
  const bascule = dem?.go?.le && dem?.le && String(dem.le).slice(0, 10) <= cleJour(maintenant) ? dem.le : null;
  const enService = dem ? bascule : lot1?.feuVert?.le || null;
  const depuis = enService || sm?.cree_le || null;
  const sante = sm ? santeDuClient({ sm, serie, moisCourant, premier, maintenant }) : null;
  const ams = tableau(sm?.ameliorations);
  const ameliorations = {
    duMois: ams.filter((a) => !a.faite_le && a.prevue_pour === moisCourant),
    liste: ams.filter((a) => !a.faite_le && a.prevue_pour !== moisCourant),
    faites: ams.filter((a) => a.faite_le),
    faitesDuMois: ams.filter((a) => a.faite_le && moisDe(a.faite_le) === moisCourant),
  };
  const ds = tableau(sm?.demandes);
  const demandes = Object.fromEntries(ETATS_DEMANDE.map((x) => [x.cle, ds.filter((d) => etatDemande(d) === x.cle)]));
  const incidents = { ouverts: tableau(sm?.incidents).filter((x) => !x.clos_le), clos: tableau(sm?.incidents).filter((x) => x.clos_le) };
  const suivant = m.lots.find((l) => !l.feuVert && !perimetre.lots.some((p) => p.numero === l.numero)) || null;
  const lotSuivant = suivant ? { numero: suivant.numero, nom: suivant.nom, problemes: suivant.problemes, heures: suivant.heures } : null;
  const quoi = bilan ? 'le bilan du trimestre' : 'le point du mois';
  const prochaine = !sm
    ? enService
      ? 'Préparer le suivi mensuel'
      : dem
        ? 'Le suivi mensuel commence quand Omega est en service : le jour de la bascule du démarrage'
        : 'Le suivi mensuel commence quand Omega est en service : après le feu vert du lot 1'
    : !entree?.point_le
      ? `Tenir ${quoi} ${deMois(moisCourant, maintenant)}`
      : !valeurMois?.mesurees.length && perimetre.problemes.some((p) => p.base != null)
        ? 'Noter les heures relevées au point'
        : !entree.envoye_le
          ? `Envoyer ${quoi}`
          : `Prochain point en ${nomMois(moisSuivant(moisCourant), maintenant)}`;
  return {
    sm, mep: m, synthese: m.synthese, perimetre, cout, moisCourant, entree, premier, rang, bilan, valeur, valeurMois, serie,
    volumes: volumesDe(entree || serie[serie.length - 1]?.entree), cumul, trimestre, sante, prochaine, depuis, enService,
    ameliorations, demandes, incidents, lotSuivant, demarrage: dem,
  };
}

/**
 * Le mois dont parle un mail : celui demandé s'il est noté, sinon le mois courant si son point est tenu, sinon le
 * dernier point tenu (le mail d'un point se prépare après le point), sinon le mois courant.
 */
export function leMoisDuMail(e, demande = null) {
  const tenus = e.serie.filter((x) => x.entree?.point_le).map((x) => x.mois);
  if (estMois(demande) && (tenus.includes(demande) || demande === e.moisCourant)) return demande;
  if (e.entree?.point_le) return e.moisCourant;
  return tenus[tenus.length - 1] || e.moisCourant;
}

/** L'état du suivi vu depuis un mois donné (pour le mail d'un point passé) : le même calcul, arrêté à ce mois-là. */
export function etatPourLeMois(client, dossier, cle, maintenant = new Date()) {
  if (!estMois(cle) || cle === cleMois(maintenant)) return etatSuiviMensuel(client, dossier, maintenant);
  const [a, m] = cle.split('-').map(Number);
  return etatSuiviMensuel(client, dossier, new Date(a, m, 0, 18, 0, 0));
}

/* ——— préparer ——— */
/** La ligne qu'on pose quand on prépare le suivi : l'interlocuteur pris sur la fiche, le reste vide. */
export function preparerSuiviMensuel({ client, e }) {
  const contact = String(client?.contact || '').trim();
  return {
    synthese_id: e?.synthese?.id || null,
    mois: [],
    ameliorations: [],
    demandes: [],
    incidents: [],
    interlocuteur: contact ? { nom: contact, role: '', depuis: null } : {},
  };
}

/** L'entrée vide d'un mois : une ligne par problème chiffré à l'audit, une par agent de la mise en place. */
export function entreeVide(cle, e) {
  const agents = tableau(e?.mep?.mep?.agents).map((a) => a.nom).filter(plein);
  return {
    mois: cle,
    point_le: null,
    mesures: tableau(e?.perimetre?.problemes).filter((p) => p.base != null).map((p) => ({ code: p.code, heures_mois: null, source: '' })),
    volumes: [...new Set(agents)].map((agent) => ({ agent, traites: null, accords: null })),
    satisfaction: null,
    notes: '',
    envoye_le: null,
    par: null,
  };
}

/** Le mois complété : les problèmes ou les agents apparus depuis s'ajoutent, rien de noté ne s'efface. */
export function completerEntree(entree, e) {
  const vide = entreeVide(entree.mois, e);
  const mesures = [...tableau(entree.mesures)];
  for (const x of vide.mesures) if (!mesures.some((y) => y.code === x.code)) mesures.push(x);
  const volumes = [...tableau(entree.volumes)];
  for (const x of vide.volumes) if (!volumes.some((y) => y.agent === x.agent)) volumes.push(x);
  return { ...vide, ...entree, mesures, volumes };
}

/* ——— les mails, préparés pour Mail, que Teo relit et envoie lui-même ——— */
const prenomDe = (client) => String(client?.contact || '').trim().split(/\s+/)[0] || '';
const sansPoint = (t) => String(t || '').trim().replace(/[.\s]+$/, '');
const euros = (n) => {
  const c = Math.round(Number(n) * 100) / 100;
  return `${c.toLocaleString('fr-FR', Number.isInteger(c) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € HT`;
};
/** Les apostrophes droites des données (un nom d'agent, une demande) deviennent courbes, comme celles des phrases fixes. */
const apostrophes = (t) => t.replace(/'/g, '’');
/** Ce qu'on nomme au client pour un problème : ce qu'il reçoit (la réponse retenue), sinon le problème relevé. */
const nomAuClient = (l) => sansPoint(l.recu || l.titre);

function blocsCommuns(e, maintenant) {
  const blocs = [];
  const v = volumesDe(e.entree);
  const agents = v.lignes.filter((x) => x.traites != null);
  if (agents.length)
    blocs.push(
      [
        `Ce que les agents ont préparé en ${nomSeul(e.moisCourant)}`,
        ...agents.map((x) => `- ${x.agent} : ${pluriel(x.traites, 'dossier préparé', 'dossiers préparés')}${x.accords != null ? `, dont ${x.accords} validé${x.accords > 1 ? 's' : ''} sans retouche` : ''}`),
      ].join('\n'),
    );
  if (e.ameliorations.duMois.length) blocs.push(['Ce que nous améliorons en ce moment', ...e.ameliorations.duMois.map((a) => `- ${sansPoint(a.texte)}`)].join('\n'));
  const enCours = e.demandes.validee;
  if (enCours.length) blocs.push(['Ce que nous construisons pour vous', ...enCours.map((d) => `- ${sansPoint(d.texte)}`)].join('\n'));
  const chiffrees = e.demandes.chiffree;
  const nouvelles = chiffrees.filter((d) => !d.chiffre_le || moisDe(d.chiffre_le) >= e.moisCourant);
  if (chiffrees.length)
    blocs.push(
      [
        'Vos demandes en plus du plan',
        ...chiffrees.map((d) => `- ${sansPoint(d.texte)} : ${euros(nombre(d.montant))}`),
        nouvelles.length
          ? `${chiffrees.length > 1 ? 'Nous réalisons chacune d’elles' : 'Nous la réalisons'} dès que vous nous donnez votre accord par écrit ; une réponse à ce message suffit.`
          : '',
      ]
        .filter(Boolean)
        .join('\n'),
    );
  if (e.lotSuivant)
    blocs.push(
      [
        'La suite du plan',
        `- Lot ${e.lotSuivant.numero} · ${sansPoint(e.lotSuivant.nom)}`,
        'Nous en préparerons la mise en place avec vous au moment qui vous conviendra.',
      ].join('\n'),
    );
  blocs.push(`Nous vous proposerons un créneau de ${REGLAGES_SUIVI.dureePoint} minutes pour le point ${deMois(moisSuivant(e.moisCourant))}.`);
  return blocs;
}

/** Les lignes « problème par problème » d'un mois, telles qu'on les écrit au client. */
function lignesValeur(v) {
  return v.mesurees.map(
    (l) => `- ${nomAuClient(l)} : ${heuresLisibles(l.mesure)} passées en ${nomSeul(v.mois)}, contre ${heuresLisibles(l.base)} par mois relevées lors de l’audit${plein(l.source) ? ` (source : ${sansPoint(l.source)})` : ''}`,
  );
}

export function mailPointDuMois({ client, e, signataire = '', maintenant = new Date() }) {
  const prenom = prenomDe(client);
  const v = e.valeurMois;
  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push(e.entree?.point_le ? `Merci pour notre point ${deMois(e.moisCourant)}. Voici ce que nous avons noté ensemble.` : `Voici le point ${deMois(e.moisCourant)}.`);
  if (v?.mesurees.length) {
    const total = `Au total, Omega vous a rendu ${heuresLisibles(v.gain)} en ${nomSeul(v.mois)}${v.euros != null ? `, soit environ ${eurosLisibles(v.euros)}` : ''}.`;
    blocs.push(['Le temps qu’Omega vous rend', ...lignesValeur(v), total].join('\n'));
  }
  blocs.push(...blocsCommuns(e, maintenant));
  blocs.push(['Bien à vous,', signataire, 'Omega'].filter(Boolean).join('\n'));
  const objetMail = `Omega${client?.nom ? ` chez ${client.nom}` : ''} : le point ${deMois(e.moisCourant)}`;
  return { objet: apostrophes(insecables(objetMail)), texte: apostrophes(insecables(blocs.join('\n\n'))) };
}

export function mailBilanTrimestre({ client, e, signataire = '', maintenant = new Date() }) {
  const prenom = prenomDe(client);
  const t = e.trimestre;
  const periode = leTrimestre(t.debut, t.fin);
  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push(`${e.entree?.point_le ? `Merci pour notre point ${deMois(e.moisCourant)}. ` : ''}Voici le bilan du trimestre, ${periode}.`);
  const mesures = t.mois.filter((x) => x.valeur?.gain != null);
  if (mesures.length) {
    const lignes = mesures.map((x) => `- En ${nomSeul(x.mois)} : ${heuresLisibles(x.valeur.gain)} rendues${x.valeur.euros != null ? `, soit environ ${eurosLisibles(x.valeur.euros)}` : ''}`);
    const total = `Sur le trimestre, Omega vous a rendu ${heuresLisibles(t.heures)}${t.euros != null ? `, soit environ ${eurosLisibles(t.euros)}` : ''}.`;
    blocs.push(['Le temps qu’Omega vous a rendu', ...lignes, total].join('\n'));
    /* le retour sur investissement, décidé sur le rapport non arrondi : sous 1, aucune comparaison (les heures et les
       euros restent dits, le client connaît sa facture, Teo en parle au point si la question vient) ; de 1 à 1,1, le temps
       rendu couvre ce qu'il paie ; au-delà, combien de fois (relu par l'agent relecteur le 06/12/2026) */
    if (t.abonnement != null && t.rapport != null && t.rapport >= 1)
      blocs.push(
        `Sur la même période, ce que vous réglez pour Omega représente ${euros(t.abonnement)} : ${
          t.rapport >= 1.1 ? `le temps rendu vaut environ ${String(t.rendement).replace('.', ',')} fois ce montant` : 'le temps rendu couvre ce montant'
        }.`,
      );
    if (e.cumul.mois > mesures.length && e.cumul.heures != null)
      blocs.push(`Depuis notre premier point, en ${nomSeul(e.premier)}, Omega vous a rendu au total ${heuresLisibles(e.cumul.heures)}${e.cumul.euros != null ? `, soit environ ${eurosLisibles(e.cumul.euros)}` : ''}.`);
  }
  const faites = e.ameliorations.faites.filter((a) => moisDe(a.faite_le) >= t.debut && moisDe(a.faite_le) <= t.fin);
  if (faites.length) blocs.push(['Les améliorations faites ce trimestre', ...faites.map((a) => `- ${sansPoint(a.texte)}`)].join('\n'));
  blocs.push(...blocsCommuns(e, maintenant));
  blocs.push(['Bien à vous,', signataire, 'Omega'].filter(Boolean).join('\n'));
  const objetMail = `Omega${client?.nom ? ` chez ${client.nom}` : ''} : le bilan du trimestre, ${periode}`;
  return { objet: apostrophes(insecables(objetMail)), texte: apostrophes(insecables(blocs.join('\n\n'))) };
}

export { nouvelId, nombre, leJour };
