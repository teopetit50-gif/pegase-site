/* ══════════════════════════════════════════════════════════════════════
   /il-s-ameliore — textes (20/12/2026)

   Teo, 20/12 : « on ne vend pas des agents, on ne vend pas que quatre
   agents, on vend des trucs précis », puis « je veux le truc qui claque le
   plus : l'auto-amélioration du produit, il lit ce que le client fait et
   s'auto-améliore ». La page remplace l'entrée « Agents » du menu, qui
   menait à la section #catalogue de /offres (décision du 25/11).

   D'où vient ce qui est dit :
   · la démonstration de Yacer à la R1 Sodimat du 3/12 (vers 1 h 40) :
     « elle va regarder tout ce qui se passe sur votre logiciel : vos
     stocks dormants, ce que vous pouvez automatiser, les gens que vous
     pouvez relancer » ; « l'IA a vu que sur les trois derniers mois je
     relançais les clients en moyenne 10 jours après l'échéance. Est-ce que
     tu veux que je prépare ces relances automatiquement à J+10 ? » ; la
     liste des automatisations acceptées, « exécuter seul » ou « préparer à
     valider » ;
   · Teo, le 20/12 : « le vrai ERX l'a déjà » ;
   · la règle des agents tranchée le 13/12 : seuls sous un seuil réglé par
     le client, une personne valide au-dessus, la comptabilité toujours
     validée, tout est noté au journal ;
   · les tâches de « Ce qu'il peut reprendre » : ce qui a été proposé aux
     prospects en décembre (réponses de l'app Omega Équipe).
   Manière du site depuis le 19/12 (Scale AI) : titres courts, « nous »
   qui agit, une phrase par bloc, la rassurance une seule fois, un seul
   bouton. Aucun prix, aucun nom de client, aucun chiffre de client : le
   « 10 jours » est l'exemple de la démonstration, dit comme un exemple.

   LE NOM. « Il s'améliore », choisi par Teo le 20/12 parmi quinze noms
   (« Il apprend » avait servi le temps de la construction). Pour le
   changer : NOM et CHEMIN ici, le dossier app/il-s-ameliore, puis le
   libellé et le lien des trois menus
   (components/Header.tsx, components/accueil-sx/gen/SxNav.tsx,
   components/accueil-sx/SxMenuMobile.tsx).
   ══════════════════════════════════════════════════════════════════════ */

export const NOM = "Il s'améliore";
export const CHEMIN = "/il-s-ameliore";
export const RESERVER = "/reserver-un-audit";

export const META = {
  titre: "Un ERX qui s'améliore chez vous",
  description:
    "Omega regarde comment votre équipe travaille, repère ce qui revient et propose de le faire à sa place. Vous dites oui une fois, la tâche se fait ensuite chaque jour.",
};

export const HEROS = {
  titre: "Un ERX qui s'améliore.",
  suite: "Chaque mois, il en fait un peu plus.",
  chapo:
    "Omega regarde comment votre équipe travaille, repère ce qui revient et propose de le faire à sa place.",
  bouton: "Réserver un appel",
};

/* La carte du héros : la proposition telle que l'ERX l'affiche. */
export const PROPOSITION = {
  etiquette: "Proposition",
  constat: "Sur les trois derniers mois, vous relancez vos clients en moyenne 10 jours après l'échéance.",
  question: "Je prépare ces relances à J+10 ?",
  note: "Vous gardez la validation avant l'envoi.",
  oui: "Oui, préparer",
  non: "Pas maintenant",
};

export const REGARDE = {
  pastille: "01 — Il regarde",
  titre: "Il voit ce qui revient.",
  chapo: "Chaque relance, chaque commande, chaque réponse est notée au journal.",
  cartes: [
    { titre: "Vos relances", texte: "Le jour où vous les envoyez, et à qui." },
    { titre: "Vos commandes", texte: "Celles que vous refaites chaque mois." },
    { titre: "Vos réponses", texte: "Celles que vous écrivez encore à la main." },
    { titre: "Votre stock", texte: "Les articles qui ne bougent plus." },
  ],
};

