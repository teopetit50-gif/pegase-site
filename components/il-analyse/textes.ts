/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — textes (21/12/2026, deuxième écriture)

   Teo, 20/12 : « on ne vend pas des agents, on vend des trucs précis ».
   La page remplace l'entrée « Agents » du menu (avant : /offres#catalogue).

   Teo, 21/12, après la première version : des textes « ultra propres,
   poussés, optimisés », moins de comparaison avec l'extérieur (le cabinet
   de conseil est retiré), et l'accent sur ce que fait l'ERX dans
   l'entreprise : il analyse, il comprend, il s'adapte, il se fond dans la
   boîte et en tire le meilleur. Écartés avant : « Il s'améliore » (laisse
   croire que le logiciel n'est pas fini), « Il apprend ».

   Pris aux pages IA de Ramp, Linear, Attio et Rippling (relevées le
   21/12) : le titre en deux temps (« Approves when it's safe. Escalates
   when it's not. ») ; des cartes nommées par le résultat ; « l'IA qui
   connaît vos données » dit comme la raison de lui faire confiance ;
   « based on how your team already works » ; chaque action tracée.

   Exactitude : le document de Yacer « Omega pour la formation » (21/12,
   tiré du code). Omega fait seul ce qui se calcule, propose ce qui demande
   un jugement, une personne valide tout ce qui engage l'entreprise
   (écriture, facture, mail, relance, paiement). Le stock et la lecture IA
   des factures scannées sont prévus : la page n'en parle pas. Aucun prix,
   aucun nom de client, aucun chiffre de client ; le « 10 jours » est
   l'exemple de la démonstration de Yacer à la R1 Sodimat du 3/12.

   Les clés (TRAVAIL, CONNAIT, CONSEIL…) gardent leur nom d'origine parce
   que app/il-analyse/page.tsx et Ecrans.tsx les lisent ; CONSEIL porte
   désormais le tableau « Avant / Avec Omega ».

   LE NOM. Pour le changer : NOM et CHEMIN ici, le dossier app/il-analyse,
   puis le libellé et le lien des menus (components/Header.tsx,
   components/accueil-sx/gen/SxNav.tsx, components/accueil-sx/SxMenuMobile.tsx)
   et des pieds de page (components/charte/PiedSite.tsx,
   components/accueil-sx/gen/SxPied.tsx).
   ══════════════════════════════════════════════════════════════════════ */

export const NOM = "Il analyse";
export const CHEMIN = "/il-analyse";
export const RESERVER = "/reserver-un-audit";

export const META = {
  titre: "Un ERX qui comprend votre entreprise",
  description:
    "Omega analyse chaque chiffre de votre entreprise, comprend comment elle tourne, s'adapte à votre façon de travailler et vous dit chaque jour ce qui peut aller mieux.",
};

export const HEROS = {
  titre: "Un ERX qui comprend votre entreprise.",
  suite: "Et en tire le meilleur.",
  chapo:
    "Omega analyse chaque chiffre, comprend comment votre entreprise tourne, s'adapte à votre façon de travailler et vous dit, chaque jour, ce qui peut aller mieux.",
  bouton: "Réserver un appel",
};

/* La carte du héros : une analyse telle que l'ERX l'affiche. */
export const PROPOSITION = {
  etiquette: "Analyse",
  constat: "Sur les trois derniers mois, vous relancez vos clients en moyenne 10 jours après l'échéance.",
  question: "Je prépare ces relances chaque jour, à J+10 ?",
  note: "Chaque relance attend votre validation avant de partir.",
  oui: "Oui, préparer",
  non: "Pas maintenant",
};

export const TRAVAIL = {
  pastille: "01 — Il s'installe",
  titre: "Il prend le travail qui revient.",
  chapo: "Dès le démarrage, ce que votre équipe refait chaque semaine passe par lui. C'est ainsi qu'il voit comment vous travaillez.",
  cartes: [
    {
      titre: "Relances d'impayés",
      texte: "La liste du jour est prête, une relance par client avec toutes ses factures.",
      href: "/offres/relances-impayes",
      ecran: {
        titre: "Relances du jour",
        lignes: [
          { quoi: "Un restaurant", detail: "Trois factures en retard", etat: "Relance prête", fait: false },
          { quoi: "Un garage", detail: "Une facture en retard", etat: "Relance prête", fait: false },
          { quoi: "Un hôtel", detail: "Deux factures en retard", etat: "Relance prête", fait: false },
        ],
      },
    },
    {
      titre: "Clients à faire revenir",
      texte: "Ceux qui n'achètent plus sont repérés, le message est préparé.",
      href: "/offres/nouvelles-affaires",
      ecran: {
        titre: "Clients à faire revenir",
        lignes: [
          { quoi: "Une boulangerie", detail: "N'achète plus", etat: "Message préparé", fait: false },
          { quoi: "Un promoteur", detail: "N'achète plus", etat: "Message préparé", fait: false },
          { quoi: "Une école", detail: "N'achète plus", etat: "Message préparé", fait: false },
        ],
      },
    },
    {
      titre: "Mails et demandes",
      texte: "Chaque mail arrive trié, avec une réponse prête.",
      href: "/offres/demandes-clients",
      ecran: {
        titre: "Mails du matin",
        lignes: [
          { quoi: "Une demande de devis", detail: "Arrivée cette nuit", etat: "Réponse prête", fait: false },
          { quoi: "Une question sur une facture", detail: "Arrivée cette nuit", etat: "Réponse prête", fait: false },
          { quoi: "Une publicité", detail: "Arrivée cette nuit", etat: "Triée", fait: true },
        ],
      },
    },
    {
      titre: "Factures fournisseurs",
      texte: "Chaque facture est lue, ses doublons repérés, son écriture proposée.",
      href: "/offres/factures-fournisseurs",
      ecran: {
        titre: "Facture reçue",
        lignes: [
          { quoi: "Lecture", detail: "Fournisseur, montants, TVA", etat: "Lue", fait: true },
          { quoi: "Doublons", detail: "Comparée aux factures déjà reçues", etat: "Vérifiée", fait: true },
          { quoi: "Écriture", detail: "Préparée pour la comptabilité", etat: "À valider", fait: false },
        ],
      },
    },
    {
      titre: "Banque",
      texte: "Les relevés arrivent seuls chaque jour, le rapprochement est proposé.",
      href: null,
      ecran: {
        titre: "Relevé du jour",
        lignes: [
          { quoi: "Un virement reçu", detail: "Une facture correspond", etat: "Rapprochement proposé", fait: false },
          { quoi: "Un prélèvement", detail: "Une facture fournisseur correspond", etat: "Rapprochement proposé", fait: false },
          { quoi: "Le relevé", detail: "Arrivé seul", etat: "Reçu", fait: true },
        ],
      },
    },
    {
      titre: "Paiements reçus",
      texte: "Chaque règlement est affecté à sa facture.",
      href: null,
      ecran: {
        titre: "Paiements reçus",
        lignes: [
          { quoi: "Un virement", detail: "Une facture réglée", etat: "Affecté", fait: true },
          { quoi: "Un chèque", detail: "Deux factures réglées", etat: "Affecté", fait: true },
          { quoi: "Un acompte", detail: "Une facture réglée en partie", etat: "Affecté", fait: true },
        ],
      },
    },
    {
      titre: "Prix de vente",
      texte: "Calculés à partir du prix de revient, la marge visible en interne.",
      href: null,
      ecran: {
        titre: "Prix d'un article",
        lignes: [
          { quoi: "Prix de revient", detail: "Achat et frais", etat: "Calculé", fait: true },
          { quoi: "Marge", detail: "Visible en interne seulement", etat: "Appliquée", fait: true },
          { quoi: "Prix de vente", detail: "Celui que voit le client", etat: "À valider", fait: false },
        ],
      },
    },
    {
      titre: "Contrats d'entretien",
      texte: "La relance est prête dès qu'un contrat arrive à échéance.",
      href: null,
      ecran: {
        titre: "Contrats à renouveler",
        lignes: [
          { quoi: "Une climatisation", detail: "Arrive à échéance", etat: "Relance prête", fait: false },
          { quoi: "Un ascenseur", detail: "Arrive à échéance", etat: "Relance prête", fait: false },
          { quoi: "Un portail", detail: "Arrive à échéance", etat: "Relance prête", fait: false },
        ],
      },
    },
  ],
  /* les huit tâches rangées par ce qu'on veut obtenir : deux par onglet
     (rangs dans `cartes`) */
  onglets: [
    { nom: "Être payé", note: "Relances et règlements", taches: [0, 5] },
    { nom: "Vendre", note: "Clients et prix", taches: [1, 6] },
    { nom: "Répondre", note: "Mails et contrats", taches: [2, 7] },
    { nom: "Compter", note: "Factures et banque", taches: [3, 4] },
  ],
  lien: "En savoir plus",
  autre: "Votre tâche n'est pas dans la liste ?",
  autreLien: { texte: "Nous la construisons dans votre ERX.", href: "/sur-mesure" },
};

export const CONNAIT = {
  pastille: "02 — Il comprend",
  titre: "Il comprend comment tourne votre entreprise.",
  chapo: "Ventes, achats, banque, comptabilité, mails : tout passe par le même ERX. Il relie ce que des logiciels séparés ne relient jamais.",
  /* trois lignes par savoir : deux faits relevés dans l'ERX, puis ce qu'il en
     déduit. Montants d'exemple, aux totaux justes ; aucun client réel. */
  cartes: [
    {
      titre: "Qui achète quoi",
      texte: "Chaque client, ce qu'il achète, à quel rythme et à quel prix.",
      faits: [
        ["Un restaurant", "Tous les 15 jours"],
        ["Panier habituel", "480 €"],
        ["Prochaine commande", "Lundi"],
      ],
    },
    {
      titre: "Ce que rapporte chaque vente",
      texte: "Le prix de revient, la marge, et ce qui la fait bouger.",
      faits: [
        ["Prix de vente", "1 200 €"],
        ["Prix de revient", "840 €"],
        ["Marge", "360 €, soit 30 %"],
      ],
    },
    {
      titre: "Où va l'argent",
      texte: "Ce qui rentre, ce qui sort, et quand, relevé chaque jour.",
      faits: [
        ["Rentré cette semaine", "18 400 €"],
        ["Sorti cette semaine", "12 900 €"],
        ["Il reste", "5 500 €"],
      ],
    },
    {
      titre: "Qui paie, et quand",
      texte: "Le délai réel de chaque client, pas celui de vos conditions.",
      faits: [
        ["Vos conditions", "30 jours"],
        ["Un hôtel paie à", "41 jours"],
        ["Son retard habituel", "11 jours"],
      ],
    },
    {
      titre: "Ce que disent vos mails",
      texte: "Les demandes, les relances et les litiges, triés à l'arrivée.",
      faits: [
        ["Demandes de devis", "4"],
        ["Relances de fournisseurs", "2"],
        ["Litige", "1, à lire d'abord"],
      ],
    },
    {
      titre: "Qui fait quoi",
      texte: "Chaque rôle, chaque validation, chaque action tracée.",
      faits: [
        ["Facture préparée par", "Omega"],
        ["Validée par", "La comptable"],
        ["Envoyée", "Ce matin, 9 h 14"],
      ],
    },
  ],
};

export const ANALYSE = {
  pastille: "03 — Il analyse",
  titre: "Il repère ce qui vous coûte.",
  chapo: "Chaque jour, il compare vos chiffres entre eux et dans le temps. Ce qui dérive ressort aussitôt.",
  cartes: [
    { titre: "Une marge qui fond", texte: "Le fournisseur a augmenté, votre prix de vente n'a pas bougé.", legende: ["Prix de vente", "Prix d'achat"] },
    { titre: "Un client qui s'éloigne", texte: "Il commande moins souvent qu'avant.", legende: ["Commandes", "Attendue"] },
    { titre: "Un retard qui s'installe", texte: "Un client paie un peu plus tard chaque mois.", legende: ["Échéance", "Retard"] },
    { titre: "Une facture en double", texte: "La même facture fournisseur, reçue deux fois.", legende: ["Reçue", "Reçue encore"] },
  ],
};

export const PROPOSE = {
  pastille: "04 — Il propose",
  titre: "Il vous dit quoi faire.",
  chapo: "Ce qu'il a vu, ce qu'il ferait, en une phrase. Vous répondez d'un clic.",
  cartes: [
    {
      question: "Ce fournisseur a augmenté ses prix depuis mars, vos prix de vente n'ont pas bougé. Je prépare la mise à jour ?",
      titre: "Reprendre une marge",
      texte: "Avant qu'elle ne fonde sur toute l'année.",
    },
    {
      question: "Ce client commandait chaque mois, plus rien depuis trois mois. Je prépare un message ?",
      titre: "Garder un client",
      texte: "Avant qu'il ne parte chez un autre.",
    },
    {
      question: "Ce client paie de plus en plus tard. J'avance ses relances ?",
      titre: "Être payé plus tôt",
      texte: "Avant que le retard ne devienne une habitude.",
    },
  ],
};

export const DECIDE = {
  pastille: "05 — Il s'adapte",
  titre: "Il travaille à votre façon.",
  chapo: "Vos délais, vos seuils, vos validations : il reprend vos règles telles quelles. Il fait seul ce qui se calcule, et tout ce qui engage l'entreprise attend votre clic.",
  liste: "Vos règles",
  seul: "Exécuter seul",
  valider: "Préparer à valider",
  lignes: [
    { tache: "Paiements reçus affectés à leurs factures", mode: "seul" as const },
    { tache: "Relances du jour, à J+10 au lieu de J+15", mode: "valider" as const },
    { tache: "Prix de vente mis à jour quand un fournisseur augmente", mode: "valider" as const },
    { tache: "Réponses aux mails des clients", mode: "valider" as const },
  ],
};

/* Les lignes « Avant / Avec Omega » (la clé CONSEIL est celle que lit
   Sections.tsx : colonnes.cabinet = « Avant », colonnes.omega = « Avec Omega »). */
export const CONSEIL = {
  pastille: "06 — Il se fond dans l'entreprise",
  titre: "Il devient votre façon de travailler.",
  suite: "Sans rien vous faire réapprendre.",
  chapo: "Les mêmes tâches, les mêmes personnes, les mêmes règles. Mais le travail est fait, préparé ou vérifié avant que vous y pensiez.",
  colonnes: { cabinet: "Avant", omega: "Avec Omega" },
  lignes: [
    { critere: "La banque", cabinet: "Relevés téléchargés et rapprochés à la main.", omega: "Les relevés arrivent seuls, le rapprochement est proposé." },
    { critere: "Les relances", cabinet: "Faites à la main, quand on y pense.", omega: "La liste du jour est prête, chaque matin." },
    { critere: "Les mails", cabinet: "Lus et répondus un par un.", omega: "Triés à l'arrivée, avec une réponse prête." },
    { critere: "Les prix", cabinet: "Calculés à la main, la marge estimée.", omega: "Calculés à partir du prix de revient, la marge connue." },
    { critere: "Une question", cabinet: "Un tableau à monter, une extraction à demander.", omega: "Posée en une phrase, la réponse tirée de vos données." },
  ],
};

export const MATIN = {
  pastille: "07 — Chaque matin",
  titre: "Chaque matin, le point du jour.",
  chapo: "Ce qu'il a traité cette nuit, et ce qu'il vous propose aujourd'hui.",
  fait: "Fait cette nuit",
  faits: ["Relevés bancaires reçus, rapprochements proposés", "Relances du jour préparées", "Mails triés, réponses prêtes"],
  propose: "À décider",
  propositions: [
    "Mettre à jour les prix d'un fournisseur",
    "Relancer deux clients qui ne commandent plus",
    "Vérifier une facture reçue en double",
  ],
};

export const MAIN = {
  pastille: "Contrôle",
  titre: "Vous gardez la main.",
  chapo: "Omega prépare, une personne valide. Chaque écriture, chaque envoi et chaque paiement attend un clic, et chaque action est tracée avec son auteur.",
  etapes: [
    { titre: "Omega prépare", texte: "L'écriture, l'envoi ou le paiement." },
    { titre: "Une personne valide", texte: "D'un clic, ou corrige avant." },
    { titre: "L'action est tracée", texte: "Avec son auteur." },
  ],
};

export const APPEL = {
  titre: "Tout commence par un appel.",
  suite: "Une heure, offerte.",
  bouton: "Réserver un appel",
};
