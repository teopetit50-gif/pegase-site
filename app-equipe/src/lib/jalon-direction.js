// Lot 4 (06/12/2026) : ce qui suit la bascule, d'après les vidéos de Palantir, de YC et de ServiceTitan.
//   point 43   un premier résultat vu par le client dans les sept jours (une relance partie, une facture fournisseur
//              traitée) ; s'il manque au huitième jour, l'app le dit ;
//   point 64   le jalon de direction, six à huit semaines après la bascule : une heure avec le dirigeant du client,
//              Timothée et Teo ; le gain promis face au gain mesuré, puis la demande du module suivant ;
//   point 65   les trois premiers clients sont tenus par un associé : la fiche signale un responsable qui n'en est pas un.
// Sans réseau ni écran. Les écrans : src/v2/daliro/JalonDirection.tsx (la vue du jalon dans le suivi mensuel, le premier
// résultat au démarrage, le signal de la fiche client).
//
// Où c'est rangé : la table du lot 4, base/034_jalons_clients.sql (equipe_jalons_clients, clé d'état « jalonsClients »),
// une ligne par client : « premier_resultat » { le, quoi, vu_par, note_par } et « jalon » { tenu_le, presents, demande,
// decision, note, note_par }. Sans la table (migration pas appliquée), rien ne s'écrit et l'écran le dit.
// L'étape du parcours ne dépend pas de la table : le jalon est tenu quand un rendez-vous titré « Jalon » est passé
// (comme un rendez-vous titré « R1 » prouve le R1, src/lib/parcours.js), ou quand la table dit qu'il l'est.
// Jamais de compte à rebours ni de couleur : ce qui attend se dit, avec sa date.

import { ajouterJours, cleJour, ecartJours, jourCourt, versDate } from './dates.js';
import { demarrageDuClient, lireDemarrage } from './demarrage.js';
import { ASSOCIES } from './equipe.js';
import { heuresHorsPerimetre, horsPerimetre } from './fiches-poste.js';
import { promisMesure, propositionRetenue } from './promis-mesure.js';

export const REGLAGES_JALON = { premierResultatJours: 7, alerteJour: 8, semainesMin: 6, semainesMax: 8, premiersClients: 3, dureeMinutes: 60 };
export const PRESENTS_JALON = ['Le dirigeant du client', 'Timothée', 'Teo'];
export const DECISIONS_JALON = [
  { cle: 'module-suivant', libelle: 'Il prend le module suivant' },
  { cle: 'se-revoir', libelle: 'On se revoit avant de décider' },
  { cle: 'pas-maintenant', libelle: 'Pas maintenant' },
];
/** La clé de la table du lot 4 dans l'état (TABLES_LOTS de src/donnees/depot.js). */
export const CLE_JALONS = 'jalonsClients';

const tableau = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const plein = (v) => typeof v === 'string' && v.trim() !== '';
const jour10 = (v) => (plein(v) ? String(v).slice(0, 10) : null);
const le = (v) => jourCourt(v).toLowerCase();
const plat = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** La ligne du client dans la table du lot 4, ou null. */
export const ligneDuClient = (lignes, clientId) =>
  tableau(lignes)
    .filter((l) => l.client_id === clientId && !l.supprime_le)
    .sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;

/** La ligne, ses deux colonnes toujours présentes. */
export function lireLigne(l) {
  const p = objet(l?.premier_resultat);
  const j = objet(l?.jalon);
  return {
    id: l?.id || null,
    premier_resultat: { le: jour10(p.le), quoi: plein(p.quoi) ? p.quoi.trim() : '', vu_par: plein(p.vu_par) ? p.vu_par.trim() : '', note_par: p.note_par || null },
    jalon: {
      tenu_le: jour10(j.tenu_le),
      presents: tableau(j.presents).filter(plein),
      demande: plein(j.demande) ? j.demande.trim() : '',
      decision: DECISIONS_JALON.some((d) => d.cle === j.decision) ? j.decision : null,
      note: plein(j.note) ? j.note : '',
      note_par: j.note_par || null,
    },
  };
}

/** Un rendez-vous de jalon : titré « Jalon » (« Jalon de direction », « Point jalon »…), pas annulé. */
export const estRdvJalon = (r) => Boolean(r) && !r.annule_le && r.type !== 'recontact' && /\bjalon\b/i.test(r.titre || '');

