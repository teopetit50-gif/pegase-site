// Le choix des clients (lot 1 de la mise en application des 91 points, 06/12/2026 ; points 8, 11, 28, 29 et 34).
// Sans réseau ni écran : la fiche client (src/v2/daliro/ChoixClient.tsx, rangées de l'Aperçu) et la liste des clients
// (src/v2/daliro/ListeClients.tsx) l'affichent, le test le lit.
//
//   la voie            « pack standard » ou « travail sur place » (point 8, McGrew : le travail sur place seulement s'il
//                      le faut). La règle la propose : moins de 10 personnes, ou un seul problème déjà connu, donne le
//                      pack standard ; l'équipe peut la changer, et son choix passe avant la règle ;
//   au fond            trois clients au plus (point 11, YC : plafonner les premiers clients) ; les autres voient la
//                      démo commune, chargée de leur export. Le compte se lit sur la liste des clients ;
//   ce qu'il a déjà    son logiciel, ce qu'il a construit lui-même, ce qu'il paie sans s'en servir (point 28) : le premier
//                      concurrent, qu'on ne remplace pas d'office ;
//   son calendrier     la date prévue pour changer de logiciel et la fin des contrats en cours, avec leur préavis
//                      (point 29) ; une alerte s'ouvre six mois avant la date utile ;
//   recommandations    qui nous l'a recommandé, et à qui il nous a présentés (point 34).
//
// Tout vit dans la table du lot 1, equipe_profils_clients (base/031_choix_clients.sql), une ligne par client, lue dans
// etat.profilsClients. Une base sans la table rend une liste vide : la règle propose quand même, le reste est vide.
// Rien n'est inventé : ce qui n'est noté nulle part reste vide, et la pilule le montre en gris.
import { normaliser } from './libelles.js';
import { problemesDuCompteRendu } from './reponses.js';

/** La clé de la table du lot 1 dans l'état (src/donnees/depot.js, TABLES_LOTS). */
export const CLE_PROFILS = 'profilsClients';

export const VOIES = {
  pack: { cle: 'pack', libelle: 'Pack standard', court: 'Pack standard' },
  sur_place: { cle: 'sur_place', libelle: 'Travail sur place', court: 'Sur place' },
};
/** La règle du point 8 : en dessous de ce nombre de personnes, le pack standard. */
export const SEUIL_PERSONNES = 10;
/** Le plafond du point 11. */
export const AU_FOND_MAX = 3;
/** L'alerte du point 29 s'ouvre ce nombre de mois avant la date utile. */
export const MOIS_ALERTE = 6;

export const SORTES_DEJA = [
  { cle: 'logiciel', court: 'Son logiciel', titre: 'Le logiciel qu’il utilise' },
  { cle: 'maison', court: 'Fait maison', titre: 'Ce qu’il a construit lui-même' },
  { cle: 'dort', court: 'Payé, inutilisé', titre: 'Ce qu’il paie sans s’en servir' },
];
export const sorteDeja = (cle) => SORTES_DEJA.find((s) => s.cle === cle) || SORTES_DEJA[0];

const plein = (v) => typeof v === 'string' && v.trim() !== '';
const liste = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);
const deux = (n) => String(n).padStart(2, '0');
const cleJour = (d) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
const jourDe = (iso) => {
  const [a, m, j] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(a, m - 1, j);
};
const finDuMois = (a, m) => new Date(a, m, 0); // m de 1 à 12 : le dernier jour de ce mois

/** Un jour AAAA-MM-JJ décalé de n mois (le 31 tombe au dernier jour du mois d'arrivée). */
export function ajouterMois(iso, n) {
  const d = jourDe(iso);
  const cible = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const dernier = finDuMois(cible.getFullYear(), cible.getMonth() + 1).getDate();
  return cleJour(new Date(cible.getFullYear(), cible.getMonth(), Math.min(d.getDate(), dernier)));
}

// ——— la ligne du client ———

/** La ligne du lot 1 d'un client (la plus récente s'il y en avait deux), ou null. */
export function profilDe(etat, clientId) {
  const lignes = (etat?.[CLE_PROFILS] || []).filter((p) => p && p.client_id === clientId && !p.supprime_le);
  return lignes.sort((a, b) => new Date(b.maj_le || b.cree_le || 0) - new Date(a.maj_le || a.cree_le || 0))[0] || null;
}

