/* ══════════════════════════════════════════════════════════════════════
   /offres au dessin de /secteurs/architectes — textes.ts

   12/12/2026 — Teo : « la page logicielle, j'aime pas le design. Prends
   le design d'une autre page qu'on avait avant », puis « Architectes ».
   On garde les MOTS de /offres et on prend le DESSIN de la page Lorani
   (components/secteurs/architectes/, copié dans ce dossier et renommé :
   rien ici ne dépend de la page métier).

   Tout ce qui est dit ici vient de l'ancienne app/offres/page.tsx (état du
   commit c14ddf0), mot pour mot. Seuls ajouts : les numéros de section du
   dessin (« 01 — », « 02 — »…), posés devant les anciennes pastilles, et
   le texte de remplacement de la capture du produit.

   19/12/2026 — réécrits à la manière de Scale AI (décision de Teo) :
   titres courts affirmés, une ou deux phrases dessous, la rassurance dite
   une seule fois (le bloc « Contrôle »), un seul bouton : « Réserver un
   appel ». Le financement (Chèque TIC) et le « prix écrit avant tout
   engagement » partent : les conditions ne se disent que sur /tarifs.
   ══════════════════════════════════════════════════════════════════════ */

export const LIENS = {
  audit: "/reserver-un-audit",
  erx: "/erx",
  surMesure: "/sur-mesure",
  integrations: "/reserver",
};

export const HERO = {
  /* Le texte qui tourne au-dessus du titre : la pastille « ERX » et les six
     modules du chapô. */
  cercle: ["ERX", "Ventes", "Achats", "Stock", "Banque", "Comptabilité", "Documents"],
  titre: "Un seul ERX.",
  texte:
    "Ventes, achats, stock, banque, comptabilité et documents, sur les mêmes données. Des agents y font les relances et les saisies du jour.",
  commencer: "Réserver un appel",
  comprendre: "Comprendre l'ERX",
};

export const OUTILS = {
  legende: "Fonctionne avec vos outils actuels",
};

export const EN_LIGNE = {
  etiquette: "01 — En ligne",
  titre: "En ligne, partout.",
  sous: "Vos équipes l'ouvrent au bureau, au dépôt ou chez un client.",
  /* L'ordre `md:` alterne plein et vide sur deux colonnes, comme les
     compteurs de la page source. */
  arguments: [
    {
      titre: "Rien à installer",
      texte: "Omega s'ouvre dans le navigateur. Nous le mettons en place chez vous.",
      plein: true,
      ordre: "",
    },
    {
      titre: "Vos outils branchés",
      texte: "Nous branchons Omega sur les outils que vous gardez.",
      plein: false,
      ordre: "",
    },
    {
      titre: "Votre historique repris",
      texte: "Nous reprenons les données de votre ancien logiciel.",
      plein: true,
      ordre: "md:order-4 xl:order-none",
    },
    {
      titre: "Une seule base",
      texte: "Ventes, stock et comptabilité lisent les mêmes chiffres.",
      plein: false,
      ordre: "md:order-3 xl:order-none",
    },
  ],
};

export const SUR_MESURE = {
  etiquette: "02 — Sur mesure",
  titre: "Il vous manque un module ?",
  sous: "Nous le construisons dans votre ERX.",
  bouton: "Découvrir le sur-mesure",
};

export const CONTROLE = {
  etiquette: "03 — Contrôle",
  titre: "Vous gardez la main.",
  sous: "Vous réglez ce qui part seul.",
  trace: "Sous votre seuil, l'envoi part seul.",
  traceSous: "Au-dessus, une personne valide.",
  corps:
    "La comptabilité est toujours validée. Chaque action est inscrite au journal. Vos données sont stockées à Paris, chiffrées, et ne servent jamais à entraîner un modèle.",
  compatibilite: "Vérifier la compatibilité",
  capture: {
    src: "/produit/tableau-de-bord.webp",
    alt: "Exemple de la vue Aujourd'hui d'Omega, sur des données d'exemple : ventes, banque, décisions à valider et actions faites pendant la nuit.",
  },
};

export const AGENT = {
  etiquette: "04 — Ce que fait un agent",
  titre: "Un agent par tâche, de bout en bout.",
  sous: "De la demande reçue au message parti.",
  note: "*La demande arrive par votre canal habituel. La réponse repart par le même.",
  rangee: "Le cycle, temps par temps",
  cycle: [
    { titre: "Réception", texte: "La demande arrive dans vos outils, sur son canal d'origine." },
    { titre: "Qualification", texte: "Comprise et rattachée au bon dossier." },
    { titre: "Rédaction", texte: "Rédigé selon vos règles, au cas par cas." },
    { titre: "Envoi", texte: "La réponse part, et le dossier est à jour." },
  ],
};

export const AGENTS = {
  etiquette: "05 — Les agents",
  /* Le titre en deux tons, comme ceux de la page source. */
  titreFonce: "Quatre agents",
  titreClair: "pour les tâches qui reviennent.",
};

export const RESSOURCES = {
  etiquette: "06 — Ressources",
  titre: "Pour aller plus loin",
};

export const CITATION = {
  etiquette: "07 — Le problème qu'ils règlent",
  phrase:
    "« Le chiffre qui manque en fin de mois, c'est un devis sans réponse ou une facture jamais relancée. »",
  signature:
    "Les demandes arrivent plus vite qu'on ne les traite. Les relances dépendent d'une seule personne.",
  portee: "Ce que les quatre agents reprennent",
  photo: "/photos/tarifs-abonnement-facade.jpg",
};

export const APPEL = {
  etiquette: "Appel",
  titre: "Tout commence par un appel. Une heure, offerte.",
};
