/* ══════════════════════════════════════════════════════════════════════
   /studio — les textes (26/12/2026)

   L'idée est de Teo : la base de l'ERX, puis chaque client y ajoute ce qui
   lui manque en le disant avec ses mots, et Omega Studio le construit.
   Le nom est son choix du 26/12 au soir (avant : Kratos).

   Ce que la page dit, et qu'il a tranché le 26/12 :
     · la conversation finit sur l'écran du client, dessiné sous ses yeux ;
     · tout se paie, même le petit (« je veux que tout soit devis, même les
       petits trucs ») : Omega Studio affiche son prix, le client accepte d'un
       clic, Omega Studio construit, et c'est ajouté à la facture du mois ;
     · le moyen et le grand partent en devis, réponse sous une heure (les heures
       de réponse sont dans heures.ts, dites dans les questions) ;
     · rien n'est construit avant l'accord du client ;
     · aucun montant n'est écrit dans la page.

   Les exemples et leurs chiffres sont dans metiers.ts, tous inventés.
   ══════════════════════════════════════════════════════════════════════ */

export const CHEMIN = "/studio";
export const RESERVER = "/reserver-un-audit";
/* la même que COURRIEL de lib/reservation.ts, qui entraînerait avec elle la
   liste des modèles de site dans la page */
export const COURRIEL = "contact@omegaai.fr";

export const META = {
  titre: "Omega Studio, l'IA qui construit ce qui manque à votre logiciel",
  description:
    "Dites ce qui vous manque avec vos mots. Omega Studio vous montre l'écran, puis le construit dans votre logiciel de gestion dès que vous dites oui.",
};

export const HEROS = {
  titre: "Dites ce qui vous manque.",
  suite: "Omega Studio le construit.",
  // en:retirer-debut
  chapo: "Omega Studio est l'IA qui installe votre ERX, puis y ajoute ce dont vous avez besoin, le jour où vous y pensez.",
  // en:retirer-fin
  // en:ajouter chapo:
  // en:ajouter   "Omega Studio is the AI that sets up your ERX, then adds what you need, the day you think of it. Pick an industry and watch.",
  bouton: "Réserver un appel",
};

// en:retirer-debut
/* Le film du haut de page (29/12/2026), en français seulement. Fabriqué hors
   du dépôt ; ses données sont inventées. */
export const FILM = {
  titre: "Voici Omega Studio",
  video: "/studio/voici-omega-studio.mp4",
  leger: "/studio/voici-omega-studio-720.mp4",
  affiche: "/studio/voici-omega-studio.jpg",
  lire: "Lire la vidéo",
  pause: "Mettre en pause",
  son: "Activer le son",
  muet: "Couper le son",
};

/* La démonstration, sous le film. */
export const DEMONSTRATION = {
  pastille: "Démonstration",
  titre: "Choisissez un métier",
  suite: "et regardez.",
};
// en:retirer-fin

export const PARCOURS = {
  pastille: "De A à Z",
  titre: "Au départ, nous construisons pour vous.",
  suite: "Ensuite, vous construisez avec Omega Studio.",
  chapo: "Les meilleures idées viennent en travaillant, une fois l'ERX en place.",
  cartes: [
    {
      quand: "Avant le démarrage",
      titre: "Il prépare votre ERX",
      texte: "Il reprend vos clients, vos articles et vos factures, et signale ce qui ne colle pas.",
    },
    {
      quand: "Le jour du démarrage",
      titre: "Chacun trouve son travail prêt",
      texte: "Vos règles, vos documents et vos premiers agents sont en place. Votre équipe travaille dedans.",
    },
    {
      quand: "Trois jours plus tard",
      titre: "Une idée que personne n'avait prévue",
      texte: "Vous la dites à Omega Studio, sans attendre un rendez-vous. Il vous montre l'écran dans la foulée.",
    },
    {
      quand: "Chaque mois",
      titre: "Il vous rend compte",
      texte: "Ce qu'il a fait, ce que vous avez corrigé, et une idée pour la suite.",
    },
  ],
  reprise: [
    ["Clients repris", 1240],
    ["Articles repris", 3618],
    ["Factures reprises", 8902],
  ] as [string, number][],
  equipe: [
    ["NB", "Nadia, comptabilité", "12 factures à valider"],
    ["KL", "Karim, atelier", "Son planning est prêt"],
    ["JM", "Julie, commerce", "Ses devis sont repris"],
    ["PR", "Paul, dépôt", "4 commandes à préparer"],
  ],
  idees: [
    "facturer le chantier avec un vocal ?",
    "savoir quelle machine va lâcher avant le client ?",
    "refaire les tournées quand un camion s'arrête ?",
    "voir le plat qui ne rapporte plus rien ?",
  ],
  mois: { legende: "Heures rendues, semaine par semaine", barres: [28, 36, 41, 55, 60, 72, 84, 100], mot: "« Vous refaites cette liste chaque lundi. Je m'en charge ? »" },
};

