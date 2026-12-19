/* ══════════════════════════════════════════════════════════════════════
   /metiers — les textes (19/12/2026)

   Relus et validés par Teo dans la conversation du 19/12 : une seule page,
   un sélecteur de métier qui change le contenu, trois métiers au lancement
   (commerce de gros et quincaillerie, BTP, architectes). L'idée : le
   visiteur voit qu'il a Omega, plus ce que son métier demande.
   Le bloc « Réglé avec Didier Bergen » attend son accord : il n'est pas
   posé. Ajouter un métier = ajouter une entrée à METIERS.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/reserver";
export const SUR_MESURE = "/sur-mesure";

export const COMMUN = {
  sourcil: "Métiers",
  lignes: ["Omega, réglé", "pour votre métier."],
  texte:
    "Toute la gestion de votre entreprise au même endroit, plus ce que votre métier demande. Choisissez le vôtre.",
  choisir: "Choisissez votre métier",
  absent: "Votre métier n'est pas dans la liste ? Omega se règle pour toute entreprise.",
  bouton: "Réserver mon appel offert d'une heure",
  omega: {
    titre: "Omega, pour toute entreprise",
    modules: ["Ventes", "Achats", "Stock", "Banque", "Comptabilité", "Documents", "Agents"],
  },
  demarrer: {
    titre: "Comment on démarre",
    etapes: [
      { titre: "Vous choisissez votre métier.", texte: "" },
      {
        titre: "On en parle une heure, c'est offert.",
        texte: "On regarde ensemble ce qu'Omega change chez vous.",
      },
      { titre: "On vous met en route,", texte: "réglé pour votre métier." },
    ],
    surMesure: "Une entreprise de quarante personnes, ou des besoins particuliers ?",
    surMesureLien: "On installe Omega avec vous, sur mesure.",
  },
  appel: { lignes: ["On en parle une heure,", "c'est offert."] },
};

export type Moment = { heure: string; titre: string; texte: string };

export type Metier = {
  slug: string;
  choix: string;
  titre: string;
  texte: string;
  ecran: {
    src: string;
    alt: string;
    largeur: number;
    hauteur: number;
    /** zone gardée, en pixels de l'image : les captures BTP et architectes
        portent encore les anciens noms (DALIRO, LORANI) dans le fil
        d'Ariane et la barre de gauche ; on ne montre que la partie Omega */
    zone?: { x: number; y: number; l: number; h: number };
  };
  enPlus: { titre: string; items: string[] };
  journee: { titre: string; moments: Moment[] };
};

export const METIERS: Metier[] = [
  {
    slug: "commerce-de-gros",
    choix: "Commerce de gros et quincaillerie",
    titre: "Omega pour le commerce de gros et la quincaillerie",
    texte: "Toute la gestion de votre dépôt, plus ce que votre métier demande.",
    ecran: { src: "/produit/ventes.webp", alt: "Omega : la liste des ventes, chaque document avec son client, son montant et son état", largeur: 2880, hauteur: 1800 },
    enPlus: {
      titre: "En plus pour le commerce de gros et la quincaillerie",
      items: [
        "Comptoir et devis aux artisans",
        "Stock de milliers de références",
        "Arrivages et achats fournisseurs",
        "Tarifs par client",
      ],
    },
    journee: {
      titre: "Une journée au dépôt",
      moments: [
        {
          heure: "7 h 30",
          titre: "Au comptoir",
          texte:
            "Un artisan demande un devis pour son chantier. Le vendeur le prépare en deux minutes, avec les tarifs de ce client et le stock réel du dépôt.",
        },
        {
          heure: "11 h",
          titre: "Les arrivages",
          texte:
            "Le conteneur est arrivé. Les quantités reçues entrent en stock, et les écarts avec la commande sont signalés au fournisseur.",
        },
        {
          heure: "16 h",
          titre: "Les impayés",
          texte:
            "Omega relance les clients en retard, chacun avec son relevé, et prévient le patron pour les gros montants.",
        },
      ],
    },
  },
  {
    slug: "btp",
    choix: "BTP",
    titre: "Omega pour le BTP",
    texte: "Toute la gestion de votre entreprise, plus ce que votre métier demande.",
    ecran: { src: "/accueil/daliro-clair.webp", alt: "Omega pour le BTP : les chantiers de l'entreprise, avec les avenants à faire signer et les situations de fin de mois", largeur: 2160, hauteur: 1059, zone: { x: 470, y: 75, l: 1690, h: 984 } },
    enPlus: {
      titre: "En plus pour le BTP",
      items: [
        "Devis et situations de travaux",
        "Suivi de chaque chantier",
        "Retenues de garantie",
        "Sous-traitants",
      ],
    },
    journee: {
      titre: "Une journée dans l'entreprise",
      moments: [
        {
          heure: "7 h",
          titre: "Sur le chantier",
          texte:
            "Le chef de chantier note l'avancement depuis son téléphone. Le patron voit où en est chaque chantier sans passer un appel.",
        },
        {
          heure: "12 h",
          titre: "La situation de travaux",
          texte:
            "C'est la fin du mois : la situation se calcule sur l'avancement réel, retenue de garantie comprise, et part au client.",
        },
        {
          heure: "17 h",
          titre: "Les sous-traitants",
          texte:
            "Les factures des sous-traitants arrivent. Omega les rapproche des travaux faits avant qu'on les paie.",
        },
      ],
    },
  },
  {
    slug: "architectes",
    choix: "Architectes",
    titre: "Omega pour les architectes",
    texte: "Toute la gestion de votre cabinet, plus ce que votre métier demande.",
    ecran: { src: "/accueil/lorani-clair.webp", alt: "Omega pour les architectes : le suivi des permis, projet par projet, avec la prochaine date et l'état de l'instruction", largeur: 2160, hauteur: 1059, zone: { x: 470, y: 75, l: 1690, h: 984 } },
    enPlus: {
      titre: "En plus pour les architectes",
      items: [
        "Visite de chantier dictée",
        "Réserves suivies d'une visite à l'autre",
        "Honoraires facturés par phase",
        "Calendrier des permis",
      ],
    },
    journee: {
      titre: "Une journée au cabinet",
      moments: [
        {
          heure: "9 h",
          titre: "Sur le chantier",
          texte:
            "Vous dictez vos remarques en marchant. À votre retour, le compte rendu est prêt, réserves comprises. Il part aux entreprises du chantier dès que vous l'avez relu.",
        },
        {
          heure: "14 h",
          titre: "Au cabinet",
          texte:
            "La phase « avant-projet » est validée par le client. La facture d'honoraires correspondante est prête, il ne reste qu'à l'envoyer.",
        },
        {
          heure: "17 h",
          titre: "La banque",
          texte:
            "Le paiement d'un client arrive. Omega le rapproche de sa facture et relance ceux qui sont en retard.",
        },
      ],
    },
  },
];

export function trouverMetier(slug: string): Metier | undefined {
  return METIERS.find((m) => m.slug === slug);
}
