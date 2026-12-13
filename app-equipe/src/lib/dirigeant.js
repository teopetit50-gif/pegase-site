// Le haut de la fiche client : qui décide chez lui, et la grille du dirigeant (charte terrain d'Omega du 06/12/2026).
// Sans réseau ni écran : FicheClient.tsx (Aperçu, rangées « Qui décide » et « Le dirigeant ») l'affiche, le test le lit.
//
//   le responsable   un seul nom chez nous, de la signature à J+30 (charte, « Un nom par client ») : le « Suivi par »
//                    de la fiche ;
//   les trois noms   qui signe, qui porte le projet, qui peut le freiner, et le budget (règle 4) : notés dans la salle
//                    de la R1, ou à l'appel court dans cette même fiche. Qui signe peut venir de la salle de la R2,
//                    qui porte du champ « porteur » de la fiche quand la salle ne le dit pas ;
//   la grille        les trois questions de la règle 2, rangées dans la fiche de la R1 (salle.js, GRILLE_DIRIGEANT).
// Rien n'est inventé : ce qui n'est noté nulle part reste vide, et la pilule le montre en gris.
import { AXES, CLE, lireGrille, verdictGrille } from './salle.js';
import { CLE_R2 } from './r2.js';
import { estFicheR1, estFicheR2 } from './audit.js';

const plein = (v) => typeof v === 'string' && v.trim() !== '';
const recent = (a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0);
const derniere = (audits, est) => (audits || []).filter((a) => !a.supprime_le && est(a)).sort(recent)[0] || null;

/** La fiche de la R1 où se notent les trois noms, le budget et la grille : la plus récente. */
export const ficheR1 = (audits) => derniere(audits, estFicheR1);

/** Les trois noms et le budget, dans l'ordre de la rangée. */
export const CLES_NOMS = ['decideur', 'porteur', 'frein', 'budget'];

/** Un texte long ramené à une pilule : coupé au mot, le texte entier reste dans l'infobulle. */
export function court(texte, max = 38) {
  const t = String(texte || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const coupe = t.slice(0, max);
  return `${coupe.slice(0, Math.max(coupe.lastIndexOf(' '), max - 10)).replace(/[\s,;:·-]+$/, '')}…`;
}

/**
 * Qui décide chez ce client : { responsable, noms, r1, grille, verdict }.
 * noms : [{ cle, court, titre, question, valeur: { texte, source } | null }].
 */
export function quiDecide({ client, audits = [] }) {
  const r1 = ficheR1(audits);
  const r2 = derniere(audits, estFicheR2);
  const rep1 = r1?.reponses || {};
  const rep2 = r2?.reponses || {};
  const valeur = (cle) => {
    if (plein(rep1[CLE.axe(cle)])) return { texte: rep1[CLE.axe(cle)].trim(), source: 'la salle de la R1' };
    if (cle === 'decideur' && plein(rep2[CLE_R2.decideur])) return { texte: rep2[CLE_R2.decideur].trim(), source: 'la salle de la R2' };
    if (cle === 'porteur' && plein(client?.porteur)) return { texte: client.porteur.trim(), source: 'la fiche du client' };
    return null;
  };
  const noms = CLES_NOMS.map((cle) => {
    const a = AXES.find((x) => x.cle === cle);
    return { cle, court: a.court, titre: a.titre, question: a.question, valeur: valeur(cle) };
  });
  const grille = lireGrille(rep1);
  return {
    responsable: plein(client?.suivi_par) ? client.suivi_par.trim() : null,
    noms,
    manquent: noms.filter((n) => !n.valeur),
    r1,
    grille,
    verdict: verdictGrille(grille),
  };
}