// ——— la voie (point 8) ———

/**
 * Les problèmes déjà connus du client, et d'où vient le compte : la synthèse de l'audit, sinon les réponses rangées,
 * sinon le tableau des problèmes du compte rendu le plus récent. { n, source } ; n = null quand rien n'est noté.
 */
export function problemesConnus(dossier = {}) {
  const vivants = (l) => (l || []).filter((x) => x && !x.supprime_le);
  const recents = (l) => vivants(l).sort((a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0));
  const synthese = recents(dossier.syntheses).find((s) => liste(s.problemes).length);
  if (synthese) return { n: liste(synthese.problemes).length, source: 'la synthèse de l’audit' };
  const reponses = recents(dossier.reponses).find((r) => liste(r.problemes).length);
  if (reponses) return { n: liste(reponses.problemes).length, source: 'les réponses rangées' };
  for (const cr of recents(dossier.comptesRendus)) {
    const n = plein(cr.contenu) ? problemesDuCompteRendu(cr.contenu).length : 0;
    if (n) return { n, source: 'le compte rendu' };
  }
  return { n: null, source: null };
}

/**
 * Ce que la règle du point 8 propose : { cle: 'pack' | 'sur_place' | null, raison }.
 * Moins de 10 personnes, ou un seul problème déjà connu : le pack standard. Au moins 10 personnes et plusieurs problèmes :
 * le travail sur place. Ce qui manque pour trancher est dit dans la raison.
 */
export function voieProposee({ effectif = null, problemes = null } = {}) {
  const e = Number.isFinite(effectif) && effectif > 0 ? effectif : null;
  const p = Number.isFinite(problemes) && problemes >= 0 ? problemes : null;
  if (e != null && e < SEUIL_PERSONNES) return { cle: 'pack', raison: `${e} personne${e > 1 ? 's' : ''}, moins de ${SEUIL_PERSONNES} : le pack standard.` };
  if (p === 1) return { cle: 'pack', raison: 'Un seul problème déjà connu : le pack standard.' };
  if (e != null && p != null && p > 1) return { cle: 'sur_place', raison: `${e} personnes et ${p} problèmes connus : le travail sur place.` };
  if (e == null && p != null && p > 1) return { cle: null, raison: `${p} problèmes connus ; l’effectif manque pour trancher.` };
  if (e != null) return { cle: null, raison: `${e} personnes ; aucun problème encore noté : à trancher après la R1.` };
  return { cle: null, raison: 'Ni l’effectif ni les problèmes ne sont notés : la règle ne peut rien proposer.' };
}

/**
 * La voie du client : { cle, libelle, choisie, par, le, proposee, effectif, problemes, ecart, crm }.
 * Le choix de l'équipe passe avant la proposition ; `ecart` dit qu'il la contredit. `crm` : la valeur « voie » venue du
 * tableau des associés (equipe_clients.voie), montrée telle quelle, jamais traduite.
 */
export function voieDuClient({ client = {}, dossier = {}, profil = null } = {}) {
  const effectif = Number.isFinite(profil?.effectif) && profil.effectif > 0 ? profil.effectif : null;
  const problemes = problemesConnus(dossier);
  const proposee = voieProposee({ effectif, problemes: problemes.n });
  const choix = profil && VOIES[profil.voie] ? profil.voie : null;
  const cle = choix || proposee.cle;
  return {
    cle,
    libelle: cle ? VOIES[cle].libelle : 'Voie à trancher',
    choisie: Boolean(choix),
    par: choix ? profil.voie_par || null : null,
    le: choix ? profil.voie_le || null : null,
    proposee,
    effectif,
    problemes,
    ecart: Boolean(choix && proposee.cle && choix !== proposee.cle),
    crm: plein(client.voie) ? client.voie.trim() : null,
  };
}

// ——— au fond (point 11) ———

/** Les clients travaillés au fond : { n, max, ids, clients } (fiches perdues ou à la corbeille exclues). */
export function auFond(etat) {
  const vivants = new Map((etat?.clients || []).filter((c) => !c.supprime_le && c.statut !== 'perdu').map((c) => [c.id, c]));
  const ids = new Set();
  for (const p of etat?.[CLE_PROFILS] || []) if (p && !p.supprime_le && p.au_fond && vivants.has(p.client_id)) ids.add(p.client_id);
  return { n: ids.size, max: AU_FOND_MAX, ids, clients: [...ids].map((id) => vivants.get(id)) };
}

