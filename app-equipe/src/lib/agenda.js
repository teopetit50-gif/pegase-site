/* ══════════════════════════════════════════════════════════════════════
   L'agenda des rendez-vous (07/12/2026) : ce que l'app sait de chaque
   rendez-vous avant, pendant et après, pour la page Agenda qui remplace la
   section Travail (src/v2/teo/AgendaEquipe.tsx).

   Teo : « si je construis un agenda pour les rendez-vous qui remplacera la
   page travail, on devrait mettre quoi dedans ? », puis « Oui, construis-le ».

   Rien n'est inventé : chaque fait vient d'une table déjà rangée (fiches
   d'audit, transcriptions, comptes rendus, relances) et des règles déjà
   écrites ailleurs (parcours.js pour le R1 et la R2, compte-rendu.js pour ce
   qui reste à boucler). Rien ne part seul : le rappel du rendez-vous est un
   brouillon que la personne relit et envoie elle-même de la page Mail.
   ══════════════════════════════════════════════════════════════════════ */

import { estFicheLancement, estFicheR2, estFicheRestitution } from './audit.js';
import { comptesRendusAFaire, compteRenduDuRdv, echeanceCompteRendu, etapeCompteRendu, ETAPES_CR, rebours } from './compte-rendu.js';
import { finRdv, heure, jourLong } from './dates.js';
import { dossiers, faitsDuDossier } from './parcours.js';
import { etatSalleR2 } from './r2.js';
import { aDesNotesSalle, AXES, CLE, etatSalle } from './salle.js';

/** Une fiche se prépare dans la semaine qui précède le rendez-vous (skill fiche-audit : la veille au plus tard). */
export const JOURS_PREPARATION = 7;
/** La salle s'ouvre un quart d'heure avant et reste « en cours » une demi-heure après la fin prévue. */
const AVANT_MIN = 15;
const APRES_MIN = 30;
const PROSPECTS = ['nouveau', 'contacte', 'rdv'];

/** Les quatre rendez-vous qui ont une fiche dans l'app, et où elle s'ouvre. */
export const ETAPES_RDV = {
  r1: { libelle: 'R1', fiche: 'Fiche d’audit', etape: 'r1' },
  r2: { libelle: 'R2', fiche: 'Fiche R2', etape: 'r2' },
  lancement: { libelle: 'Lancement', fiche: 'Fiche de lancement', etape: 'lancement' },
  restitution: { libelle: 'Restitution', fiche: 'Fiche de restitution', etape: 'restitution' },
};

/** Où en est la fiche d'un rendez-vous. */
export const ETATS_FICHE = {
  'a-preparer': { texte: 'Fiche à préparer', teinte: 'ambre' },
  prete: { texte: 'Fiche prête', teinte: 'vert' },
  notee: { texte: 'Notes prises', teinte: 'vert' },
};

const cleDeFiche = (a) => (estFicheR2(a) ? 'r2' : estFicheLancement(a) ? 'lancement' : estFicheRestitution(a) ? 'restitution' : 'r1');
const recentes = (a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0);
/* une fiche créée depuis la page vierge garde la trame : elle n'est pas préparée tant que rien n'y est noté */
const trameVierge = (a) => /Cette fiche est vierge/.test(a?.contenu || '');
/* la fiche d'une étape, si elle n'est pas déjà celle d'un autre rendez-vous */
const libre = (a, r) => (a && (!a.rdv_id || a.rdv_id === r.id) ? a : null);

