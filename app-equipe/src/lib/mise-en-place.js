// L'étape Mise en place du parcours : du plan validé par écrit à « Omega prêt chez le client » (06/12/2026, Teo : « go »).
// Sans réseau ni écran : l'état de chaque lot et ses critères de feu vert, la reprise des données, les agents à blanc,
// la recette, ce qu'on attend du client, le point de la semaine et le PV de recette. Les écrans sont dans
// src/v2/daliro/MiseEnPlaceEquipe.tsx ; la table est base/023_mise_en_place.sql.
//
// Conçue d'après les méthodes relevées le 06/12/2026 (intégrateurs d'ERP, prestataires de services, déploiement d'agents) :
//   un premier résultat vite, lot par lot, en commençant par celui qu'il a choisi ;
//   le paramétrage au standard d'abord, toute demande nouvelle chiffrée et validée par écrit avant d'être construite ;
//   ne reprendre que ce qui vit (tiers, articles, factures ouvertes une par une, stock, soldes de départ), l'historique
//     archivé, plusieurs essais contrôlés par des totaux qui doivent tomber juste, validés par le responsable chez lui ;
//   un référent par lot, son temps annoncé ; le paramétrage montré sur ses vrais cas ;
//   les agents d'abord à blanc, l'accord mesuré type de cas par type de cas, contre un seuil fixé avec lui ;
//   la recette jouée par son référent, un PV qui sépare les réserves bloquantes des autres ;
//   un feu vert sur critères, pas sur une date, avec un retour arrière prévu ;
//   un point par semaine et un journal tenu à deux (risques, actions, problèmes, décisions, demandes en plus).
// Les trois réglages fixés par Teo : le lot 1 visé à 30 jours au plus après « Plan validé », deux semaines à blanc,
// deux heures par semaine du référent.
//
// Claude prépare (ranger_mise_en_place) ; l'équipe seule note un fichier reçu, une validation, un PV signé, un chiffrage
// et le feu vert. Jamais de compte à rebours ni de « retard » : ce qui attend se dit, avec sa date.

import { ajouterJours, cleJour, ecartJours, jourMois, versDate } from './dates.js';
import { insecables } from './lancement.js';
import { etatRestitution, planArrete } from './restitution.js';

export const REGLAGES_MEP = { delaiLot1: 30, blancJours: 14, referentHeures: 2, attenteLongue: 14 };

/** Les données qu'on reprend : seulement ce qui vit. L'historique reste archivé (FEC du dernier exercice clos). */
export const DONNEES_TYPE = [
  { cle: 'clients', quoi: 'Les clients', fichier: 'Export des clients (Excel ou CSV)', controles: ['Nombre de clients actifs'] },
  { cle: 'fournisseurs', quoi: 'Les fournisseurs', fichier: 'Export des fournisseurs (Excel ou CSV)', controles: ['Nombre de fournisseurs actifs'] },
  { cle: 'articles', quoi: 'Les articles', fichier: 'Export des articles, avec prix et unités', controles: ["Nombre d'articles actifs"] },
  { cle: 'factures-clients', quoi: 'Les factures clients encore ouvertes', fichier: 'Balance âgée clients, facture par facture', controles: ['Nombre de factures ouvertes', 'Total dû par les clients'] },
  { cle: 'factures-fournisseurs', quoi: 'Les factures fournisseurs encore ouvertes', fichier: 'Balance âgée fournisseurs, facture par facture', controles: ['Nombre de factures ouvertes', 'Total dû aux fournisseurs'] },
  { cle: 'stock', quoi: 'Le stock', fichier: 'État du stock à date, article par article', controles: ['Articles en stock', 'Valeur du stock'] },
  { cle: 'soldes', quoi: 'Les soldes de départ', fichier: 'La balance générale à la veille du démarrage', controles: ['Total débit', 'Total crédit'] },
  { cle: 'fec', quoi: 'Le FEC du dernier exercice clos', fichier: 'Le FEC du dernier exercice clos', controles: ["Nombre d'écritures"] },
];

export const ETATS_DONNEE = [
  { cle: 'a_demander', libelle: 'À demander' },
  { cle: 'demande', libelle: 'Demandées, pas encore reçues' },
  { cle: 'recu', libelle: 'Reçues, à charger' },
  { cle: 'ecart', libelle: 'Chargées, totaux à rapprocher' },
  { cle: 'juste', libelle: 'Totaux justes, à faire valider' },
  { cle: 'valide', libelle: 'Validées' },
  { cle: 'sans_objet', libelle: 'Pas concernées' },
];

