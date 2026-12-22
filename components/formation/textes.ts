/* ══════════════════════════════════════════════════════════════════════
   /formation — textes (21/12/2026)

   Teo, 21/12 : « je vais devoir faire une formation intégrée sur le site
   ou bien sur Omega […] réfléchis ». Puis : « c'est des formations qui
   ne seront pas sur place […] c'est une formation vidéo ». Les vidéos
   seront tournées face caméra, l'écran enregistré en même temps ; en
   attendant, chaque case joue un extrait de 3 secondes (« on s'en fout,
   c'est juste pour montrer que c'est à cet endroit-là qu'il y aura une
   vidéo »). Textes validés par Teo dans la conversation du 21/12.

   D'où vient ce qui est dit :
   · le document de Yacer « Omega pour la formation » (21/12), tiré du
     code : la règle « Omega prépare, un humain valide », les rôles
     (dirigeant, comptable, commercial, expert-comptable, technicien),
     les gestes de chacun, les envois réels fermés par défaut chez un
     nouveau client, la liste de mise en route ;
   · trois vidéos lues en entier : Y Combinator avec Bob McGrew (vendre
     un résultat, pas une installation), Lenny's Podcast avec Lauryn
     Isford d'Airtable (faire faire son propre premier travail, titres
     d'action plutôt que noms de fonctions, réussite jugée en quatrième
     semaine), Adam Avramescu (Slack, Personio : vidéos courtes, pensées
     pour ceux qui arrivent plus tard, une vidéo par nouveauté).

   Règles tenues : aucun prix, aucune durée (aucune vidéo n'est encore
   tournée), aucun nom de client, aucune garantie, rien sur le stock (il
   n'a pas d'écran). « Vous décidez de ce qui engage l'entreprise » reste
   juste avec le code d'aujourd'hui (tout est validé) comme avec le seuil
   tranché le 13/12.

   LE FILM DU HÉROS (22/12). 35 secondes de motion design, sans voix,
   qui présente la formation : toutes ses phrases viennent de cette page.
   Une version française, une anglaise. Son atelier (Remotion), son
   prompt et ses masters sont dans « Omega - documents/2026-12-22 film
   de la page Formation ». Si une phrase de la page change, elle change
   aussi dans le film.

   LES VIDÉOS PAR RÔLE. Chaque case lit `VIDEO_PROVISOIRE`. Le jour où une vidéo
   est tournée, mettre son fichier dans `video` (et son affiche dans
   `affiche`) sur la ligne du geste : rien d'autre ne change.
   ══════════════════════════════════════════════════════════════════════ */

export const NOM = "Formation";
export const CHEMIN = "/formation";
export const RESERVER = "/reserver-un-audit";

export const VIDEO_PROVISOIRE = { video: "/formation/case-video.mp4", affiche: "/formation/case-video.jpg" };

export type Geste = { titre: string; video?: string; affiche?: string };
export type Role = { id: string; nom: string; texte: string; gestes: Geste[] };

export const META = {
  titre: "Votre équipe formée en vidéo, rôle par rôle",
  description:
    "Nous installons Omega, puis chaque personne reçoit les vidéos de son poste et s'entraîne sur vos vrais dossiers. Rien ne part chez vos clients tant que votre équipe n'est pas prête.",
};

export const HEROS = {
  titre: "Votre équipe formée en vidéo,",
  suite: "rôle par rôle.",
  chapo:
    "Nous installons Omega, puis chaque personne reçoit les vidéos de son poste et s'entraîne sur vos vrais dossiers. Rien ne part chez vos clients tant que votre équipe n'est pas prête.",
  bouton: "Réserver un appel",
  lecteur: "Bienvenue dans Omega",
};

export const FILM = {
  // en:retirer-debut
  video: "/formation/bienvenue.mp4",
  leger: "/formation/bienvenue-720.mp4",
  affiche: "/formation/bienvenue.jpg",
  // en:retirer-fin
  // en:ajouter video: "/formation/welcome-en.mp4",
  // en:ajouter leger: "/formation/welcome-en-720.mp4",
  // en:ajouter affiche: "/formation/welcome-en.jpg",
  lire: "Lire la vidéo",
  pause: "Mettre en pause",
  son: "Activer le son",
  muet: "Couper le son",
};

