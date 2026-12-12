import { LIEN_AUDIT } from "@/components/espace2/portail";
import type { VueSchema } from "@/components/schema/Schema";

/* ══════════════════════════════════════════════════════════════════════
   /erx — « Un ERP range. Un ERX exécute. » : les textes (12/12/2026)

   Teo : « reprendre le design, mais changer tout l'intérieur […] un ERX,
   quoi. Et cette idée-là, essayer de la vendre au mieux », avec les mots
   des rendez-vous. La page tient UNE idée : ce qu'est un ERX. Garder ou
   remplacer son logiciel, et le sur-mesure, ont chacun leur page
   (/garder-ou-remplacer, /sur-mesure) : ici, une phrase y mène, pas plus.

   Le dessin est celui de /secteurs/groupes, un emplacement pour un
   emplacement, au même budget de signes (components/secteurs/groupes/
   textes.ts). Tous les textes sont neufs.

   L'idée, dans l'ordre où elle se dit en rendez-vous :
   1. chaque entreprise a plusieurs logiciels, tout est dispersé : l'ERP
      le règle, il réunit ;
   2. il reste que quelqu'un doit ouvrir le logiciel et y faire des
      tâches manuelles et répétitives : c'est ce que l'ERX prend ;
   3. le X veut dire exécution : des agents posés par-dessus préparent,
      la personne valide, rien ne part sans elle ;
   4. l'automatisation vient ensuite, geste par geste, quand la personne
      le décide.

   Règles maison tenues ici (docs/08, « Les textes ») :
   • le lecteur est le sujet ; une scène avant une fonction ;
   • aucun superlatif, aucune promesse de résultat ni de délai, aucun
     prix, aucun chiffre sans source ;
   • aucun client, aucun logiciel du marché nommé : « votre logiciel de
     gestion », « un tableur » ;
   • aucun outil technique nommé ; « système », jamais « moteur » ;
   • pas de témoignage : des SITUATIONS TYPES, attribuées à un rôle ;
   • les écrans sont des données d'exemple, et la légende le dit.

   Les écrans : deux captures du produit déjà publiées sur l'accueil
   (public/accueil/, données d'exemple) pour le héros, et neuf écrans
   peints en HTML dans outils/ecrans-erx/, rendus dans public/erx/ecrans/
   aux rapports largeur/hauteur des images du modèle.
   ══════════════════════════════════════════════════════════════════════ */

export const AUDIT = LIEN_AUDIT;
export const DONNEES = "/vos-donnees";
export const CHEMINS = "/garder-ou-remplacer";
export const COURRIEL = "contact@omegaai.fr";

/** Un écran : chemin, dimensions du fichier, texte de remplacement. Les
 *  dimensions servent à next/image (aucun saut de mise en page). */
export type Ecran = { src: string; l: number; h: number; alt: string };

const E = (nom: string, l: number, h: number, alt: string): Ecran => ({
  src: `/erx/ecrans/${nom}.webp`,
  l,
  h,
  alt,
});

/* ── 1. héros ──────────────────────────────────────────────────────── */
export const HEROS = {
  /* espaces insécables : « Un ERP » et « Un ERX » ne se coupent pas, chaque
     phrase garde son sujet sur sa ligne, à toutes les largeurs. */
  titre: "Un\u00a0ERP range. Un\u00a0ERX exécute.",
  chapo:
    "Un ERP réunit vos données dans un seul logiciel : vos clients, vos factures, votre stock. Reste que quelqu'un doit encore l'ouvrir pour relancer, saisir, classer. Omega pose des agents par-dessus. Ils préparent ces tâches, disent pourquoi et joignent les pièces ; vous validez. Rien ne part sans vous. C'est ce que nous appelons un ERX : le X veut dire exécution.",
  bouton: "Réserver un audit",
  legende: "Les agents au travail dans le logiciel, sur des données d'exemple.",
  /* deux vues du logiciel actuel, peintes dans outils/ecrans-erx (plans
     `hero-aujourdhui` et `hero-boite`), données d'exemple (2160 × 1262) ;
     le modèle pose deux captures de 2880 × 1800 : la hauteur suit la
     largeur, la mise en page ne bouge pas */
  ecrans: [
    {
      src: "/erx/ecrans/hero-aujourdhui.webp",
      l: 2160,
      h: 1262,
      alt: "La page « Aujourd'hui » du logiciel : les chiffres du mois, le résumé de ce que les agents ont fait cette nuit, la trésorerie et les trois décisions qui vous attendent.",
    },
    {
      src: "/erx/ecrans/hero-boite.webp",
      l: 2160,
      h: 1262,
      alt: "La boîte mail dans le logiciel : chaque message reçu est lu et rangé par un agent, et ceux qui demandent une réponse attendent votre validation.",
    },
  ] as const,
};

