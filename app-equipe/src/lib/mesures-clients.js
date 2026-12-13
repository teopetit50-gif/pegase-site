// Points 135 à 137 de la méthode terrain (10/12/2026, recherche sur Palantir) : trois chiffres de plus sur la page des
// huit chiffres (#/chiffres, src/v2/tamila/ChiffresEquipe.tsx) et sur la fiche de chaque client (rangée « Les chiffres »).
//
//   135  une seule version : combien de clients installés tournent sur le produit commun à sa dernière version, combien
//        de copies restent à résorber. Noté client par client (table equipe_code_clients, base/038_code_clients.sql).
//   136  le délai jusqu'aux données : les jours entre la signature et la première donnée utilisable du client. La
//        signature est datée par le suivi (un changement de statut vers « client », src/donnees/depot.js, ajouterSuivi) ;
//        la donnée, par l'export réel reçu (les documents attendus du lancement, ou l'export de la R2). Repère : 14 jours.
//   137  la marge de chaque client et sa phase : jours passés (equipe_jours), chiffre d'affaires (equipe_montants) et
//        coût des renforts (jours × tarif journalier de leur fiche, base/016). Les jours des associés se comptent en
//        jours, pas en euros : aucun coût n'est inventé pour eux. Trois phases, tirées du parcours : acquérir (de la
//        signature au démarrage), étendre (après le démarrage), passer à l'échelle (le client paie un module ajouté).
//        Chez Omega, la phase « acquérir » ne se tient pas à perte (point 90).
//
// Tout se calcule sans réseau sur l'état du dépôt. Un chiffre sans donnée rend { mesure: false } et dit pourquoi.
import { dossiers, etapeDuClient, etapeParCle } from './parcours.js';
import { cleJour, ecartJours, versDate } from './dates.js';
import { CLE_JOURS, lireJours } from './jours-client.js';
import { caParClient, euros } from './chiffres.js';
import { estExportR2 } from './export-r2.js';

export const CLE_CODE = 'codeClients';
/** Le repère du point 136 : la première donnée utilisable 14 jours après la signature, en moyenne. */
export const REPERE_DONNEES = 14;

const tableau = (x) => (Array.isArray(x) ? x : []);
const arrondi = (n, p = 1) => Math.round(n * 10 ** p) / 10 ** p;
const pluriel = (n, un, plusieurs = `${un}s`) => `${n} ${n > 1 ? plusieurs : un}`;
const jours = (n) => `${String(n).replace('.', ',')} j`;
const plat = (texte) => String(texte || '').replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase().trim();
const JOUR_ISO = /^\d{4}-\d{2}-\d{2}$/;
const jourDe = (v) => {
  if (!v) return null;
  const s = String(v);
  if (s.length === 10 && JOUR_ISO.test(s)) return s;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : cleJour(d);
};
const le = (jour) => (jour ? `${jour.slice(8, 10)}/${jour.slice(5, 7)}` : '');
export const estSigne = (c) => Boolean(c) && (c.statut === 'client' || c.etape === 'signe');
const vivant = (c) => c && !c.supprime_le && c.statut !== 'perdu';
const mediane = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : arrondi((s[m - 1] + s[m]) / 2);
};

/* ——— 136. le délai jusqu'aux données ——— */

/**
 * Le jour de la signature : { le: 'AAAA-MM-JJ', source } ou null. Le dernier passage au statut « client » noté dans le
 * suivi ; à défaut, pour une fiche créée déjà signée (aucun changement de statut dans son suivi), le jour de sa création.
 */
export function signeLe(client, suivi) {
  if (!estSigne(client)) return null;
  const siens = tableau(suivi).filter((s) => s.client_id === client.id && !s.supprime_le && s.type === 'statut');
  const passage = siens.filter((s) => s.nouveau_statut === 'client').sort((a, b) => String(b.date_le || b.cree_le).localeCompare(String(a.date_le || a.cree_le)))[0];
  if (passage) return { le: jourDe(passage.date_le || passage.cree_le), source: 'suivi' };
  if (!siens.length && client.statut === 'client' && client.cree_le) return { le: jourDe(client.cree_le), source: 'fiche' };
  return null;
}

