// Les relances (item 24 de la liste des automatisations, 03/12/2026).
//
// Chaque matin, Claude (skill relances) lit les fiches à relancer (aRelancer, outil a_relancer), prépare pour
// chacune le geste et le message (outil ranger_relances, table equipe_relances), et l'équipe les fait une à une
// depuis l'écran Aujourd'hui, bloc « Relances prêtes » (src/ecrans/Relances.jsx). Rien ne part tout seul :
// le message s'ouvre dans WhatsApp ou dans Mail, la personne l'envoie elle-même, puis clique sur « Fait ».
import { ajouterJours, cleJour, ecartJours, versDate } from './dates.js';

export const MOTIFS = {
  action_en_retard: 'Action en retard',
  proposition_sans_reponse: 'Proposition sans réponse',
  sans_action: 'Sans prochaine action',
};
export const GESTES = { message: 'Message', appel: 'Appel', visite: 'Visite', mise_a_jour: 'Fiche à mettre à jour' };
export const CANAUX = { whatsapp: 'WhatsApp', mail: 'Mail', telephone: 'Téléphone', sur_place: 'Sur place' };
/** Les paliers d'une proposition envoyée sans réponse, du plus avancé au premier. */
export const PALIERS = [['J+14', 14], ['J+7', 7], ['J+3', 3]];
export const TON_PALIER = { 'J+3': 'is-info', 'J+7': 'is-warning', 'J+14': 'is-danger' };
/** Jours au moins entre deux relances faites à la même fiche. */
export const ESPACEMENT = 3;
/** Au-delà, une proposition sans réponse ne se relance plus : l'équipe en décide (perdu, ou à recontacter). */
export const FIN_PROPOSITION = 30;
/** Les fiches en cours passent d'abord. */
const RANG = { rdv: 0, pilote: 1, contacte: 2, nouveau: 3, client: 4 };
const RANG_MOTIF = { proposition_sans_reponse: 0, action_en_retard: 1, sans_action: 2 };
/** Les longueurs permises, en caractères. */
export const LONGUEURS = { whatsapp: 700, mail: 2000, autre: 400, pourquoi: 200, suite: 200, objet: 150 };

/** L'icône de la ligne : le canal pour un message, sinon le geste. */
export function iconeRelance(r) {
  if (r.geste === 'message') return r.canal === 'mail' ? 'letter-outline' : 'chat-round-line-outline';
  return { appel: 'phone-outline', visite: 'map-point-outline', mise_a_jour: 'refresh-outline' }[r.geste] || 'clipboard-check-outline';
}
/** « WhatsApp », « Mail », « Appel », « Visite », « Fiche à mettre à jour ». */
export const commentRelance = (r) => (r.geste === 'message' ? CANAUX[r.canal] || GESTES.message : GESTES[r.geste] || r.geste);

/** Jours écoulés d'un instant (ou d'une clé de jour) jusqu'au jour donné. */
const joursDepuis = (valeur, jour) => ecartJours(jour, versDate(valeur));

/** Le palier atteint par une proposition envoyée, au jour donné ; null avant J+3 ou après J+30. */
export function palierDepuis(envoyeeLe, jour) {
  const n = joursDepuis(envoyeeLe, jour);
  if (n > FIN_PROPOSITION) return null;
  const atteint = PALIERS.find(([, j]) => n >= j);
  return atteint ? { palier: atteint[0], jours: atteint[1], depuis: n } : null;
}

/**
 * Les fiches à relancer au jour donné, les plus pressées d'abord. Une fiche y est :
 * - si une proposition lui a été envoyée et que sa fiche n'a pas changé de statut depuis (palier J+3, J+7, J+14) ;
 * - sinon, si sa prochaine action est en retard ;
 * - sinon, si elle est en cours (contactée ou en rendez-vous) sans prochaine action.
 * Jamais : une fiche perdue, une fiche qui a un rendez-vous à venir, une fiche relancée il y a moins de trois jours,
 * ni une relance déjà faite ou écartée ce jour-là. Une relance déjà préparée ce jour-là est signalée (preparee).
 */
