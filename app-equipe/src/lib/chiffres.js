// Lot 5 (« Les chiffres et l'équipe », 06/12/2026) : les huit chiffres de la méthode terrain, réunis sur une page
// (#/chiffres, src/v2/tamila/ChiffresEquipe.tsx), plus les trois coûts du mois et le délai de chaque étape.
//
//   1. jours passés par client (point 86)        jours-client.js, table equipe_jours (base/035)
//   2. chiffre d'affaires par client (points 10, 87)   table equipe_montants, sortes ca_*
//   3. gain promis face au gain mesuré (63)      promisMesure (lot 4, promis-mesure.js)
//   4. brique par mission (55)                   briqueParMission (lot 3, socle.js)
//   5. part du travail faite par le socle (91)   partDuSocle (lot 3, socle.js)
//   6. envie en R2 (25)                          les signes cochés dans la salle de la R2 (r2.js)
//   7. processus d'achat connu (17)              décideur et budget des prospects, la rangée « Qui décide » (dirigeant.js)
//   8. délai de chaque étape (77)                les dates que le parcours prouve déjà (traceEtape, parcours.js)
//   et les trois coûts du mois (88) : les modèles (Teo), l'hébergement (Yacer), les humains (Timothée et Yacer),
//   table equipe_montants, sortes cout_*.
//
// Rien n'est inventé : un chiffre sans donnée rend { mesure: false } et la page dit « pas encore mesuré ». Aucun montant
// n'est posé par l'app : le chiffre d'affaires et les coûts se saisissent à la main, au point de fin de mois.
import { ETAPES_PARCOURS, dossiers, etapeDuClient, etapeParCle, traceEtape } from './parcours.js';
import { cleJour, ecartJours, versDate } from './dates.js';
import { compareAuPrecedent, joursParClient, REPERES_JOURS } from './jours-client.js';
import { briqueParMission, partDuSocle } from './socle.js';
import { promisMesure } from './promis-mesure.js';
import { ENVIE, etatSalleR2 } from './r2.js';
import { quiDecide } from './dirigeant.js';
import { estFicheR2 } from './audit.js';

export const CLE_MONTANTS = 'montants';
/** Le chiffre d'affaires d'un client, en trois parts (point 10). */
export const SORTES_CA = [
  ['ca_abonnement', 'Abonnement'],
  ['ca_ia', 'IA à la pièce'],
  ['ca_modules', 'Modules ajoutés'],
];
/** Les trois coûts de ce qu'on vend (point 88), chacun avec son responsable. */
export const COUTS = [
  { cle: 'cout_modeles', libelle: 'Les modèles', responsable: 'Teo', aide: 'Ce que coûtent les appels aux modèles sur le mois. Les moteurs gardent le meilleur Claude : ce coût ne baisse pas par un modèle plus petit.' },
  { cle: 'cout_hebergement', libelle: "L'hébergement", responsable: 'Yacer', aide: 'Serveurs, base de données et services hébergés, sur le mois.' },
  { cle: 'cout_humains', libelle: 'Les humains dans la boucle', responsable: 'Timothée et Yacer', aide: 'Timothée pour les auditeurs, Yacer pour les consultants, plus la part de Sinergis, sur le mois.' },
];
export const DIT_SORTE = Object.fromEntries([...SORTES_CA, ...COUTS.map((c) => [c.cle, c.libelle])]);
const SORTES = new Set(Object.keys(DIT_SORTE));
const estCa = (sorte) => sorte.startsWith('ca_');

