/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — textes (21/12/2026)

   Teo, 20/12 : « on ne vend pas des agents, on vend des trucs précis ».
   La page remplace l'entrée « Agents » du menu, qui menait à la section
   #catalogue de /offres (décision du 25/11).

   Teo, 21/12 : « il analyse, et toute la page doit parler de ça » : une
   fois livré, le produit fait le travail qui revient, puis il propose des
   solutions, « comme un cabinet de conseil, mais c'est une IA qui le fait,
   et mieux, parce qu'elle sait déjà toute la boîte de A à Z ».
   Écartés : « Il s'améliore » (laisse croire que le logiciel n'est pas
   fini), « Il apprend » (nom de chantier). Le « 99 % du travail » de Teo
   n'est pas écrit : aucun chiffre qu'on ne peut pas prouver. Aucun cabinet
   n'est nommé.

   D'où vient ce qui est dit :
   · la démonstration de Yacer à la R1 Sodimat du 3/12 (vers 1 h 40) :
     « elle va regarder tout ce qui se passe sur votre logiciel : vos
     stocks dormants, ce que vous pouvez automatiser, les gens que vous
     pouvez relancer » ; « l'IA a vu que sur les trois derniers mois je
     relançais les clients en moyenne 10 jours après l'échéance » ; la
     liste « exécuter seul » / « préparer à valider » ;
   · la règle des agents tranchée le 13/12 : seuls sous un seuil réglé par
     le client, une personne valide au-dessus, la comptabilité toujours
     validée, tout est noté au journal ;
   · les tâches de « Il fait le travail » : ce qui a été proposé aux
     prospects en décembre.
   Manière du site depuis le 19/12 (Scale AI) : titres courts, « nous »
   qui agit, une phrase par bloc, un seul bouton. Aucun prix, aucun nom de
   client, aucun chiffre de client : le « 10 jours » est l'exemple de la
   démonstration.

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
  titre: "Un ERX qui analyse votre entreprise",
  description:
    "Une fois installé, Omega fait le travail qui revient. Puis il analyse toute votre entreprise et vous propose des solutions, prêtes à mettre en place.",
};

export const HEROS = {
  titre: "Un ERX qui analyse votre entreprise.",
  suite: "Et vous propose quoi faire.",
  chapo:
    "Une fois installé, Omega fait le travail qui revient chaque jour. Puis il analyse tout ce qui passe dans l'entreprise et vous propose des solutions.",
  bouton: "Réserver un appel",
};

/* La carte du héros : une analyse telle que l'ERX l'affiche. */
export const PROPOSITION = {
  etiquette: "Analyse",
  constat: "Sur les trois derniers mois, vous relancez vos clients en moyenne 10 jours après l'échéance.",
  question: "Je prépare ces relances automatiquement à J+10 ?",
  note: "Vous gardez la validation avant l'envoi.",
  oui: "Oui, préparer",
  non: "Pas maintenant",
};

