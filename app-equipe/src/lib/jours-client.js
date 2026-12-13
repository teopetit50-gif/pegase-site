// Lot 5 (« Les chiffres et l'équipe », 06/12/2026) : les jours passés chez chaque client (point 86 de la méthode terrain).
// « Chaque client coûte moins de jours que le précédent » : au moins 27 jours au premier client d'environ 50 personnes
// (plan du 03/12), moins de 20 au troisième ; si le chiffre ne baisse pas, le socle est mal fait.
//
// Les jours se notent à la main, à chaque étape (qui, combien, quelle étape), dans equipe_jours (base/035_chiffres_equipe.sql,
// clé d'état `jours`). Sans la table, etat.jours vaut [] et tout se lit « pas encore mesuré ».
// Contrat des lots : joursParClient(etat) est la seule porte ; le jalon de direction (lot 4) et le suivi peuvent la lire,
// personne d'autre n'écrit de jours. Le rang du client signé vient du lot 4 seul (rangsSignature, jalon-direction.js).
import { ETAPES_PARCOURS } from './parcours.js';
import { rangsSignature } from './jalon-direction.js';

export const CLE_JOURS = 'jours';
/** Les repères du plan du 03/12 : au moins 27 jours au premier client, moins de 20 au troisième. */
export const REPERES_JOURS = { premier: 27, troisieme: 20 };

const tableau = (x) => (Array.isArray(x) ? x : []);
const JOUR_ISO = /^\d{4}-\d{2}-\d{2}$/;
const arrondi = (n) => Math.round(n * 10) / 10;

/** Une ligne de jours lisible : { id, client_id, le, qui, jours, etape, note, renfort_id }, ou null si elle est bancale. */
export function lireJours(l) {
  if (!l || l.supprime_le || !l.client_id) return null;
  const jours = Number(l.jours);
  const le = String(l.le || '').slice(0, 10);
  if (!(jours > 0) || !JOUR_ISO.test(le) || !String(l.qui || '').trim() || !String(l.etape || '').trim()) return null;
  return { id: l.id, client_id: l.client_id, le, qui: String(l.qui).trim(), jours: arrondi(jours), etape: String(l.etape).trim(), note: l.note || null, renfort_id: l.renfort_id || null };
}

/**
 * Contrat « Lot 5 » : les jours passés par client, une entrée par client qui en a.
 * @returns {{ client_id: string, total: number, par_etape: Record<string, number>, lignes: { id, le, qui, jours, etape }[], rang: number|null }[]}
 * Triées par rang de signature (1er, 2e, 3e client signé), puis les clients pas encore signés (rang null), par nom.
 */
export function joursParClient(etat) {
  const parClient = new Map();
  for (const brute of tableau(etat?.[CLE_JOURS])) {
    const l = lireJours(brute);
    if (!l) continue;
    if (!parClient.has(l.client_id)) parClient.set(l.client_id, []);
    parClient.get(l.client_id).push(l);
  }
  if (!parClient.size) return [];
  const rangs = rangsSignature(etat);
  const noms = new Map(tableau(etat?.clients).map((c) => [c.id, c.nom || '']));
  const ordre = new Map(ETAPES_PARCOURS.map((e, i) => [e.cle, i]));
  return [...parClient.entries()]
    .map(([client_id, ls]) => {
      const lignes = ls
        .sort((a, b) => a.le.localeCompare(b.le) || (ordre.get(a.etape) ?? 99) - (ordre.get(b.etape) ?? 99))
        .map(({ id, le, qui, jours, etape }) => ({ id, le, qui, jours, etape }));
      const par_etape = {};
      for (const l of lignes) par_etape[l.etape] = arrondi((par_etape[l.etape] || 0) + l.jours);
      return { client_id, total: arrondi(lignes.reduce((s, l) => s + l.jours, 0)), par_etape, lignes, rang: rangs.get(client_id) ?? null };
    })
    .sort((a, b) => (a.rang ?? 1e9) - (b.rang ?? 1e9) || String(noms.get(a.client_id)).localeCompare(String(noms.get(b.client_id)), 'fr'));
}

/**
 * La comparaison au client signé juste avant (par rang) : Map client_id → { precedent, ecart, baisse }, pour chaque client
 * signé qui a des jours. `baisse` : vrai si ce client a coûté moins de jours que le précédent ; null sans précédent.
 */
export function compareAuPrecedent(lignes) {
  const signes = tableau(lignes).filter((x) => x.rang != null).sort((a, b) => a.rang - b.rang);
  const m = new Map();
  signes.forEach((x, i) => {
    const p = signes[i - 1] || null;
    m.set(x.client_id, { precedent: p, ecart: p ? arrondi(x.total - p.total) : null, baisse: p ? x.total < p.total : null });
  });
  return m;
}