const tableau = (x) => (Array.isArray(x) ? x : []);
const arrondi = (n, p = 1) => Math.round(n * 10 ** p) / 10 ** p;
const JOUR_ISO = /^\d{4}-\d{2}-\d{2}$/;
const MOIS_ISO = /^\d{4}-\d{2}$/;
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_LONGS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** « 2026-12 » → « déc. 2026 » ; long : « décembre 2026 ». */
export const libelleMois = (mois, long = false) => (MOIS_ISO.test(mois || '') ? `${(long ? MOIS_LONGS : MOIS)[Number(mois.slice(5, 7)) - 1]} ${mois.slice(0, 4)}` : '');
export const moisCourant = (maintenant = new Date()) => cleJour(maintenant).slice(0, 7);
/** Les n derniers mois, du plus ancien au mois courant : ['2026-07', …, '2026-12']. */
export function derniersMois(n, maintenant = new Date()) {
  const d = versDate(maintenant);
  return Array.from({ length: n }, (_, i) => {
    const x = new Date(d.getFullYear(), d.getMonth() - (n - 1 - i), 1);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`;
  });
}
const jourDe = (v) => {
  if (!v) return null;
  const s = String(v);
  if (JOUR_ISO.test(s.slice(0, 10)) && s.length === 10) return s;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : cleJour(d);
};
/** « 1 250 € ». */
export const euros = (n) => (n == null ? '—' : `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n)} €`);
const pluriel = (n, un, plusieurs = `${un}s`) => `${n} ${n > 1 ? plusieurs : un}`;
const signe = (c) => c && (c.statut === 'client' || c.etape === 'signe');
const vivant = (c) => c && !c.supprime_le && c.statut !== 'perdu';

/* ——— les montants : chiffre d'affaires et coûts (equipe_montants) ——— */

/** Une ligne de montant lisible : { id, mois: 'AAAA-MM', sorte, client_id, montant, responsable, note }, ou null. */
export function lireMontant(l) {
  if (!l || l.supprime_le || !SORTES.has(l.sorte)) return null;
  const mois = String(l.mois || '').slice(0, 7);
  const montant = Number(l.montant);
  if (!MOIS_ISO.test(mois) || !Number.isFinite(montant) || montant < 0) return null;
  if (estCa(l.sorte) !== Boolean(l.client_id)) return null;
  return { id: l.id, mois, sorte: l.sorte, client_id: l.client_id || null, montant, responsable: l.responsable || null, note: l.note || null };
}
const montants = (etat) => tableau(etat?.[CLE_MONTANTS]).map(lireMontant).filter(Boolean);

/** La ligne déjà saisie pour cette sorte, ce client et ce mois (une seule : la nouvelle saisie la remplace). */
export const montantExistant = (etat, sorte, clientId, mois) => montants(etat).find((m) => m.sorte === sorte && (m.client_id || null) === (clientId || null) && m.mois === mois) || null;

/**
 * Le chiffre d'affaires de chaque client, mois par mois (points 10 et 87) :
 * [{ client_id, mois: { 'AAAA-MM': { ca_abonnement, ca_ia, ca_modules, total } }, total, premier, dernier }]
 * `premier` et `dernier` : { mois, total } du premier et du dernier mois saisis. Triés par chiffre d'affaires total.
 */
export function caParClient(etat) {
  const m = new Map();
  for (const x of montants(etat).filter((x) => estCa(x.sorte))) {
    if (!m.has(x.client_id)) m.set(x.client_id, {});
    const parMois = m.get(x.client_id);
    parMois[x.mois] ||= { ca_abonnement: 0, ca_ia: 0, ca_modules: 0, total: 0 };
    parMois[x.mois][x.sorte] += x.montant;
    parMois[x.mois].total += x.montant;
  }
  return [...m.entries()]
    .map(([client_id, parMois]) => {
      const cles = Object.keys(parMois).sort();
      return {
        client_id,
        mois: parMois,
        total: cles.reduce((s, k) => s + parMois[k].total, 0),
        premier: { mois: cles[0], total: parMois[cles[0]].total },
        dernier: { mois: cles[cles.length - 1], total: parMois[cles[cles.length - 1]].total },
      };
    })
    .sort((a, b) => b.total - a.total);
}
/** Le chiffre d'affaires de tous les clients (ou d'un seul) sur ces mois : [nombre|null] (null = rien de saisi ce mois). */
export function caParMois(etat, mois, clientId = null) {
  const lignes = montants(etat).filter((x) => estCa(x.sorte) && (!clientId || x.client_id === clientId));
  return mois.map((k) => {
    const du = lignes.filter((x) => x.mois === k);
    return du.length ? du.reduce((s, x) => s + x.montant, 0) : null;
  });
}

/**
 * Les trois coûts sur ces mois (point 88) : [{ cle, libelle, responsable, aide, valeurs: [nombre|null], dernier, precedent,
 * tendance }]. `dernier` : { mois, montant } du dernier mois saisi ; `tendance` : 'hausse', 'baisse' ou 'stable' face au
 * mois saisi d'avant, null s'il n'y en a pas.
 */
export function coutsDuMois(etat, mois) {
  const lignes = montants(etat).filter((x) => !estCa(x.sorte));
  return COUTS.map((c) => {
    const siens = lignes.filter((x) => x.sorte === c.cle).sort((a, b) => a.mois.localeCompare(b.mois));
    const dernier = siens[siens.length - 1] || null;
    const precedent = siens[siens.length - 2] || null;
    const tendance = dernier && precedent ? (dernier.montant > precedent.montant ? 'hausse' : dernier.montant < precedent.montant ? 'baisse' : 'stable') : null;
    return {
      ...c,
      valeurs: mois.map((k) => siens.find((x) => x.mois === k)?.montant ?? null),
      dernier: dernier && { mois: dernier.mois, montant: dernier.montant },
      precedent: precedent && { mois: precedent.mois, montant: precedent.montant },
      tendance,
    };
  });
}
export const DIT_TENDANCE = { hausse: 'en hausse', baisse: 'en baisse', stable: 'stable' };

/**
 * La marge de chaque mois (point 89), en part du chiffre d'affaires : (chiffre d'affaires − les trois coûts) ÷ chiffre
 * d'affaires. Un mois sans chiffre d'affaires, ou dont l'un des trois coûts n'est pas saisi, reste null : rien n'est deviné.
 */
export function margeDuMois(etat, mois) {
  const ca = caParMois(etat, mois);
  const couts = coutsDuMois(etat, mois);
  return mois.map((_, i) => {
    if (ca[i] == null || ca[i] <= 0) return null;
    const c = couts.map((x) => x.valeurs[i]);
    if (c.some((v) => v == null)) return null;
    return (ca[i] - c.reduce((s, v) => s + v, 0)) / ca[i];
  });
}

/** Contrôle d'une saisie de montant ; rend les champs à écrire, ou lève une erreur en clair. */
export function champsMontant(brut = {}, { par = null } = {}) {
  const sorte = String(brut.sorte || '');
  if (!SORTES.has(sorte)) throw new Error('Choisissez ce que vous notez.');
  const mois = String(brut.mois || '').slice(0, 7);
  if (!MOIS_ISO.test(mois)) throw new Error('Le mois est obligatoire.');
  const montant = Number(String(brut.montant ?? '').replace(/\s/g, '').replace(',', '.'));
  if (String(brut.montant ?? '').trim() === '' || !Number.isFinite(montant) || montant < 0) throw new Error('Le montant doit être un nombre positif, en euros HT.');
  const client_id = estCa(sorte) ? brut.client_id || null : null;
  if (estCa(sorte) && !client_id) throw new Error("Choisissez le client de ce chiffre d'affaires.");
  const cout = COUTS.find((c) => c.cle === sorte);
  return { mois: `${mois}-01`, sorte, client_id, montant: arrondi(montant, 2), responsable: cout ? cout.responsable : par, note: String(brut.note || '').trim() || null };
}

/** Contrôle d'une saisie de jours passés chez un client (point 86). */
export function champsJours(brut = {}) {
  if (!brut.client_id) throw new Error('Choisissez le client.');
  const le = String(brut.le || '');
  if (!JOUR_ISO.test(le)) throw new Error('Le jour est obligatoire.');
  const qui = String(brut.qui || '').trim();
  if (!qui) throw new Error('Dites qui a passé ces jours.');
  const jours = Number(String(brut.jours ?? '').replace(',', '.'));
  if (!(jours > 0) || jours > 60 || Math.round(jours * 2) !== jours * 2) throw new Error('Le nombre de jours : un nombre positif, au demi-jour près.');
  if (!etapeParCle(brut.etape)) throw new Error("Choisissez l'étape du parcours.");
  return { client_id: brut.client_id, le, qui, renfort_id: brut.renfort_id || null, jours, etape: etapeParCle(brut.etape).cle, note: String(brut.note || '').trim() || null };
}

/* ——— le délai de chaque étape (point 77) ——— */

/**
 * Les étapes d'un client, datées par ce que le parcours prouve : [{ cle, nom, debut, fin, jours, enCours }].
 * Une étape faite va de la fin de l'étape datée d'avant (ou de la création de la fiche) à sa propre preuve ; l'étape du
 * moment court depuis son entrée. `jours` vaut null quand une date manque.
 */
export function delaisDuClient(client, dossier, maintenant = new Date()) {
  const ici = etapeDuClient(client, dossier, maintenant);
  if (!ici) return null;
  const n = etapeParCle(ici.cle)?.n ?? 0;
  const etapes = [];
  let avant = jourDe(client.cree_le);
  for (const e of ETAPES_PARCOURS) {
    if (e.n > n) break;
    if (e.n === n) {
      const debut = jourDe(ici.depuis) || avant;
      etapes.push({ cle: e.cle, nom: e.nom, debut, fin: null, jours: debut ? Math.max(0, -ecartJours(debut, maintenant)) : null, enCours: true });
      break;
    }
    const fin = jourDe(traceEtape(e.cle, client, dossier, ici, maintenant)?.quand);
    etapes.push({ cle: e.cle, nom: e.nom, debut: avant, fin, jours: fin && avant ? Math.max(0, ecartJours(fin, versDate(avant))) : null, enCours: false });
    if (fin) avant = fin;
  }
  return { client_id: client.id, ici: ici.cle, etapes };
}

const mediane = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : arrondi((s[m - 1] + s[m]) / 2);
};

/**
 * Le délai de chaque étape, tous clients confondus : [{ cle, nom, faits: n, mediane, attentes: [{ client_id, jours }] }],
 * plus `bloque` : l'étape où les clients attendent le plus, en jours cumulés (null si personne n'attend), et `clients` :
 * le détail par client (delaisDuClient).
 */
export function delaisParEtape(etat, maintenant = new Date(), { clientId = null } = {}) {
  const parClient = dossiers(etat);
  const clients = tableau(etat?.clients).filter((c) => vivant(c) && (!clientId || c.id === clientId));
  const details = clients.map((c) => delaisDuClient(c, parClient.get(c.id) || undefined, maintenant)).filter(Boolean);
  const etapes = ETAPES_PARCOURS.map((e) => {
    const faits = details.flatMap((d) => d.etapes.filter((x) => x.cle === e.cle && !x.enCours && x.jours != null).map((x) => x.jours));
    const attentes = details.flatMap((d) => d.etapes.filter((x) => x.cle === e.cle && x.enCours && x.jours != null).map((x) => ({ client_id: d.client_id, jours: x.jours })));
    return { cle: e.cle, nom: e.nom, faits: faits.length, mediane: mediane(faits), attentes: attentes.sort((a, b) => b.jours - a.jours) };
  });
  const bloque = etapes.filter((e) => e.attentes.length).sort((a, b) => b.attentes.reduce((s, x) => s + x.jours, 0) - a.attentes.reduce((s, x) => s + x.jours, 0))[0] || null;
  return { etapes, bloque, clients: details };
}

/* ——— l'envie en R2 (point 25) et le processus d'achat (point 17) ——— */

/** Pour chaque client dont la salle de la R2 a servi : { client_id, signes, sur, termine }. La fiche R2 la plus récente. */
export function envieEnR2(etat) {
  const derniere = new Map();
  for (const a of tableau(etat?.audits)) {
    if (a.supprime_le || !a.client_id || !estFicheR2(a)) continue;
    const d = derniere.get(a.client_id);
    if (!d || String(a.cree_le || '') > String(d.cree_le || '')) derniere.set(a.client_id, a);
  }
  return [...derniere.values()]
    .map((a) => ({ a, s: etatSalleR2(a.reponses || {}) }))
    .filter(({ s }) => s.demarre || s.envie.length)
    .map(({ a, s }) => ({ client_id: a.client_id, signes: s.envie.length, sur: ENVIE.length, termine: s.termine }));
}

/** Le processus d'achat sur les prospects vivants (pas signés, déjà contactés) : qui signe et le budget sont-ils connus ? */
export function processusAchat(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const prospects = tableau(etat?.clients).filter((c) => vivant(c) && !signe(c) && etapeDuClient(c, parClient.get(c.id) || undefined, maintenant));
  const lignes = prospects.map((c) => {
    const q = quiDecide({ client: c, audits: parClient.get(c.id)?.audits || [] });
    const v = Object.fromEntries(q.noms.map((x) => [x.cle, x.valeur]));
    return { client_id: c.id, decideur: Boolean(v.decideur), budget: Boolean(v.budget) };
  });
  return { prospects: lignes.length, decideur: lignes.filter((l) => l.decideur).length, budget: lignes.filter((l) => l.budget).length, lignes };
}

/* ——— les huit chiffres, réunis ——— */

/**
 * Les huit chiffres, chacun { cle, point, titre, mesure, valeur, suffixe, base, … le détail qui lui est propre }.
 * `mesure: false` : rien à compter, la page dit « pas encore mesuré » et pourquoi (`base`).
 */
/** Aucune date de signature n'est rangée dans l'app : le rang du client signé (rangsSignature, lot 4) suit l'envoi de sa dernière proposition, sinon la création de sa fiche. */
export const RANG_SIGNATURE = "Le rang du client signé suit l'envoi de sa dernière proposition, sinon la création de sa fiche : aucune date de signature n'est rangée.";

export function huitChiffres(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const nom = new Map(tableau(etat?.clients).map((c) => [c.id, c.nom || 'Client']));
  const clientsSignes = tableau(etat?.clients).filter((c) => vivant(c) && signe(c));

  // 1. les jours passés par client
  const jours = joursParClient(etat);
  const comparaison = compareAuPrecedent(jours);
  const signesAvecJours = jours.filter((j) => j.rang != null);
  const dernierSigne = signesAvecJours[signesAvecJours.length - 1] || null;
  const c1 = {
    cle: 'jours', point: 86, titre: 'Jours passés par client', lignes: jours, comparaison,
    mesure: jours.length > 0,
    valeur: dernierSigne ? String(dernierSigne.total).replace('.', ',') : jours.length ? String(jours[0].total).replace('.', ',') : '—',
    suffixe: dernierSigne ? `jours au client signé n° ${dernierSigne.rang}` : jours.length ? 'jours, client pas encore signé' : 'pas encore mesuré',
    base: jours.length
      ? `Repères du plan du 03/12 : au moins ${REPERES_JOURS.premier} jours au premier client, moins de ${REPERES_JOURS.troisieme} au troisième. ${RANG_SIGNATURE}`
      : `Aucun jour noté : les jours se notent à chaque étape (qui, combien, quelle étape). ${RANG_SIGNATURE}`,
  };

  // 2. le chiffre d'affaires par client
  const ca = caParClient(etat);
  const moisCa = [...new Set(ca.flatMap((x) => Object.keys(x.mois)))].sort();
  const dernierMois = moisCa[moisCa.length - 1] || null;
  const totalDernier = dernierMois ? ca.reduce((s, x) => s + (x.mois[dernierMois]?.total || 0), 0) : null;
  const c2 = {
    cle: 'ca', point: 87, titre: "Chiffre d'affaires par client", lignes: ca,
    mesure: ca.length > 0,
    valeur: totalDernier != null ? euros(totalDernier) : '—',
    suffixe: dernierMois ? `en ${libelleMois(dernierMois, true)}, ${pluriel(ca.filter((x) => x.mois[dernierMois]).length, 'client')}` : 'pas encore mesuré',
    base: ca.length ? 'Abonnement, IA à la pièce et modules ajoutés, saisis au point de fin de mois.' : "Aucun chiffre d'affaires saisi : il se note client par client, mois par mois.",
  };

  // 3. le gain promis face au gain mesuré
  const pm = clientsSignes.map((c) => ({ client_id: c.id, ...promisMesure(c, parClient.get(c.id) || {}, maintenant) }));
  const avecPromis = pm.filter((x) => x.promis);
  const mesures = pm.filter((x) => x.ecart != null);
  const ecartMoyen = mesures.length ? mesures.reduce((s, x) => s + x.ecart, 0) / mesures.length : null;
  const c3 = {
    cle: 'promis', point: 63, titre: 'Gain promis face au gain mesuré', lignes: pm,
    mesure: mesures.length > 0,
    valeur: ecartMoyen != null ? `${Math.round(ecartMoyen * 100)} %` : '—',
    suffixe: ecartMoyen != null ? `du gain promis en heures, ${pluriel(mesures.length, 'client mesuré', 'clients mesurés')}` : 'pas encore mesuré',
    base: mesures.length
      ? 'Les heures rendues du dernier mois mesuré, sur les heures promises par la proposition retenue.'
      : avecPromis.length
        ? `${pluriel(avecPromis.length, 'client a', 'clients ont')} un gain promis ; aucune heure rendue n'est encore mesurée au suivi mensuel.`
        : clientsSignes.length
          ? "Aucune proposition retenue ne porte encore de gain promis."
          : 'Aucun client signé.',
  };

  // 4. la brique par mission
  const bpm = briqueParMission(etat);
  const repondues = bpm.filter((x) => x.reponse != null);
  const briques = repondues.filter((x) => x.reponse === 'brique');
  const c4 = {
    cle: 'brique', point: 55, titre: 'Brique par mission', lignes: bpm,
    mesure: repondues.length > 0,
    valeur: repondues.length ? `${briques.length} sur ${repondues.length}` : '—',
    suffixe: repondues.length ? `missions ont laissé une brique au socle` : 'pas encore mesuré',
    base: bpm.length
      ? `${pluriel(bpm.length, "synthèse d'audit", "synthèses d'audit")}, ${pluriel(bpm.length - repondues.length, 'sans réponse', 'sans réponse')} à « la brique laissée au socle ».`
      : "Aucune synthèse d'audit : la brique se note au compte rendu d'audit et plan.",
  };

  // 5. la part du travail faite par le socle
  const parts = tableau(etat?.clients).filter(vivant).map((c) => ({ client_id: c.id, ...partDuSocle(etat, c.id) })).filter((x) => x.part != null);
  const socle = parts.reduce((s, x) => s + x.socle, 0);
  const total = parts.reduce((s, x) => s + x.total, 0);
  const c5 = {
    cle: 'socle', point: 91, titre: 'Part du travail faite par le socle', lignes: parts,
    mesure: total > 0,
    valeur: total ? `${Math.round((socle / total) * 100)} %` : '—',
    suffixe: total ? `${socle} réponses sur ${total} viennent du socle` : 'pas encore mesuré',
    base: total ? `Sur les réponses retenues de ${pluriel(parts.length, 'client')} : une brique qui existe, ou rattachée au registre du socle.` : 'Aucune réponse retenue : la part se mesure sur les réponses choisies pour la R2.',
  };

  // 6. l'envie en R2
  const envie = envieEnR2(etat);
  const avecSigne = envie.filter((x) => x.signes > 0);
  const c6 = {
    cle: 'envie', point: 25, titre: 'Envie en R2', lignes: envie,
    mesure: envie.length > 0,
    valeur: envie.length ? `${avecSigne.length} sur ${envie.length}` : '—',
    suffixe: envie.length ? `R2 avec au moins un signe d'envie` : 'pas encore mesuré',
    base: envie.length ? `Les six signes de la salle de la R2 (il demande quand, il nomme qui s'en servirait…). Aucun signe : revoir le problème du patron avant la proposition.` : "Aucune salle de R2 ouverte : l'envie se coche pendant la démo.",
  };

  // 7. le processus d'achat connu
  const pa = processusAchat(etat, maintenant);
  const c7 = {
    cle: 'achat', point: 17, titre: "Processus d'achat connu", ...pa,
    mesure: pa.prospects > 0,
    valeur: pa.prospects ? `${pa.decideur} et ${pa.budget}` : '—',
    suffixe: pa.prospects ? `décideur et budget connus, sur ${pluriel(pa.prospects, 'prospect')}` : 'pas encore mesuré',
    base: pa.prospects ? 'Qui signe et le budget, notés dans la salle de la R1 (ou de la R2 pour qui signe) : la rangée « Qui décide » de la fiche.' : 'Aucun prospect en cours.',
  };

  // 8. le délai de chaque étape
  const d = delaisParEtape(etat, maintenant);
  const b = d.bloque;
  const c8 = {
    cle: 'delai', point: 77, titre: 'Délai de chaque étape', ...d,
    mesure: d.clients.length > 0,
    valeur: b ? b.nom : '—',
    suffixe: b ? `${pluriel(b.attentes.length, 'client attend', 'clients attendent')}, jusqu'à ${pluriel(b.attentes[0].jours, 'jour')}` : d.clients.length ? 'personne n’attend' : 'pas encore mesuré',
    base: d.clients.length ? "Les dates que le parcours prouve (R1, compte rendu, R2, proposition envoyée…) : l'étape où l'on attend le plus, en jours cumulés." : 'Aucun client suivi.',
  };

  return { chiffres: [c1, c2, c3, c4, c5, c6, c7, c8], nom: (id) => nom.get(id) || 'Client' };
}

/** Les huit chiffres en texte, pour Claude ou un copier-coller. */
export function texteHuitChiffres(etat, maintenant = new Date()) {
  const { chiffres } = huitChiffres(etat, maintenant);
  return chiffres.map((c) => `${c.titre} (point ${c.point}) : ${c.mesure ? `${c.valeur} ${c.suffixe}` : 'pas encore mesuré'}. ${c.base}`).join('\n');
}