const QUOI_EXPORT_LANCEMENT = "L'export réel des données";
/** L'export réel est-il ce document attendu ? Celui du lancement ou celui de la R2. */
export const estExportReel = (a) => Boolean(a) && (estExportR2(a) || plat(a.quoi) === plat(QUOI_EXPORT_LANCEMENT));

/** La première donnée utilisable : { le, quoi } du premier export réel reçu, ou null. */
export function donneesLe(attendus) {
  const recus = tableau(attendus).filter((a) => !a.supprime_le && a.recu_le && estExportReel(a)).sort((a, b) => String(a.recu_le).localeCompare(String(b.recu_le)));
  return recus[0] ? { le: jourDe(recus[0].recu_le), quoi: recus[0].quoi } : null;
}

/**
 * Le délai d'un client : { etat, jours, signe, donnees, texte }.
 * etat : 'pas_signe', 'sans_date' (signé, sans date de signature), 'attend' (signé, pas encore de donnée : `jours` court
 * depuis la signature) ou 'mesure' (`jours` entre la signature et la donnée ; 0 quand l'export est arrivé avant).
 */
export function delaiDuClient(client, dossier, suivi, maintenant = new Date()) {
  if (!estSigne(client)) return { etat: 'pas_signe', jours: null, signe: null, donnees: null, texte: 'Pas encore signé : le délai part de la signature.' };
  const signe = signeLe(client, suivi);
  const donnees = donneesLe(dossier?.attendus);
  if (!signe) {
    return { etat: 'sans_date', jours: null, signe: null, donnees, texte: "Signé, mais la date de signature n'est pas dans le suivi : le statut « client » se note par le suivi, qui le date." };
  }
  if (donnees) {
    const j = Math.max(0, ecartJours(donnees.le, versDate(signe.le)));
    const avant = donnees.le < signe.le;
    return { etat: 'mesure', jours: j, signe, donnees, texte: avant ? `L'export réel est arrivé le ${le(donnees.le)}, avant la signature du ${le(signe.le)} : les données étaient là dès le premier jour.` : `Signé le ${le(signe.le)}, export réel reçu le ${le(donnees.le)} : ${pluriel(j, 'jour')}.` };
  }
  const j = Math.max(0, -ecartJours(signe.le, maintenant));
  return { etat: 'attend', jours: j, signe, donnees: null, texte: `Signé le ${le(signe.le)} : l'export réel n'est pas encore reçu, depuis ${pluriel(j, 'jour')}.` };
}

/** Le délai de tous les clients signés : { lignes: [{ client_id, …delaiDuClient }], mesures, mediane, attentes }. */
export function delaisDonnees(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const lignes = tableau(etat?.clients)
    .filter((c) => vivant(c) && estSigne(c))
    .map((c) => ({ client_id: c.id, ...delaiDuClient(c, parClient.get(c.id) || undefined, etat?.suivi, maintenant) }));
  const mesures = lignes.filter((l) => l.etat === 'mesure');
  return { lignes, mesures: mesures.length, mediane: mediane(mesures.map((l) => l.jours)), attentes: lignes.filter((l) => l.etat === 'attend').sort((a, b) => b.jours - a.jours) };
}

/* ——— 137. la marge de chaque client et sa phase ——— */

export const PHASES = [
  { cle: 'acquerir', nom: 'Acquérir', aide: "De la signature au démarrage : l'installation. Elle ne se tient pas à perte (point 90)." },
  { cle: 'etendre', nom: 'Étendre', aide: 'Après le démarrage : jalon de direction, suivi mensuel, module suivant.' },
  { cle: 'echelle', nom: "Passer à l'échelle", aide: 'Le client paie au moins un module ajouté.' },
];
export const NOM_PHASE = { ...Object.fromEntries(PHASES.map((p) => [p.cle, p.nom])), vente: 'En vente' };

