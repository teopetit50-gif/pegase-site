// L'équipe d'Omega (section « Équipe », 06/12/2026) : qui en fait partie, ce que chacun porte dans le parcours,
// ses absences (base/022_absences.sql) et son planning, tiré des données que l'app a déjà (rendez-vous, missions d'audit).
// Rien d'inventé : les associés sont ceux de la mission d'audit (src/ecrans/Mission.jsx), leurs rôles viennent du « qui »
// de chaque étape du parcours (src/lib/parcours.js), les renforts de equipe_renforts.
import { ETAPES_PARCOURS } from './parcours.js';
import { PROFILS, STATUTS_RENFORT, finMission, lireMission } from './missions-audit.js';
import { ajouterJours, cleJour, versDate } from './dates.js';

/** Les associés, dans l'ordre de la fiche de mission. */
export const ASSOCIES = ['Teo', 'Timothée', 'Yacer'];

export const MOTIFS_ABSENCE = { conges: 'Congés', maladie: 'Maladie', formation: 'Formation', indisponible: 'Indisponible', autre: 'Autre' };

const plat = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
/** La clé d'une personne : son nom sans accents ni majuscules (« Timothée » et « timothee » sont la même). */
export const clePersonne = (nom) => plat(nom);

/** Les étapes du parcours dont le « qui » nomme cette personne. */
export function etapesDe(nom) {
  const n = plat(nom);
  return ETAPES_PARCOURS.filter((e) => e.qui && plat(e.qui).includes(n));
}

/**
 * Toute l'équipe : les associés, puis les renforts qui ne sont pas arrêtés.
 * { cle, nom, genre: 'associe' | 'renfort', role, detail, renfort }
 */
export function personnesEquipe(renforts = []) {
  const associes = ASSOCIES.map((nom) => {
    const etapes = etapesDe(nom);
    return { cle: clePersonne(nom), nom, genre: 'associe', role: 'Associé', detail: etapes.map((e) => e.nom).join(', '), renfort: null };
  });
  const vus = new Set(associes.map((p) => p.cle));
  const autres = (renforts || [])
    .filter((r) => !r.supprime_le && r.statut !== 'arrete' && !vus.has(clePersonne(r.nom)))
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
    .map((r) => ({
      cle: clePersonne(r.nom),
      nom: r.nom,
      genre: 'renfort',
      role: PROFILS[r.profil] || 'Renfort',
      detail: [STATUTS_RENFORT[r.statut], r.zone].filter(Boolean).join(' · '),
      renfort: r,
    }));
  return [...associes, ...autres];
}

/** Le nom de la personne qui porte un rendez-vous : son associé, ou Teo pour un ancien rendez-vous « avec Teo ». */
export const quiDuRdv = (r) => (r.associe && String(r.associe).trim()) || (r.avec_teo ? 'Teo' : null);

/** Les jours d'audit sur site de chaque auditeur : [{ cle, nom, mission, du, au }]. */
export function joursSurSite(missions = []) {
  const sortie = [];
  for (const brute of missions || []) {
    if (brute.supprime_le) continue;
    const m = lireMission(brute);
    if (!m.debut) continue;
    const au = finMission(m);
    for (const a of m.auditeurs) if (a.nom) sortie.push({ cle: clePersonne(a.nom), nom: a.nom, mission: m, du: m.debut, au });
  }
  return sortie;
}

/** Les absences d'une personne qui touchent un jour (clé AAAA-MM-JJ). */
export const absentLe = (absences, cle, jour) => (absences || []).some((a) => !a.supprime_le && clePersonne(a.qui) === cle && a.du <= jour && a.au >= jour);

/** Les clés des n jours qui suivent (aujourd'hui compris). */
export function joursSuivants(depart, n) {
  const d = versDate(depart);
  return Array.from({ length: n }, (_, i) => cleJour(ajouterJours(d, i)));
}