export const PROPOSE = {
  pastille: "02 — Il propose",
  titre: "Il vous le dit en une phrase.",
  chapo: "Une proposition à la fois, avec ce qu'il a vu.",
  cartes: [
    {
      question: "Cette relance part chaque semaine sans retouche. Je l'envoie seule ?",
      titre: "Une tâche toujours validée telle quelle",
      texte: "Il vous propose de ne plus la relire.",
    },
    {
      question: "Ces articles n'ont pas bougé depuis six mois. Je les propose aux clients qui en ont acheté ?",
      titre: "Du stock qui dort",
      texte: "Il vous propose une sortie.",
    },
    {
      question: "Ce devis attend une réponse depuis une semaine. Je prépare la relance ?",
      titre: "Un devis sans réponse",
      texte: "Il vous propose de relancer avant de le perdre.",
    },
  ],
};

export const DECIDE = {
  pastille: "03 — Vous décidez",
  titre: "Vous dites oui une fois.",
  chapo: "Ensuite, la tâche se fait chaque jour : seule sous votre seuil, à valider au-dessus.",
  liste: "Automatisations acceptées",
  seul: "Exécuter seul",
  valider: "Préparer à valider",
  lignes: [
    { tache: "Devis accepté puis livré : la commande, puis la facture", mode: "seul" as const },
    { tache: "Relance des devis non signés", mode: "valider" as const },
    { tache: "Relance des factures échues à J+10", mode: "valider" as const },
    { tache: "Rapprochement des paiements reçus", mode: "seul" as const },
  ],
};

export const RETIENT = {
  pastille: "04 — Il retient",
  titre: "Ce que vous corrigez, il le retient.",
  chapo: "Il travaille à votre manière, pas à celle d'un logiciel.",
  cartes: [
    { titre: "Votre ton", texte: "Les réponses s'écrivent comme vous les écrivez." },
    { titre: "Vos règles", texte: "Vos délais, vos remises et vos seuils." },
    { titre: "Votre rythme", texte: "Chaque relance part le jour où vous l'auriez envoyée." },
  ],
};

export const MATIN = {
  pastille: "05 — Chaque matin",
  titre: "Chaque matin, le point du jour.",
  chapo: "Ce qu'il a fait cette nuit, et ce qu'il vous propose aujourd'hui.",
  fait: "Fait cette nuit",
  faits: ["Paiements reçus rapprochés de leurs factures", "Relances du jour préparées", "Factures fournisseurs lues et rangées"],
  propose: "À décider",
  propositions: ["Relancer à J+10 au lieu de J+15", "Proposer le stock qui dort aux clients qui en ont acheté"],
};

export const REPREND = {
  pastille: "06 — Ce qu'il reprend",
  titre: "Des tâches précises.",
  chapo: "Il commence par celles qui vous coûtent le plus de temps.",
  cartes: [
    { titre: "Relances d'impayés", texte: "Chaque facture échue a sa relance, arrêtée dès le paiement.", href: "/offres/relances-impayes" },
    { titre: "Relances de devis", texte: "Chaque devis sans réponse est relancé au bon moment." },
    { titre: "Clients à faire revenir", texte: "Ceux qui n'achètent plus sont repérés et relancés.", href: "/offres/nouvelles-affaires" },
    { titre: "Demandes clients", texte: "Chaque demande a son numéro et sa réponse préparée.", href: "/offres/demandes-clients" },
    { titre: "Factures fournisseurs", texte: "Chaque facture est lue et comparée à la commande.", href: "/offres/factures-fournisseurs" },
    { titre: "Commandes de réassort", texte: "Les commandes sont proposées avant la rupture." },
    { titre: "Dossiers d'import", texte: "Le prix de revient se calcule, fret et octroi de mer compris." },
    { titre: "Paiements rapprochés", texte: "Chaque règlement trouve sa facture." },
  ],
  lien: "En savoir plus",
  autre: "Votre tâche n'est pas dans la liste ?",
  autreLien: { texte: "Nous la construisons dans votre ERX.", href: "/sur-mesure" },
};

export const MAIN = {
  pastille: "Contrôle",
  titre: "Vous gardez la main.",
  chapo: "La comptabilité est toujours validée. Chaque action est inscrite au journal, avec qui l'a faite.",
};

export const APPEL = {
  titre: "Tout commence par un appel.",
  suite: "Une heure, offerte.",
  bouton: "Réserver un appel",
};