/* ── 1 bis. le constat ──────────────────────────────────────────────────
   Les deux problèmes, dans les mots des rendez-vous : tout est dispersé
   (l'ERP le règle), puis il reste à faire le travail (l'ERX le prend).
   Aucun chiffre : le constat n'en a pas besoin. */
export const ENONCE_0 = {
  titre: "Tout est dans le logiciel. Il reste à faire le travail.",
  paragraphes: [
    "Dans une entreprise, on trouve d'abord plusieurs logiciels : un pour les factures, un pour le stock, un tableur pour le reste. Tout est dispersé, et chacun cherche l'information là où il pense la trouver. C'est le premier problème, et c'est celui qu'un ERP règle : il réunit tout au même endroit.",
    "Le second problème reste entier. Une fois les données réunies, quelqu'un doit encore ouvrir le logiciel et y faire le travail : relancer ce client, saisir ces frais bancaires, renommer ce document, refaire le tableau du matin. Des tâches manuelles et répétitives, que personne n'a choisies.",
    "Votre logiciel de gestion sait déjà quelles factures sont en retard et quelles commandes sont arrivées. Il attend que vous veniez le lui demander, puis que vous fassiez le geste. C'est cette partie-là qu'un ERX prend en charge.",
  ],
};

/* ── 2. énoncé 1 ───────────────────────────────────────────────────── */
export const ENONCE_1 = {
  titre: "Le logiciel d'abord,\nles agents par-dessus.",
  paragraphes: [
    "ERP est le mot que vous connaissez : le logiciel où vivent vos clients, vos commandes, vos factures et votre stock. Un ERX commence par là. Le X veut dire exécution : des agents sont posés par-dessus le logiciel, lisent ce qui s'y trouve et préparent le travail qui en découle.",
    "Prenez une relance. Hier, une personne ouvrait le logiciel, cherchait les factures en retard, écrivait au client, joignait les pièces et cliquait sur le bouton. Avec un ERX, l'agent prépare la relance, dit pourquoi il la propose et joint les factures. Vous la lisez, vous la corrigez si besoin, vous validez.",
    "Rien ne part sans votre validation. Tant que vous n'avez pas validé, le message reste un brouillon. Et chaque action laisse une ligne au journal : la date, l'agent, la décision, le destinataire.",
  ],
  /* peint (outils/ecrans-erx, `enonce-logiciel`) : le logiciel, et ce
     que les agents y ont préparé */
  ecran: E(
    "enonce-logiciel",
    2880,
    1800,
    "Un logiciel de gestion ouvert sur ses factures ; à droite, ce que les agents ont préparé : une relance, un message à un client et des documents classés, chacun en attente de validation.",
  ),
};

/* ── 2 bis. le schéma ──────────────────────────────────────────────────
   Le schéma des comptes rendus de rendez-vous (« à la main, à la main, à
   la main », puis « avec Omega »), au composant components/schema. Deux
   vues du même logiciel : avec un ERP, avec un ERX. Ce bloc n'existe pas
   chez le modèle : il prend le dessin de ses énoncés (même section, même
   titre). */
const LOGICIEL = {
  titre: "Votre logiciel de gestion",
  legende: "clients, factures, stock, banque",
  icone: "logiciel",
  etiquette: "Tout est réuni",
} as const;

export const SCHEMA: { titre: string; nom: string; vues: VueSchema[] } = {
  titre: "Le travail\nchange de mains.",
  nom: "Votre logiciel de gestion, avec un ERP puis avec un ERX",
  vues: [
    {
      id: "erp",
      onglet: "Avec un ERP",
      phrase: "L'ERP réunit vos données. Trois tâches finissent encore à la main.",
      description:
        "Schéma. Votre logiciel de gestion réunit tout. Trois fils en pointillé en sortent, un export, un copier-coller et une ressaisie, vers trois tâches faites à la main : les relances une par une, le tableau du matin refait dans un tableur, les documents renommés et classés.",
      source: LOGICIEL,
      fils: ["export", "copier-coller", "ressaisie"],
      pointille: true,
      feuilles: [
        { titre: "Les relances", legende: "une par une", icone: "relance", etiquette: "À la main", ton: "main" },
        { titre: "Le tableau du matin", legende: "refait dans un tableur", icone: "tableau", etiquette: "À la main", ton: "main" },
        { titre: "Les documents", legende: "renommés et classés", icone: "document", etiquette: "À la main", ton: "main" },
      ],
      note: "En pointillé : ce qui sort du logiciel et se finit à la main.",
    },
    {
      id: "erx",
      onglet: "Avec un ERX",
      phrase: "Les agents préparent chaque tâche à partir de vos données. Vous validez ce qui part.",
      description:
        "Schéma. Le même logiciel de gestion donne ses données aux agents. Les agents préparent chaque tâche, vous validez ce qui part. Trois tâches en sortent préparées : vos relances prêtes à valider, votre tableau à jour chaque matin, vos documents classés à l'arrivée.",
      source: LOGICIEL,
      lien: "vos données",
      pivot: {
        etiquette: "Les agents",
        lignes: [
          { qui: "Les agents", verbe: "préparent", quoi: "chaque tâche" },
          { qui: "Vous", verbe: "validez", quoi: "ce qui part" },
        ],
      },
      feuilles: [
        { titre: "Vos relances", legende: "prêtes à valider", icone: "relance", etiquette: "Préparé", ton: "omega" },
        { titre: "Votre tableau", legende: "à jour chaque matin", icone: "tableau", etiquette: "Préparé", ton: "omega" },
        { titre: "Vos documents", legende: "classés à l'arrivée", icone: "document", etiquette: "Préparé", ton: "omega" },
      ],
      note: "Le logiciel et ses données ne changent pas. Rien ne part sans votre validation.",
    },
  ],
};