/* ——— lot 5 (06/12/2026) : le rôle de chacun, et le suivi des renforts ———
   Table equipe_personnes_suivi (base/035_chiffres_equipe.sql), clé d'état `personnesSuivi`. Sans la table, etat.personnesSuivi
   vaut [] : les rôles se lisent comme la méthode les propose, rien ne s'écrit (etat.tablesPosees.personnesSuivi faux).
     point 51   deux équipes et un arbitre : la relation, la construction, l'arbitre ; revu au point de fin de mois ;
     point 80   le profil d'un renfort : auditeur ou constructeur (la valeur `developpeur` de equipe_renforts.profil) ;
     point 81   ses tests : le centimètre (auditeur), la demi-journée (constructeur) ;
     point 83   l'avis après chaque mission, et l'arrêt dès qu'un doute est noté. */
export const CLE_SUIVI_PERSONNES = 'personnesSuivi';
export const ROLES = [
  { cle: 'relation', libelle: 'Relation', aide: 'Trouve chez le client : interroge les utilisateurs et tient la relation (« echo » chez Palantir).' },
  { cle: 'construction', libelle: 'Construction', aide: 'Construit vite une version qui marche, quitte à la refaire (« delta » chez Palantir).' },
  { cle: 'arbitre', libelle: 'Arbitre', aide: 'Tranche entre les deux et garde le socle.' },
];
export const DIT_ROLE = Object.fromEntries(ROLES.map((r) => [r.cle, r.libelle]));
/** Le schéma proposé le 03/12 (décision 5, « qui manage quoi ») : la page le montre tant qu'aucune revue n'est notée. */
export const ROLES_PROPOSES = { timothee: 'relation', yacer: 'construction', teo: 'arbitre' };
export const TESTS_RENFORT = [
  { cle: 'centimetre', libelle: 'Le test du centimètre', profil: 'auditeur', aide: 'Une petite tâche réelle : remplir une fiche poste après un entretien joué. En fait-il un kilomètre ?' },
  { cle: 'demi_journee', libelle: 'La demi-journée', profil: 'developpeur', aide: "Sortir en une demi-journée un export utilisable à partir d'un vrai fichier de client." },
];
export const RESULTATS_TEST = { reussi: 'Réussi', a_revoir: 'À revoir', echoue: 'Échoué' };
export const AVIS_MISSION = { confiance: 'Confiance', doute: 'Doute' };
const JOUR_ISO_ = /^\d{4}-\d{2}-\d{2}$/;

/** Une ligne de suivi lisible, ou null si elle ne respecte pas les règles de la table. */
export function lireSuiviPersonne(l) {
  if (!l || l.supprime_le || !['role', 'test', 'avis', 'arret'].includes(l.sorte) || !plat(l.qui)) return null;
  if (l.sorte === 'role' && !DIT_ROLE[l.valeur]) return null;
  if (l.sorte === 'test' && (!TESTS_RENFORT.some((t) => t.cle === l.cle) || !RESULTATS_TEST[l.valeur])) return null;
  if (l.sorte === 'avis' && !AVIS_MISSION[l.valeur]) return null;
  const le = String(l.le || l.cree_le || '').slice(0, 10);
  return { id: l.id, sorte: l.sorte, qui: String(l.qui).trim(), cle_personne: clePersonne(l.qui), renfort_id: l.renfort_id || null, mission_id: l.mission_id || null, cle: l.cle || null, valeur: l.valeur || null, le: JOUR_ISO_.test(le) ? le : null, par: l.par || null, note: l.note || null, cree_le: l.cree_le || null };
}
const suivis = (etat) => (etat?.[CLE_SUIVI_PERSONNES] || []).map(lireSuiviPersonne).filter(Boolean);
const recent = (a, b) => String(b.le || '').localeCompare(String(a.le || '')) || String(b.cree_le || '').localeCompare(String(a.cree_le || ''));

/**
 * Le rôle d'une personne dans le schéma (point 51) : { valeur, libelle, le, par, propose, aRevoir } ou null.
 * `propose` : aucune revue notée, c'est le schéma du 03/12 ; `aRevoir` : la dernière revue date d'avant ce mois.
 */
