// Omega Équipe › Terrain (07/12/2026, Teo : « remplace » les sections Vendre et Livrer du rail par Terrain et Pilotage).
// La fiche client dit où en est un client ; le Terrain met tous les clients côte à côte, pour les décisions que la méthode
// prend à l'échelle de l'équipe (doc « La méthode terrain d'Omega », 99 points). Rien ne se saisit ici : chaque page lit
// ce que les lots 1 à 6 rangent déjà.
//   Choisir                    points 7, 8, 11, 29, 34 : dirigeant, voie, au fond, calendrier, recommandations
//   Ce qui manque pour signer  points 17, 18, 24, 35 : les trois noms et le budget, l'export réel, la proposition
//   Résultats                  points 43, 63, 64, 65 : premier résultat, promis face au mesuré, jalon, responsable
//   Ventes suivantes           point 44 : le hors du périmètre signé de toutes les fiches poste
import { dossiers, etapeDuClient } from './parcours.js';
import { auFond, AU_FOND_MAX, alertesCalendrier, profilDe, prochaineEcheance, recommandations, voieDuClient } from './choix-client.js';
import { quiDecide } from './dirigeant.js';
import { exportR2 } from './export-r2.js';
import { QUOI_MANDAT, attendusDuClient, estRecu } from './lancement.js';
import { etatProposition } from './proposition.js';
import { CLE_JALONS, etatJalon, etatPremierResultat, ligneDuClient, rangsSignature, signalResponsable } from './jalon-direction.js';
import { promisMesure } from './promis-mesure.js';
import { heuresHorsPerimetre, horsPerimetre } from './fiches-poste.js';

export const PAGES_TERRAIN = [
  { cle: 'choisir', libelle: 'Choisir' },
  { cle: 'signer', libelle: 'Ce qui manque pour signer' },
  { cle: 'resultats', libelle: 'Résultats' },
  { cle: 'ventes-suivantes', libelle: 'Ventes suivantes' },
];
export const pageTerrain = (cle) => PAGES_TERRAIN.find((p) => p.cle === cle) || PAGES_TERRAIN[0];

const tableau = (x) => (Array.isArray(x) ? x : []);
const objet = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const plat = (t) => String(t || '').normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
const vivant = (c) => Boolean(c) && !c.supprime_le && c.statut !== 'perdu';
const signe = (c) => Boolean(c) && (c.statut === 'client' || c.etape === 'signe');
const parNom = (a, b) => String(a.client.nom).localeCompare(String(b.client.nom), 'fr');
const VIDE = { rdv: [], audits: [], comptesRendus: [], reponses: [], propositions: [], fichesPoste: [], syntheses: [], missions: [], attendus: [], mises: [], formations: [], demarrages: [], suivis: [] };
const dossierDe = (parClient, id) => parClient.get(id) || VIDE;

export const VERDICT_COURT = { passe: 'Elle passe', non: 'Démo commune', 'a-finir': 'À trancher' };

/** Les prospects : fiches vivantes, pas encore signées. */
const prospectsDe = (etat) => tableau(etat?.clients).filter((c) => vivant(c) && !signe(c));
/** Les clients signés et vivants. */
const signesDe = (etat) => tableau(etat?.clients).filter((c) => vivant(c) && signe(c));

/**
 * Choisir (points 7, 8, 11, 29, 34) : { fond: { n, max }, lignes, alertes }.
 * lignes : [{ client, verdict: { cle, court, oui, sur }, voie, fond, problemes, echeance, alerte, reco, presentes }].
 */
export function terrainChoisir(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const fond = auFond(etat);
  const lignes = prospectsDe(etat).map((client) => {
    const dossier = dossierDe(parClient, client.id);
    const profil = profilDe(etat, client.id);
    const q = quiDecide({ client, audits: dossier.audits });
    const oui = q.grille.filter((g) => g.oui === true).length;
    const v = voieDuClient({ client, dossier, profil });
    const e = prochaineEcheance(profil, maintenant);
    const r = recommandations(etat, client.id);
    return {
      client,
      verdict: { cle: q.verdict.cle, court: VERDICT_COURT[q.verdict.cle] || 'À trancher', oui, sur: q.grille.length },
      voie: { cle: v.cle, libelle: v.libelle, choisie: v.choisie, raison: v.proposee?.raison || '' },
      fond: fond.ids.has(client.id),
      problemes: v.problemes?.n ?? 0,
      echeance: e ? { libelle: e.libelle, date: e.date_utile || null } : null,
      alerte: Boolean(e && (e.etat === 'alerte' || e.etat === 'maintenant')),
      reco: r.par ? r.par.nom : null,
      presentes: r.presentes.map((x) => x.nom),
    };
  });
  lignes.sort(parNom);
  return { fond: { n: fond.n, max: AU_FOND_MAX }, lignes, alertes: alertesCalendrier(etat, maintenant) };
}

