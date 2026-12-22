/* ══════════════════════════════════════════════════════════════════════
   /tarifs — textes (21/12/2026)

   Teo, 21/12 : « Il faut refaire la page tarif d'Omega. J'aime pas du tout.
   […] même DA […] mais avec des différences, avec des sections que tu vas
   récupérer sur 21st.dev ». Les pages se ressemblaient (en-tête à
   pastille + grille de cartes partout) : celle-ci garde la charte (Cadre,
   Google Sans, filets, encre #121212, gris #84877f) et change de blocs.

   Les règles qui tiennent toujours :
   · aucun montant d'Omega (décision du 07/12) : un mot ou une barre grise
     à la place du chiffre, jamais « à partir de » ;
   · ce que Teo a tranché le 13/12 : forfait par société, utilisateurs
     illimités, IA de tous les jours comprise ; installation à prix fixe
     écrite à la signature (acompte, puis solde le jour où vos équipes
     travaillent dans l'ERX) ; la proposition s'ouvre sur un travail fait
     et ses critères de réussite ; le délai se promet en trois temps ;
   · la manière Scale AI (19/12) : titres courts, « nous » agit, un seul
     bouton « Réserver un appel » ;
   · le parcours client (09/12) : appel, démonstration sur vos données,
     proposition, signature (accès et référent demandés le même jour),
     installation testée sur vos vrais cas à côté de l'ancien logiciel,
     démarrage.
   Les quinze modules sont ceux de l'ERX réel (commit 2d5ff398, 20/12) ;
   la rangée « L'analyse » redit la page /il-analyse.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/reserver-un-audit";
export const BOUTON = "Réserver un appel";

export const META = {
  titre: "Tarifs",
  description:
    "Un forfait mensuel par société, utilisateurs illimités et IA de tous les jours comprise, et une installation à prix fixe. Les montants sont écrits dans votre proposition.",
};

/* ── 1 · Le héros coupé en deux (wrapcoders · split-hero-pricing) ── */
export const HEROS = {
  pastille: "Tarifs",
  titre: "Un forfait par société.",
  suite: "Un prix fixe pour l'installation.",
  chapo:
    "Utilisateurs illimités, IA de tous les jours comprise. Nous fixons les montants sur vos chiffres et les écrivons dans votre proposition.",
  note: "L'appel dure une heure. Il est offert, sans engagement.",
  lienNote: { texte: "Un besoin hors catalogue ? Nous le construisons sur mesure.", href: "/sur-mesure" },
};

export type Offre = {
  cle: "erx" | "installation";
  bascule: string;
  etiquette: string;
  nom: string;
  description: string;
  points: { texte: string; icone: string }[];
  mot: string;
  precision: string;
};

export const OFFRES: Offre[] = [
  {
    cle: "erx",
    bascule: "L'ERX",
    etiquette: "Tout compris",
    nom: "L'ERX Omega",
    description: "Tous les modules de votre gestion, sur les mêmes données.",
    points: [
      { texte: "Utilisateurs illimités", icone: "utilisateurs" },
      { texte: "Les quinze modules inclus", icone: "modules" },
      { texte: "IA de tous les jours comprise", icone: "ia" },
      { texte: "Données stockées à Paris", icone: "lieu" },
      { texte: "Sauvegardes et supervision", icone: "bouclier" },
      { texte: "50 Go de documents", icone: "dossier" },
      { texte: "Chaque validation tracée", icone: "trace" },
      { texte: "Export complet, sans frais", icone: "export" },
    ],
    mot: "Au mois",
    precision: "par société",
  },
  {
    cle: "installation",
    bascule: "L'installation",
    etiquette: "Une fois",
    nom: "L'installation",
    description: "Nous installons l'ERX chez vous, jusqu'au jour où vos équipes y travaillent.",
    points: [
      { texte: "Audit sur site", icone: "lieu" },
      { texte: "Vos modules paramétrés", icone: "modules" },
      { texte: "Vos outils raccordés", icone: "lien" },
      { texte: "Votre seuil réglé", icone: "seuil" },
      { texte: "Testée sur vos vrais cas", icone: "test" },
      { texte: "Vos équipes formées", icone: "utilisateurs" },
      { texte: "Un acompte à la signature", icone: "trace" },
      { texte: "Le solde au démarrage", icone: "calendrier" },
    ],
    mot: "Prix fixe",
    precision: "écrit à la signature",
  },
];