export const TEMPS = {
  pastille: "Votre temps",
  titre: "Vous savez ce que vous gagnez.",
  suite: "Avant de dire oui.",
  chapo: "Prenez la tâche qui vous pèse le plus et tirez les traits.",
};

export const ESSAI = {
  pastille: "L'essai",
  titre: "Vous le voyez marcher.",
  suite: "Sur vos trois derniers mois.",
  chapo:
    "Une fois votre demande construite, Omega Studio la rejoue sur ce qui s'est déjà passé. Il vous montre d'abord les cas où il doute.",
};

export const VERIFICATION = {
  pastille: "La vérification",
  titre: "Vérifié avant de démarrer.",
  suite: "Puis à votre main.",
  chapo: "Omega Studio construit, nous vérifions. Vous décidez.",
  etapes: [
    ["Omega Studio se relit", "Il rejoue votre demande sur vos trois derniers mois, cas par cas."],
    ["Un second agent cherche l'erreur", "Il n'a rien construit. Il traque le mauvais destinataire, le doublon, le montant faux."],
    ["Une personne d'Omega donne son accord", "Elle regarde ce qui est nouveau. Vous êtes prévenu dès que c'est prêt."],
    ["Vous allumez", "Omega Studio prépare, vous validez. Vous l'éteignez quand vous voulez."],
  ],
};

export const TOUS = {
  pastille: "Tous les métiers",
  titre: "Simple, un clic suffit.",
  suite: "Plus grand, un devis sous une heure.",
  chapo: "Dites-le comme ça vient. Omega Studio vous répond avec votre écran sous les yeux.",
};

export const QUESTIONS = {
  pastille: "Questions",
  titre: "Vos questions sur Omega Studio.",
  liste: [
    { q: "Faut-il savoir programmer ?", r: "Non. Vous racontez ce qui vous prend du temps, Omega Studio pose ses questions et construit." },
    {
      q: "Est-ce payant ?",
      r: "Votre abonnement couvre Omega et ses automatisations. Ce que vous ajoutez ensuite se paie à part, et rien ne se construit avant votre accord sur le prix.",
    },
    {
      q: "En combien de temps répondez-vous à une demande de devis ?",
      r: "En une heure, du lundi au vendredi de 9 h à 17 h, heure de Guadeloupe. Le soir et le week-end, vous avez notre réponse le matin du prochain jour ouvré.",
    },
    { q: "Et si Omega Studio se trompe ?", r: "Vous le corrigez d'une phrase et il s'en souvient. Au début, rien ne part sans votre accord." },
    { q: "Et si ma demande est trop grande pour lui ?", r: "Il vous le dit tout de suite et vous montre quand même l'écran. Notre équipe prend la suite avec un devis." },
    { q: "Peut-il toucher à ma comptabilité ?", r: "Il prépare les écritures. Une personne les valide toujours." },
    {
      q: "Qui voit mes données ?",
      r: "Votre équipe, et la personne d'Omega qui vérifie. Elles sont stockées à Paris, en France, et n'entraînent aucun modèle.",
    },
  ],
};

export const APPEL = {
  titre: "Racontez-nous ce qui vous prend du temps.",
  suite: "Une heure, offerte.",
  chapo: "Nous repartons avec la première chose qu'Omega Studio construira pour vous.",
  bouton: "Réserver un appel",
};

/** La provenance des images, en petit tout en bas de la page. Le plan est sous
    CC BY 4.0 : son archive, sa licence et la mention « adapté » sont obligatoires. */
export const SOURCES = {
  plan: "https://commons.wikimedia.org/wiki/File:Stuttgart_Hbf-_Empfangsgeb._%C3%9Cbernachtungs-Schrankr%C3%A4ume_Grundriss_ehem.Wohnung_Hertel_-_LABW_-_Staatsarchiv_Ludwigsburg_K_412_IV_DO_11255.jpeg",
  licence: "https://creativecommons.org/licenses/by/4.0/deed.fr",
  carte: "https://www.openstreetmap.org/copyright",
};
