/** « IL COMPREND VOTRE ENTREPRISE ». Le départ de chaque plan, en images à 30 i/s. Une seule histoire : la question d'une cliente, jusqu'à sa réponse. */
export const F = { ecrit: 0, cherchez: 108, outils: 174, attend: 392, lu: 452, voici: 516, fiche: 597, demande: 919, reponse: 1139, chaque: 1249, logo: 1315, appel: 1409, fin: 1505 };
/** Les quatre outils : l'instant où la caméra part vers le suivant. */
export const VERS = [F.outils + 50, F.outils + 96, F.outils + 142];
/** D'une fenêtre à la suivante : elles sont l'une sous l'autre, la caméra descend. Dix images avant le départ du plan, onze après. */
export const PAS = 780, AVANT = 10, APRES = 12;
/** Dans la fiche : la lecture commence, on s'approche, les deux temps du résumé. */
export const LIT = F.fiche + 26, PRES = F.fiche + 82, OU = PRES + 26, SUITE = OU + 96;
/** Dans la demande : l'installation se place, la réponse s'écrit, le clic. */
export const PLACE = F.demande + 42, REPOND = F.demande + 64, CLIC = F.demande + 178;
/** L'adresse reste à l'écran plus longtemps que dans le film modèle : le temps de la lire deux fois. */
export const TENUE = 26;
