import { Banknote, BookOpen, LucideIcon, Ruler, Store, Tags, Truck } from "lucide-react";

/** Les données des deux métiers : page Métiers d'omegaai.fr (`components/metiers/textes.ts`). Trois lignes par carte, une seule chose à lire. */
export type Metier = { nom: string; pour: string; reglages: [string, string, string]; /** ce qu'on lit une fois le réglage fait : tâche, heure, chiffre, suite */ fait: [LucideIcon, string, string, string, string] };
export const GROS: Metier = { nom: "Commerce de gros et quincaillerie", pour: "le commerce de gros", reglages: ["Comptoir et devis aux artisans", "Arrivages et achats fournisseurs", "Tarifs par client"], fait: [Truck, "Conteneur reçu", "8 h", "312", "lignes pointées"] };
export const ARCHI: Metier = { nom: "Architectes", pour: "les architectes", reglages: ["Honoraires facturés par phase", "Visite de chantier dictée", "Calendrier des permis"], fait: [BookOpen, "Compte rendu prêt", "10 h", "8", "réserves, 3 photos"] };
/** Les tâches des deux métiers : la liste ouvre le film et revient barrée à la fin. */
export const TACHES: [LucideIcon, string][] = [[Store, "Faire le devis du comptoir"], [Tags, "Appliquer les tarifs du client"], [Truck, "Pointer le conteneur"], [Ruler, "Facturer la phase validée"], [BookOpen, "Rédiger le compte rendu"], [Banknote, "Relancer les impayés"]];