/** Les rendez-vous du jalon : le dernier passé, le prochain à venir. */
export function rdvJalon(rdv, maintenant = new Date()) {
  const liste = tableau(rdv).filter(estRdvJalon).sort((a, b) => new Date(a.debut) - new Date(b.debut));
  const passe = (r) => new Date(r.fin || r.debut) < maintenant;
  return { passe: liste.filter(passe).pop() || null, prevu: liste.find((r) => !passe(r)) || null };
}

/** La date de bascule (le jour J du démarrage), ou null. */
export function basculeDe(client, dossier = {}) {
  return lireDemarrage(demarrageDuClient(dossier.demarrages, client?.id))?.le || null;
}

/* ——— point 43 : le premier résultat dans la semaine ——— */
/**
 * { bascule, jour, attendu_le, le, quoi, vu_par, alerte, texte } : `jour` compte depuis la bascule (J0) ; l'alerte se
 * lève au huitième jour sans premier résultat noté. Sans date de bascule, rien n'est attendu.
 */
export function etatPremierResultat(client, dossier = {}, ligne = null, maintenant = new Date()) {
  const R = REGLAGES_JALON;
  const pr = lireLigne(ligne).premier_resultat;
  const bascule = basculeDe(client, dossier);
  const base = { bascule, jour: null, attendu_le: null, le: pr.le, quoi: pr.quoi, vu_par: pr.vu_par, note_par: pr.note_par, alerte: false };
  if (!bascule) return { ...base, texte: pr.le ? `Vu par le client le ${le(pr.le)}` : 'Attendu dans les sept jours après la bascule, dont la date n’est pas fixée' };
  const jour = -ecartJours(bascule, maintenant);
  const attendu = cleJour(ajouterJours(versDate(bascule), R.premierResultatJours));
  const alerte = !pr.le && jour >= R.alerteJour;
  const jourDe = (d) => {
    const n = -ecartJours(bascule, versDate(d));
    return n === 0 ? 'J0' : n > 0 ? `J+${n}` : `J${n}`;
  };
  const texte = pr.le
    ? `Vu par le client le ${le(pr.le)} (${jourDe(pr.le)})${pr.quoi ? ` : ${pr.quoi}` : ''}`
    : alerte
      ? `Pas encore de premier résultat à J+${jour} : il était attendu au plus tard le ${le(attendu)}`
      : `Attendu au plus tard le ${le(attendu)} (J+${R.premierResultatJours})`;
  return { ...base, jour, attendu_le: attendu, alerte, texte };
}

/* ——— point 64 : le jalon de direction ——— */
/** La fenêtre du jalon : de six à huit semaines après la bascule. */
export function fenetreJalon(bascule) {
  if (!bascule) return null;
  const d = versDate(bascule);
  return { du: cleJour(ajouterJours(d, REGLAGES_JALON.semainesMin * 7)), au: cleJour(ajouterJours(d, REGLAGES_JALON.semainesMax * 7)) };
}

/** Le jalon est-il tenu ? Un rendez-vous « Jalon » passé, ou la date notée dans la table du lot 4. */
export function jalonTenu(dossier = {}, ligne = null, maintenant = new Date()) {
  const j = lireLigne(ligne).jalon;
  if (j.tenu_le) return { le: j.tenu_le, par: 'note' };
  const r = rdvJalon(dossier.rdv, maintenant).passe;
  return r ? { le: jour10(r.debut), par: 'rdv', rdv: r } : null;
}

/**
 * Où en est le jalon : { bascule, fenetre, rdvPasse, rdvPrevu, tenu, presents, demande, decision, note, pm, modules,
 * heuresModules, prochaine, depuis }. `pm` : le promis face au mesuré (src/lib/promis-mesure.js) ; `modules` : ce qui est
 * hors du périmètre signé, relevé à l'audit (lot 2, src/lib/fiches-poste.js), les prochains modules à proposer.
 */
