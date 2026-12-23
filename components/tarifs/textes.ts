/* ══════════════════════════════════════════════════════════════════════
   /tarifs — textes (22/12/2026, deuxième écriture)

   Teo, 22/12 : « toute la page tarif est mal écrite […] regarde sur toutes
   les autres startups comment ils écrivent ». Dix-sept pages lues (Rillet,
   Campfire, DualEntry, Light, DOSS, Puzzle, Rippling, Ramp, Sierra, Linear,
   Attio, Stripe, Pennylane, Qonto, Mercury, Odoo, Scale). Ce qu'elles font
   et que la première version ne faisait pas :
   · le titre dit ce que le client y gagne, pas le mode de facturation ;
   · une phrase parle de lui, de son équipe et de sa journée, jamais du
     document (« Elle s'ouvre sur… ») ;
   · les mots sont les siens : plus de seuil, de référent, de jeu de
     règles, de « Temps 1 » ;
   · chaque étape dit ce qu'il a en main à la fin ;
   · une réponse de FAQ commence par oui ou non et tient en deux phrases ;
   · une chose est dite une seule fois sur la page.

   Les règles qui tiennent toujours :
   · aucun montant d'Omega (décision du 07/12), jamais « à partir de » ;
   · ce que Teo a tranché le 13/12 : forfait par société, utilisateurs
     illimités, IA de tous les jours comprise ; installation à prix fixe
     (acompte à la signature, solde le jour où l'équipe travaille dans
     l'ERX) ; la proposition s'ouvre sur le résultat visé et la façon de le
     vérifier ; trois dates : données reprises, équipe dans l'ERX, agents ;
   · un seul bouton, « Réserver un appel » ; la rassurance (une heure,
     offert, sans engagement) est dite une fois, à la fin ;
   · le parcours client (09/12).
   Les seize modules sont ceux de l'ERX réel (20/12, plus Production le 23/12) ;
   la rangée « Pour décider » redit la page /il-analyse.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/reserver-un-audit";
export const BOUTON = "Réserver un appel";

export const META = {
  titre: "Tarifs",
  description:
    "Un seul forfait pour toute votre équipe et une installation à prix fixe. Le montant dépend de vos volumes, vous le recevez par écrit avant de signer.",
};

/* ── 1 · Les deux cartes de prix (AetherFlow · pricing) ── */
export const HEROS = {
  pastille: "Tarifs",
  titre: "Un seul forfait",
  suite: "pour toute l'équipe.",
  chapo:
    "Ventes, achats, stock, banque, comptabilité : votre équipe fait tout au même endroit, et l'IA prend le travail qui revient.",
  note: "Le montant dépend de vos volumes.",
  lienNote: { texte: "Voir ce que contient une proposition", href: "#proposition" },
};

export type Offre = {
  cle: "erx" | "installation";
  nom: string;
  description: string;
  points: { texte: string; icone: string }[];
  mot: string;
  precision: string;
  /** le lien de la carte, quand ce n'est pas la réservation */
  lien?: { texte: string; href: string };
};

export const OFFRES: Offre[] = [
  {
    cle: "erx",
    nom: "L'ERX Omega",
    description: "L'IA prépare le travail, votre équipe décide.",
    points: [
      { texte: "Utilisateurs illimités", icone: "utilisateurs" },
      { texte: "Les seize modules ouverts", icone: "modules" },
      { texte: "L'IA de tous les jours", icone: "ia" },
      { texte: "Vos données gardées à Paris", icone: "lieu" },
      { texte: "Les sauvegardes", icone: "bouclier" },
      { texte: "50 Go pour vos documents", icone: "dossier" },
      { texte: "Qui a validé quoi, et quand", icone: "trace" },
      { texte: "Vos données exportables", icone: "export" },
    ],
    mot: "Un forfait",
    precision: "par société",
  },
  {
    cle: "installation",
    nom: "L'installation",
    description: "Nous restons jusqu'à ce que votre équipe travaille dedans.",
    points: [
      { texte: "Une visite sur place", icone: "lieu" },
      { texte: "L'ERX réglé sur votre travail", icone: "modules" },
      { texte: "Vos outils branchés", icone: "lien" },
      { texte: "Vos limites données à l'IA", icone: "seuil" },
      { texte: "Des essais sur vos vrais dossiers", icone: "test" },
      { texte: "Votre équipe formée", icone: "utilisateurs" },
      { texte: "Un acompte à la signature", icone: "trace" },
      { texte: "Le solde au démarrage", icone: "calendrier" },
    ],
    mot: "Prix fixe",
    precision: "payé une fois",
    lien: { texte: "Voir les étapes", href: "#parcours" },
  },
];