/**
 * Ce qui manque pour signer (points 17, 18, 24, 35) : les prospects déjà contactés (une étape du parcours).
 * lignes : [{ client, noms: [{ cle, court, texte | null, source | null }], manquent, export: { etat, titre, detail } | null,
 *            mandat: { recu } | null, proposition: { etat, relue } | null }].
 */
export function terrainSigner(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const lignes = prospectsDe(etat)
    .filter((c) => etapeDuClient(c, dossierDe(parClient, c.id), maintenant))
    .map((client) => {
      const dossier = dossierDe(parClient, client.id);
      const q = quiDecide({ client, audits: dossier.audits });
      const e = exportR2(client, dossier, tableau(etat?.relances), maintenant);
      const mandat = attendusDuClient(dossier.attendus, client.id).find((a) => plat(a.quoi) === plat(QUOI_MANDAT)) || null;
      const p = [...tableau(dossier.propositions)].filter((x) => !x.supprime_le).sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;
      const relue = p ? objet(objet(p.controle).relue) : null;
      return {
        client,
        noms: q.noms.map((n) => ({ cle: n.cle, court: n.court, texte: n.valeur?.texte || null, source: n.valeur?.source || null })),
        manquent: q.manquent.length,
        export: e.etat === 'sans_r2' && !e.ligne ? null : { etat: e.etat, titre: e.titre, detail: e.detail },
        mandat: mandat ? { recu: estRecu(mandat) } : null,
        proposition: p ? { etat: etatProposition(p), relue: relue?.par ? relue.par : null } : null,
      };
    });
  lignes.sort(parNom);
  return { lignes };
}

/**
 * Résultats (points 43, 63, 64, 65) : les clients signés.
 * lignes : [{ client, premier: { texte, alerte, vu }, pm: { promis, mesure, ecart }, jalon: { texte, tenu }, responsable }].
 */
export function terrainResultats(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const jalons = tableau(etat?.[CLE_JALONS]);
  const rangs = rangsSignature(etat);
  const lignes = signesDe(etat).map((client) => {
    const dossier = dossierDe(parClient, client.id);
    const ligne = ligneDuClient(jalons, client.id);
    const pr = etatPremierResultat(client, dossier, ligne, maintenant);
    const j = etatJalon(client, dossier, ligne, maintenant);
    const pm = promisMesure(client, dossier, maintenant);
    const mesure = [...tableau(pm.mesures)].reverse().find((m) => m.heures_rendues != null) || null;
    return {
      client,
      rang: rangs.get(client.id) ?? null,
      premier: { texte: pr.texte, alerte: Boolean(pr.alerte), vu: Boolean(pr.le) },
      pm: { promis: pm.promis?.heures_mois ?? null, mesure: mesure ? mesure.heures_rendues : null, mois: mesure?.mois || null, ecart: pm.ecart },
      jalon: { texte: j.prochaine, tenu: Boolean(j.tenu) },
      responsable: signalResponsable(client, etat, rangs),
    };
  });
  lignes.sort((a, b) => (a.rang ?? 99) - (b.rang ?? 99) || parNom(a, b));
  return { lignes };
}

/**
 * Ventes suivantes (point 44) : ce qui est hors du périmètre signé, relevé dans les fiches poste de tous les clients.
 * { clients: [{ client, items, heures }], items: [{ ...item, client }] } — le plus de temps perdu d'abord.
 */
export function terrainVentesSuivantes(etat) {
  const parClient = dossiers(etat);
  const clients = tableau(etat?.clients)
    .filter(vivant)
    .map((client) => {
      const items = horsPerimetre(client, dossierDe(parClient, client.id));
      return { client, items, heures: heuresHorsPerimetre(items) };
    })
    .filter((x) => x.items.length)
    .sort((a, b) => (b.heures ?? -1) - (a.heures ?? -1) || parNom(a, b));
  const items = clients.flatMap((x) => x.items.map((i) => ({ ...i, client: x.client }))).sort((a, b) => (b.heures_mois ?? -1) - (a.heures_mois ?? -1));
  return { clients, items };
}
