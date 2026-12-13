// Le point sur l'affaire (07/12/2026, Teo, de l'onglet Activité de la fiche : « ce qui est affiché, ça me sert à rien »).
// L'onglet ne raconte plus ce qui s'est passé : il dit où en est l'affaire et quel est le prochain geste.
// Sans réseau ni écran ; lu par src/v2/pages/PointAffaire.tsx, posé sur le « Point du matin » d'espace2.
//
// D'où viennent les blocs (corpus de veille, OMEGA/veille/videos/<id>/fiche.md) :
//   · à regarder en premier, chaude ou à risque : Ben AI, « Claude Cowork Just Changed Sales Forever » (19/03/2026),
//     « Pipeline Review » : croiser le CRM, les mails et les transcriptions pour signaler les affaires à risque ;
//   · le brief (dernier échange, ce qui est promis, ce qu'on ne sait pas) : même vidéo, « Call Prep », et theyo,
//     « Comprendre les Agents IA en 10 minutes » (11/06/2025) ;
//   · le silence : Dan Martell, « 7 Insane Use Cases For Manus AI » (26/03/2026), les affaires sans activité ;
//   · le compte des relances : Nate Herk, « I've Built 500 AI Workflows... » (30/03/2026).
//
// Rien n'est inventé : chaque ligne vient d'un champ rangé dans l'app (plan d'action du compte rendu, proposition,
// rendez-vous, suivi, relances, prochaine action de la fiche). Un bloc sans donnée reste vide et le dit.
import { lireFiche, sansGras } from './audit.js';
import { etapeCompteRendu, plat } from './compte-rendu.js';
import { cleJour, ecartJours, echeance, heure, jourBref, jourCourt, versDate } from './dates.js';
import { phaseProposition, pointsATrancher, resteATrancher } from './proposition.js';
import { propositionRetenue } from './promis-mesure.js';
import { palierDepuis } from './relances.js';

/** Sans échange depuis ce nombre de jours, et sans rendez-vous à venir, l'affaire se signale. C'est le dernier palier des relances (J+14). */
export const SILENCE_JOURS = 14;
/** Le nombre de lignes de « Depuis le dernier échange ». */
export const DEPUIS_MAX = 5;

const tableau = (v) => (Array.isArray(v) ? v : []);
/** « 4/12 » : le repère de droite d'une ligne. Dans le Point du matin il cède la place au titre et se coupe à 3,5 em : il reste court. */
export function repere(valeur) {
  const d = versDate(valeur);
  return `${d.getDate()}/${String(d.getMonth() + 1).padStart(2, '0')}`;
}
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const premiereLigne = (texte) => String(texte || '').split('\n').map((l) => l.trim()).find(Boolean) || '';
const recent = (champ) => (a, b) => String(b[champ] || '').localeCompare(String(a[champ] || ''));
const VERDICTS = { chaud: 'Chaude', tiede: 'Tiède', froid: 'Froide' };
/** Les statuts d'une fiche en cours de vente : ailleurs (perdue, cliente), le silence n'est pas un signal. */
const EN_VENTE = ['contacte', 'rdv', 'pilote'];

/** Les lignes ouvertes des plans d'action des comptes rendus, d'un côté (« omega » ou « client »), les plus pressées d'abord. */
function lignesDuPlan(comptesRendus, cote, jour) {
  const lignes = [];
  for (const cr of comptesRendus) {
    for (const l of tableau(cr.plan)) {
      if (!l || l.fait_le || !String(l.quoi || '').trim() || (l.cote === 'client' ? 'client' : 'omega') !== cote) continue;
      const retard = Boolean(l.echeance && l.echeance < jour);
      lignes.push({
        id: `${cr.id}:${l.id}`,
        cr_id: cr.id,
        ligne_id: l.id,
        texte: String(l.quoi).trim(),
        qui: String(l.qui || '').trim() || null,
        echeance: l.echeance || null,
        meta: l.echeance ? repere(l.echeance) : 'à caler',
        detail: l.echeance ? `pour le ${jourBref(l.echeance)}${retard ? ', en retard' : ''}` : 'sans date',
        retard,
      });
    }
  }
  // Les lignes datées d'abord, de la plus ancienne à la plus lointaine ; « à caler » ensuite.
  return lignes.sort((a, b) => String(a.echeance || '9999').localeCompare(String(b.echeance || '9999')));
}

/** Les points de la carte « Ce qu'on ne sait toujours pas » du compte rendu ; null quand le compte rendu n'a pas cette carte. */
export function inconnusDuCompteRendu(cr) {
  if (!cr?.contenu) return null;
  const carte = lireFiche(cr.contenu, { lecture: true }).find((c) => /ne sait (toujours )?pas/.test(plat(c.titre)));
  if (!carte) return null;
  return carte.elements
    .filter((e) => e.type === 'info' && String(e.texte || '').trim())
    .map((e, i) => ({ id: `inconnu-${i}`, texte: sansGras(e.texte).trim() }));
}