/* ── 3. survol ─────────────────────────────────────────────────────── */
export const SURVOL = {
  avant: "Quatre scènes d'une journée avec un ERX :",
  lien: "En parler",
  bouton: "Réserver un audit",
  /* bas = l'image dans le flux. Rapports du modèle : 1800 × 1440,
     1800 × 1586, 1800 × 1500, 1800 × 1440. Le modèle pose une vignette
     par-dessus deux de ses écrans (`dessus`) ; ici chaque scène tient
     dans un seul écran. */
  entrees: [
    {
      texte: "La relance préparée",
      bas: E(
        "survol-relance",
        1800,
        1440,
        "Une relance préparée par l'agent : la facture échue depuis dix jours, la raison de la relance, le message rédigé avec la facture jointe, et les boutons pour valider, modifier ou refuser.",
      ),
      dessus: null as Ecran | null,
    },
    {
      texte: "Votre pièce est arrivée",
      bas: E(
        "survol-piece",
        1800,
        1586,
        "Une commande reçue ce matin, et le message préparé pour le client qui l'attendait : « votre pièce est arrivée », en attente de validation.",
      ),
      dessus: null as Ecran | null,
    },
    {
      texte: "La question aux chiffres",
      bas: E(
        "survol-question",
        1800,
        1500,
        "Une question posée en toutes lettres, « combien de factures ne sont pas payées ? », et la réponse : le nombre, le montant et la liste des factures.",
      ),
      dessus: null as Ecran | null,
    },
    {
      texte: "Les documents se rangent",
      bas: E(
        "survol-documents",
        1800,
        1440,
        "Des documents arrivés par courriel, lus, renommés et classés par l'agent dans le dossier du bon fournisseur.",
      ),
      dessus: null as Ecran | null,
    },
  ],
};

/* ── 4. carrousel ──────────────────────────────────────────────────── */
export const CARROUSEL = {
  titre: "Huit situations types",
  etiquette: "Situation type",
  lien: "En parler",
  /* chaque carte : la situation, telle qu'elle se dit en rendez-vous ;
     qui la vit (un rôle, jamais une personne ni une société) ; et, en
     gris, ce que l'ERX lui apporte */
  cartes: [
    {
      citation:
        "Chaque matin, je copie les chiffres du logiciel dans un tableur pour avoir mon tableau de bord.",
      role: "Dirigeant",
      liste: "Le tableau à jour à l'ouverture",
    },
    {
      citation:
        "Pour sortir un chiffre, il faut parler le jargon du logiciel. Alors je demande à quelqu'un, et j'attends.",
      role: "Direction commerciale",
      liste: "Vous posez la question avec vos mots",
    },
    {
      citation:
        "Le logiciel connaît le stock et ne prévient personne. On découvre la rupture devant le client.",
      role: "Magasinier",
      liste: "Une alerte dès que le seuil est atteint",
    },
    {
      citation:
        "Les devis partent, et plus personne ne les relance. On ne sait plus lesquels attendent une réponse.",
      role: "Assistante commerciale",
      liste: "La relance du devis, prête à valider",
    },
    {
      citation:
        "Les frais bancaires, je les saisis ligne par ligne, le relevé d'un côté et le logiciel de l'autre.",
      role: "Comptable",
      liste: "Les écritures préparées, vous contrôlez",
    },
    {
      citation:
        "Chaque document reçu, je l'ouvre, je le renomme et je le range dans le bon dossier. Tous les jours.",
      role: "Responsable des achats",
      liste: "Lu, renommé et classé à l'arrivée",
    },
    {
      citation:
        "La balance client sort du logiciel, illisible. Je la refais dans un tableur avant chaque point.",
      role: "Direction financière",
      liste: "La balance lisible, tenue à jour",
    },
    {
      citation:
        "Chacun utilise sa propre IA gratuite, avec les données de l'entreprise. Je ne sais pas où elles partent.",
      role: "Gérante",
      liste: "Des agents dans votre logiciel, données à Paris",
    },
  ],
};