export function roleDe(etat, nom, maintenant = new Date()) {
  const cle = clePersonne(nom);
  const dernier = suivis(etat).filter((l) => l.sorte === 'role' && l.cle_personne === cle).sort(recent)[0] || null;
  const mois = cleJour(maintenant).slice(0, 7);
  if (dernier) return { valeur: dernier.valeur, libelle: DIT_ROLE[dernier.valeur], le: dernier.le, par: dernier.par, propose: false, aRevoir: !dernier.le || dernier.le.slice(0, 7) < mois };
  const propose = ROLES_PROPOSES[cle];
  return propose ? { valeur: propose, libelle: DIT_ROLE[propose], le: null, par: null, propose: true, aRevoir: true } : null;
}

/** Les missions d'audit d'un renfort (par son identifiant, sinon par son nom), triées par date : objets de lireMission. */
export function missionsDuRenfort(missions = [], renfort) {
  if (!renfort) return [];
  return (missions || [])
    .filter((m) => !m.supprime_le)
    .map((m) => lireMission(m))
    .filter((m) => m.auditeurs.some((a) => a.renfort_id === renfort.id || (!a.renfort_id && a.nom && clePersonne(a.nom) === clePersonne(renfort.nom))))
    .sort((a, b) => String(a.debut || '9999').localeCompare(String(b.debut || '9999')));
}

/**
 * Le suivi d'un renfort (points 80, 81 et 83) : { tests: [{ ...test, dernier }], avis: Map mission_id → ligne,
 * doute: la dernière ligne « doute » ou null, arret: la ligne « arrêt » ou null, evenements: toutes ses lignes, récentes d'abord }.
 * Un doute noté sans arrêt est à trancher : la méthode dit d'arrêter (« s'il y a doute, la conviction est suffisante »).
 */
export function suiviRenfort(etat, renfort) {
  if (!renfort) return { tests: TESTS_RENFORT.map((t) => ({ ...t, dernier: null })), avis: new Map(), doute: null, arret: null, evenements: [] };
  const siennes = suivis(etat)
    .filter((l) => l.renfort_id === renfort.id || (!l.renfort_id && l.cle_personne === clePersonne(renfort.nom)))
    .sort(recent);
  const avis = new Map();
  for (const l of siennes) if (l.sorte === 'avis' && l.mission_id && !avis.has(l.mission_id)) avis.set(l.mission_id, l);
  return {
    tests: TESTS_RENFORT.map((t) => ({ ...t, dernier: siennes.find((l) => l.sorte === 'test' && l.cle === t.cle) || null })),
    avis,
    doute: siennes.find((l) => l.sorte === 'avis' && l.valeur === 'doute') || null,
    arret: siennes.find((l) => l.sorte === 'arret') || null,
    evenements: siennes,
  };
}

/** Contrôle d'une ligne de suivi à écrire ; rend les champs, ou lève une erreur en clair. */
export function champsSuiviPersonne(brut = {}) {
  const sorte = brut.sorte;
  const qui = String(brut.qui || '').trim();
  if (!qui) throw new Error('La personne manque.');
  const le = String(brut.le || '');
  if (!JOUR_ISO_.test(le)) throw new Error('Le jour est obligatoire.');
  const base = { sorte, qui, renfort_id: brut.renfort_id || null, mission_id: null, cle: null, valeur: null, le, par: String(brut.par || '').trim() || null, note: String(brut.note || '').trim() || null };
  if (sorte === 'role') {
    if (!DIT_ROLE[brut.valeur]) throw new Error('Choisissez un rôle : relation, construction ou arbitre.');
    return { ...base, valeur: brut.valeur };
  }
  if (sorte === 'test') {
    if (!TESTS_RENFORT.some((t) => t.cle === brut.cle)) throw new Error('Choisissez le test.');
    if (!RESULTATS_TEST[brut.valeur]) throw new Error('Choisissez le résultat du test.');
    return { ...base, cle: brut.cle, valeur: brut.valeur };
  }
  if (sorte === 'avis') {
    if (!brut.mission_id) throw new Error('La mission manque.');
    if (!AVIS_MISSION[brut.valeur]) throw new Error('Choisissez : confiance ou doute.');
    if (brut.valeur === 'doute' && !base.note) throw new Error('Un doute se note avec une phrase : ce qui l’a fait naître.');
    return { ...base, mission_id: brut.mission_id, valeur: brut.valeur };
  }
  if (sorte === 'arret') return base;
  throw new Error('Sorte de suivi inconnue.');
}
