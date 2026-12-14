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
   ══════════════════════════════════════════════════════════════════════ */

export const LIENS = {
  audit: "/reserver-un-audit",
  erx: "/erx",
  surMesure: "/sur-mesure",
  integrations: "/integrations",
};

export const HERO = {
  /* Le texte qui tourne au-dessus du titre : la pastille « ERX » et les six
     modules du chapô. */
  cercle: ["ERX", "Ventes", "Achats", "Stock", "Banque", "Comptabilité", "Documents"],
  titre: "Un seul ERX.",
  texte:
    "Ventes, achats, stock, banque, comptabilité et documents, sur les mêmes données. Le matin, les relances et les saisies du jour sont déjà prêtes.",
  commencer: "Commencer",
  comprendre: "Comprendre l'ERX",
};

export const OUTILS = {
  legende: "Fonctionne avec vos outils actuels",
};

export const EN_LIGNE = {
  etiquette: "01 — En ligne",
  titre: "Accessible partout.",
  sous: "Omega fonctionne en ligne, sans rien installer. Vos équipes y accèdent où qu'elles soient.",
  /* L'ordre `md:` alterne plein et vide sur deux colonnes, comme les
     compteurs de la page source. */
  arguments: [
    {
      titre: "Intégration",
      texte: "Omega se branche sur vos outils et reprend les données de votre ancien logiciel.",
      plein: true,
      ordre: "",
    },
    {
      titre: "Contrôle",
      texte: "Rôles et droits par service : vous décidez qui consulte et qui envoie.",
      plein: false,
      ordre: "",
    },
    {
      titre: "Sécurité",
      texte: "Chaque client dispose d'un espace isolé, dont les données sont chiffrées et les accès tracés.",
      plein: true,
      ordre: "md:order-4 xl:order-none",
    },
    {
      titre: "Financement",
      texte:
        "Le Chèque TIC de la Région Guadeloupe peut financer une partie de l'installation, pour les entreprises qui y sont immatriculées.",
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
  etiquette: "03 — Contrôle humain",
  titre: "Vous décidez de ce qui part.",
  sous: "Au-dessus du seuil que vous réglez, un message préparé reste un brouillon jusqu'à votre accord.",
  trace: "Tout est tracé.",
  traceSous: "Ce qui part, et qui l'a validé.",
  corps:
    "Chaque envoi laisse une trace : quoi, à qui, selon quelle règle, validé par qui. Au départ, tout passe par vous. Ensuite, vous réglez le seuil sous lequel les envois partent seuls, et vous revenez en arrière quand vous voulez.",
  compatibilite: "Vérifier la compatibilité",
  capture: {
    src: "/produit/aujourdhui.webp",
    alt: "Exemple de la vue Aujourd'hui d'Omega, sur des données d'exemple : ventes, banque, décisions à valider et actions faites pendant la nuit.",
  },
};

export const AGENT = {
  etiquette: "04 — Ce que fait un agent",
  titre: "Un agent par tâche, de bout en bout.",
  sous: "De la demande reçue au message parti.",
  note: "*Les demandes arrivent par vos canaux habituels, les réponses partent par les mêmes.",
  rangee: "Le cycle, temps par temps",
  cycle: [
    { titre: "Réception", texte: "La demande arrive dans vos outils, sur son canal d'origine." },
    { titre: "Qualification", texte: "Comprise et rattachée au bon dossier." },
    { titre: "Rédaction", texte: "Rédigé selon vos règles, au cas par cas." },
    { titre: "Validation", texte: "Votre accord, ou une règle fixée par vous." },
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
    "« Le chiffre qui manque en fin de mois, c'est souvent un devis resté sans réponse ou une facture que personne n'a relancée. »",
  signature:
    "Les demandes arrivent plus vite qu'on ne les traite, et les relances dépendent d'une seule personne.",
  portee: "Ce que les quatre agents reprennent",
  photo: "/photos/tarifs-abonnement-facade.jpg",
};

export const APPEL = {
  etiquette: "Prix",
  titre: "Un prix écrit avant tout engagement.",
};
