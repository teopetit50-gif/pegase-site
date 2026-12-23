/* ══════════════════════════════════════════════════════════════════════
   /agents-ia — tous les textes (23/12/2026)

   La page qui répond à « agent IA pour PME » : ce qu'un agent fait, ce
   qu'il ne fait pas, par quoi commencer. Règles : aucun prix, aucune
   société nommée, aucun chiffre qu'on ne peut pas prouver. L'exemple de la
   relance reprend, ligne pour ligne, l'écran posé à côté.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/reserver-un-audit";

export const HEROS = {
  pastille: "Agents IA",
  titre: "Des agents IA pour votre PME.",
  suite: "Ils préparent, vous validez.",
  chapo:
    "Un agent IA est un programme qui fait une tâche de bureau du début à la fin, avec vos règles, et vous la présente à valider.",
  bouton: "Réserver un appel",
  ecran: {
    src: "/erx/ecrans/garantie-validation.webp",
    l: 2292,
    h: 1442,
    alt: "La liste des envois préparés par les agents : une relance de facture, un message à un client, la relance d'un devis et des frais bancaires. Chacun reste un brouillon tant qu'il n'est pas validé.",
  },
};

export const TACHES = {
  pastille: "Ce qu'ils font",
  titre: "Quatre tâches de bureau.",
  suite: "Ce que l'agent prépare, ce que vous validez.",
  legende: "Les tâches confiées aux agents IA, ce que chaque agent prépare et ce que vous validez",
  colonnes: ["La tâche", "L'agent prépare", "Vous validez"],
  lignes: [
    {
      nom: "Relancer les factures en retard",
      href: "/offres/relances-impayes",
      agent: "Un message pour chaque facture échue, selon le retard et l'historique du client, facture jointe.",
      vous: "L'envoi, ou votre correction.",
    },
    {
      nom: "Saisir les factures fournisseurs",
      href: "/offres/factures-fournisseurs",
      agent: "La lecture de la facture, le contrôle de ses montants et son classement.",
      vous: "L'écriture, avant la comptabilité.",
    },
    {
      nom: "Répondre aux clients",
      href: "/offres/demandes-clients",
      agent: "La réponse au mail ou au message WhatsApp, avec ce que votre entreprise sait vraiment.",
      vous: "La réponse, avant qu'elle parte.",
    },
    {
      nom: "Reprendre contact avec les clients inactifs",
      href: "/offres/nouvelles-affaires",
      agent: "La liste des clients qui ne commandent plus, et un message fondé sur leur dernier achat.",
      vous: "Les clients à recontacter et le message.",
    },
  ],
  autre: "Une autre tâche revient chaque semaine ?",
  autreLien: { texte: "Nous construisons l'agent sur mesure", href: "/sur-mesure" },
};

export const EXEMPLE = {
  pastille: "Un exemple",
  titre: "Une relance, du matin à l'envoi.",
  suite: "Données d'exemple.",
  etapes: [
    { titre: "Il lit", texte: "La facture FAC-0412 devait être réglée le 2 décembre. La banque n'a reçu aucun règlement." },
    { titre: "Il vérifie", texte: "C'est la première relance de ce client, et il n'est pas sur votre liste d'exclusion." },
    { titre: "Il écrit", texte: "Un message court et courtois, avec la facture en pièce jointe." },
    { titre: "Vous validez", texte: "Vous lisez, vous corrigez si besoin, vous envoyez. L'action est inscrite au journal." },
  ],
  ecran: {
    src: "/erx/ecrans/survol-relance.webp",
    l: 1800,
    h: 1440,
    alt: "Une relance préparée par l'agent : la facture échue depuis dix jours, la raison de la relance, le message rédigé avec la facture jointe, et les boutons pour valider, modifier ou refuser.",
  },
};

export const LIMITES = {
  pastille: "Vos décisions",
  titre: "Ce qu'un agent ne fait pas.",
  suite: "Ces décisions restent à vous.",
  liste: [
    { titre: "Décider d'un prix", texte: "Il applique vos tarifs et vos remises. Il n'en invente pas." },
    { titre: "Payer", texte: "Il prépare et signale. Le virement part de votre main." },
    { titre: "Écrire à un client exclu", texte: "Vous tenez la liste. Il ne contacte aucun client qui y figure." },
  ],
  note: "Au départ, vous relisez tout. Ensuite, vous fixez un seuil : en dessous, l'envoi part seul. La comptabilité est toujours validée.",
};

export const COMMENCER = {
  pastille: "Commencer",
  titre: "Par quoi commencer.",
  suite: "Une tâche suffit.",
  etapes: [
    { titre: "Choisissez une tâche", texte: "Celle qui revient chaque semaine et que tout le monde repousse. Les relances, le plus souvent." },
    { titre: "Prenez vos vraies données", texte: "Vos factures, vos clients, vos messages. Un essai sur des données inventées ne prouve rien." },
    { titre: "Comparez, puis élargissez", texte: "L'agent travaille à côté de votre façon de faire. Quand il fait aussi bien, vous lui confiez la suite." },
  ],
};

export const QUESTIONS = {
  pastille: "Questions",
  titre: "Vos questions sur les agents IA.",
  liste: [
    {
      q: "Quelle différence avec un chatbot ?",
      r: "Un chatbot répond à une question. Un agent fait la tâche : il lit la facture, prépare la relance et attend votre accord.",
    },
    {
      q: "Un agent IA peut-il se tromper ?",
      r: "Oui, comme une personne. Chaque action arrive donc avec sa raison et ses pièces, et vous relisez tout au départ.",
    },
    {
      q: "Un agent remplace-t-il quelqu'un ?",
      r: "Non. La personne garde son rôle, elle n'a plus à tenir la liste ni à écrire chaque message.",
    },
    {
      q: "Où vont nos données ?",
      r: "Elles sont stockées à Paris, en France, chiffrées, dans un espace réservé à votre entreprise. Elles ne servent jamais à entraîner un modèle.",
    },
  ],
  /* cette réponse porte un lien : elle est composée dans la page */
  logiciel: {
    q: "Faut-il changer de logiciel ?",
    r: "Non. Les agents s'installent à côté du logiciel que vous gardez, ou avec un nouveau.",
    lien: { texte: "Garder ou remplacer votre logiciel", href: "/garder-ou-remplacer" },
  },
};

export const APPEL = {
  titre: "Tout commence par un appel.",
  suite: "Une heure, offerte.",
  chapo: "Vous nous racontez votre journée. Nous repartons avec les premières tâches à confier aux agents.",
};