/** La phase d'un client : 'vente' (pas signé), 'acquerir', 'etendre' ou 'echelle'. */
export function phaseDuClient(client, dossier, ca, maintenant = new Date()) {
  if (!estSigne(client)) return 'vente';
  if (ca && Object.values(ca.mois || {}).some((m) => m.ca_modules > 0)) return 'echelle';
  const ici = etapeDuClient(client, dossier, maintenant);
  const n = ici ? etapeParCle(ici.cle)?.n ?? 0 : 0;
  return n > (etapeParCle('demarrage')?.n ?? 99) ? 'etendre' : 'acquerir';
}

/**
 * La marge de chaque client : [{ client_id, phase, jours, joursAssocies, joursRenforts, cout, sansTarif: [noms], ca,
 * marge, part, texte }]. `marge` = chiffre d'affaires − coût des renforts chez lui ; null sans chiffre d'affaires noté ou
 * quand un renfort n'a pas de tarif journalier. `part` = marge ÷ chiffre d'affaires. Un client y figure dès qu'il a des
 * jours, un chiffre d'affaires ou une signature.
 */
export function margesParClient(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const renforts = new Map(tableau(etat?.renforts).map((r) => [r.id, r]));
  const ca = new Map(caParClient(etat).map((x) => [x.client_id, x]));
  const lignesJours = tableau(etat?.[CLE_JOURS]).map(lireJours).filter(Boolean);
  const clients = tableau(etat?.clients).filter((c) => vivant(c) && (estSigne(c) || ca.has(c.id) || lignesJours.some((l) => l.client_id === c.id)));
  const ordre = { acquerir: 0, etendre: 1, echelle: 2, vente: 3 };
  return clients
    .map((c) => {
      const siennes = lignesJours.filter((l) => l.client_id === c.id);
      let cout = 0;
      const sansTarif = new Set();
      let joursAssocies = 0;
      let joursRenforts = 0;
      for (const l of siennes) {
        if (!l.renfort_id) {
          joursAssocies += l.jours;
          continue;
        }
        joursRenforts += l.jours;
        const tarif = Number(renforts.get(l.renfort_id)?.tarif_jour);
        if (tarif > 0) cout += l.jours * tarif;
        else sansTarif.add(l.qui);
      }
      const leCa = ca.get(c.id) || null;
      const total = leCa ? leCa.total : null;
      const phase = phaseDuClient(c, parClient.get(c.id) || undefined, leCa, maintenant);
      const marge = total != null && total > 0 && !sansTarif.size ? total - cout : null;
      const part = marge != null ? marge / total : null;
      const j = arrondi(joursAssocies + joursRenforts);
      const morceaux = [
        j ? `${jours(j)}${joursRenforts ? ` (dont ${jours(arrondi(joursRenforts))} de renforts)` : ''}` : 'aucun jour noté',
        total != null ? `CA ${euros(total)}` : "pas de chiffre d'affaires noté",
        joursRenforts ? (sansTarif.size ? `tarif manquant : ${[...sansTarif].join(', ')}` : `renforts ${euros(cout)}`) : null,
        part != null ? `marge ${Math.round(part * 100)} %` : null,
      ].filter(Boolean);
      return { client_id: c.id, phase, jours: j, joursAssocies: arrondi(joursAssocies), joursRenforts: arrondi(joursRenforts), cout: arrondi(cout, 2), sansTarif: [...sansTarif], ca: total, marge, part, texte: morceaux.join(' · ') };
    })
    .sort((a, b) => ordre[a.phase] - ordre[b.phase] || b.jours - a.jours);
}

/**
 * La marge de chaque phase : [{ cle, nom, aide, clients, jours, ca, cout, marge, part, complet }]. `marge` n'est
 * calculée que si chaque client de la phase a son chiffre d'affaires et le tarif de ses renforts.
 */