export const ETATS_PARAMETRAGE = [
  { cle: 'a_faire', libelle: 'À faire' },
  { cle: 'en_cours', libelle: 'En cours' },
  { cle: 'montre', libelle: 'Montré sur ses cas' },
  { cle: 'pret', libelle: 'Prêt' },
];

export const RESULTATS_SCENARIO = [
  { cle: 'reussi', libelle: 'Réussi' },
  { cle: 'reserve', libelle: 'Réserve' },
  { cle: 'echec', libelle: 'Échec' },
];

export const TYPES_JOURNAL = [
  { cle: 'risque', libelle: 'Risques', un: 'Risque' },
  { cle: 'action', libelle: 'Actions', un: 'Action' },
  { cle: 'probleme', libelle: 'Problèmes', un: 'Problème' },
  { cle: 'decision', libelle: 'Décisions', un: 'Décision' },
  { cle: 'demande', libelle: 'Demandes en plus', un: 'Demande en plus' },
];

const tableau = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const plein = (v) => typeof v === 'string' && v.trim() !== '';
const minuscule = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const sansPoint = (t) => String(t || '').trim().replace(/[.\s]+$/, '');
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
/** « 1er janvier », « 5 décembre » : la date telle qu'on l'écrit au client. */
export const leJour = (v) => (v ? jourMois(v).replace(/^1 /, '1er ') : '');
export const nouvelId = () => (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);