/** Peut-on mettre ce client au fond ? { ok, raison }. Le retirer est toujours possible. */
export function peutAllerAuFond(etat, clientId) {
  const f = auFond(etat);
  if (f.ids.has(clientId)) return { ok: true, raison: 'Déjà au fond.' };
  if (f.n >= AU_FOND_MAX) {
    const noms = f.clients.map((c) => c.nom).join(', ');
    return { ok: false, raison: `Trois clients sont déjà au fond (${noms}) : en retirer un d’abord. Les autres voient la démo commune, chargée de leur export.` };
  }
  return { ok: true, raison: `${f.n} sur ${AU_FOND_MAX} au fond : il reste ${AU_FOND_MAX - f.n} place${AU_FOND_MAX - f.n > 1 ? 's' : ''}.` };
}

/** Où va le temps du terrain pour ce client : au fond, ou la démo commune. */
export function tempsDuClient(etat, clientId) {
  return auFond(etat).ids.has(clientId) ? { cle: 'au-fond', libelle: 'Au fond' } : { cle: 'demo-commune', libelle: 'Démo commune' };
}

// ——— ce qu'il a déjà (point 28) ———

/** Ce qu'il a déjà, dans l'ordre des sortes puis de saisie : [{ id, nom, sorte, note, par, le }]. */
export function dejaEnPlace(profil) {
  const ordre = (s) => Math.max(0, SORTES_DEJA.findIndex((x) => x.cle === s));
  return liste(profil?.deja)
    .filter((d) => plein(d.nom))
    .map((d) => ({ id: d.id, nom: d.nom.trim(), sorte: sorteDeja(d.sorte).cle, note: plein(d.note) ? d.note.trim() : null, par: d.par || null, le: d.le || null }))
    .sort((a, b) => ordre(a.sorte) - ordre(b.sorte));
}

// ——— le calendrier (point 29) ———

const MOIS = ['janv', 'fev', 'mars', 'avr', 'mai', 'juin', 'juil', 'aout', 'sept', 'oct', 'nov', 'dec'];
const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const valide = (a, m, j) => m >= 1 && m <= 12 && j >= 1 && j <= finDuMois(a, m).getDate();

/**
 * Une date dite comme on la dit au rendez-vous, ramenée à une période { du, au, texte } (jours AAAA-MM-JJ), ou null.
 * « 31/12/2027 », « 2027-12-31 », « 12/2027 », « juin 2027 », « 2028 », « 2027-2028 », « 2027 ou 2028 »,
 * « dans 18 mois », « dans 18 à 24 mois », « 2 à 4 ans » : les délais partent de `maintenant`.
 */
