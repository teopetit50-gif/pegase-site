/* ══════════════════════════════════════════════════════════════════════
   /antilles — tous les textes (24/12/2026)

   UNE page pour la Guadeloupe et la Martinique, demandée par Teo le 24/12
   (elle lève « pas de page Guadeloupe » du 23/12) : ceux qui sortent sur
   « agence IA Guadeloupe » ont une page qui nomme le territoire, nous n'en
   avions aucune. Pas de série par île : Google classe comme tricherie des
   pages qui ne changent que le nom du lieu.

   Règles : Omega reste un logiciel français qui travaille aux Antilles,
   jamais « un produit guadeloupéen ». Aucun prix, aucune adresse.

   Ce que la page dit de l'octroi de mer est ce que fait le logiciel
   (omega/prod/migrations/20261019144644_a4_58_octroi_de_mer.sql) :
   hors taxe + TVA + octroi de mer = total. Réglé le 19/10 sur de vraies
   factures de GUADELOUPE seulement : la page le dit. Quand la lecture aura
   été vérifiée sur des factures de Martinique, changer MARTINIQUE.r.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/reserver-un-audit";

export const HEROS = {
  pastille: "Guadeloupe et Martinique",
  titre: "Des agents IA pour votre entreprise,",
  suite: "en Guadeloupe et en Martinique.",
  chapo: "Vos factures, vos relances et vos réponses aux clients sont préparées chaque jour. Vous validez.",
  bouton: "Réserver un appel",
};

export const FACTURE = {
  pastille: "Octroi de mer",
  titre: "Vos factures fournisseurs ne ressemblent pas à celles de Paris.",
  suite: "Omega les contrôle telles qu'elles sont.",
  etapes: [
    {
      titre: "Il lit",
      texte: "Octroi de mer, TVA à 8,5 %, articles exonérés : une même facture peut mélanger les trois.",
    },
    {
      titre: "Il recalcule",
      texte: "Le hors taxe, la TVA et l'octroi de mer doivent donner le total à payer.",
    },
    {
      titre: "Il vous signale l'écart",
      texte: "Ici, 15 € de trop. Vous le savez avant la comptabilité, et avant de payer.",
    },
  ],
  exemple: {
    legende: "Le contrôle d'une facture fournisseur avec octroi de mer, données d'exemple",
    titre: "Facture fournisseur",
    note: "Données d'exemple",
    /* 600 × 8,5 % = 51 ; 1 000 + 51 + 32 = 1 083 ; 1 098 − 1 083 = 15 */
    lignes: [
      { nom: "Articles soumis à la TVA", montant: "600,00 €" },
      { nom: "Articles exonérés", montant: "400,00 €" },
      { nom: "TVA à 8,5 %", montant: "51,00 €" },
      { nom: "Octroi de mer", montant: "32,00 €" },
    ],
    total: { nom: "Total recalculé", montant: "1 083,00 €" },
    imprime: { nom: "Total demandé par le fournisseur", montant: "1 098,00 €" },
    ecart: { nom: "Écart à vérifier", montant: "15,00 €" },
  },
};

export const PREMIER = {
  pastille: "Commencer",
  titre: "Ce que vous confiez en premier.",
  suite: "Les factures en retard, le plus souvent.",
  texte:
    "L'agent prépare un message pour chacune, selon le retard et l'historique du client. Vous l'envoyez ou vous le corrigez.",
  lien: { texte: "Voir les autres tâches des agents IA", href: "/agents-ia#taches" },
  etapes: [
    { titre: "Un appel", texte: "Une heure, offerte, en visioconférence et en heure de Guadeloupe." },
    { titre: "Une visite", texte: "Dans vos locaux, pour voir comment vous travaillez." },
    { titre: "Des essais", texte: "Sur vos vrais dossiers, avant la mise en service." },
    { titre: "La formation", texte: "De votre équipe, sur votre logiciel." },
  ],
};

export const MARTINIQUE = {
  q: "Lisez-vous aussi les factures de Martinique ?",
  r: "Le calcul est le même. Nous l'avons réglé sur de vraies factures de Guadeloupe. En Martinique, nous commençons par un essai sur les vôtres.",
};

export const QUESTIONS = {
  pastille: "Questions",
  titre: "Vos questions, aux Antilles.",
  liste: [
    {
      q: "Le Chèque TIC peut-il financer une partie du projet ?",
      r: "En Guadeloupe, peut-être. La Région décide de chaque dossier. Nous vérifions votre éligibilité avec vous pendant l'appel.",
    },
    MARTINIQUE,
    {
      q: "Faut-il changer de logiciel ?",
      r: "Non. Les agents s'installent à côté du logiciel que vous gardez, ou avec un nouveau.",
    },
    {
      q: "Où sont nos données ?",
      r: "À Paris, dans un espace réservé à votre entreprise.",
    },
    {
      q: "Travaillez-vous ailleurs ?",
      r: "Oui, dans toute la France, en Europe et à l'international.",
    },
  ],
};

export const APPEL = {
  titre: "Tout commence par un appel.",
  suite: "Une heure, offerte.",
  chapo: "Vous nous racontez votre journée. Nous repartons avec les premières tâches à confier aux agents.",
};