export function margesParPhase(lignes) {
  return PHASES.map((p) => {
    const siens = tableau(lignes).filter((l) => l.phase === p.cle);
    const ca = siens.reduce((s, l) => s + (l.ca || 0), 0);
    const cout = siens.reduce((s, l) => s + l.cout, 0);
    const complet = siens.length > 0 && siens.every((l) => l.ca != null && !l.sansTarif.length);
    const marge = complet && ca > 0 ? ca - cout : null;
    return { ...p, clients: siens.length, jours: arrondi(siens.reduce((s, l) => s + l.jours, 0)), ca, cout: arrondi(cout, 2), marge, part: marge != null ? marge / ca : null, complet };
  });
}

/* ——— 135. une seule version ——— */

export const CODES = [
  { cle: 'commun_a_jour', libelle: 'Produit commun, dernière version', court: 'Dernière version' },
  { cle: 'commun_en_retard', libelle: "Produit commun, une version d'avant", court: "Version d'avant" },
  { cle: 'copie', libelle: 'Une copie propre à lui, à résorber', court: 'Copie à résorber' },
  { cle: 'prevu_commun', libelle: 'Pas encore installé, prévu sur le produit commun (confirmé par Yacer)', court: 'Prévu sur le commun' },
];
export const DIT_CODE = Object.fromEntries(CODES.map((c) => [c.cle, c]));
const INSTALLE = new Set(['commun_a_jour', 'commun_en_retard', 'copie']);

/** La ligne vivante d'un client dans equipe_code_clients, ou null. */
export const codeDuClient = (etat, clientId) =>
  tableau(etat?.[CLE_CODE]).filter((l) => l.client_id === clientId && !l.supprime_le && DIT_CODE[l.code]).sort((a, b) => String(b.maj_le || b.cree_le).localeCompare(String(a.maj_le || a.cree_le)))[0] || null;

/** Pour chaque client signé : { client_id, code, note, auteur, maj_le } ; plus les comptes. */
export function versionCommune(etat) {
  const lignes = tableau(etat?.clients)
    .filter((c) => vivant(c) && estSigne(c))
    .map((c) => {
      const l = codeDuClient(etat, c.id);
      return { client_id: c.id, code: l?.code || null, note: l?.note || null, auteur: l?.auteur || null, maj_le: l?.maj_le || l?.cree_le || null };
    });
  const installes = lignes.filter((l) => INSTALLE.has(l.code));
  return {
    lignes,
    installes: installes.length,
    aJour: installes.filter((l) => l.code === 'commun_a_jour').length,
    copies: installes.filter((l) => l.code === 'copie').length,
    prevus: lignes.filter((l) => l.code === 'prevu_commun').length,
    nonNotes: lignes.filter((l) => !l.code).length,
  };
}

/** Contrôle d'une saisie du code d'un client ; rend les champs à écrire, ou lève une erreur en clair. */
export function champsCode(brut = {}) {
  if (!brut.client_id) throw new Error('Choisissez le client.');
  const code = String(brut.code || '');
  if (!DIT_CODE[code]) throw new Error(`Choisissez sur quel code il tourne : ${CODES.map((c) => c.court.toLowerCase()).join(', ')}.`);
  const note = String(brut.note || '').trim() || null;
  if (note && note.length > 500) throw new Error('La note tient en 500 caractères.');
  if (code === 'copie' && !note) throw new Error('Dites ce que contient la copie : ce qui est à résorber dans le produit commun.');
  return { client_id: brut.client_id, code, note };
}

/* ——— les trois, réunis comme les huit chiffres (chiffres.js, huitChiffres) ——— */