/** Le dernier échange avec le client : un rendez-vous passé, un appel noté au suivi ou une relance faite. */
function dernierEchange({ rdv, suivi, relances }, maintenant) {
  const candidats = [];
  for (const r of rdv) {
    if (r.annule_le || r.supprime_le || new Date(r.debut) > maintenant) continue;
    // Un rappel à faire n'est pas un échange tant qu'il n'est pas marqué fait.
    if (r.type === 'recontact' && !r.fait) continue;
    candidats.push({ sorte: 'rdv', le: r.debut, libelle: r.titre || 'Rendez-vous', rdv_id: r.id });
  }
  for (const s of suivi) {
    if (s.type === 'appel' && s.date_le) candidats.push({ sorte: 'appel', le: s.date_le, libelle: premiereLigne(s.contenu) || 'Appel' });
  }
  for (const r of relances) {
    if (r.statut === 'faite' && r.faite_le) candidats.push({ sorte: 'relance', le: r.faite_le, libelle: 'Relance' });
  }
  const dernier = candidats.sort((a, b) => new Date(b.le) - new Date(a.le))[0] || null;
  return dernier ? { ...dernier, jours: Math.max(0, -ecartJours(dernier.le, maintenant)), quand: jourCourt(dernier.le) } : null;
}

/**
 * Le point sur l'affaire d'un client.
 * @param {{ client: object, dossier: object, suivi?: object[], relances?: object[], maintenant?: Date }} donnees
 *   dossier : { rdv, comptesRendus, propositions } de la fiche ; relances : celles de l'app (toutes, ou celles du client).
 */