/* ── 2 · Tout est compris (vora-aryan · prestige-marquee-rows) ── */
export const COMPRIS = {
  pastille: "Compris",
  titre: "Tout est compris dans le forfait.",
  suite: "Sans option à ajouter.",
  chapo: "Le forfait ne bouge pas avec le nombre de personnes. Ajoutez un collègue, il a son compte le jour même.",
  rangees: [
    {
      nom: "Les modules",
      elements: [
        "Clients",
        "Ventes",
        "Achats",
        "Paiements",
        "Stock",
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
      nom: "L'analyse",
      elements: [
        "Le point du matin",
        "Les marges qui fondent",
        "Les clients qui s'éloignent",
        "Le stock qui dort",
        "Les retards de paiement",
        "Une solution proposée",
        "Vous décidez d'un clic",
      ],
    },
    {
      nom: "Le service",
      elements: [
        "Utilisateurs illimités",
        "Données stockées à Paris",
        "Sauvegardes",
        "Supervision",
        "Mises à jour",
        "50 Go de documents",
        "Un compte par personne",
        "Export complet",
      ],
    },
  ],
};

/* ── 3 · La proposition (xevrion · xevrion-feature-spotlight) ── */
export const PROPOSITION = {
  pastille: "Proposition",
  titre: "Votre prix, écrit ligne par ligne.",
  chapo: "Après la démonstration, nous vous envoyons une proposition. Chaque montant y est écrit avant que vous signiez.",
  lignes: [
    {
      spot: "objectif",
      titre: "Le travail fait, et comment le mesurer",
      texte: "Elle s'ouvre sur ce que nous aurons fait chez vous, et sur les critères qui diront que c'est réussi.",
    },
    {
      spot: "forfait",
      titre: "Le forfait de l'ERX",
      texte: "Un montant par mois pour votre société. Utilisateurs illimités, IA de tous les jours comprise.",
    },
    {
      spot: "packs",
      titre: "Vos packs d'automatisations",
      texte: "Relances, clients inactifs, demandes clients, factures fournisseurs : 3, 6 ou 10 automatisations par pack.",
    },
    {
      spot: "installation",
      titre: "L'installation, à prix fixe",
      texte: "Un acompte à la signature, le solde le jour où vos équipes travaillent dans l'ERX. Jamais comptée en heures.",
    },
    {
      spot: "delai",
      titre: "Le délai, en trois temps",
      texte: "Trois dates, écrites avant la signature. Vous savez quand chaque partie tourne.",
    },
  ],
  /* le document dessiné : aucun montant, des barres grises à la place */
  document: {
    entete: "Proposition",
    pour: "Pour : votre société",
    objectif: "Objectif",
    objectifTexte: "Vos relances partent seules, et vos factures fournisseurs sont lues et rapprochées.",
    criteres: ["Aucune facture échue sans relance", "Chaque facture comparée à sa commande"],
    lignes: [
      { libelle: "Forfait de l'ERX", detail: "Par société, au mois", spot: "forfait" },
      { libelle: "Pack Relances", detail: "6 automatisations", spot: "packs" },
      { libelle: "Pack Factures fournisseurs", detail: "3 automatisations", spot: "packs" },
      { libelle: "Installation", detail: "Prix fixe · acompte, puis solde", spot: "installation" },
    ],
    temps: ["Temps 1", "Temps 2", "Temps 3"],
    signature: "Bon pour accord",
  },
};

/* ── 4 · Le parcours (floodesign · process-stepper-line-art) ── */
export const PARCOURS = {
  titre: "Six étapes,",
  suite: "du premier appel au premier mois.",
  etapes: [
    {
      titre: "L'appel",
      texte: "Une heure, offerte. Vous nous racontez votre journée, vos outils et ce qui vous coûte du temps.",
    },
    {
      titre: "La démonstration",
      texte: "Nous vous montrons l'ERX sur vos propres données, avec les réponses à ce que vous nous avez dit.",
    },
    {
      titre: "La proposition",
      texte: "Votre prix, écrit ligne par ligne, avec le travail à faire et ses critères de réussite.",
    },
    {
      titre: "La signature",
      texte: "Un acompte. Le même jour, vous nous ouvrez vos accès et vous nommez un référent.",
    },
    {
      titre: "L'installation",
      texte: "Nous venons sur place. Nous testons sur vos vrais cas, à côté de votre logiciel actuel.",
    },
    {
      titre: "Le premier mois",
      texte: "Vos équipes travaillent dans l'ERX. Le solde se règle ce jour-là, puis le forfait chaque mois.",
    },
  ],
  scenes: {
    appel: { titre: "Appel · 1 h", jour: "Mardi", heure: "10:00", mot: "Offert" },
    demo: { titre: "Votre ERX", lignes: ["Vos clients", "Vos factures", "Votre stock", "Vos relances"], note: "Sur vos données" },
    signature: ["Acompte réglé", "Accès ouverts", "Référent nommé", "Export reçu"],
    installation: ["Sur place", "Testé sur vos vrais cas", "Équipes formées"],
    mois: { titre: "Forfait de l'ERX", detail: "Par société · utilisateurs illimités", mot: "Chaque mois" },
  },
};

/* ── 5 · La FAQ sur deux colonnes (shadcn · dual-column-faq) ── */
export const FAQ = {
  pastille: "Questions",
  titre: "Questions sur les prix.",
  chapo: "Une question qui n'est pas ici ?",
  lien: { texte: "Écrivez-nous", href: "/contact" },
  questions: [
    {
      q: "Combien coûte Omega ?",
      r: "L'ERX se paie par un forfait mensuel par société, utilisateurs illimités et IA de tous les jours comprise. L'installation a un prix fixe. Nous fixons les montants sur vos chiffres, et vous les recevez par écrit avant tout engagement.",
    },
    {
      q: "Pourquoi aucun prix n'est-il affiché ?",
      r: "Deux entreprises de même taille n'ont ni les mêmes tâches ni les mêmes volumes. Votre prix se calcule donc sur vos chiffres, et vous le recevez par écrit.",
    },
    {
      q: "Que contient un pack ?",
      r: "Dix automatisations autour d'une même tâche : relances d'impayés, clients inactifs, demandes clients ou factures fournisseurs. Vous en prenez 3, 6 ou les 10, et vous en ajoutez ensuite. Un besoin hors de ces packs se construit sur mesure, sur devis.",
    },
    {
      q: "L'IA est-elle comprise dans le prix ?",
      r: "Oui : l'IA de tous les jours fait partie du forfait. Le travail des agents que vous retenez est chiffré dans votre proposition.",
    },
    {
      q: "Comment l'ERX est-il facturé ?",
      r: "Par un forfait mensuel par société. Utilisateurs illimités, tous les modules inclus, aucun pourcentage sur vos encaissements. 50 Go de documents sont inclus ; au-delà, le stockage se facture par tranche, au prix écrit dans votre proposition.",
    },
    {
      q: "Quelles sont les modalités de paiement ?",
      r: "Carte ou prélèvement SEPA. Un acompte à la signature couvre l'audit sur site ; le solde de l'installation se règle le jour où vos équipes travaillent dans l'ERX. Prix hors taxes, TVA en sus au taux applicable.",
    },
    {
      q: "Que comprend l'installation ?",
      r: "L'audit sur site, le paramétrage de vos modules et de vos automatisations, le réglage de votre seuil, le raccordement de vos outils, les tests sur vos vrais cas et la formation de vos équipes. Un raccordement particulier ou une reprise d'historique est chiffré avant tout engagement.",
    },
    {
      q: "Que se passe-t-il si l'offre ne convient pas ?",
      r: "L'export complet de vos données vous est remis, sans frais. Les conditions de sortie sont écrites dans votre proposition, avant tout engagement.",
    },
    {
      q: "Le Chèque TIC s'applique-t-il ici ?",
      r: "Le Chèque TIC, porté par la Région Guadeloupe, peut financer une partie de l'installation, pas l'abonnement. Si vous y avez droit, nous montons le dossier avec vous.",
    },
    {
      q: "Plusieurs services valident chez nous : le prix change-t-il ?",
      r: "Le forfait de l'ERX reste le même. L'installation compte un jeu de règles par service qui valide : nous relevons vos volumes service par service, et la proposition en découle.",
    },
  ],
};

/* ── 6 · L'appel final (karaui · cta-section) ── */
export const APPEL = {
  titre: "Tout commence par un appel.",
  chapo: "Vous nous racontez votre journée. Vous recevez ensuite votre prix par écrit.",
  points: ["Une heure", "Offert", "Sans engagement"],
};
