/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/espace2/portail.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   L'espace « un seul logiciel » (05/11/2026, demande de Teo ; généralisé
   aux six logiciels métier le 09/11/2026)

   Un client uniquement BTP arrive le 06/11 : il reçoit un lien à lui,
   omegaai.fr/daliro, qui ouvre le même espace client que /espace2 mais
   réduit à ce qui le concerne — DALIRO, le Travail (tâches, notes,
   appels), les Fiches, le Réseau, la Formation et les Réglages. Rien
   d'autre : ni FILED, CASHD, REPUT, OFFLOAD, ni les autres métiers, ni
   l'accueil de l'organisation ou le Suivi.

   Le lien pose le témoin `espace_portail=<logiciel>` (proxy.ts) ; tant
   qu'il est là, toute page de /espace2 hors de la liste ci-dessous renvoie
   vers /espace2/<logiciel>. /espace2?portail=complet efface le témoin et
   rend l'espace complet.

   Du 09/11 au 12/12/2026, chaque logiciel métier a aussi eu son propre
   site : un déploiement Vercel bâti depuis ce même dépôt avec la variable
   NEXT_PUBLIC_PORTAIL=<logiciel>. Le 12/12/2026, Teo les a fait retirer :
   « On a un seul et même site. » Le code qui les fabriquait est parti le
   même jour. L'espace « un seul logiciel » décrit ci-dessus, lui, reste
   sur omegaai.fr.

   Ce fichier n'importe rien : le proxy et le layout serveur le lisent ; le
   contexte React est dans portail-contexte.ts (composant client).
   ══════════════════════════════════════════════════════════════════════ */

export const TEMOIN_PORTAIL = "espace_portail";

/* les six logiciels métier qui peuvent vivre seuls */
export const PORTAILS = ["daliro", "tamila", "lorani", "tiroma", "tavaro", "varelo"] as const;

export type Portail = (typeof PORTAILS)[number];

/* ══════════════════════════════════════════════════════════════════════
   19/11/2026 — Teo : un ERP par métier, et « c'est à toi de tout faire ».
   Le modèle retenu le même jour : un socle commun (les quatre moteurs qui
   font le travail : documents reçus, relances, demandes clients, clients
   qui décrochent) et, par-dessus, la couche du métier. L'espace de chaque
   logiciel garde donc son module en tête, PLUS les quatre moteurs, comme
   /espace2 complet donne les quatre communs et le module du métier.
   ══════════════════════════════════════════════════════════════════════ */
export const MOTEURS = ["filed", "cashd", "reput", "offload"] as const;

/* 23/12/2026 — Teo : « Oui, ferme tout ». Les six logiciels métier ne
   s'ouvrent plus (next.config.ts) : aucun n'est « ouvert », donc le témoin
   posé avant cette date dans un navigateur ne réduit plus l'espace et ne
   renvoie plus vers un écran fermé. Pour en rouvrir un, ajouter sa clé ici. */
export const LOGICIELS_OUVERTS: readonly Portail[] = [];
/** le module est-il un logiciel métier fermé ? */
export const estFerme = (cle: string): boolean =>
  (PORTAILS as readonly string[]).includes(cle) && !(LOGICIELS_OUVERTS as readonly string[]).includes(cle);

export const lirePortail = (valeur: string | undefined | null): Portail | null =>
  (LOGICIELS_OUVERTS as readonly string[]).includes(valeur ?? "") ? (valeur as Portail) : null;

/* les pages de premier niveau sous /espace2 que chaque espace réduit garde,
   en plus de la page du logiciel lui-même */
/* 11/11/2026 — « teo » : Mon espace, l'espace personnel du gérant (app/espace2/teo) ; il reste
   joignable même avec le témoin d'un logiciel posé, et son layout ne l'ouvre qu'au compte gérant */
const PAGES_COMMUNES: readonly string[] = ["taches", "notes", "appels", "entreprises", "contacts", "reseau", "reglages", "equipe", "formation", "teo", ...MOTEURS];

/* les pages de la formation propres aux autres métiers (celles des quatre moteurs restent ouvertes depuis le 19/11/2026) */
const FORMATION_AUTRES: readonly string[] = PORTAILS;

/** la page /espace2/… fait-elle partie de l'espace réduit à ce logiciel ? */
export function dansLePortail(chemin: string, portail: Portail = "daliro"): boolean {
  const [premier, second] = chemin.replace(/^\/espace2/, "").split("/").filter(Boolean);
  if (!premier || (premier !== portail && !PAGES_COMMUNES.includes(premier))) return false;
  return !(premier === "formation" && second && second !== portail && FORMATION_AUTRES.includes(second));
}

/* ══════════════════════════════════════════════════════════════════════
   Le nom du site et la voix des textes. Du 10/11 au 12/12/2026, ils
   changeaient sur le site dédié à un logiciel : son nom, ses textes sans
   la signature d'Omega. Ces sites sont retirés : c'est Omega qui parle.
   ══════════════════════════════════════════════════════════════════════ */
/** le nom du site, dans l'onglet et les aperçus de partage */
export const NOM_SITE: string = "Omega.AI";
/** qui parle dans les textes (« connu de … », « service client … ») */
export const EDITEUR: string = "Omega";
/** le titre d'onglet d'une page de la vitrine : « Titre | Omega » (23/12/2026 :
    un seul nom partout, celui de lib/seo.ts) */
export const titreSite = (titre: string): string => `${titre} | Omega`;
/** où mène « Réserver un audit » */
export const LIEN_AUDIT: string = "/en/reserver-un-audit";
/** l'adresse canonique d'une page secteur */
export const canoniqueSecteur = (secteur: string): string => `/secteurs/${secteur}`;

/* 19/11/2026 — les phrases des moteurs qui nomment Omega (CASHD, OFFLOAD, l'adresse d'essai) */
export const PAS_INSTALLE_RELANCES: string =
  "CASHD is not installed for your organization yet: Omega installs it in trial mode, then you upload the first export of your invoice book.";
export const PAS_INSTALLE_DECROCHAGES: string =
  "OFFLOAD is not installed for your organization yet: Omega installs it in trial mode, then your sales exports feed the history.";
export const ADRESSE_ESSAI: string =
  "Approved follow-ups go to Omega's test address, never to your customers, until the manager has switched to live mode.";