export function pointAffaire({ client, dossier = {}, suivi = [], relances = [], maintenant = new Date() }) {
  const jour = cleJour(maintenant);
  const rdv = tableau(dossier.rdv).filter((r) => !r.supprime_le);
  const comptesRendus = tableau(dossier.comptesRendus).filter((c) => !c.supprime_le).sort(recent('cree_le'));
  const cr = comptesRendus[0] || null;
  const proposition = propositionRetenue(dossier.propositions);
  const duClient = tableau(relances).filter((r) => r.client_id === client.id);
  const entrees = tableau(suivi).filter((s) => !s.supprime_le).sort(recent('date_le'));

  const promis = lignesDuPlan(comptesRendus, 'omega', jour);
  const attendu = lignesDuPlan(comptesRendus, 'client', jour);
  const dernier = dernierEchange({ rdv, suivi: entrees, relances: duClient }, maintenant);
  const aVenir = rdv
    .filter((r) => !r.annule_le && new Date(r.debut) > maintenant)
    .sort((a, b) => new Date(a.debut) - new Date(b.debut))[0] || null;

  // ——— La prochaine action de la fiche ———
  const actionLe = client.prochaine_action_le || null;
  const actionEnRetard = Boolean(client.prochaine_action && actionLe && actionLe < jour);
  const geste = client.prochaine_action
    ? {
        texte: premiereLigne(client.prochaine_action),
        complet: client.prochaine_action,
        meta: actionLe ? repere(actionLe) : null,
        detail: actionLe ? echeance(actionLe) : 'sans échéance',
        retard: actionEnRetard,
      }
    : null;

  // ——— À regarder en premier : ce qui met l'affaire en danger, le plus grave d'abord ———
  const premier = [];
  // Le prochain geste ouvre la carte, en retard ou non : c'est la première chose à regarder.
  if (geste) premier.push({ id: 'geste', geste: true, texte: geste.texte, complet: geste.complet, meta: geste.meta, detail: geste.detail, retard: geste.retard, vers: null });
  const promisEnRetard = promis.filter((l) => l.retard);
  if (promisEnRetard.length) {
    premier.push({
      id: 'promis',
      texte: promisEnRetard.length === 1 ? `Promis et pas fait : ${promisEnRetard[0].texte}` : `${promisEnRetard.length} choses promises et pas faites`,
      meta: repere(promisEnRetard[0].echeance),
      detail: `promis pour le ${jourBref(promisEnRetard[0].echeance)}`,
      retard: true,
      vers: { onglet: 'compte-rendu', cr: promisEnRetard[0].cr_id },
    });
  }
  const etapeCr = cr ? etapeCompteRendu(cr) : null;
  if (etapeCr === 'a_relire') {
    premier.push({ id: 'cr', texte: 'Compte rendu à relire', meta: cr.cree_le ? repere(cr.cree_le) : null, detail: cr.cree_le ? `écrit le ${jourBref(cr.cree_le)}` : null, retard: false, vers: { onglet: 'compte-rendu', cr: cr.id } });
  } else if (etapeCr === 'a_envoyer') {
    premier.push({ id: 'cr', texte: 'Mail de suivi à envoyer', meta: cr.relu_le ? repere(cr.relu_le) : null, detail: cr.relu_le ? `relu le ${jourBref(cr.relu_le)}` : null, retard: false, vers: { onglet: 'compte-rendu', cr: cr.id } });
  }
  const phase = proposition ? phaseProposition(proposition) : null;
  const palier = phase === 'envoyee' && !['client', 'pilote'].includes(client.statut) ? palierDepuis(proposition.envoyee_le, jour) : null;
  if (phase === 'a-valider') {
    const reste = resteATrancher(pointsATrancher(proposition));
    premier.push({ id: 'proposition', texte: 'Proposition à valider', meta: reste ? `${reste} à trancher` : null, detail: reste ? pluriel(reste, 'point à trancher', 'points à trancher') : null, retard: false, vers: { onglet: 'proposition', prop: proposition.id } });
  } else if (phase === 'validee') {
    premier.push({ id: 'proposition', texte: 'Proposition validée, pas encore envoyée', meta: repere(proposition.validee_le), detail: `validée le ${jourBref(proposition.validee_le)}`, retard: false, vers: { onglet: 'proposition', prop: proposition.id } });
  } else if (palier) {
    premier.push({ id: 'proposition', texte: 'Proposition envoyée, sans réponse', meta: palier.palier, detail: `envoyée il y a ${palier.depuis} j`, retard: true, vers: { onglet: 'proposition', prop: proposition.id } });
  }
  const attenduEnRetard = attendu.filter((l) => l.retard);
  if (attenduEnRetard.length) {
    premier.push({
      id: 'attendu',
      texte: attenduEnRetard.length === 1 ? `Il devait : ${attenduEnRetard[0].texte}` : `${attenduEnRetard.length} choses attendues de lui, en retard`,
      meta: repere(attenduEnRetard[0].echeance),
      detail: `attendu pour le ${jourBref(attenduEnRetard[0].echeance)}`,
      retard: true,
      vers: { onglet: 'compte-rendu', cr: attenduEnRetard[0].cr_id },
    });
  }
  const silence = Boolean(dernier && !aVenir && EN_VENTE.includes(client.statut) && dernier.jours >= SILENCE_JOURS);
  if (silence) {
    premier.push({ id: 'silence', texte: `Aucun échange depuis ${dernier.jours} jours`, meta: repere(dernier.le), detail: `dernier échange : ${dernier.quand.toLowerCase()}`, retard: true, vers: null });
  }
  if (!geste && EN_VENTE.includes(client.statut)) {
    premier.push({ id: 'sans-action', texte: 'Aucune prochaine action notée', meta: null, retard: false, vers: null });
  }

  // ——— Le verdict : à risque dès qu'une ligne est en retard ; sinon celui du dernier compte rendu ———
  const verdict = premier.some((s) => s.retard)
    ? { cle: 'risque', libelle: 'À risque' }
    : cr && VERDICTS[cr.verdict]
      ? { cle: cr.verdict, libelle: VERDICTS[cr.verdict] }
      : null;

  // ——— À qui est la balle ———
  const aNous = promis.length + (phase === 'a-valider' || phase === 'validee' ? 1 : 0) + (etapeCr === 'a_envoyer' ? 1 : 0);
  const aLui = attendu.length + (palier ? 1 : 0);
  const balle = aNous
    ? { a: 'nous', phrase: `À nous : ${pluriel(aNous, 'chose à lui rendre', 'choses à lui rendre')}` }
    : aLui
      ? { a: 'lui', phrase: `À lui : ${pluriel(aLui, 'chose attendue', 'choses attendues')}` }
      : { a: null, phrase: 'Rien n’attend, ni chez nous ni chez lui' };

  // ——— Depuis le dernier échange : ce qui a été noté au suivi après le dernier rendez-vous ———
  const dernierRdv = rdv
    .filter((r) => !r.annule_le && new Date(r.debut) <= maintenant && (r.type !== 'recontact' || r.fait))
    .sort((a, b) => new Date(b.debut) - new Date(a.debut))[0] || null;
  const depuis = entrees
    .filter((s) => !dernierRdv || new Date(s.date_le) > new Date(dernierRdv.debut))
    .slice(0, DEPUIS_MAX)
    .map((s) => ({ id: s.id, type: s.type, texte: premiereLigne(s.contenu) || 'sans texte', complet: s.contenu || '', meta: s.date_le ? repere(s.date_le) : null }));

  // ——— Les relances ———
  const faites = duClient.filter((r) => r.statut === 'faite' && r.faite_le).sort(recent('faite_le'));

  return {
    verdict,
    premier,
    depuis,
    depuisQuoi: dernierRdv ? { titre: dernierRdv.titre || 'Rendez-vous', quand: jourCourt(dernierRdv.debut) } : null,
    promis,
    attendu,
    inconnus: inconnusDuCompteRendu(cr),
    balle,
    dernier,
    aVenir: aVenir ? { id: aVenir.id, titre: aVenir.titre || 'Rendez-vous', quand: `${jourCourt(aVenir.debut)}, ${heure(aVenir.debut)}` } : null,
    relances: { faites: faites.length, derniere: faites[0] ? jourBref(faites[0].faite_le) : null },
    geste,
    cr: cr ? { id: cr.id, titre: cr.titre || 'Compte rendu' } : null,
    proposition: proposition ? { id: proposition.id, phase } : null,
  };
}
