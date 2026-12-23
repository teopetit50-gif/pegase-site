/** « IL COMPREND VOTRE ENTREPRISE ». Le départ de chaque plan, en images à 30 i/s. Une seule histoire : la question d'une cliente, jusqu'à sa réponse. */
export const F = { ecrit: 0, cherchez: 108, outils: 174, attend: 376, lu: 436, voici: 500, fiche: 581, demande: 903, reponse: 1123, chaque: 1233, logo: 1299, appel: 1393, fin: 1463 };
/** Les quatre outils : l'instant où la caméra part vers le suivant. */
export const VERS = [F.outils + 50, F.outils + 96, F.outils + 142];
/** Dans la fiche : la lecture commence, on s'approche, les deux temps du résumé. */
export const LIT = F.fiche + 26, PRES = F.fiche + 82, OU = PRES + 26, SUITE = OU + 96;
/** Dans la demande : l'installation se place, la réponse s'écrit, le clic. */
export const PLACE = F.demande + 42, REPOND = F.demande + 64, CLIC = F.demande + 178;
