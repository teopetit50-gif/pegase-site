// Lot 4 (06/12/2026, point 63 : « on mesure le résultat chez le client, pas la vente ») : le gain promis face au gain
// mesuré, à 30 jours du démarrage puis chaque mois. Sans réseau ni écran ; lu par le suivi mensuel et le jalon de
// direction (src/v2/daliro/JalonDirection.tsx), et par le lot 5 (contrat commun des lots, « Lot 4 → lot 5 »).
//
// Le promis : la dernière proposition envoyée (son « gain_annuel », celui de l'option recommandée quand il y en a
// plusieurs), et la synthèse d'audit pour le coût d'une heure. Les heures promises = gain par an ÷ 12 ÷ coût d'une
// heure ; sans coût d'une heure, les heures des problèmes du périmètre relevées à l'audit. Un délai de paiement n'est
// promis que si le chiffrage en porte un (« delai_jours ») : sinon rien, jamais un chiffre deviné.
// Le mesuré : le suivi mensuel. Les heures rendues de chaque mois (valeurDuMois : la base de l'audit moins les heures
// relevées au point) ; les euros relancés, les euros encaissés et le délai de paiement notés au point du mois, dans la
// clé « resultats » de l'entrée du mois (equipe_suivis_mensuels.mois, jsonb existant : aucune migration).

import { ajouterJours, cleJour, versDate } from './dates.js';
import { demarrageDuClient, lireDemarrage } from './demarrage.js';
import { nombre } from './mise-en-place.js';
import { etatSuiviMensuel, moisDe } from './suivi-mensuel.js';

const tableau = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const dixieme = (n) => Math.round(n * 10) / 10;

/** La proposition qui fait foi : la dernière envoyée, sinon la plus récente. */
export function propositionRetenue(propositions) {
  const vivantes = tableau(propositions).filter((p) => !p.supprime_le);
  const envoyees = vivantes.filter((p) => p.envoyee_le).sort((a, b) => String(b.envoyee_le).localeCompare(String(a.envoyee_le)));
  return envoyees[0] || [...vivantes].sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;
}

/** Le gain par an d'un chiffrage : à plat, ou celui de l'option recommandée. */
function gainDuChiffrage(ch) {
  if (!ch) return { euros: null, nom: null, delai: null };
  const options = tableau(ch.options);
  const o = options.length ? options.find((x) => x.recommandee) || options[0] : ch;
  return { euros: nombre(o.gain_annuel), nom: options.length ? o.nom || null : null, delai: nombre(o.delai_jours ?? ch.delai_jours) };
}

/** Ce qui a été promis : { heures_mois, euros_an, delai_jours, source } ou null si rien n'est chiffré. */
export function promisDe(client, dossier = {}, maintenant = new Date()) {
  const p = propositionRetenue(dossier.propositions);
  const g = gainDuChiffrage(p?.chiffrage || null);
  const sm = etatSuiviMensuel(client, dossier, maintenant);
  const cout = sm.cout > 0 ? sm.cout : null;
  const base = sm.perimetre.problemes.filter((x) => x.base != null);
  const heuresAudit = base.length ? dixieme(base.reduce((n, x) => n + x.base, 0)) : null;
  const heures = g.euros != null && cout ? dixieme(g.euros / 12 / cout) : heuresAudit;
  if (g.euros == null && heures == null && g.delai == null) return null;
  const quoi = [];
  if (g.euros != null) quoi.push(`proposition${p?.envoyee_le ? ` envoyée le ${String(p.envoyee_le).slice(0, 10).split('-').reverse().join('/')}` : ''}${g.nom ? `, option « ${g.nom} »` : ''}`);
  if (heures != null) quoi.push(g.euros != null && cout ? `heures = gain par an ÷ 12 ÷ ${cout} € de l'heure (synthèse d'audit)` : "heures des problèmes du périmètre relevées à l'audit");
  return { heures_mois: heures, euros_an: g.euros, delai_jours: g.delai, source: quoi.join(' ; ') };
}

/** Une mesure vide, à la forme du contrat. */
const mesureVide = (mois) => ({ mois, heures_rendues: null, euros_relances: null, euros_encaisses: null, delai_jours: null });

/** Les résultats notés au point d'un mois (clé « resultats » de l'entrée). */
export function resultatsDuMois(entree) {
  const r = objet(entree?.resultats);
  return { euros_relances: nombre(r.euros_relances), euros_encaisses: nombre(r.euros_encaisses), delai_jours: nombre(r.delai_jours), source: typeof r.source === 'string' ? r.source : '' };
}

/** Le mesuré, mois par mois, du premier point au dernier. */
export function mesuresDe(client, dossier = {}, maintenant = new Date()) {
  const sm = etatSuiviMensuel(client, dossier, maintenant);
  return sm.serie.map((x) => {
    const r = resultatsDuMois(x.entree);
    return { ...mesureVide(x.mois), heures_rendues: x.valeur?.gain ?? null, euros_relances: r.euros_relances, euros_encaisses: r.euros_encaisses, delai_jours: r.delai_jours };
  });
}

/** Le mois qui tombe trente jours après la bascule (date du démarrage), ou null sans date. */
export function moisA30(client, dossier = {}) {
  const dem = lireDemarrage(demarrageDuClient(dossier.demarrages, client?.id));
  return dem?.le ? moisDe(cleJour(ajouterJours(versDate(dem.le), 30))) : null;
}

const aUneValeur = (m) => m && ['heures_rendues', 'euros_relances', 'euros_encaisses', 'delai_jours'].some((k) => m[k] != null);

/**
 * Le promis face au mesuré (contrat « Lot 4 → lot 5 ») :
 * { promis: { heures_mois, euros_an, delai_jours, source } | null, mesures: [...], a30: mesure | null, ecart: number | null }
 * ecart = heures rendues du dernier mois mesuré ÷ heures promises (1 = tenu), arrondi au centième.
 */
export function promisMesure(client, dossier = {}, maintenant = new Date()) {
  const promis = promisDe(client, dossier, maintenant);
  const mesures = mesuresDe(client, dossier, maintenant);
  const m30 = moisA30(client, dossier);
  const a30 = m30 ? mesures.find((m) => m.mois === m30 && aUneValeur(m)) || null : null;
  const derniere = [...mesures].reverse().find((m) => m.heures_rendues != null) || null;
  const ecart = promis?.heures_mois > 0 && derniere ? Math.round((derniere.heures_rendues / promis.heures_mois) * 100) / 100 : null;
  return { promis, mesures, a30, ecart };
}