/** Les trois chiffres, chacun { cle, point, titre, mesure, valeur, suffixe, base, … son détail }. */
export function troisMesures(etat, maintenant = new Date()) {
  const signes = tableau(etat?.clients).filter((c) => vivant(c) && estSigne(c)).length;

  const vc = versionCommune(etat);
  const c135 = {
    cle: 'version', point: 135, titre: 'Une seule version', ...vc,
    mesure: vc.installes > 0,
    valeur: vc.installes ? `${vc.aJour} sur ${vc.installes}` : '—',
    suffixe: vc.installes ? `clients installés sur la dernière version${vc.copies ? ` · ${pluriel(vc.copies, 'copie')} à résorber` : ''}` : 'aucun client installé',
    base: signes
      ? `Ce qui est propre à un client est un réglage du produit commun, jamais une copie.${vc.prevus ? ` ${pluriel(vc.prevus, 'client prévu', 'clients prévus')} sur le produit commun.` : ''}${vc.nonNotes ? ` ${pluriel(vc.nonNotes, 'client signé', 'clients signés')} sans code noté : Yacer le confirme avant la première installation.` : ''}`
      : "Aucun client signé. Avant la première installation, Yacer confirme que le client tournera sur le produit commun, et le note ici.",
  };

  const dd = delaisDonnees(etat, maintenant);
  const premiere = dd.attentes[0] || null;
  const c136 = {
    cle: 'donnees', point: 136, titre: "Délai jusqu'aux données", ...dd,
    mesure: dd.mesures > 0 || dd.attentes.length > 0,
    valeur: dd.mediane != null ? jours(dd.mediane) : premiere ? jours(premiere.jours) : '—',
    suffixe: dd.mediane != null
      ? `en médiane, ${pluriel(dd.mesures, 'client mesuré', 'clients mesurés')}${dd.attentes.length ? ` · ${dd.attentes.length} en attente` : ''} · repère ${REPERE_DONNEES} j`
      : premiere
        ? `d'attente au plus, ${pluriel(dd.attentes.length, 'client', 'clients')} sans export réel · repère ${REPERE_DONNEES} j`
        : 'pas encore mesuré',
    base: dd.lignes.length
      ? `De la signature (datée par le suivi) au premier export réel reçu (documents attendus du lancement, ou export de la R2). Repère de la méthode : ${REPERE_DONNEES} jours en moyenne.`
      : `Aucun client signé : le délai part de la signature. Repère de la méthode : ${REPERE_DONNEES} jours en moyenne.`,
  };

  const mc = margesParClient(etat, maintenant);
  const phases = margesParPhase(mc);
  const avecMarge = mc.filter((l) => l.marge != null);
  const ca = avecMarge.reduce((s, l) => s + l.ca, 0);
  const marge = avecMarge.reduce((s, l) => s + l.marge, 0);
  const c137 = {
    cle: 'marge', point: 137, titre: 'Marge par client et par phase', lignes: mc, phases,
    mesure: avecMarge.length > 0,
    valeur: avecMarge.length && ca > 0 ? `${Math.round((marge / ca) * 100)} %` : '—',
    suffixe: avecMarge.length ? `de marge sur ${pluriel(avecMarge.length, 'client mesuré', 'clients mesurés')} · ${euros(marge)}` : 'pas encore mesurée',
    base: mc.length
      ? "Chiffre d'affaires du client moins ce que coûtent ses renforts (jours × tarif journalier de leur fiche). Les jours des associés se comptent en jours, pas en euros. Les modèles et l'hébergement restent dans la marge du mois. La phase « acquérir » ne se tient pas à perte (point 90)."
      : "Aucun jour ni chiffre d'affaires noté : chacun note ses jours chez un client, chaque jour, et le chiffre d'affaires se note au point de fin de mois.",
  };

  return [c135, c136, c137];
}

/** Les trois chiffres en texte, pour Claude (outil lire_chiffres) ou un copier-coller. */
export function texteTroisMesures(etat, maintenant = new Date(), nom = (id) => id) {
  const [v, d, m] = troisMesures(etat, maintenant);
  const lignes = [];
  for (const c of [v, d, m]) lignes.push(`${c.titre} (point ${c.point}) : ${c.mesure ? `${c.valeur} ${c.suffixe}` : 'pas encore mesuré'}. ${c.base}`);
  for (const l of d.lignes) lignes.push(`  · ${nom(l.client_id)} : ${l.texte}`);
  for (const l of m.lignes) lignes.push(`  · ${nom(l.client_id)} (${NOM_PHASE[l.phase]}) : ${l.texte}`);
  for (const l of v.lignes) lignes.push(`  · ${nom(l.client_id)} : ${l.code ? DIT_CODE[l.code].libelle : 'code pas noté'}${l.note ? ` (${l.note})` : ''}`);
  return lignes.join('\n');
}
