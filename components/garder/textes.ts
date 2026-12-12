import { LIEN_AUDIT } from "@/components/espace2/portail";
import type { VueSchema } from "@/components/schema/Schema";

/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — tous les textes de la page (12/12/2026)

   Teo : « le fait d'avoir deux choix, soit on se branche, soit on
   remplace tout » manquait au site ; « on reprend exactement leur design
   et on change tout le contenu ». Le dessin est celui de la page Avocats
   (Radius) ; les mots sont neufs, au même budget de signes que le modèle.

   L'ANGLE DE CETTE PAGE : les deux chemins. Ce qu'est un ERX est dit sur
   /erx, le sur-mesure sur /sur-mesure ; ici, une phrase au plus.
   · Ce que le visiteur dit en rendez-vous : « on ne pensait pas que ça
     remplacerait notre logiciel ». Son logiciel a été un investissement,
     financier et humain ; il craint le changement ; il veut les deux
     propositions sur la table.
   · Chemin 1, vous gardez : Omega se connecte au logiciel et ajoute ce
     qui manque (modules, tableaux de bord, automatisations).
   · Chemin 2, vous remplacez : un seul logiciel. Ce que ce chemin
     demande est dit : reprise des données, formation, conduite du
     changement.
   · Les deux se combinent, logiciel par logiciel.

   RÈGLES MAISON (docs/08) : le lecteur est le sujet des phrases ; aucun
   superlatif, aucune promesse de résultat ni de délai, AUCUN PRIX (là où
   le modèle en affichait un : ce que vous recevez, ou « chiffré à
   l'audit ») ; aucun client, aucun logiciel du marché, aucun outil
   technique nommé ; « système », jamais « moteur ». Les fenêtres
   d'exemple portent « exemple » dans leur titre, leurs données sont
   inventées et sans nom de client.

   HÉBERGEMENT ET DONNÉES : chaque phrase qui en parle est reprise mot
   pour mot de app/vos-donnees/page.tsx (les six garanties, le titre
   « Stockées à Paris… », la description de la page). Rien n'y est
   ajouté. Les phrases sur les droits d'accès viennent de
   app/integrations/page.tsx. Si l'une de ces deux pages change, celle-ci
   suit.
   ══════════════════════════════════════════════════════════════════════ */

export const CONTACT = {
  audit: LIEN_AUDIT,
  donnees: "/vos-donnees",
  sousTraitance: "/sous-traitance-donnees",
};

export const META = {
  titre: "Gardez votre logiciel, ou remplacez-le",
  description:
    "Omega se connecte au logiciel de gestion que vous utilisez déjà, ou prend sa place. Dans les deux cas, les agents préparent les tâches faites à la main et vous validez.",
};

export const HERO = {
  annonce: "Un audit, les deux propositions sur la table",
  titre: "Gardez votre logiciel, ou remplacez-le.",
  texte:
    "Omega se connecte au logiciel de gestion que vous utilisez déjà, ou prend sa place. Dans les deux cas, les agents préparent les tâches qui se faisaient à la main : les relances, le tableau du matin, les documents à classer. Vous validez ce qui part. Les deux chemins se combinent : vous commencez par le premier, et vous passez au second plus tard, logiciel par logiciel.",
  bouton: "Réserver un audit",
  ecran: "/erx/ecrans/enonce-logiciel.webp",
  alt: "Un logiciel de gestion ouvert sur la liste des factures, dont trois en retard ; à côté, ce que les agents ont préparé et qui attend une validation (données d'exemple)",
};

/* Le bandeau : les neuf tâches que les agents préparent, dans les deux
   chemins. Les mêmes neuf que les icônes du schéma. */
export const TACHES = {
  nom: "Ce que les agents préparent, que vous gardiez votre logiciel ou que vous le remplaciez",
  liste: ["Relances", "Tableau du matin", "Documents", "Rapprochements", "Stocks", "Courriels", "Dossiers", "Indicateurs", "Factures"],
};

export const AMORCES = {
  chemins: "Les deux chemins",
  pourquoi: "Votre point de départ",
  engagements: "Dans les deux cas",
  garder: "Chemin 1 · Vous gardez",
  remplacer: "Chemin 2 · Vous remplacez",
  situations: "Votre situation",
  comparer: "Côte à côte",
  donnees: "Hébergement et données",
  outils: "Vos outils",
  questions: "En rendez-vous",
} as const;

/* ── Le schéma : trois vues des mêmes trois tâches ───────────────────── */
export const CHEMINS = {
  titreL1: "Ce qui change pour trois tâches",
  titreL2: "que vous faites à la main",
  texte:
    "Les relances, le tableau du matin, les documents à classer. Passez d'un onglet à l'autre : vous voyez où sont vos données, qui prépare et qui valide, selon le chemin que vous prenez.",
  nom: "Aujourd'hui, si vous gardez votre logiciel, si vous le remplacez",
};

const PREPARE: VueSchema["feuilles"] = [
  { titre: "Les relances", legende: "rédigées, à valider", icone: "relance", etiquette: "Préparé", ton: "omega" },
  { titre: "Le tableau du matin", legende: "prêt chaque matin", icone: "tableau", etiquette: "Préparé", ton: "omega" },
  { titre: "Les documents", legende: "lus, nommés, classés", icone: "document", etiquette: "Préparé", ton: "omega" },
];

export const VUES: VueSchema[] = [
  {
    id: "aujourdhui",
    onglet: "Aujourd'hui",
    phrase: "Vos données sont dans votre logiciel. Les trois tâches se font à côté, à la main.",
    description:
      "Aujourd'hui, votre logiciel de gestion alimente trois tâches faites à la main, par export, copier-coller et ressaisie : les relances, une par une ; le tableau du matin, refait dans un tableur ; les documents, renommés et classés.",
    source: { titre: "Votre logiciel de gestion", legende: "vos clients, vos factures, vos stocks", icone: "logiciel" },
    fils: ["export", "copier-coller", "ressaisie"],
    pointille: true,
    feuilles: [
      { titre: "Les relances", legende: "une par une", icone: "relance", etiquette: "À la main", ton: "main" },
      { titre: "Le tableau du matin", legende: "refait dans un tableur", icone: "tableau", etiquette: "À la main", ton: "main" },
      { titre: "Les documents", legende: "renommés et classés", icone: "document", etiquette: "À la main", ton: "main" },
    ],
    note: "Chaque tâche repart de zéro : quelqu'un sort les données, les recopie, puis les remet en forme.",
  },
  {
    id: "vous-gardez",
    onglet: "Vous gardez",
    phrase: "Votre logiciel ne change pas. Omega s'y connecte et prépare les trois tâches.",
    description:
      "Vous gardez votre logiciel de gestion, qui ne change pas. Omega, posé à côté, y lit vos données et prépare chaque tâche ; vous validez ce qui part : les relances, le tableau du matin, les documents.",
    source: { titre: "Votre logiciel de gestion", legende: "ne change pas", icone: "logiciel" },
    lien: "vos données",
    pivot: {
      etiquette: "Omega, à côté",
      lignes: [
        { qui: "Omega", verbe: "prépare", quoi: "chaque tâche" },
        { qui: "Vous", verbe: "validez", quoi: "ce qui part" },
      ],
    },
    feuilles: PREPARE,
    note: "Vos équipes gardent leurs habitudes : elles ouvrent le même logiciel, et valident dans Omega ce qui est prêt.",
  },
  {
    id: "vous-remplacez",
    onglet: "Vous remplacez",
    phrase: "Vos données et vos tâches sont au même endroit : vous ouvrez un seul logiciel.",
    description:
      "Vous remplacez votre logiciel : tout est réuni dans Omega. Les agents préparent chaque tâche et vous validez ce qui part : les relances, le tableau du matin, les documents.",
    pivot: {
      etiquette: "Omega, votre logiciel",
      lignes: [
        { qui: "Tout", verbe: "est réuni", quoi: "dans Omega" },
        { qui: "Les agents", verbe: "préparent", quoi: "chaque tâche" },
        { qui: "Vous", verbe: "validez", quoi: "ce qui part" },
      ],
    },
    feuilles: PREPARE,
    note: "Ce chemin vous demande la reprise de vos données, la formation de vos équipes et un accompagnement du changement. Nous les cadrons avec vous à l'audit.",
  },
];

/* ── « Votre point de départ » : ce que vous craignez, et les deux
      chemins en trois cartes ───────────────────────────────────────── */
export const POURQUOI = {
  titre: "Votre logiciel actuel a été un investissement, financier et humain.",
  texte:
    "Vos équipes l'ont appris, vos données y sont, et changer d'outil inquiète. À l'audit, vous recevez les deux propositions côte à côte : garder ce logiciel et lui ajouter ce qui manque, ou le remplacer.",
  cartes: [
    {
      titre: "Vous gardez : Omega lit, prépare, et vous validez",
      texte: "Omega se connecte à votre logiciel de gestion et y lit vos données. La relance vous arrive prête, avec son contexte. Elle part quand vous l'avez validée.",
    },
    {
      titre: "Vous remplacez : un seul logiciel pour toute l'entreprise",
      texte: "Vos clients, vos factures et vos documents sont repris dans Omega, avec leur historique. Vos équipes ouvrent un seul logiciel, et vous pilotez depuis le même écran.",
    },
    {
      titre: "Les deux se combinent, logiciel par logiciel",
      texte: "Vous gardez la comptabilité, vous remplacez le suivi commercial, et vous décidez du reste plus tard. Chaque logiciel change de chemin quand vous le décidez.",
    },
  ],
};

/* le fil de la première carte : une relance, de la facture échue à l'envoi */
export const FIL_RELANCE = {
  titre: "relances · exemple",
  messages: [
    { de: "Votre logiciel", heure: "8:02", texte: "Facture F-2026-104 échue depuis douze jours." },
    { de: "Omega", heure: "8:02", texte: "Relance préparée, avec le montant, l'échéance et le dernier échange. Elle attend votre validation." },
    { de: "Comptabilité", heure: "8:10", texte: "Validée. Elle part ce matin." },
  ],
};

/* la liste de la deuxième carte : ce qui est repris quand vous remplacez */
export const REPRISE = {
  titre: "Reprise des données · exemple",
  lignes: [
    { quoi: "Clients et fournisseurs", etat: "repris", source: "Depuis votre logiciel de gestion" },
    { quoi: "Factures et règlements", etat: "repris", source: "Avec leur historique" },
    { quoi: "Documents", etat: "classés", source: "Depuis vos dossiers partagés" },
  ],
};

/* ── Les six engagements, valables pour les deux chemins. Les textes 1,
      2 et 6 sont ceux de /vos-donnees, mot pour mot. ───────────────── */
export const ENGAGEMENTS = {
  titreL1: "Six engagements,",
  titreL2: "que vous gardiez ou que vous remplaciez",
  texte: "Vous pouvez hésiter entre les deux chemins : ce qui suit vaut pour l'un comme pour l'autre. Pour l'hébergement et les données, le détail est sur la page",
  lien: "Vos données",
  liste: [
    { titre: "Rien ne part sans votre validation", texte: "Chaque envoi est soumis à la personne habilitée chez vous. Sans validation, le message reste un brouillon." },
    { titre: "Vos données restent à vous", texte: "Vos automatisations s'exportent en fichiers lisibles, vos données dans un format standard. Aucun format propriétaire. Vous repartez avec tout, sans conversion." },
    { titre: "Vous pouvez changer de chemin", texte: "Vous commencez en gardant votre logiciel, et vous le remplacez plus tard si vous le décidez. Le passage se fait logiciel par logiciel." },
    { titre: "L'existant est repris", texte: "Quand vous gardez, vos données sont lues là où elles sont. Quand vous remplacez, nous reprenons vos clients, vos factures et votre historique dans Omega." },
    { titre: "Vos équipes sont formées", texte: "Chaque personne apprend sur ses propres tâches, avec ses propres dossiers. La formation fait partie de la mise en place, dans les deux chemins." },
    { titre: "Chaque action laisse une trace", texte: "Chaque action laisse une ligne au journal : date, agent, décision, destinataire. Consultable et exportable à tout moment, y compris pour un contrôle." },
  ],
};

/* ── Chemin 1 : vous gardez votre logiciel ───────────────────────────── */
export const GARDER = {
  titreL1: "Votre logiciel ne change pas.",
  titreL2: "Omega ajoute ce qui manque",
  texte:
    "Omega se connecte à votre logiciel de gestion et travaille à côté. Vos équipes gardent leurs habitudes. Votre Omega, ce peut être juste cet écran, avec vos indicateurs et vos automatisations : vous en tirez quelque chose dès le départ.",
  traits: [
    { titre: "Les modules absents", texte: "Ce que votre logiciel ne fait pas s'ajoute dans Omega, branché sur les données qu'il contient déjà." },
    { titre: "Les tableaux de bord que vous voulez voir", texte: "Vos indicateurs sont calculés à partir de votre logiciel et réunis sur un seul écran, à la place du tableau refait chaque matin dans un tableur." },
    { titre: "Les automatisations", texte: "Les relances, les rappels et les documents à classer sont préparés par les agents. Vous validez ce qui part." },
  ],
  plan: {
    demande: "Préparer les relances des factures échues cette semaine.",
    titre: "Ce que fait l'agent · exemple",
    etapes: [
      { titre: "Données lues", texte: "Factures et règlements, dans votre logiciel" },
      { titre: "Factures échues repérées", texte: "Montant, échéance et dernier échange réunis" },
      { titre: "Relances rédigées", texte: "Une par client, au ton que vous avez choisi" },
      { titre: "Soumises à validation", texte: "La personne habilitée lit, corrige, valide" },
      { titre: "Envoyées après validation", texte: "Sans validation, la relance reste un brouillon" },
      { titre: "Ligne ajoutée au journal", texte: "Date, agent, décision, destinataire" },
    ],
  },
};

/* ── Chemin 2 : vous le remplacez. Ce que ce chemin demande est dit. ── */
export const REMPLACER = {
  titreL1: "Un seul logiciel,",
  titreL2: "toute l'entreprise au même endroit",
  texte:
    "Vos clients, vos factures, vos stocks et vos documents sont dans Omega. Vous avez moins de logiciels à faire tenir ensemble. Ce chemin vous demande trois choses, que nous cadrons avec vous à l'audit.",
  bouton: "Réserver un audit",
  traits: [
    { titre: "La reprise de vos données", texte: "Vos clients, vos factures et votre historique sont repris depuis votre logiciel actuel. Le périmètre de la reprise est fixé avec vous à l'audit." },
    { titre: "La formation de vos équipes", texte: "Chaque personne apprend sur ses propres tâches, avec ses propres dossiers, avant de travailler seule dans Omega." },
    { titre: "La conduite du changement", texte: "Le passage se fait par étapes, un logiciel après l'autre. Vous décidez de l'ordre et du moment." },
  ],
  point: {
    titre: "Omega · Point du matin",
    etiquette: "Préparé",
    extrait:
      "Trois relances attendent votre validation. Deux factures de fournisseurs sont à payer cette semaine. Le stock de vernis passe sous le seuil que vous avez fixé ; une commande est prête. Le planning de jeudi compte une absence à remplacer, et le rapprochement du mois laisse un règlement sans facture…",
    sources: "Réunis",
    journal: { titre: "Journal mis à jour", texte: "Chaque action datée, avec l'agent et la décision" },
  },
};

/* ── Trois situations de départ, en trois cartes photo (public/photos,
      crédits dans public/photos/CREDITS.txt) ────────────────────────── */
export const SITUATIONS = {
  titre: "Le chemin qui convient dépend de votre point de départ",
  cartes: [
    {
      amorce: "Vous gardez si",
      titre: "Votre logiciel vous convient",
      signes: ["Équipes à l'aise", "Données en ordre", "Un suivi manque", "Tableaux refaits à la main"],
      photo: "/photos/tarifs-installation-bureau.jpg",
      alt: "Un plateau de bureaux, postes de travail alignés",
    },
    {
      amorce: "Vous remplacez si",
      titre: "Votre logiciel ne suit plus",
      signes: ["Trop de logiciels", "Doubles saisies", "Outil ancien", "Contrat à son terme"],
      photo: "/photos/histoire-constat.jpg",
      alt: "Des piles de dossiers papier, marquées de repères jaunes",
    },
    {
      amorce: "Vous combinez si",
      titre: "Vous préférez avancer par étapes",
      signes: ["Un logiciel gardé", "Un autre remplacé", "Le reste plus tard"],
      photo: "/photos/reach.jpg",
      alt: "Une réunion autour d'une table, derrière une paroi vitrée",
    },
  ],
};

/* ── Les deux chemins côte à côte. La bascule change les deux cartes.
      Aucun prix : la grande ligne dit ce que vous recevez, ou « Chiffré à
      l'audit ». ─────────────────────────────────────────────────────── */
export type Chemin = "Vous gardez" | "Vous remplacez";

export const COMPARER = {
  titreL1: "Ce que vous gardez, ce qui s'ajoute,",
  titreL2: "ce que cela vous demande",
  texte: "Passez d'un chemin à l'autre : les listes changent, la méthode reste la même. Chaque proposition est chiffrée à l'audit, avant tout engagement.",
  note: "Les deux propositions sont chiffrées au même audit. Vous les comparez côte à côte avant de décider.",
  nomBascule: "Chemin",
  bascule: ["Vous gardez", "Vous remplacez"] as Chemin[],
  bouton: "Réserver un audit",
  gauche: {
    titre: "Ce que vous gardez",
    ligne: { "Vous gardez": "Votre logiciel, tel quel", "Vous remplacez": "Vos données, reprises" } as Record<Chemin, string>,
    note: {
      "Vous gardez": "Rien n'y est modifié, vos équipes gardent leurs habitudes",
      "Vous remplacez": "Vos clients, vos factures et votre historique passent dans Omega",
    } as Record<Chemin, string>,
    liste: {
      "Vous gardez": ["Votre logiciel de gestion, sans modification", "Vos habitudes de saisie", "Vos données, là où elles sont", "Vos accès et vos droits actuels", "Votre contrat avec votre éditeur"],
      "Vous remplacez": ["Vos clients et vos fournisseurs", "Vos factures et vos règlements", "Votre historique", "Vos documents", "Vos règles de validation"],
    } as Record<Chemin, string[]>,
  },
  droite: {
    titre: "Ce qui s'ajoute",
    ligne: "Chiffré à l'audit",
    note: {
      "Vous gardez": "Omega se connecte à votre logiciel et travaille à côté",
      "Vous remplacez": "Omega devient votre logiciel de gestion",
    } as Record<Chemin, string>,
    demande: {
      "Vous gardez": "Ce que cela vous demande : un accès en lecture à votre logiciel, une personne habilitée à valider, et la liste des tâches que vous faites à la main.",
      "Vous remplacez": "Ce que cela vous demande : la reprise de vos données, la formation de vos équipes et un accompagnement du changement, cadrés avec vous.",
    } as Record<Chemin, string>,
    tete: {
      "Vous gardez": "Ce qui s'ajoute à votre logiciel :",
      "Vous remplacez": "Ce que vous trouvez dans Omega :",
    } as Record<Chemin, string>,
    liste: {
      "Vous gardez": ["Les modules qui manquent à votre logiciel", "Les tableaux de bord que vous voulez voir", "Les relances préparées, à valider", "Les documents lus, nommés et classés", "Le point du matin", "Le journal de chaque action"],
      "Vous remplacez": ["Un seul logiciel pour toute l'entreprise", "Vos clients, vos factures et vos stocks au même endroit", "Les agents sur chaque tâche répétitive", "Vos tableaux de bord, sans export", "Le point du matin", "Le journal de chaque action"],
    } as Record<Chemin, string[]>,
  },
};

/* ── Le bloc sombre : les mots de /vos-donnees, sans rien ajouter ────── */
export const DONNEES = {
  titre: "Stockées à Paris, sans réplication hors de l'Union européenne.",
  texte: "Vos données sont stockées à Paris, en France, ou sur vos propres serveurs.",
  faits: [
    ["Lieu de la base", "Paris, France"],
    ["Réplication", "Aucune hors de l'Union européenne"],
    ["Entraînement", "Aucun sur vos données"],
    ["Chiffrement", "TLS, et au repos"],
    ["Journal", "Consultable et exportable"],
  ] as [string, string][],
  mention: { avant: "Le détail :", page: "Vos données", accord: "accord de sous-traitance des données" },
  sceaux: [
    { ligne1: "Stockées", ligne2: "à Paris", tour: "En France · Sans réplication hors de l'Union européenne" },
    { ligne1: "Aucun", ligne2: "entraînement", tour: "Ni en entrée ni en sortie · Écrit dans nos contrats" },
  ],
};

/* ── « Vos outils restent en place » : le chemin 1, côté outils. Les
      phrases sur les droits sont celles de /integrations. ───────────── */
export const OUTILS = {
  titre: "Vos outils restent en place",
  liste: ["Logiciel de gestion", "Comptabilité", "Messagerie", "Agenda", "Tableur", "Dossiers partagés"],
  cartes: [
    { titre: "Messagerie et agenda", texte: "Le point du matin arrive dans votre messagerie. Les échéances sont lues dans votre logiciel, les rendez-vous dans votre agenda." },
    { titre: "Logiciel de gestion et comptabilité", texte: "Omega commence en lecture seule. L'écriture ne s'ouvre que là où vous l'autorisez, outil par outil." },
    { titre: "Tableur, dossiers partagés et exports", texte: "Même un logiciel ancien se raccorde, par ses exports. Vous retirez un accès à tout moment, depuis l'outil concerné." },
  ],
  fil: {
    titre: "point-du-matin · exemple",
    messages: [
      { de: "Omega", heure: "7:00", texte: "3 relances à valider, 2 factures à payer, 1 commande prête." },
      { de: "Direction", heure: "7:12", texte: "quelle facture est la plus ancienne ?", mention: "@Omega" },
      { de: "Omega", heure: "7:12", texte: "F-2026-104, échue depuis douze jours, lue dans votre logiciel de gestion." },
    ],
  },
  demande: "Rapprocher les règlements reçus cette semaine des factures ouvertes.",
};

/* ── Les questions posées en rendez-vous ─────────────────────────────── */
export const QUESTIONS = {
  titreL1: "Ce que vous nous demandez",
  titreL2: "au premier rendez-vous",
  texte: "Ces six questions reviennent à chaque premier échange. Les réponses valent pour toute entreprise ; l'audit les précise pour la vôtre.",
  liste: [
    {
      q: "Faut-il tout changer d'un coup ?",
      r: "Non. Vous pouvez garder votre logiciel et ne rien changer à vos habitudes : Omega s'y connecte. Si vous remplacez, le passage se fait par étapes, un logiciel après l'autre, dans l'ordre que vous décidez.",
    },
    {
      q: "Que deviennent nos données si nous remplaçons ?",
      r: "Nous reprenons vos données dans Omega : clients, factures, historique. Elles restent à vous. Elles s'exportent dans un format standard, sans format propriétaire : vous repartez avec tout si vous arrêtez.",
    },
    {
      q: "Nos équipes devront-elles réapprendre ?",
      r: "Si vous gardez votre logiciel, non : elles l'ouvrent comme avant, et valident dans Omega ce que les agents ont préparé. Si vous remplacez, oui. La formation fait partie de la mise en place, et chacun apprend sur ses propres tâches.",
    },
    {
      q: "Peut-on commencer par garder et remplacer plus tard ?",
      r: "Oui. Les deux chemins se combinent. Vous commencez par le premier et vous passez au second plus tard, logiciel par logiciel. Vos règles et votre historique restent.",
    },
    {
      q: "Qui décide de ce qui part chez un client ?",
      r: "Vous. Chaque envoi est soumis à la personne habilitée chez vous. Sans validation, le message reste un brouillon. Vous pouvez ensuite laisser certains envois partir seuls, si vous le décidez.",
    },
    {
      q: "Par quoi commence-t-on ?",
      r: "Par un audit. Vous nous montrez vos logiciels et les tâches que vous faites à la main. Vous repartez avec les deux propositions, chacune avec ce qu'elle garde, ce qu'elle ajoute et ce qu'elle vous demande.",
    },
  ],
};