function etapeEtFiche(r, client, dossier, f) {
  const audits = dossier.audits.filter((a) => !a.supprime_le);
  const liee = audits.find((a) => a.rdv_id === r.id);
  if (liee) return { cle: cleDeFiche(liee), fiche: liee };
  const t = r.titre || '';
  let cle = /\bR[23]\b/i.test(t) ? 'r2' : /\bR1\b/i.test(t) ? 'r1' : /lancement/i.test(t) ? 'lancement' : /restitution/i.test(t) ? 'restitution' : null;
  if (!cle && [f.r2Prevue, f.r2Passee].some((x) => x?.id === r.id)) cle = 'r2';
  if (!cle && [f.r1Prevu, f.r1Passe].some((x) => x?.id === r.id)) cle = 'r1';
  /* un prospect qui n'a pas encore eu son R1 : son prochain rendez-vous est le R1 */
  if (!cle && client && PROSPECTS.includes(client.statut) && !f.r1Passe && !f.cr && f.prochainRdv?.id === r.id) cle = 'r1';
  if (!cle) return { cle: null, fiche: null };
  const parCle = {
    r1: () => libre(f.auditR1, r),
    r2: () => libre(f.auditR2, r),
    lancement: () => libre([...audits].sort(recentes).find(estFicheLancement), r),
    restitution: () => libre([...audits].sort(recentes).find(estFicheRestitution), r),
  };
  return { cle, fiche: parCle[cle]() || null };
}

function lienFiche(client, cle, fiche) {
  const base = `/clients/${client.id}`;
  if (cle === 'restitution') return `${base}?onglet=restitution&poste=reunion`;
  return `${base}?onglet=audit${fiche?.id ? `&fiche=${fiche.id}` : ''}&etape=${cle}`;
}

/** Ce qui a été noté dans la salle : « 4 points sur 9, 52 min ». */
function pendantDe(cle, fiche) {
  const rep = fiche?.reponses || {};
  if (!fiche || !aDesNotesSalle(rep)) return null;
  if (cle === 'r2') {
    const s = etatSalleR2(rep);
    return { demarre: s.demarre, termine: s.termine, minutes: s.minutes, faits: s.faits.length, total: s.points.length, promesses: s.promesses.length };
  }
  const s = etatSalle(rep);
  return { demarre: s.demarre, termine: s.termine, minutes: s.minutes, faits: s.faits.length, total: AXES.length, promesses: s.promesses.length };
}

/**
 * Pour chaque rendez-vous de l'app : Map rdv_id → suivi.
 *  - etape (r1, r2, lancement, restitution ou null), fiche, etatFiche, ficheHref : l'avant ;
 *  - moment ('avant', 'pendant', 'apres'), pendant (ce que la salle a noté) ;
 *  - transcription, cr, etapeCr, crHref, mailHref, echeance, retard, rebours : l'après ;
 *  - relances (celles du client à valider), prochain (son rendez-vous suivant) ;
 *  - aPreparer, aBoucler : les deux onglets de la page.
 */