/* ── 2 · Ce qu'un collègue trouve (Folio · suggested queries) ── */
export const COMPRIS = {
  pastille: "Inclus",
  titre: "Votre équipe grandit,",
  suite: "votre forfait ne bouge pas.",
  chapo: "Un nouveau collègue a son compte le jour même. Voici ce qu'il y trouve.",
  rangees: [
    {
      nom: "Pour travailler",
      texte: "Les seize modules, ouverts à tout le monde.",
      elements: [
        "Clients",
        "Ventes",
        "Achats",
        "Paiements",
        "Stock",
        "Production",
        "Banque",
        "Trésorerie",
        "Encaissements",
        "Recouvrement",
        "Comptabilité",
        "Immobilisations",
        "Documents",
        "Boîte de réception",
        "Reprise des données",
        "Journal d'activité",
      ],
    },
    {
      nom: "Pour décider",
      texte: "Ce que l'IA a vu, et ce qu'elle vous propose.",
      elements: [
        "Le point du matin",
        "Les marges qui fondent",
        "Les clients qui s'éloignent",
        "Le stock qui dort",
        "Les retards de paiement",
        "Ce qu'il faudrait faire",
        "Votre réponse en un clic",
      ],
    },
    {
      nom: "Au quotidien",
      texte: "Nous tenons le service, votre équipe travaille.",
      elements: [
        "Un compte par personne",
        "Les mises à jour",
        "Les sauvegardes",
        "La surveillance du service",
        "Vos documents rangés",
        "Un export complet",
      ],
    },
  ],
};

/* ── 3 · La proposition (kedhareswer · dot-matrix-feature-accordion) ── */
export const PROPOSITION = {
  pastille: "Votre proposition",
  titre: "Vous voyez tout",
  suite: "avant de signer.",
  chapo: "Après la démonstration, nous vous écrivons une proposition en quatre parties, montants compris.",
  /* `mot` : le rythme de cette partie, écrit en grand sur la carte au repos */
  parties: [
    {
      cle: "resultat",
      mot: "Le but",
      titre: "Le résultat visé",
      texte: "Il est écrit en premier, avec la façon de vérifier que nous l'avons atteint.",
    },
    {
      cle: "forfait",
      mot: "Par mois",
      titre: "Votre forfait mensuel",
      texte: "Un seul montant pour toute la société, sans compter les utilisateurs.",
    },
    {
      cle: "taches",
      mot: "Au choix",
      titre: "Vos automatisations",
      texte: "Vous choisissez les tâches que l'IA prend, et par laquelle commencer.",
    },
    {
      cle: "installation",
      mot: "Une fois",
      titre: "Votre installation",
      texte: "Son prix est fixe, et vos trois dates sont écrites.",
    },
  ],
  /* les quatre dessins : des exemples, sans montant */
  dessins: {
    resultat: {
      titre: "Nous vérifions",
      exemple: "Exemple",
      points: ["Factures relancées", "Achats contrôlés", "Stock à jour"],
    },
    forfait: { equipe: "Votre équipe", forfait: "Votre forfait", mois: ["Janvier", "Février", "Mars"] },
    taches: [
      { nom: "Relances", mis: true },
      { nom: "Clients inactifs", mis: false },
      { nom: "Demandes clients", mis: false },
      { nom: "Factures fournisseurs", mis: true },
    ],
    installation: ["Vos données", "Votre équipe", "Vos agents"],
  },
};

