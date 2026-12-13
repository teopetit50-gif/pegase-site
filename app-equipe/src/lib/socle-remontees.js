// Ce qui remonte au socle (lot 2 du 06/12/2026, méthode terrain, points 52 et 76) : le contrat lu par le registre (lot 3).
//
// À la mise en commun du lendemain de l'audit, l'équipe note une ligne par demande : ce que le terrain a dû faire ou
// demander, et si c'est un bricolage signalé ou une brique déjà prête. Les lignes vivent dans la table du lot 2
// (equipe_audit_journal, base/032_audit_journal.sql, sorte « remontee ») ; ce fichier ne fait que les rendre au format
// convenu avec la coordination. Le registre ne les modifie jamais : il garde le rattachement de son côté.

import { CLE_JOURNAL, lireLigne } from './journal-audit.js';

/**
 * Toutes les remontées de tous les clients, les plus récentes d'abord. Sans la table : [].
 * @returns {{ id: string, client_id: string, mission_id: string|null, le: string, par: string,
 *   demande: string, sorte: 'bricolage'|'brique'|null, detail: string|null }[]}
 */
export function remonteesAuSocle(etat) {
  return (etat?.[CLE_JOURNAL] || [])
    .filter((l) => !l.supprime_le && l.sorte === 'remontee' && l.client_id)
    .map(lireLigne)
    .filter((l) => l.texte)
    .sort((a, b) => b.le.localeCompare(a.le) || String(b.cree_le || '').localeCompare(String(a.cree_le || '')))
    .map((l) => ({ id: l.id, client_id: l.client_id, mission_id: l.mission_id, le: l.le, par: l.par, demande: l.texte, sorte: l.socle, detail: l.reste || null }));
}