/* ── 5. accordéon ──────────────────────────────────────────────────── */
export const ACCORDEON = {
  /* quatre garanties. La première et la dernière reprennent les
     engagements de /vos-donnees mot pour mot (validation avant tout
     envoi, journal, hébergement à Paris ou chez le client, chiffrement,
     aucun entraînement) : aucun prestataire nommé, comme là-bas. */
  titre: "Vous gardez la main",
  /* rapports du modèle : 2292 × 1442 ; 2400 × 1274 ; 3200 × 1644 ;
     2400 × 1600 */
  elements: [
    {
      titre: "Rien ne part sans vous",
      texte:
        "Chaque relance, chaque message, chaque écriture préparée par un agent attend votre accord. Chaque envoi est soumis à la personne habilitée chez vous. Sans validation, le message reste un brouillon. Chaque action laisse une ligne au journal : date, agent, décision, destinataire.",
      lien: { texte: "Où vivent vos données", href: DONNEES },
      ecran: E(
        "garantie-validation",
        2292,
        1442,
        "La file des envois préparés par les agents : chacun reste un brouillon tant que la personne habilitée ne l'a pas validé.",
      ),
    },
    {
      titre: "L'agent dit pourquoi",
      texte:
        "Chaque proposition arrive avec sa raison : la facture échue depuis dix jours, la commande reçue ce matin, la ligne du relevé qui correspond. Les pièces sont jointes. Vous jugez sur ce que l'agent a lu, et vous corrigez avant de valider.",
      lien: { texte: "En parler", href: AUDIT },
      ecran: E(
        "garantie-pourquoi",
        2400,
        1274,
        "Une proposition de l'agent et sa raison : les faits lus dans le logiciel, un par un, et les pièces jointes.",
      ),
    },
    {
      titre: "L'automatisation vient ensuite",
      texte:
        "Au début, vous validez tout. Puis le logiciel remarque que vous validez la même relance chaque semaine sans la modifier, et vous propose de l'automatiser. Vous décidez, geste par geste. Tout le reste continue d'attendre votre validation.",
      lien: { texte: "En parler", href: AUDIT },
      ecran: E(
        "garantie-automatisation",
        3200,
        1644,
        "Le logiciel remarque qu'une même relance est validée chaque semaine sans modification, et propose de l'automatiser ; le choix reste à l'utilisateur.",
      ),
    },
    {
      titre: "Vos données à Paris",
      texte:
        "Vos données sont stockées à Paris, en France, ou sur vos propres serveurs. Les liaisons sont chiffrées, les données aussi au repos. Nos fournisseurs de modèles n'entraînent pas leurs modèles sur vos données, ni en entrée ni en sortie : c'est écrit dans nos contrats.",
      lien: { texte: "Où vivent vos données", href: DONNEES },
      ecran: E(
        "garantie-donnees",
        2400,
        1600,
        "Les réglages d'hébergement et le journal : données stockées à Paris, chiffrées, et chaque action inscrite avec sa date, son agent, sa décision et son destinataire.",
      ),
    },
  ],
};

/* ── 6. énoncé 2 ───────────────────────────────────────────────────────
   Comment ça commence : l'audit. Le dernier paragraphe mène à la page
   voisine (`renvoi` : un lien dans la phrase, seul ajout au composant du
   modèle). */
export const ENONCE_2 = {
  titre: "D'abord, vous racontez votre journée.",
  paragraphes: [
    "Tout commence par un audit. Vous racontez comment vous travaillez : qui ouvre le logiciel le matin, ce qui se copie dans un tableur, ce qui se relance de mémoire, ce qui se range à la main. Nous écoutons, nous regardons vos écrans avec vous, et nous repartons avec la liste de ce qui se fait encore à la main.",
    "De cette liste sortent les premières tâches à confier aux agents : celles qui reviennent chaque jour et que personne n'a choisies. Pour chacune, vous voyez ce que l'agent préparera, à partir de quelles données, et ce que vous aurez à valider.",
  ],
  renvoi: {
    avant:
      "Reste une question, que l'audit tranche avec vous : poser les agents sur le logiciel que vous avez déjà, ou changer de logiciel. Les deux chemins sont décrits sur la page ",
    lien: { texte: "Gardez votre logiciel, ou remplacez-le", href: CHEMINS },
    apres: ".",
  },
  boutons: [
    { texte: "Réserver un audit", href: AUDIT },
    { texte: "Où vivent vos données", href: DONNEES },
  ],
};