export function etatJalon(client, dossier = {}, ligne = null, maintenant = new Date()) {
  const j = lireLigne(ligne).jalon;
  const bascule = basculeDe(client, dossier);
  const fenetre = fenetreJalon(bascule);
  const { passe: rdvPasse, prevu: rdvPrevu } = rdvJalon(dossier.rdv, maintenant);
  const tenu = jalonTenu(dossier, ligne, maintenant);
  const pm = promisMesure(client, dossier, maintenant);
  const modules = horsPerimetre(client, dossier);
  const decision = DECISIONS_JALON.find((d) => d.cle === j.decision) || null;
  const aujourdhui = cleJour(maintenant);
  let prochaine;
  if (tenu) prochaine = decision ? `Jalon tenu le ${le(tenu.le)} : ${decision.libelle.toLowerCase()}` : `Jalon tenu le ${le(tenu.le)} : noter sa décision`;
  else if (rdvPrevu) prochaine = `Jalon le ${le(rdvPrevu.debut)}, une heure avec le dirigeant, Timothée et Teo`;
  else if (!fenetre) prochaine = 'Le jalon se cale une fois la date de bascule fixée';
  else if (aujourdhui > fenetre.au) prochaine = `Caler le jalon : la fenêtre de six à huit semaines s’est fermée le ${le(fenetre.au)}`;
  else prochaine = `Caler le jalon entre le ${le(fenetre.du)} et le ${le(fenetre.au)}`;
  return {
    bascule,
    fenetre,
    rdvPasse,
    rdvPrevu,
    tenu,
    presents: j.presents.length ? j.presents : PRESENTS_JALON,
    presentsNotes: j.presents.length > 0,
    demande: j.demande,
    decision,
    note: j.note,
    pm,
    modules,
    heuresModules: heuresHorsPerimetre(modules),
    prochaine,
    depuis: tenu?.le || rdvPrevu?.debut || bascule,
  };
}

/* ——— point 65 : les trois premiers clients, tenus par un associé ——— */
const signe = (c) => c && !c.supprime_le && (c.statut === 'client' || c.etape === 'signe');
/**
 * Le rang de signature de chaque client signé : Map client_id → 1, 2, 3… (contrat « Lot 4 → lot 5 »).
 * Aucune date de signature n'est rangée dans l'app : on prend la date d'envoi de sa dernière proposition (la signature
 * la suit), sinon la création de la fiche. Deux clients au même jour : par nom.
 */
export function rangsSignature(etat) {
  const props = new Map();
  for (const p of tableau(etat?.propositions)) {
    if (!props.has(p.client_id)) props.set(p.client_id, []);
    props.get(p.client_id).push(p);
  }
  const signes = tableau(etat?.clients)
    .filter(signe)
    .map((c) => {
      const p = propositionRetenue(props.get(c.id) || []);
      return { id: c.id, nom: c.nom || '', quand: String(p?.envoyee_le || c.cree_le || '9999') };
    })
    .sort((a, b) => a.quand.localeCompare(b.quand) || a.nom.localeCompare(b.nom, 'fr'));
  return new Map(signes.map((x, i) => [x.id, i + 1]));
}

/** Le responsable est-il un associé (Teo, Timothée, Yacer : src/lib/equipe.js) ? Comparé sur le prénom, sans accent. */
export const estAssocie = (nom) => plein(nom) && ASSOCIES.some((a) => plat(nom).split(/\s+/)[0] === plat(a));

/**
 * Le signal de la fiche : null quand il n'y a rien à dire (pas parmi les trois premiers clients signés, ou tenu par un
 * associé), sinon { rang, responsable, texte, court }.
 */
export function signalResponsable(client, etat, rangs = rangsSignature(etat)) {
  const rang = rangs.get(client?.id);
  if (!rang || rang > REGLAGES_JALON.premiersClients) return null;
  const resp = plein(client?.suivi_par) ? client.suivi_par.trim() : null;
  if (resp && estAssocie(resp)) return null;
  const nieme = rang === 1 ? '1er' : `${rang}e`;
  return {
    rang,
    responsable: resp,
    court: resp ? `${resp}, pas un associé` : 'Aucun associé responsable',
    texte: `${nieme} client signé : les trois premiers sont tenus par un associé (${ASSOCIES.join(', ')}), sur place, avec un freelance en binôme. ${resp ? `${resp} n’en est pas un.` : 'Aucun responsable n’est choisi.'} Le choisir dans la fiche (Suivi par).`,
  };
}