export function aRelancer(etat, jour) {
  const debutJour = versDate(jour);
  const faites = new Map();
  const duJour = new Map();
  for (const r of etat.relances) {
    if (r.statut === 'faite' && (!faites.has(r.client_id) || new Date(r.faite_le) > new Date(faites.get(r.client_id).faite_le))) faites.set(r.client_id, r);
    if (r.jour === jour && r.statut !== 'remplacee') duJour.set(r.client_id, r);
  }
  const avecRdv = new Set(etat.rdv.filter((r) => r.client_id && !r.annule_le && new Date(r.debut) >= debutJour).map((r) => r.client_id));
  const envoyees = new Map();
  for (const p of etat.propositions) {
    if (p.envoyee_le && (!envoyees.has(p.client_id) || new Date(p.envoyee_le) > new Date(envoyees.get(p.client_id).envoyee_le))) envoyees.set(p.client_id, p);
  }

  const liste = [];
  for (const c of etat.clients) {
    if (c.statut === 'perdu' || avecRdv.has(c.id)) continue;
    const preparee = duJour.get(c.id) || null;
    if (preparee && preparee.statut !== 'a_valider') continue;
    const derniere = faites.get(c.id) || null;
    if (derniere && joursDepuis(derniere.faite_le, jour) < ESPACEMENT) continue;
    const commun = { client: c, derniere, preparee };

    const proposition = envoyees.get(c.id);
    if (proposition && !['client', 'pilote'].includes(c.statut)) {
      const atteint = palierDepuis(proposition.envoyee_le, jour);
      const envoi = new Date(proposition.envoyee_le);
      const bouge = etat.suivi.some((s) => s.client_id === c.id && s.type === 'statut' && new Date(s.date_le) > envoi);
      // Déjà relancée à ce palier : la dernière relance faite date de ce palier ou d'après.
      const dejaCePalier = atteint && derniere && new Date(derniere.faite_le) >= ajouterJours(envoi, atteint.jours);
      if (atteint && !bouge && !dejaCePalier) {
        liste.push({ ...commun, motif: 'proposition_sans_reponse', palier: atteint.palier, depuis: atteint.depuis, proposition });
        continue;
      }
    }
    if (c.prochaine_action && c.prochaine_action_le && c.prochaine_action_le < jour) {
      liste.push({ ...commun, motif: 'action_en_retard', retard: joursDepuis(c.prochaine_action_le, jour) });
    } else if (!c.prochaine_action && ['contacte', 'rdv'].includes(c.statut)) {
      liste.push({ ...commun, motif: 'sans_action' });
    }
  }
  return liste.sort((a, b) => (RANG[a.client.statut] ?? 5) - (RANG[b.client.statut] ?? 5)
    || RANG_MOTIF[a.motif] - RANG_MOTIF[b.motif]
    || (a.retard ?? 0) - (b.retard ?? 0)
    || a.client.nom.localeCompare(b.client.nom, 'fr'));
}

/**
 * Ce que le bloc « Relances prêtes » montre : les relances à faire du dernier jour préparé (aujourd'hui d'ordinaire,
 * ou un jour d'avant si rien n'a été préparé depuis), et ce qui a été fait ou écarté aujourd'hui.
 */
export function relancesAffichees(relances, jour) {
  const enAttente = relances.filter((r) => r.statut === 'a_valider' && r.jour <= jour);
  const dernierJour = enAttente.reduce((max, r) => (r.jour > max ? r.jour : max), '');
  const touche = (r, champ) => Boolean(r[champ]) && cleJour(new Date(r[champ])) === jour;
  return {
    jour: dernierJour || null,
    aFaire: enAttente.filter((r) => r.jour === dernierJour),
    faites: relances.filter((r) => r.statut === 'faite' && touche(r, 'faite_le')),
    ecartees: relances.filter((r) => r.statut === 'ecartee' && touche(r, 'ecartee_le')),
  };
}

/** Ce qui entre dans le suivi de la fiche quand la relance est faite. */
export function texteDuSuivi(r) {
  const palier = r.palier ? ` (${r.palier})` : '';
  if (r.geste === 'message') {
    const texte = (r.texte || '').length > 500 ? `${r.texte.slice(0, 500)}…` : r.texte;
    return `Relance ${CANAUX[r.canal] || ''}${palier} : « ${texte} »`;
  }
  if (r.geste === 'appel') return `Appel de relance${palier} : ${r.pourquoi}`;
  if (r.geste === 'visite') return `Visite de relance${palier} : ${r.pourquoi}`;
  return `Fiche mise à jour (relance) : ${r.pourquoi}`;
}

/** Le brouillon d'un mail de relance, pour l'écran Mail : destinataire de la fiche, objet et texte préparés. */
export const brouillonDeRelance = (r, fiche) => ({ a: fiche?.email || '', objet: r.objet || '', texte: r.texte || '' });