/** Un nombre tapé à la main (« 1 234,50 », « 12 400 € ») ; null s'il n'y en a pas. */
export function nombre(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (!plein(v)) return null;
  const n = Number(String(v).replace(/[\s  €]/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

export const miseEnPlaceDuClient = (mises, clientId) =>
  tableau(mises)
    .filter((m) => m.client_id === clientId && !m.supprime_le)
    .sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;

/** La ligne de la table, ses colonnes toujours présentes. */
export function lireMiseEnPlace(m) {
  if (!m) return null;
  return {
    ...m,
    lots: objet(m.lots),
    donnees: tableau(m.donnees),
    agents: tableau(m.agents),
    scenarios: tableau(m.scenarios),
    pv: objet(m.pv),
    journal: tableau(m.journal),
    points: tableau(m.points),
    facture_electronique: objet(m.facture_electronique),
    retour: objet(m.retour),
  };
}

export const suiviLot = (m, numero) => ({ parametrage: 'a_faire', seances: [], ...objet(objet(m?.lots)[numero]) });

/* ——— la reprise des données ——— */
export const dernierEssai = (d) => tableau(d?.essais).slice(-1)[0] || null;

/** Les totaux d'un essai tombent juste : chaque contrôle a ses deux nombres, égaux. */
export function essaiJuste(essai) {
  const c = tableau(essai?.controles);
  return c.length > 0 && c.every((x) => nombre(x.source) != null && nombre(x.source) === nombre(x.omega));
}

export function etatDonnee(d) {
  if (d?.sans_objet) return 'sans_objet';
  if (d?.valide_le) return 'valide';
  const e = dernierEssai(d);
  if (e) return essaiJuste(e) ? 'juste' : 'ecart';
  if (d?.recu_le) return 'recu';
  if (d?.demande_le) return 'demande';
  return 'a_demander';
}

/* ——— les agents à blanc ——— */
export function etatAgent(a, maintenant = new Date()) {
  const jours = a?.debut ? Math.max(0, -ecartJours(a.debut, maintenant)) : null;
  const seuil = nombre(a?.seuil);
  const cas = tableau(a?.cas).map((c) => {
    const accords = nombre(c.accords) || 0;
    const ecarts = nombre(c.ecarts) || 0;
    const total = accords + ecarts;
    return { ...c, accords, ecarts, total, taux: total ? Math.round((accords / total) * 100) : null };
  });
  const comptes = cas.filter((c) => c.total > 0);
  const sous = seuil == null ? [] : comptes.filter((c) => c.taux < seuil);
  const total = comptes.reduce((s, c) => s + c.total, 0);
  const accords = comptes.reduce((s, c) => s + c.accords, 0);
  const assez = jours != null && jours >= REGLAGES_MEP.blancJours;
  const pret = assez && seuil != null && comptes.length > 0 && sous.length === 0;
  const etat = !a?.debut ? 'a_lancer' : pret ? 'pret' : assez && seuil != null && comptes.length ? 'sous_seuil' : 'a_blanc';
  return { etat, jours, seuil, cas, sous, total, taux: total ? Math.round((accords / total) * 100) : null, pret };
}

/* ——— la recette ——— */
export function etatRecette(m, numero) {
  const sc = tableau(m?.scenarios).filter((s) => Number(s.lot) === Number(numero));
  const joues = sc.filter((s) => s.resultat);
  const echecs = sc.filter((s) => s.resultat === 'echec');
  const bloquantes = sc.filter((s) => s.resultat === 'reserve' && s.bloquante);
  const reserves = sc.filter((s) => s.resultat === 'reserve' && !s.bloquante);
  const jouee = sc.length > 0 && joues.length === sc.length;
  const propre = jouee && !echecs.length && !bloquantes.length;
  const pv = objet(objet(m?.pv)[numero]);
  return { scenarios: sc, joues, echecs, bloquantes, reserves, jouee, propre, pv, signe: Boolean(pv.signe_le) };
}

/* ——— le feu vert d'un lot : une courte liste objective ——— */
export function criteresLot(m, lot, maintenant = new Date()) {
  const n = lot.numero;
  const suivi = suiviLot(m, n);
  const liste = [];
  liste.push({
    cle: 'referent',
    libelle: 'Le référent est nommé, avec son créneau',
    ok: plein(lot.qui_client) && plein(suivi.creneau),
    nomme: plein(lot.qui_client),
    detail: plein(lot.qui_client) ? (plein(suivi.creneau) ? `${lot.qui_client}, ${suivi.creneau}` : `${lot.qui_client}, créneau à fixer`) : 'Personne de nommé chez lui',
  });
  if (n === 1) {
    const ds = tableau(m?.donnees).filter((d) => !d.sans_objet);
    const faites = ds.filter((d) => d.valide_le);
    liste.push({ cle: 'donnees', libelle: 'Ses données sont rapprochées et validées', ok: ds.length > 0 && faites.length === ds.length, detail: `${faites.length}/${ds.length} validées` });
  }
  liste.push({ cle: 'parametrage', libelle: 'Le paramétrage est montré sur ses cas et prêt', ok: suivi.parametrage === 'pret', detail: ETATS_PARAMETRAGE.find((x) => x.cle === suivi.parametrage)?.libelle || 'À faire' });
  const agents = tableau(m?.agents).filter((a) => Number(a.lot) === Number(n));
  const prets = agents.filter((a) => etatAgent(a, maintenant).pret);
  liste.push({
    cle: 'agents',
    libelle: `Les agents ont fait ${REGLAGES_MEP.blancJours / 7} semaines à blanc, au seuil`,
    ok: prets.length === agents.length,
    sans_objet: agents.length === 0,
    detail: agents.length ? `${prets.length}/${agents.length} prêts` : 'Aucun agent dans ce lot',
  });
  const rec = etatRecette(m, n);
  liste.push({
    cle: 'recette',
    libelle: 'La recette est jouée, sans échec ni réserve bloquante',
    ok: rec.propre,
    detail: rec.scenarios.length ? `${rec.joues.length}/${rec.scenarios.length} joués${rec.echecs.length ? `, ${pluriel(rec.echecs.length, 'échec', 'échecs')}` : ''}${rec.bloquantes.length ? `, ${pluriel(rec.bloquantes.length, 'réserve bloquante', 'réserves bloquantes')}` : ''}` : 'Aucun scénario écrit',
  });
  liste.push({ cle: 'pv', libelle: 'Le PV de recette est signé', ok: rec.signe, detail: rec.signe ? `Signé, noté le ${leJour(rec.pv.signe_le)}` : rec.pv.envoye_le ? `Envoyé le ${leJour(rec.pv.envoye_le)}` : 'Pas encore envoyé' });
  if (n === 1) {
    const fe = objet(m?.facture_electronique);
    liste.push({ cle: 'facture', libelle: 'Sa plateforme de facturation électronique est vérifiée', ok: Boolean(fe.verifie_le), detail: fe.verifie_le ? fe.plateforme || 'Vérifiée' : 'Réception obligatoire depuis le 1er septembre 2026' });
    const rt = objet(m?.retour);
    liste.push({ cle: 'retour', libelle: "Le retour arrière est prévu (l'ancien logiciel en lecture, le FEC archivé)", ok: Boolean(rt.prevu_le), detail: rt.prevu_le ? `Prévu, noté le ${leJour(rt.prevu_le)}` : 'À prévoir' });
  }
  return liste;
}

/** La phrase de ce qui reste à faire pour un lot, dans l'ordre du travail. */
function suiteLot(m, lot, criteres, maintenant) {
  const manque = criteres.find((c) => !c.ok);
  if (!manque) return `Donner le feu vert du lot ${lot.numero}`;
  if (manque.cle === 'referent') return plein(lot.qui_client) ? `Fixer le créneau du référent du lot ${lot.numero}` : `Nommer le référent du lot ${lot.numero}`;
  if (manque.cle === 'donnees') {
    const ds = tableau(m?.donnees).map((d) => etatDonnee(d));
    if (ds.includes('a_demander')) return 'Demander ses fichiers';
    if (ds.includes('recu') || ds.includes('ecart')) return "Charger ses données jusqu'à des totaux justes";
    if (ds.includes('juste')) return 'Faire valider ses données';
    return 'En attente de ses fichiers';
  }
  if (manque.cle === 'parametrage') return `Paramétrer le lot ${lot.numero} et le montrer sur ses cas`;
  if (manque.cle === 'agents') {
    const a = tableau(m?.agents).filter((x) => Number(x.lot) === Number(lot.numero)).map((x) => ({ x, e: etatAgent(x, maintenant) })).find((y) => !y.e.pret);
    if (!a) return `Agents du lot ${lot.numero}`;
    if (a.e.etat === 'a_lancer') return `Lancer à blanc : ${a.x.nom}`;
    if (a.e.seuil == null) return `Fixer avec lui le seuil de ${a.x.nom}`;
    if (a.e.etat === 'sous_seuil') return `${a.x.nom} sous le seuil : corriger, puis comparer encore`;
    return `${a.x.nom} à blanc : ${a.e.jours} jours sur ${REGLAGES_MEP.blancJours}`;
  }
  if (manque.cle === 'recette') return `Faire jouer la recette du lot ${lot.numero}`;
  if (manque.cle === 'pv') return etatRecette(m, lot.numero).pv.envoye_le ? `En attente du PV signé du lot ${lot.numero}` : `Envoyer le PV de recette du lot ${lot.numero}`;
  if (manque.cle === 'facture') return 'Vérifier sa plateforme de facturation électronique';
  return 'Prévoir le retour arrière';
}

/** Ce qui vient pour un lot, dit au client (le point de la semaine). */
function suiteClient(m, criteres, maintenant, numero) {
  const manque = criteres.find((c) => !c.ok);
  if (!manque) return 'le feu vert pour le démarrage';
  if (manque.cle === 'referent') return manque.nomme ? "convenir avec votre référent d'un créneau chaque semaine" : 'nommer votre référent pour ce lot';
  if (manque.cle === 'donnees') {
    const ds = tableau(m?.donnees).map((d) => etatDonnee(d));
    if (ds.includes('a_demander')) return 'la liste des fichiers que nous vous demandons';
    if (ds.includes('recu') || ds.includes('ecart')) return "le chargement de vos données, jusqu'à des totaux identiques à ceux de votre logiciel actuel";
    if (ds.includes('juste')) return 'la validation de vos données';
    return 'la réception de vos fichiers';
  }
  if (manque.cle === 'parametrage') return 'le paramétrage, montré sur vos propres cas';
  if (manque.cle === 'agents') {
    const es = tableau(m?.agents).filter((x) => Number(x.lot) === Number(numero)).map((x) => etatAgent(x, maintenant));
    if (es.some((x) => x.etat !== 'a_lancer' && x.seuil == null)) return 'fixer ensemble le niveau attendu des agents';
    if (es.some((x) => x.etat === 'sous_seuil')) return 'les agents, ajustés puis comparés de nouveau à votre travail';
    return 'les agents, qui préparent à blanc sans rien envoyer';
  }
  if (manque.cle === 'recette') return 'la recette, jouée par votre référent';
  if (manque.cle === 'pv') return 'la validation du procès-verbal de recette';
  if (manque.cle === 'facture') return 'la vérification du raccordement à votre plateforme de facturation électronique';
  return "le plan de retour arrière, en gardant l'accès en lecture à votre logiciel actuel";
}

/**
 * Où en est la mise en place : { restitution, synthese, validation, mep, lots, vise, prochaine, attentes, enCours }.
 * Chaque lot : celui du plan arrêté en réunion, plus { suivi, criteres, faits, total, pct, feuVert, suite }.
 */
export function etatMiseEnPlace(client, { audits = [], syntheses = [], missions = [], mises = [] } = {}, maintenant = new Date()) {
  const r = etatRestitution(client, { audits, syntheses, missions });
  const validation = r.validation || {};
  const mep = lireMiseEnPlace(miseEnPlaceDuClient(mises, client?.id));
  const plan = r.synthese && r.fiche ? planArrete(r.synthese, r.fiche.reponses || {}) : [];
  const lots = plan.map((l) => {
    const criteres = criteresLot(mep, l, maintenant);
    const comptes = criteres.filter((c) => !c.sans_objet);
    const faits = comptes.filter((c) => c.ok).length;
    const feuVert = objet(suiviLot(mep, l.numero).feu_vert);
    return {
      ...l,
      suivi: suiviLot(mep, l.numero),
      criteres,
      faits,
      total: comptes.length,
      pct: comptes.length ? Math.round((faits / comptes.length) * 100) : 0,
      feuVert: feuVert.le ? feuVert : null,
      pret: criteres.every((c) => c.ok),
      suite: feuVert.le ? `Feu vert donné le ${leJour(feuVert.le)}` : suiteLot(mep, l, criteres, maintenant),
      suiteClient: feuVert.le ? 'le démarrage' : suiteClient(mep, criteres, maintenant, l.numero),
    };
  });
  const vise = validation.le ? cleJour(ajouterJours(versDate(validation.le), REGLAGES_MEP.delaiLot1)) : null;
  const enCours = lots.find((l) => !l.feuVert) || null;
  const prochaine = !validation.le
    ? 'Le plan doit être validé par écrit'
    : !mep
      ? 'Préparer la mise en place'
      : lots[0]?.feuVert
        ? enCours
          ? enCours.suite
          : 'Tous les lots ont leur feu vert'
        : lots[0]
          ? lots[0].suite
          : 'Le plan arrêté en réunion n’a aucun lot';
  return { restitution: r, synthese: r.synthese, validation, mep, lots, vise, enCours, prochaine, attentes: attentes(mep, lots, maintenant) };
}

/** Ce que la mise en place attend de son côté, chaque point avec sa date ; « longue » au-delà de deux semaines. */
export function attentes(mep, lots = [], maintenant = new Date()) {
  if (!mep) return [];
  const liste = [];
  const pousser = (texte, depuis) => {
    const jours = depuis ? Math.max(0, -ecartJours(depuis, maintenant)) : 0;
    liste.push({ texte, depuis, longue: jours >= REGLAGES_MEP.attenteLongue });
  };
  for (const d of mep.donnees) {
    const e = etatDonnee(d);
    if (e === 'demande') pousser(`À nous transmettre : ${minuscule(d.fichier || d.quoi)}${plein(d.qui) ? `, par ${d.qui}` : ''}`, d.demande_le);
    if (e === 'juste') pousser(`Votre validation : ${minuscule(d.quoi)}, dont les totaux sont identiques dans les deux logiciels`, dernierEssai(d)?.le);
  }
  for (const l of lots) {
    if (l.feuVert) continue;
    const rec = etatRecette(mep, l.numero);
    if (l.suivi.parametrage === 'pret' && rec.scenarios.length && !rec.jouee) pousser(`La recette du lot ${l.numero} à jouer par ${l.qui_client || 'son référent'}`, l.suivi.pret_le);
    if (rec.pv.envoye_le && !rec.signe) pousser(`Le procès-verbal de recette du lot ${l.numero}, à valider`, rec.pv.envoye_le);
  }
  for (const a of mep.agents) {
    if (a.debut && nombre(a.seuil) == null) pousser(`Le seuil à fixer ensemble pour ${a.nom}`, a.debut);
  }
  for (const j of mep.journal) {
    if (j.type === 'demande' && !j.clos_le && nombre(j.montant) != null && !j.validee_le) pousser(`Votre accord écrit sur la demande « ${j.texte} »`, j.chiffre_le);
  }
  return liste;
}

/* ——— préparer : ce qu'on pose quand on crée la mise en place ——— */
export function preparerMiseEnPlace({ synthese, plan = [] }) {
  const s = synthese || {};
  const circuits = tableau(s.circuits);
  const donnees = DONNEES_TYPE.map((t) => ({ id: nouvelId(), cle: t.cle, quoi: t.quoi, fichier: t.fichier, qui: '', essais: [], controles: t.controles }));
  const scenarios = [];
  for (const l of plan) {
    for (const p of l.problemes) {
      const etapes = circuits
        .flatMap((c) => tableau(c.etapes).filter((e) => tableau(e.problemes).includes(p.code)).map((e) => [e.etape, e.qui].filter(Boolean).join(' · ')))
        .filter(Boolean);
      scenarios.push({
        id: nouvelId(),
        lot: l.numero,
        code: p.code,
        titre: p.titre,
        etapes: etapes.join(' → '),
        attendu: p.recoit || '',
        cree_le: new Date().toISOString(),
      });
    }
  }
  const lots = Object.fromEntries(plan.map((l) => [l.numero, { parametrage: 'a_faire', seances: [] }]));
  return { synthese_id: s.id || null, lots, donnees, scenarios, agents: [], journal: [], points: [], pv: {}, facture_electronique: {}, retour: {} };
}

/* ——— les mails, préparés pour Mail, que Teo relit et envoie lui-même ——— */
const prenomDe = (client) => String(client?.contact || '').trim().split(/\s+/)[0] || '';
const dansLaSemaine = (v, maintenant) => v && -ecartJours(v, maintenant) >= 0 && -ecartJours(v, maintenant) < 7;

/** Le lundi de la semaine, en date ISO (AAAA-MM-JJ). */
export function lundi(maintenant = new Date()) {
  const d = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate() - ((maintenant.getDay() + 6) % 7));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function faitCetteSemaine(mep, lots = [], maintenant = new Date()) {
  if (!mep) return [];
  const liste = [];
  for (const d of mep.donnees) {
    if (dansLaSemaine(d.valide_le, maintenant)) liste.push(`Données validées : ${minuscule(d.quoi)}`);
    else if (tableau(d.essais).some((e) => dansLaSemaine(e.le, maintenant))) liste.push(`Chargement dans Omega : ${minuscule(d.quoi)}${essaiJuste(dernierEssai(d)) ? ', totaux identiques dans les deux logiciels' : ', totaux en cours de rapprochement'}`);
    else if (dansLaSemaine(d.recu_le, maintenant)) liste.push(`Fichier reçu : ${minuscule(d.quoi)}`);
  }
  for (const l of lots) {
    const seances = tableau(l.suivi.seances).filter((x) => dansLaSemaine(x.le, maintenant));
    if (seances.length) liste.push(`Lot ${l.numero} : paramétrage montré sur vos cas${seances.length > 1 ? ` (${seances.length} séances)` : ''}`);
    const joues = etatRecette(mep, l.numero).scenarios.filter((x) => dansLaSemaine(x.joue_le, maintenant));
    if (joues.length) liste.push(`Lot ${l.numero} : ${pluriel(joues.length, 'scénario de recette joué', 'scénarios de recette joués')}`);
    if (dansLaSemaine(etatRecette(mep, l.numero).pv.signe_le, maintenant)) liste.push(`Lot ${l.numero} : procès-verbal de recette validé`);
    if (l.feuVert && dansLaSemaine(l.feuVert.le, maintenant)) liste.push(`Lot ${l.numero} : feu vert pour le démarrage`);
  }
  for (const a of mep.agents) if (dansLaSemaine(a.debut, maintenant)) liste.push(`${a.nom} : lancé à blanc, sans rien envoyer`);
  return liste;
}

export function mailPointSemaine({ client, e, signataire = '', maintenant = new Date() }) {
  const mep = e.mep;
  const lots = e.lots || [];
  const fait = faitCetteSemaine(mep, lots, maintenant);
  const att = e.attentes || [];
  const decisions = tableau(mep?.journal).filter((j) => j.type === 'decision' && dansLaSemaine(j.cree_le, maintenant));
  const demandes = tableau(mep?.journal).filter((j) => j.type === 'demande' && !j.clos_le && !j.validee_le && nombre(j.montant) != null);
  const prenom = prenomDe(client);

  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push('Voici le point de la semaine sur la mise en place d’Omega.');
  blocs.push(['Ce qui a avancé cette semaine', ...(fait.length ? fait.map((x) => `- ${x}`) : ['- Nous avons poursuivi le paramétrage.'])].join('\n'));
  const vient = lots
    .filter((l) => !l.feuVert)
    .slice(0, 3)
    .map((l) => `- Lot ${l.numero} · ${l.nom} : ${l.suiteClient}`);
  if (vient.length) blocs.push(['Ce qui vient', ...vient].join('\n'));
  if (att.length) {
    /* relu le 06/12 : ni la date de chaque attente ni « ce qui retient le démarrage » (une liste de reproches) ; l'ancienneté reste dans l'app */
    blocs.push(['Ce que nous attendons de votre côté', ...att.map((a) => `- ${a.texte}`)].join('\n'));
  }
  if (decisions.length) blocs.push(['Les décisions prises', ...decisions.map((d) => `- ${d.texte}`)].join('\n'));
  if (demandes.length)
    blocs.push(
      [
        'Les demandes en plus du plan',
        ...demandes.map((d) => `- ${d.texte} : ${Number(nombre(d.montant)).toLocaleString('fr-FR')} € HT`),
        'Nous construisons chaque demande dès votre accord écrit ; une réponse à ce message suffit.',
      ].join('\n'),
    );
  const referents = lots.filter((l) => !l.feuVert && plein(l.qui_client) && plein(l.suivi.creneau));
  if (referents.length === 1) blocs.push(`Notre prochain point avec ${referents[0].qui_client} : ${sansPoint(referents[0].suivi.creneau)}.`);
  else if (referents.length) blocs.push(`Nos prochains points : ${referents.map((l) => `${l.qui_client} (${sansPoint(l.suivi.creneau)})`).join(', ')}.`);
  blocs.push(['Bien à vous,', signataire].filter(Boolean).join('\n'));
  const objetMail = `Mise en place d’Omega${client?.nom ? ` chez ${client.nom}` : ''} : le point de la semaine du ${leJour(lundi(maintenant))}`;
  return { objet: insecables(objetMail), texte: insecables(blocs.join('\n\n')) };
}

export function mailPV({ client, e, numero, signataire = '' }) {
  const lot = (e.lots || []).find((l) => Number(l.numero) === Number(numero));
  const rec = etatRecette(e.mep, numero);
  const prenom = prenomDe(client);
  const derniers = rec.scenarios.map((x) => x.joue_le).filter(Boolean).sort();
  const quand = derniers.length ? leJour(derniers[derniers.length - 1]) : null;
  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push(
    `${lot?.qui_client ? `${lot.qui_client} a terminé` : 'Votre équipe a terminé'} les scénarios de recette du lot ${numero}${lot?.nom ? ` (${minuscule(lot.nom)})` : ''}${quand ? ` le ${quand}` : ''}. Voici le procès-verbal.`,
  );
  blocs.push(
    [
      'Les scénarios joués',
      ...rec.scenarios.map((x) => `- ${sansPoint(x.attendu || x.titre)} : ${x.resultat === 'reussi' ? 'réussi' : x.resultat === 'reserve' ? `réussi avec une réserve${x.note ? ` (${minuscule(x.note)})` : ''}` : 'à rejouer'}`),
    ].join('\n'),
  );
  if (rec.reserves.length)
    blocs.push(
      rec.reserves.length > 1
        ? `Ces ${rec.reserves.length} réserves ne bloquent pas le démarrage : nous les corrigeons et vous prévenons à mesure qu'elles sont levées.`
        : "Cette réserve ne bloque pas le démarrage : nous la corrigeons et vous prévenons dès qu'elle est levée.",
    );
  /* tant qu'un scénario reste à rejouer, on ne demande pas de valider le PV ni n'annonce le démarrage */
  if (rec.propre) blocs.push('Si ce procès-verbal vous convient, une simple réponse à ce message suffit pour le valider ; le lot pourra alors démarrer.');
  blocs.push(['Bien à vous,', signataire].filter(Boolean).join('\n'));
  const objetMail = `Recette du lot ${numero}${client?.nom ? ` chez ${client.nom}` : ''} : le procès-verbal`;
  return { objet: insecables(objetMail), texte: insecables(blocs.join('\n\n')) };
}
