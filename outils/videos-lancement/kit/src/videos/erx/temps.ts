/**
 * FILM 1 : « UN ERP RANGE. UN ERX EXÉCUTE. » La même nuit, deux fois. La première, l'heure tourne et rien ne bouge. La seconde, le travail se fait.
 * Une seule horloge, `t`, en images à 30 i/s depuis le début. Tout ce qui est posé est immobile. Trajets : ceux du film modèle (travail/base.tsx).
 */
export const F = {
  heure: 0, rentre: 60, logiciel: 118, nuit: 192, rien: 292, reprenons: 360, omega: 444,
  lit: 512, trouve: 598, compare: 656, suivante: 730, douze: 886,
  parti: 956, accord: 1010, oui: 1080, suit: 1148, soir: 1248, erp: 1322, erx: 1368, logo: 1424, appel: 1486, fin: 1554,
};
/** L'heure change d'un cran, puis se pose. Neuf images par heure : le même pas pour les deux nuits. */
export const PAS_HEURE = 9;
export const NUIT1 = F.nuit + 15, NUIT2 = F.suivante + 84;