/* ── 4 · Le parcours (floodesign · process-stepper-line-art) ── */
export const PARCOURS = {
  titre: "Nous vous guidons",
  suite: "à chaque étape.",
  recu: "À la fin, vous avez",
  etapes: [
    {
      titre: "L'appel",
      texte: "Vous nous racontez votre journée et ce qui vous prend du temps.",
      recu: "La liste écrite de vos problèmes",
    },
    {
      titre: "La démonstration",
      texte: "Nous vous montrons l'ERX rempli avec vos clients, vos factures et votre stock.",
      recu: "Votre ERX, avec vos chiffres",
    },
    {
      titre: "La proposition",
      texte: "Nous écrivons le résultat à atteindre, le prix et les dates.",
      recu: "Votre prix, par écrit",
    },
    {
      titre: "La signature",
      texte: "Vous nous ouvrez vos accès et vous nommez la personne qui nous répondra.",
      recu: "Votre date de lancement",
    },
    {
      titre: "L'installation",
      texte: "Nous venons chez vous. Votre logiciel actuel continue de tourner pendant nos essais.",
      recu: "Une équipe formée",
    },
    {
      titre: "Le démarrage",
      texte: "Votre équipe travaille dans l'ERX. Vous réglez le solde, puis le forfait chaque mois.",
      recu: "Un suivi chaque mois",
    },
  ],
  scenes: {
    appel: {
      jour: "Mardi",
      titre: "Appel avec Omega",
      heure: "10:00",
      mot: "Ce qui vous prend du temps",
      problemes: ["Les relances du lundi", "Le stock recompté à la main"],
    },
    demo: {
      titre: "Votre ERX",
      note: "Vos données",
      lignes: [
        { nom: "Vos clients", mot: "à faire revenir" },
        { nom: "Vos factures", mot: "à relancer" },
        { nom: "Votre stock", mot: "à commander" },
        { nom: "Votre banque", mot: "à rapprocher" },
      ],
    },
    proposition: { titre: "Votre proposition", lignes: ["Le résultat", "Le forfait", "L'installation", "Les dates"] },
    signature: ["Proposition signée", "Accès ouverts", "Contact nommé", "Lancement daté"],
    installation: ["Visite sur place", "Essais sur vos vrais dossiers", "Équipe formée"],
    mois: {
      titre: "Votre équipe est dans l'ERX",
      lignes: [
        { nom: "Les relances du jour", mot: "prêtes" },
        { nom: "Le relevé de banque", mot: "rapproché" },
        { nom: "Notre point ensemble", mot: "chaque mois" },
      ],
    },
  },
};

/* ── 5 · Les questions en cartes (AetherFlow · FAQ) ── */
export const FAQ = {
  pastille: "Questions",
  titre: "Ce qu'on nous demande sur le prix.",
  chapo: "Vous avez une autre question ?",
  aide: "Une personne de l'équipe vous répond.",
  lien: { texte: "Écrivez-nous", href: "/contact" },
  questions: [
    {
      q: "Pourquoi le prix n'est-il pas affiché ?",
      r: "Parce qu'il dépend de vos volumes. Nous les regardons avec vous, puis vous recevez votre prix par écrit.",
    },
    {
      q: "Faut-il payer par utilisateur ?",
      r: "Non. Le forfait couvre toute la société, ajoutez qui vous voulez.",
    },
    {
      q: "L'IA est-elle en supplément ?",
      r: "Non, l'IA de tous les jours est comprise. Seules les automatisations que vous choisissez ont leur propre prix.",
    },
    {
      q: "Que contient un pack d'automatisations ?",
      r: "Dix automatisations pour une même tâche, comme les relances ou les factures fournisseurs. Vous en prenez trois, six ou dix, et vous en ajoutez quand vous voulez.",
    },
    {
      q: "Peut-on garder son logiciel actuel ?",
      r: "Oui, l'ERX peut travailler à côté. S'il le remplace, vous changez seulement quand votre équipe est prête.",
    },
    {
      q: "Et si notre besoin n'est pas prévu ?",
      r: "Nous le construisons pour vous. Vous recevez un devis avant que nous commencions.",
    },
    {
      q: "Peut-il y avoir des suppléments ?",
      r: "Oui, dans trois cas : un raccordement particulier, la reprise d'un long historique et le stockage au-delà de 50 Go. Vous connaissez leur prix avant de signer.",
    },
    {
      q: "Comment se passe le paiement ?",
      r: "Par carte ou par prélèvement SEPA. Les prix sont hors taxes.",
    },
    {
      q: "Peut-on partir avec ses données ?",
      r: "Oui. Nous vous remettons un export complet, sans frais.",
    },
    {
      q: "Le Chèque TIC peut-il nous aider ?",
      r: "Oui, si vous y avez droit. Cette aide de la Région Guadeloupe peut financer une partie de l'installation, et nous montons le dossier avec vous.",
    },
  ],
};

/* ── 6 · L'appel final (karaui · cta-section) ── */
export const APPEL = {
  titre: "Dites-nous ce qui vous prend du temps.",
  chapo: "Nous vous dirons franchement si l'ERX peut vous aider, et comment.",
  points: ["Une heure", "Offert", "Sans engagement"],
};