export const TRAVAIL = {
  pastille: "01 — Il fait le travail",
  titre: "Le travail qui revient se fait seul.",
  chapo: "Dès la livraison, les relances, les commandes, les factures et les paiements se traitent chaque jour.",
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

export const CONNAIT = {
  pastille: "02 — Il connaît tout",
  titre: "Il connaît votre entreprise de A à Z.",
  chapo: "Tout passe par le même ERX. Il voit donc ce qu'aucun tableau ne montre seul.",
  cartes: [
    { titre: "Vos ventes", texte: "Qui achète, quoi, à quel prix, et qui n'achète plus." },
    { titre: "Vos achats", texte: "Ce que vous payez à chaque fournisseur, et comment cela évolue." },
    { titre: "Votre stock", texte: "Ce qui part, ce qui dort et ce qui va manquer." },
    { titre: "Votre banque", texte: "Ce qui rentre, ce qui sort, et quand." },
    { titre: "Votre comptabilité", texte: "Chaque écriture, rattachée à sa pièce." },
    { titre: "Vos échanges", texte: "Les demandes, les devis et les réponses." },
  ],
};

export const ANALYSE = {
  pastille: "03 — Il analyse",
  titre: "Il cherche ce qui vous coûte.",
  chapo: "Chaque jour, il compare et recoupe toutes vos données pour repérer ce qui ne va pas.",
  cartes: [
    { titre: "Une marge qui fond", texte: "Le fournisseur a augmenté, votre prix de vente n'a pas bougé." },
    { titre: "Un client qui s'éloigne", texte: "Il commande moins souvent qu'avant." },
    { titre: "Du stock qui dort", texte: "Des articles qui n'ont pas bougé depuis des mois." },
    { titre: "Un retard qui s'installe", texte: "Des clients qui paient de plus en plus tard." },
  ],
};

export const PROPOSE = {
  pastille: "04 — Il propose",
  titre: "Il vous apporte la solution.",
  chapo: "Une proposition à la fois : ce qu'il a vu, et ce qu'il ferait.",
  cartes: [
    {
      question: "Ce fournisseur a augmenté ses prix depuis mars, vos prix de vente n'ont pas bougé. Je prépare la mise à jour ?",
      titre: "Une marge qui fond",
      texte: "Il vous propose de la reprendre.",
    },
    {
      question: "Ce client commandait chaque mois, plus rien depuis trois mois. Je prépare un message ?",
      titre: "Un client qui s'éloigne",
      texte: "Il vous propose de le relancer avant de le perdre.",
    },
    {
      question: "Ces articles n'ont pas bougé depuis six mois. Je les propose aux clients qui en ont acheté ?",
      titre: "Du stock qui dort",
      texte: "Il vous propose une sortie.",
    },
  ],
};

export const DECIDE = {
  pastille: "05 — Vous décidez",
  titre: "Vous dites oui une fois.",
  chapo: "La solution est alors en place : seule sous votre seuil, à valider au-dessus.",
  liste: "Solutions acceptées",
  seul: "Exécuter seul",
  valider: "Préparer à valider",
  lignes: [
    { tache: "Prix de vente mis à jour quand un fournisseur augmente", mode: "valider" as const },
    { tache: "Relance des clients qui ne commandent plus", mode: "valider" as const },
    { tache: "Relance des factures échues à J+10", mode: "valider" as const },
    { tache: "Rapprochement des paiements reçus", mode: "seul" as const },
  ],
};

export const CONSEIL = {
  pastille: "06 — Le conseil, chaque jour",
  titre: "Le travail d'un cabinet de conseil.",
  suite: "Fait chaque jour, par l'ERX.",
  chapo:
    "Un cabinet vient quelques semaines, interroge l'équipe et rend un rapport. Omega lit vos vraies données chaque jour, et la solution se met en place dans le même outil.",
  colonnes: { cabinet: "Un cabinet de conseil", omega: "Omega" },
  lignes: [
    { critere: "Ce qu'il sait", cabinet: "Ce que l'équipe lui raconte en entretien.", omega: "Toutes vos données, de la vente à la comptabilité." },
    { critere: "Quand", cabinet: "Quelques semaines, puis il repart.", omega: "Chaque jour, tant que vous travaillez." },
    { critere: "Ce qu'il rend", cabinet: "Un rapport.", omega: "Une solution, prête à valider." },
    { critere: "Qui la met en place", cabinet: "Votre équipe, une fois la mission finie.", omega: "L'ERX, dès que vous dites oui." },
  ],
};

export const MATIN = {
  pastille: "07 — Chaque matin",
  titre: "Chaque matin, le point du jour.",
  chapo: "Ce qu'il a fait cette nuit, et ce qu'il vous propose aujourd'hui.",
  fait: "Fait cette nuit",
  faits: ["Paiements reçus rapprochés de leurs factures", "Relances du jour préparées", "Factures fournisseurs lues et rangées"],
  propose: "À décider",
  propositions: [
    "Mettre à jour les prix des articles d'un fournisseur",
    "Relancer les clients qui ne commandent plus",
    "Proposer le stock qui dort aux clients qui en ont acheté",
  ],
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