export function lireEcheance(texte, maintenant = new Date()) {
  const brut = String(texte || '').trim();
  const lu = normaliser(brut).replace(/\s+/g, ' ').replace(/[–—]/g, '-');
  // « fin 2027 », « fin juin 2027 » : le dernier jour de la période dite.
  if (/^fin /.test(lu)) {
    const p = lireEcheance(lu.slice(4), maintenant);
    return p && p.du !== p.au ? { du: p.au, au: p.au, texte: brut } : p && { ...p, texte: brut };
  }
  const t = lu.replace(/^(en|vers|d'ici|d’ici)\s+/, '');
  if (!t) return null;
  const auj = cleJour(maintenant);
  let r;
  if ((r = t.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/))) {
    const [j, m, a] = [Number(r[1]), Number(r[2]), Number(r[3])];
    return valide(a, m, j) ? { du: `${a}-${deux(m)}-${deux(j)}`, au: `${a}-${deux(m)}-${deux(j)}`, texte: brut } : null;
  }
  if ((r = t.match(/^(\d{4})-(\d{2})-(\d{2})$/))) {
    const [a, m, j] = [Number(r[1]), Number(r[2]), Number(r[3])];
    return valide(a, m, j) ? { du: r[0], au: r[0], texte: brut } : null;
  }
  const mois = (a, m) => ({ du: `${a}-${deux(m)}-01`, au: cleJour(finDuMois(a, m)), texte: brut });
  if ((r = t.match(/^(\d{1,2})[/.](\d{4})$/))) return Number(r[1]) >= 1 && Number(r[1]) <= 12 ? mois(Number(r[2]), Number(r[1])) : null;
  if ((r = t.match(/^([a-z]+)\.? (\d{4})$/))) {
    const i = MOIS.findIndex((m) => r[1].startsWith(m) || (m.length > 3 && m.startsWith(r[1]) && r[1].length >= 3));
    return i >= 0 ? mois(Number(r[2]), i + 1) : null;
  }
  if ((r = t.match(/^(\d{4}) ?(?:-|a|ou|\/|et) ?(\d{4})$/))) {
    const [a, b] = [Number(r[1]), Number(r[2])].sort((x, y) => x - y);
    return { du: `${a}-01-01`, au: `${b}-12-31`, texte: brut };
  }
  if ((r = t.match(/^(\d{4})$/))) return { du: `${r[1]}-01-01`, au: `${r[1]}-12-31`, texte: brut };
  const unite = (u) => (u.startsWith('an') ? 12 : 1);
  if ((r = t.match(/^(?:dans )?(\d{1,3}) ?(?:-|a|ou) ?(\d{1,3}) ?(mois|ans?)$/))) {
    const [x, y] = [Number(r[1]), Number(r[2])].sort((p, q) => p - q);
    return { du: ajouterMois(auj, x * unite(r[3])), au: ajouterMois(auj, y * unite(r[3])), texte: brut };
  }
  if ((r = t.match(/^(?:dans )?(\d{1,3}) ?(mois|ans?)$/))) {
    const d = ajouterMois(auj, Number(r[1]) * unite(r[2]));
    return { du: d, au: d, texte: brut };
  }
  return null;
}

/** Une période dite en clair : « 31 déc. 2027 », « juin 2027 », « 2027 », « 2027-2028 », « juin 2028 – déc. 2028 ». */
export function periode(du, au = du) {
  if (!du) return '';
  const [a1, m1, j1] = du.split('-').map(Number);
  const [a2, m2, j2] = (au || du).split('-').map(Number);
  const debutAn = m1 === 1 && j1 === 1;
  const finAn = m2 === 12 && j2 === 31;
  if (debutAn && finAn) return a1 === a2 ? String(a1) : `${a1}-${a2}`;
  const debutMois = j1 === 1;
  const finMois = j2 === finDuMois(a2, m2).getDate();
  if (du === au) return `${j1} ${MOIS_COURTS[m1 - 1]} ${a1}`;
  if (debutMois && finMois && a1 === a2 && m1 === m2) return `${MOIS_COURTS[m1 - 1]} ${a1}`;
  return `${MOIS_COURTS[m1 - 1]} ${a1} – ${MOIS_COURTS[m2 - 1]} ${a2}`;
}

/** « dans 18 mois », « dans 3 semaines », « dans 5 jours », « aujourd'hui », « il y a 2 mois ». */
export function dansCombien(iso, maintenant = new Date()) {
  const jours = Math.round((jourDe(iso) - jourDe(cleJour(maintenant))) / 86400000);
  const n = Math.abs(jours);
  const dit = n < 14 ? `${n} jour${n > 1 ? 's' : ''}` : n < 60 ? `${Math.round(n / 7)} semaines` : n < 730 ? `${Math.round(n / 30.44)} mois` : `${Math.round(n / 365.25)} ans`;
  if (!jours) return 'aujourd’hui';
  return jours > 0 ? `dans ${dit}` : `il y a ${dit}`;
}

/**
 * Les échéances du client, de la plus proche à la plus lointaine :
 * [{ id, sorte: 'logiciel' | 'contrat', quoi, texte, du, au, preavis_mois, date_utile, alerte_le, etat, libelle, detail }].
 *   logiciel   le changement de logiciel prévu (du, au : la période dite) ; la date utile est le début de la période ;
 *   contrat    la fin d'un contrat en cours (du = au = la fin) et son préavis ; la date utile est le dernier jour pour
 *              le dénoncer (la fin moins le préavis).
 * L'alerte s'ouvre MOIS_ALERTE mois avant la date utile. etat : 'a-venir', 'alerte' (dans les six mois),
 * 'maintenant' (la date utile est passée, la période court encore), 'passee'.
 */
export function echeancesDuClient(profil, maintenant = new Date()) {
  const auj = cleJour(maintenant);
  return liste(profil?.calendrier)
    .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.du || ''))
    .map((e) => {
      const sorte = e.sorte === 'contrat' ? 'contrat' : 'logiciel';
      const au = /^\d{4}-\d{2}-\d{2}$/.test(e.au || '') && e.au >= e.du ? e.au : e.du;
      const preavis = sorte === 'contrat' && Number.isFinite(e.preavis_mois) && e.preavis_mois > 0 ? e.preavis_mois : null;
      const date_utile = preavis ? ajouterMois(e.du, -preavis) : e.du;
      const alerte_le = ajouterMois(date_utile, -MOIS_ALERTE);
      const etat = auj > au ? 'passee' : auj >= date_utile ? 'maintenant' : auj >= alerte_le ? 'alerte' : 'a-venir';
      const quoi = plein(e.quoi) ? e.quoi.trim() : sorte === 'contrat' ? 'Contrat' : 'Logiciel';
      const libelle = sorte === 'contrat' ? `${quoi} : fin le ${periode(e.du, au)}` : `${quoi} : ${periode(e.du, au)}`;
      const quand = sorte === 'contrat' ? (preavis ? `préavis de ${preavis} mois, à donner avant le ${periode(date_utile)}` : 'préavis inconnu') : `à partir de ${periode(date_utile)}`;
      const detail =
        etat === 'passee'
          ? `${libelle} : passé.`
          : etat === 'maintenant'
            ? sorte === 'contrat'
              ? `${libelle} : le préavis est dépassé, le contrat court jusqu’au ${periode(au)}.`
              : `${libelle} : le changement est ouvert, c’est maintenant qu’Omega se place.`
            : `${libelle} (${quand}) ; alerte le ${periode(alerte_le)}${etat === 'alerte' ? ', déjà ouverte' : ''}.`;
      return { id: e.id, sorte, quoi, texte: plein(e.texte) ? e.texte.trim() : null, du: e.du, au, preavis_mois: preavis, date_utile, alerte_le, etat, libelle, detail, par: e.par || null, le: e.le || null };
    })
    .sort((a, b) => (a.date_utile < b.date_utile ? -1 : a.date_utile > b.date_utile ? 1 : 0));
}