export const REFLEXE = {
  pastille: "01 — Le premier réflexe",
  titre: "Omega prépare.",
  suite: "Vous décidez.",
  chapo: "C'est la première chose que nos vidéos apprennent, quel que soit le poste.",
  jauge: { omega: "Omega", vous: "Vous" },
  /* `omega` : la part de la barre tenue par Omega, un dessin et non une mesure */
  cartes: [
    { titre: "Il fait seul ce qui se calcule.", texte: "La TVA, l'équilibre des écritures, le tri des mails.", omega: 100 },
    { titre: "Il propose ce qui demande un jugement.", texte: "Un rapprochement, une écriture d'achat, une réponse.", omega: 62 },
    { titre: "Vous décidez de ce qui engage l'entreprise.", texte: "Une facture, un paiement, un envoi.", omega: 22 },
  ],
};

export const VIDEOS = {
  pastille: "02 — Les vidéos",
  titre: "Chaque geste a sa vidéo.",
  chapo:
    "Courtes, filmées par notre équipe, écran à l'appui. Elles sont dans votre ERX, à côté de l'écran qu'elles expliquent.",
  onglets: "Les vidéos, par rôle",
  roles: [
    {
      id: "tous",
      nom: "Tout le monde",
      texte: "Chaque personne commence par là.",
      gestes: [{ titre: "Votre première connexion" }, { titre: "Importer un fichier" }, { titre: "Inviter un collègue" }],
    },
    {
      id: "dirigeant",
      nom: "Dirigeant",
      texte: "Les décisions qui engagent l'entreprise.",
      gestes: [
        { titre: "Valider un paiement" },
        { titre: "Décider de ce qu'Omega vous propose" },
        { titre: "Ouvrir ou couper notre accès" },
        { titre: "Confirmer un changement de coordonnées bancaires" },
      ],
    },
    {
      id: "comptable",
      // en:retirer-debut
      nom: "Comptable",
      // en:retirer-fin
      // en:ajouter nom: "Bookkeeper",
      texte: "La banque, les achats, les écritures, les relances du jour.",
      gestes: [
        { titre: "Rapprocher la banque" },
        { titre: "Valider une facture fournisseur" },
        { titre: "Faire partir les relances du jour" },
        { titre: "Préparer la déclaration de TVA" },
      ],
    },
    {
      id: "commercial",
      nom: "Commercial",
      texte: "Les devis, les factures, le suivi des clients, les situations de chantier.",
      gestes: [
        { titre: "Préparer un devis" },
        { titre: "Établir une situation de chantier" },
        { titre: "Répondre à un mail préparé" },
      ],
    },
    {
      id: "expert-comptable",
      nom: "Expert-comptable",
      texte: "La lecture des comptes, les écritures d'inventaire, l'export vers son logiciel.",
      gestes: [
        { titre: "Lire les comptes du dossier" },
        { titre: "Passer les écritures d'inventaire" },
        { titre: "Exporter vers son logiciel" },
      ],
    },
    {
      id: "technicien",
      nom: "Technicien",
      texte: "Ses bons d'intervention, sur son téléphone.",
      gestes: [{ titre: "Remplir un bon d'intervention" }],
    },
  ] satisfies Role[],
};

export const ETAPES = {
  pastille: "03 — De A à Z",
  titre: "Six étapes, dans cet ordre.",
  chapo: "De la reprise de vos données au jour où votre équipe travaille seule.",
  etapes: [
    { titre: "Nous préparons votre dossier.", texte: "Vos données reprises, votre banque connectée, vos réglages faits." },
    { titre: "Le dirigeant commence.", texte: "Il fixe qui valide quoi." },
    { titre: "Chaque personne reçoit ses vidéos.", texte: "Celles de son rôle, et rien d'autre." },
    {
      titre: "Votre équipe s'entraîne, sans risque.",
      texte: "Sur vos vrais dossiers : tant que les envois sont fermés, rien ne part chez vos clients.",
    },
    {
      titre: "Nous ouvrons les envois.",
      texte: "Quand votre équipe est prête. Une courte visio par rôle reprend ce qui bloque.",
    },
    { titre: "Chaque nouveauté arrive avec sa vidéo.", texte: "Quand l'ERX évolue, la vidéo suit." },
  ],
  but: "Notre but : en quatrième semaine, chacun fait son travail seul dans Omega.",
};

export const POURQUOI = {
  pastille: "04 — Pourquoi nous",
  titre: "Formés par ceux qui l'ont installé.",
  cartes: [
    { titre: "Des vidéos sur votre travail, pas sur nos boutons." },
    { titre: "Une vidéo par geste, pas un long tutoriel." },
    { titre: "Un nouvel arrivant se forme seul, avec les vidéos de son rôle." },
    { titre: "Votre expert-comptable a son accès, et ses vidéos." },
  ],
};

export const APPEL = {
  titre: "Parlons de votre équipe.",
  suite: "Une heure, offerte.",
  chapo: "Pour nous dire qui fait quoi.",
  bouton: "Réserver un appel",
};
