import { LIEN_AUDIT } from "@/components/espace2/portail";
import type { VueSchema } from "@/components/schema/Schema";

/* ══════════════════════════════════════════════════════════════════════
   /erx — « Un ERP range. Un ERX exécute. » : les textes (12/12/2026)
   19/12/2026 — réécrits à la manière de Scale AI (décision de Teo) :
   titres courts affirmés, « nous » qui agit, une ou deux phrases sous
   chaque titre, la rassurance dite une seule fois (le bloc « Vous gardez
   la main »), un seul bouton : « Réserver un appel ».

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
    "Votre logiciel tient vos clients, vos factures et votre stock. Omega fait en plus le travail qui revient : relances, saisies, classement. Nous l'installons chez vous et le suivons chaque mois.",
  bouton: "Réserver un appel",
  legende: "Ce que vous trouvez en ouvrant le logiciel le matin (données d'exemple).",
  /* deux vues du logiciel actuel, peintes dans outils/ecrans-erx (plans
     `hero-tableau-de-bord` et `hero-boite`), données d'exemple (2160 × 1262) ;
     le modèle pose deux captures de 2880 × 1800 : la hauteur suit la
     largeur, la mise en page ne bouge pas */
  ecrans: [
    {
      src: "/erx/ecrans/hero-tableau-de-bord.webp",
      l: 2160,
      h: 1262,
      alt: "La page « Aujourd'hui » du logiciel : les chiffres du mois, le résumé de ce que les agents ont fait cette nuit, la trésorerie et les trois décisions qui vous attendent.",
    },
    {
      src: "/erx/ecrans/hero-boite.webp",
      l: 2160,
      h: 1262,
      alt: "La boîte mail dans le logiciel : chaque message reçu est lu et rangé par un agent, et ceux qui demandent une réponse attendent votre validation.",
    },
  ] as const,
};

/* ── 1 ter. la définition ──────────────────────────────────────────────
   23/12/2026 — la réponse à « qu'est-ce qu'un ERX ? », juste sous le
   premier écran : une définition qu'on peut citer telle quelle, un vrai
   tableau, puis trois questions repliées en bas de page. Le cabinet
   Gartner est la seule source nommée ; aucun logiciel du marché ne l'est.
   MAJ : la date affichée. À changer seulement quand le texte change. */
export const DEFINITION = {
  pastille: "Définition",
  titre: "Qu'est-ce qu'un ERX ?",
  texte:
    "Un ERX est un logiciel de gestion qui fait une partie du travail, là où un ERP l'enregistre seulement.",
  origine:
    "Les trois lettres viennent d'Enterprise Resource Execution. Le cabinet Gartner a posé ce mot en mai 2026 pour nommer la génération qui suit l'ERP.",
  maj: { iso: "2026-12-23", texte: "Mis à jour le 23 décembre 2026" },
  tableau: {
    legende: "La même journée de travail avec un ERP, puis avec un ERX",
    colonnes: ["Ce qui arrive", "Avec un ERP", "Avec un ERX"],
    lignes: [
      ["Une facture est en retard", "Vous la voyez dans une liste.", "La relance est prête, vous la validez."],
      ["Une facture fournisseur arrive", "Quelqu'un la saisit.", "Un agent la lit et contrôle ses montants."],
      ["Un client écrit le soir", "Le message attend le lendemain.", "Une réponse est préparée tout de suite."],
      ["Il faut décider", "Vous décidez.", "Vous décidez."],
    ],
  },
};

export const QUESTIONS_ERX = {
  pastille: "Questions",
  titre: "ERP ou ERX ?",
  suite: "Ce qu'on nous demande le plus.",
  liste: [
    {
      q: "Un ERX remplace-t-il un ERP ?",
      r: "Il peut le remplacer ou travailler à côté. Avec Omega, vous gardez votre logiciel et ajoutez les agents, ou vous réunissez tout au même endroit.",
    },
    {
      q: "Quelle différence avec un ERP qui a de l'IA ?",
      r: "Le plus souvent, l'IA d'un ERP répond à une question ou résume un chiffre. Dans un ERX, elle fait avancer la tâche : elle prépare la relance, contrôle la facture, classe le document.",
    },
    {
      q: "Est-ce réservé aux grands groupes ?",
      r: "Non. Une petite équipe y gagne souvent plus, parce que la même personne fait la vente, la facture et la relance.",
    },
  ],
};

/* ── 1 bis. le constat ──────────────────────────────────────────────────
   Les deux problèmes, dans les mots des rendez-vous : tout est dispersé
   (l'ERP le règle), puis il reste à faire le travail (l'ERX le prend).
   Aucun chiffre : le constat n'en a pas besoin. */
export const ENONCE_0 = {
  titre: "Tout est dans le logiciel. Rien ne se fait seul.",
  paragraphes: [
    "Vos clients, vos factures et votre stock sont réunis.",
    "Les relances, les saisies et le classement se font encore à la main.",
    "Chaque jour, les mêmes gestes, par les mêmes personnes.",
  ],
};

/* ── 2. énoncé 1 ───────────────────────────────────────────────────── */
export const ENONCE_1 = {
  titre: "Le logiciel d'abord.\nLes agents par-dessus.",
  paragraphes: [
    "Omega tient vos ventes, vos achats, votre stock, votre banque, votre comptabilité et vos documents.",
    "Des agents lisent ces données toute la journée et font le travail qui revient.",
    "La relance du client en retard est prête avant votre arrivée, facture jointe.",
  ],
  /* l'écran du logiciel, avec ce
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
      phrase: "Vos données sont réunies. Le travail reste à faire.",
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
      phrase: "Le travail est prêt quand vous arrivez.",
      description:
        "Schéma. Le même logiciel de gestion donne ses données aux agents. Les agents préparent chaque tâche et attendent votre accord avant l'envoi. Trois tâches en sortent préparées : vos relances prêtes à valider, votre tableau à jour chaque matin, vos documents classés à l'arrivée.",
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
      note: "Le logiciel et ses données restent les mêmes. Ce qui se faisait à la main arrive préparé.",
    },
  ],
};

/* ── 3. survol ─────────────────────────────────────────────────────── */
export const SURVOL = {
  avant: "Une journée avec Omega :",
  lien: "En parler",
  bouton: "Réserver un appel",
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
  titre: "Ce qui change, poste par poste",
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
      liste: "Les écritures prêtes, à contrôler",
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
      titre: "Vous réglez ce qui part seul",
      texte:
        "Sous le seuil que vous fixez, l'envoi part seul. Au-dessus, une personne valide. La comptabilité est toujours validée.",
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
        "Chaque action arrive avec sa raison et ses pièces.",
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
        "Au départ, vous relisez tout. Ensuite, vous automatisez tâche par tâche.",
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
        "Vos données sont stockées à Paris, en France, ou sur vos serveurs. Elles sont chiffrées et ne servent jamais à entraîner un modèle.",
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
  titre: "Tout commence par un appel. Une heure, offerte.",
  paragraphes: [
    "Vous nous racontez votre journée.",
    "Nous repartons avec ce qui se fait encore à la main et les premières tâches à confier aux agents.",
  ],
  renvoi: {
    avant: "",
    lien: { texte: "Garder votre logiciel ou le remplacer", href: CHEMINS },
    apres: " : nous en parlons dès l'appel.",
  },
  boutons: [{ texte: "Réserver un appel", href: AUDIT }],
};