/** L'échéance à montrer d'abord : la première en alerte ou ouverte, sinon la prochaine à venir ; null s'il n'y en a pas. */
export function prochaineEcheance(profil, maintenant = new Date()) {
  const e = echeancesDuClient(profil, maintenant);
  return e.find((x) => x.etat === 'alerte' || x.etat === 'maintenant') || e.find((x) => x.etat === 'a-venir') || null;
}

/**
 * Toutes les alertes ouvertes du portefeuille, pour qui veut les lister (la liste des clients, la vue d'ensemble) :
 * [{ client_id, client, echeance }], la plus urgente d'abord.
 */
export function alertesCalendrier(etat, maintenant = new Date()) {
  const clients = new Map((etat?.clients || []).filter((c) => !c.supprime_le).map((c) => [c.id, c]));
  const vus = new Set();
  const sortie = [];
  for (const p of etat?.[CLE_PROFILS] || []) {
    if (!p || p.supprime_le || vus.has(p.client_id) || !clients.has(p.client_id)) continue;
    vus.add(p.client_id);
    for (const e of echeancesDuClient(profilDe(etat, p.client_id), maintenant)) {
      if (e.etat === 'alerte' || e.etat === 'maintenant') sortie.push({ client_id: p.client_id, client: clients.get(p.client_id), echeance: e });
    }
  }
  return sortie.sort((a, b) => (a.echeance.date_utile < b.echeance.date_utile ? -1 : 1));
}

// ——— recommandations (point 34) ———

/** Le client de la base qui porte exactement ce nom (sans accents ni majuscules), ou null. */
export function trouverClient(etat, nom) {
  const n = normaliser(String(nom || '').trim());
  if (!n) return null;
  return (etat?.clients || []).find((c) => !c.supprime_le && normaliser(c.nom) === n) || null;
}

