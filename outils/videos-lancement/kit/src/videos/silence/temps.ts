/** « IL EN MANQUE UN ». Le départ de chaque plan, en images à 30 i/s ; 120 à la minute, un temps = 15 images. Un seul fil : la commande qui n'est pas venue. */
export const F = { mur: 0, manque: 165, vu: 210, previent: 270, recues: 360, pas: 450, personne: 495, omega: 540, rythme: 615, fiche: 765, message: 990, retour: 1155, logo: 1290, appel: 1384, fin: 1480 };
/** Le mur : l'instant où le mois change. À partir de septembre, une commande ne revient plus. */
export const MOIS: [string, number][] = [["Août", -40], ["Septembre", 60], ["Octobre", 95], ["Novembre", 130]];
/** Le cadre en tirets se pose sur la place vide. */
export const TROU = F.vu + 33;
/** Le rythme : sept temps, quatre commandes puis trois silences. */
export const TEMPS = Array.from({ length: 7 }, (_, k) => F.rythme + 30 + k * 15);
/** La fiche : on lit l'activité, on s'approche, la phrase s'écrit, les boutons arrivent. */
export const LIT = F.fiche + 32, PRES = F.fiche + 78, DIT = PRES + 26, CHOIX = DIT + 46;
/** Le message : le clic, le message s'écrit, il attend. */
export const CLIC = F.message + 44, ECRIT = CLIC + 12, ATTEND = ECRIT + 40;
/** Le retour : la caméra recule de la place vide jusqu'au mur entier. */
export const RECULE = F.retour + 15, SAIT = F.retour + 78;
/** D'un plan au suivant, l'un sous l'autre : la caméra descend. */
export const PAS = 780, AVANT = 10, APRES = 12;
/** L'adresse reste à l'écran assez longtemps pour être lue deux fois. */
export const TENUE = 26;
