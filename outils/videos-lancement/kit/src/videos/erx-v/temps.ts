/**
 * FILM 1, EN HAUTEUR : « UN ERP RANGE. UN ERX EXÉCUTE. » La même nuit, deux fois. La première, l'heure tourne et rien ne bouge. La seconde, le travail se fait.
 * Une seule horloge, `t`, en images à 30 i/s depuis le début. La phrase est en haut, l'objet dessous, et chaque objet devient le suivant. Mêmes instants que la version large (`../erx/temps.ts`).
 * Ce qui est posé est immobile : seul ce qui travaille bouge. Trajets : ceux du film modèle (travail/base.tsx).
 */
export const F = {
  heure: 0, rentre: 82, logiciel: 140, nuit: 208, rien: 253, reprenons: 306, omega: 348,
  lit: 394, trouve: 480, compare: 530, suivante: 594, douze: 704,
  parti: 762, oui: 845, suit: 896, soir: 960, erp: 1026, erx: 1081, logo: 1131, appel: 1185, fin: 1245,
};
/** L'heure change d'un cran, puis se pose. Le même pas pour les deux nuits, et l'heure géante ne reste jamais plus d'une seconde et demie. */
export const PAS_HEURE = 4.3;
export const NUIT1 = F.nuit + 7, NUIT2 = F.suivante + 65, RETOUR = F.reprenons + 7;
const suite = (n: number, de: number, pas: number) => Array.from({ length: n }, (_, k) => de + k * pas);
/** En hauteur, la liste fait trois rangées de quatre. Les douze tombent dans le tiroir : la rangée du bas d'abord. */
export const COLS = 4;
const tombe = (de: number, pas: number) => suite(12, 0, 1).map((k) => de + ((2 - Math.floor(k / COLS)) * COLS + (k % COLS)) * pas);
/** Les instants où quelque chose se fait. Le son se règle dessus. */
export const OUVRE = 40, PLONGE = F.logiciel - 6, TOMBE = tombe(F.logiciel + 13, 3.2), CHAMPS = [F.lit + 25, F.lit + 36, F.lit + 47, F.lit + 58, F.lit + 68];
export const TROUVE = F.trouve + 31, LIGNES = suite(4, F.compare + 12, 11);
/** L'image où chaque facture est lue, la seconde nuit : deux pendant la phrase, puis les autres au fil des heures. */
export const LUES = [F.suivante + 25, F.suivante + 39, F.suivante + 51, ...suite(9, F.suivante + 60, 5.7)];
/** Le rang de la facture k dans la lecture : la rangée du haut vers la droite, celle du milieu en revenant, celle du bas vers la droite. */
export const rangee = (k: number) => k >= COLS && k < 2 * COLS ? 3 * COLS - 1 - k : k;
export const PILE = suite(12, F.douze + 15, 1.3), PAS1 = F.parti + 24, PAS2 = F.parti + 37, CLIC = F.oui + 25, FAIT = [F.suit + 23, F.suit + 35, F.suit + 47];
export const TOMBE2 = tombe(F.erp + 16, 1.6), VAGUE = suite(12, F.erx + 9, 2.4), CLIC2 = F.appel + 34;