/**
 * Qui nous l'a recommandé, et à qui il nous a présentés : { par, presentes }.
 *   par        { nom, client_id, client, par, le, source } : noté sur sa fiche, sinon déduit d'une autre fiche qui dit
 *              nous l'avoir présenté ;
 *   presentes  [{ id, nom, client_id, client, par, le, source }] : notés sur sa fiche, plus les fiches qui disent avoir
 *              été recommandées par lui (source « sa fiche »), sans doublon.
 */
export function recommandations(etat, clientId) {
  const clients = new Map((etat?.clients || []).filter((c) => !c.supprime_le).map((c) => [c.id, c]));
  const profil = profilDe(etat, clientId);
  const lier = (x, source) => {
    const client = (x.client_id && clients.get(x.client_id)) || trouverClient(etat, x.nom);
    return { id: x.id || null, nom: client ? client.nom : String(x.nom || '').trim(), client_id: client ? client.id : null, client: client || null, par: x.par || null, le: x.le || null, source };
  };
  let par = profil?.recommande_par && plein(profil.recommande_par.nom) ? lier(profil.recommande_par, 'cette fiche') : null;
  const presentes = liste(profil?.presentes).filter((x) => plein(x.nom)).map((x) => lier(x, 'cette fiche'));
  const deja = new Set(presentes.map((x) => x.client_id || normaliser(x.nom)));
  const autres = new Set();
  for (const p of etat?.[CLE_PROFILS] || []) {
    if (!p || p.supprime_le || p.client_id === clientId || autres.has(p.client_id) || !clients.has(p.client_id)) continue;
    autres.add(p.client_id);
    const sien = profilDe(etat, p.client_id);
    const reco = sien?.recommande_par && plein(sien.recommande_par.nom) ? lier(sien.recommande_par, 'x') : null;
    if (reco && reco.client_id === clientId && !deja.has(p.client_id)) {
      const c = clients.get(p.client_id);
      presentes.push({ id: null, nom: c.nom, client_id: c.id, client: c, par: sien.recommande_par.par || null, le: sien.recommande_par.le || null, source: `la fiche de ${c.nom}` });
      deja.add(p.client_id);
    }
    if (!par && liste(sien?.presentes).some((x) => lier(x, 'x').client_id === clientId)) {
      const c = clients.get(p.client_id);
      par = { id: null, nom: c.nom, client_id: c.id, client: c, par: null, le: null, source: `la fiche de ${c.nom}` };
    }
  }
  return { par, presentes };
}

// ——— la liste des clients ———

/**
 * Ce que la liste des clients montre d'un client, en une passe : { voie, voieCle, fond, echeance, alerte, reco }.
 * `dossier` est celui que la liste bâtit déjà (sans les synthèses : elles sont lues ici dans etat.syntheses).
 */
export function ligneDeLaListe(etat, client, dossier = {}, maintenant = new Date()) {
  const profil = profilDe(etat, client.id);
  const syntheses = dossier.syntheses || (etat?.syntheses || []).filter((s) => s.client_id === client.id);
  const v = voieDuClient({ client, dossier: { ...dossier, syntheses }, profil });
  const e = prochaineEcheance(profil, maintenant);
  const r = profil?.recommande_par && plein(profil.recommande_par.nom) ? profil.recommande_par.nom.trim() : null;
  return {
    voie: v.libelle,
    voieCle: v.cle,
    fond: auFond(etat).ids.has(client.id),
    echeance: e ? e.libelle : null,
    echeanceTri: e ? e.date_utile : '9999',
    alerte: Boolean(e && (e.etat === 'alerte' || e.etat === 'maintenant')),
    reco: r,
  };
}

// ——— l'écriture : ce qui change dans la ligne (le composant l'écrit par depot.creerDansLot / modifierDansLot) ———

/** Une entrée de liste jsonb neuve : un identifiant stable, qui l'a notée et quand. */
export function entree(champs, par = null, maintenant = new Date()) {
  const id = globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `e${maintenant.getTime().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  return { id, ...champs, par, le: maintenant.toISOString() };
}
export const ajouterA = (l, x) => [...liste(l), x];
export const retirerDe = (l, id) => liste(l).filter((x) => x.id !== id);
export const remplacerDans = (l, id, champs) => liste(l).map((x) => (x.id === id ? { ...x, ...champs } : x));