export function suiviDesRdv(etat, maintenant = new Date()) {
  const parDossier = dossiers(etat);
  const clients = new Map((etat.clients || []).map((c) => [c.id, c]));
  const transcriptions = (etat.transcriptions || []).filter((t) => !t.supprime_le);
  const aBoucler = new Map(comptesRendusAFaire(etat, maintenant).map((x) => [x.rdv.id, x]));
  const relances = new Map();
  for (const r of etat.relances || []) if (r.statut === 'a_valider' && r.client_id) relances.set(r.client_id, (relances.get(r.client_id) || 0) + 1);
  const faits = new Map();
  const res = new Map();
  for (const r of etat.rdv || []) {
    if (r.supprime_le || !r.client_id) continue;
    const client = clients.get(r.client_id);
    if (!client) continue;
    const dossier = parDossier.get(client.id) || { rdv: [], audits: [], comptesRendus: [] };
    if (!faits.has(client.id)) faits.set(client.id, faitsDuDossier(client, dossier, maintenant));
    const f = faits.get(client.id);
    const rappel = r.type === 'recontact';
    const { cle, fiche } = rappel ? { cle: null, fiche: null } : etapeEtFiche(r, client, dossier, f);
    const debut = new Date(r.debut);
    const fin = finRdv(r);
    const salleOuverte = fiche?.reponses?.[CLE.debut] && !fiche?.reponses?.[CLE.fin];
    const moment = salleOuverte || (maintenant >= new Date(debut.getTime() - AVANT_MIN * 60000) && maintenant <= new Date(fin.getTime() + APRES_MIN * 60000)) ? 'pendant' : maintenant < debut ? 'avant' : 'apres';
    const pendant = pendantDe(cle, fiche);
    const etatFiche = !cle ? null : pendant ? 'notee' : fiche && !trameVierge(fiche) ? 'prete' : 'a-preparer';
    const transcription = transcriptions.find((t) => t.rdv_id === r.id) || null;
    const cr = rappel ? null : compteRenduDuRdv(etat.comptesRendus, r, fiche);
    const boucle = aBoucler.get(r.id) || null;
    const etapeCr = boucle ? boucle.etape : cr ? etapeCompteRendu(cr) : null;
    const echeance = moment === 'apres' && boucle ? echeanceCompteRendu(boucle.fin) : null;
    const compte = echeance ? rebours(echeance, maintenant) : null;
    const base = `/clients/${client.id}`;
    const prochain =
      dossier.rdv
        .filter((x) => x.id !== r.id && !x.annule_le && !x.supprime_le && new Date(x.debut) > debut && new Date(x.debut) > maintenant)
        .sort((a, b) => new Date(a.debut) - new Date(b.debut))[0] || null;
    res.set(r.id, {
      client,
      etape: cle,
      libelleEtape: cle ? ETAPES_RDV[cle].libelle : null,
      fiche,
      nomFiche: cle ? ETAPES_RDV[cle].fiche : null,
      etatFiche,
      ficheHref: cle ? lienFiche(client, cle, fiche) : null,
      moment,
      pendant,
      transcription,
      trHref: `${base}?onglet=transcription${transcription ? `&tr=${transcription.id}` : `&rdv=${r.id}`}`,
      cr,
      etapeCr,
      libelleCr: etapeCr ? ETAPES_CR[etapeCr] : null,
      crHref: `${base}?onglet=compte-rendu${cr ? `&cr=${cr.id}` : ''}`,
      mailHref: cr && etapeCr === 'a_envoyer' ? `/mail?cr=${cr.id}` : null,
      echeance,
      retard: compte?.retard || false,
      rebours: compte?.texte || null,
      relances: relances.get(client.id) || 0,
      relancesHref: `/relances?client=${client.id}`,
      prochain,
      aPreparer: !r.annule_le && !rappel && moment === 'avant' && etatFiche === 'a-preparer' && debut.getTime() - maintenant.getTime() <= JOURS_PREPARATION * 86400000,
      aBoucler: !r.annule_le && Boolean(boucle),
    });
  }
  return res;
}

/**
 * Le rappel d'un rendez-vous, la veille : la date, l'heure, le lieu ou le lien de la visio, rien d'autre.
 * Un brouillon : Teo le relit et l'envoie lui-même de la page Mail (mail?rappel=<rdv>).
 */
export function mailRappel({ rdv, client, signataire = '' }) {
  const prenom = String(client?.contact || '').trim().split(/\s+/)[0] || '';
  const quand = `${jourLong(rdv.debut)} à ${heure(rdv.debut)}`;
  const ou = rdv.lien_visio ? `Le lien de la visio : ${rdv.lien_visio}` : rdv.lieu ? `Le lieu : ${rdv.lieu}` : null;
  const blocs = [
    `Bonjour${prenom ? ` ${prenom}` : ''},`,
    `Je vous confirme notre rendez-vous du ${quand}.`,
    ...(ou ? [ou] : []),
    'Si l’horaire ne vous convient plus, répondez simplement à ce mail et nous trouverons un autre moment.',
    `À bientôt,${signataire ? `\n${signataire}` : ''}`,
  ];
  return { objet: `Notre rendez-vous du ${quand}`, texte: blocs.join('\n\n') };
}
