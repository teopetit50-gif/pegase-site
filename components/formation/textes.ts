/* ══════════════════════════════════════════════════════════════════════
   /formation — textes (21/12/2026)

   Teo, 21/12 : « je vais devoir faire une formation intégrée sur le site
   ou bien sur Omega […] réfléchis ». Puis : « c'est des formations qui
   ne seront pas sur place […] c'est une formation vidéo ». Les vidéos
   seront tournées face caméra, l'écran enregistré en même temps ; en
   attendant, chaque geste joue un court extrait à la place de sa vidéo
   (« c'est juste pour montrer que c'est à cet endroit-là qu'il y aura une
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

   LE FILM DU HÉROS (22/12, refait le 23/12 : « pas assez bien faites »).
   Un seul long plan sans voix : toutes les vidéos sont posées dans un même
   monde, la caméra y voyage, et rentre à la fin dans le paysage du début :
   le film boucle. Ses phrases viennent de cette page. Une version
   française, une anglaise. L'atelier (Remotion) est dans
   outils/videos-formation : si une phrase de la page change, elle change
   aussi dans le film.

   LES VIDÉOS PAR RÔLE. Chaque geste a son extrait muet, en boucle
   (public/formation/gestes/<id>.mp4 et .jpg, en anglais dans gestes/en),
   fabriqué par le même atelier que le film avec des données d'exemple :
   un écran par geste, dans le vrai tableau de bord d'Omega (celui de la
   page d'accueil), la main agit, le résultat se lit. Le jour où une vidéo est tournée, remplacer le fichier du
   geste : rien d'autre ne change.
   ══════════════════════════════════════════════════════════════════════ */

export const NOM = "Formation";
export const CHEMIN = "/formation";
export const RESERVER = "/reserver-un-audit";

/* Le dossier des extraits, un par geste. */
export const EXTRAITS = {
  // en:retirer-debut
  dossier: "/formation/gestes",
  // en:retirer-fin
  // en:ajouter dossier: "/formation/gestes/en",
};

/* L'équipe de l'entreprise d'exemple (Maison Laurent SAS), avec les avatars
   de l'accueil. Une personne garde le même rôle dans toute la page. */
export type Personne = "pg" | "am" | "rl" | "gm";
export const PERSONNES: Record<Personne, { nom: string; role: string }> = {
  pg: { nom: "Paul Girard", role: "dirigeant" },
  am: { nom: "Alice Morel", role: "comptable" },
  rl: { nom: "Rémi Lambert", role: "commercial" },
  gm: { nom: "Gabriel Meyer", role: "expert-comptable" },
};

export type Geste = { id: string; titre: string };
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
  cartes: [
    { titre: "Il fait seul ce qui se calcule.", texte: "La TVA, l'équilibre des écritures, le tri des mails." },
    { titre: "Il propose ce qui demande un jugement.", texte: "Un rapprochement, une écriture d'achat, une réponse." },
    { titre: "Vous décidez de ce qui engage l'entreprise.", texte: "Une facture, un paiement, un envoi." },
  ],
  /* La facture qui se prépare sous les yeux : données d'exemple, les mêmes
     clients inventés que dans le film. 680 + 390 = 1 070 ; TVA 214 ; total 1 284. */
  facture: {
    exemple: "Exemple",
    nom: "Facture",
    numero: "FAC-0421",
    client: "Atelier des Tilleuls",
    sous: "Pose et raccordement",
    echeance: "Échéance le 15 janvier",
    total: "1 284,00 €",
    lignes: [
      { nom: "Pose et raccordement", montant: "680,00 €" },
      { nom: "Fournitures", montant: "390,00 €" },
      { nom: "TVA 20 %", montant: "214,00 €" },
    ],
    jalons: ["Omega calcule", "Omega propose", "Vous décidez"],
    etats: [
      { pastille: "Calcul en cours", pied: "Omega calcule la TVA et le total." },
      { pastille: "À valider", pied: "La facture est prête. Rien n'est parti." },
      { pastille: "Validée par vous", pied: "La facture part chez votre client." },
    ],
    bouton: "Valider",
    fait: "Validée",
  },
  journal: {
    titre: "Préparé par Omega",
    lignes: [
      { nom: "Tri des mails", detail: "Rangés par client", etat: "Fait", ton: "vert" },
      { nom: "TVA de novembre", detail: "Calculée et contrôlée", etat: "Fait", ton: "vert" },
      { nom: "Virement Serres du Vallon", detail: "Rapprochement proposé", etat: "À vérifier", ton: "ambre" },
    ],
  },
};

export const VIDEOS = {
  pastille: "02 — Les vidéos",
  titre: "Chaque geste a sa vidéo.",
  chapo:
    "Courtes, filmées par notre équipe, écran à l'appui. Elles sont dans votre ERX, à côté de l'écran qu'elles expliquent.",
  roles: [
    {
      id: "tous",
      nom: "Tout le monde",
      texte: "Chaque personne commence par là.",
      gestes: [{ id: "connexion", titre: "Votre première connexion" }, { id: "importer", titre: "Importer un fichier" }, { id: "inviter", titre: "Inviter un collègue" }],
    },
    {
      id: "dirigeant",
      nom: "Dirigeant",
      texte: "Les décisions qui engagent l'entreprise.",
      gestes: [
        { id: "paiement", titre: "Valider un paiement" },
        { id: "decider", titre: "Décider de ce qu'Omega vous propose" },
        { id: "acces", titre: "Ouvrir ou couper notre accès" },
        { id: "coordonnees", titre: "Confirmer un changement de coordonnées bancaires" },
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
        { id: "banque", titre: "Rapprocher la banque" },
        { id: "fournisseur", titre: "Valider une facture fournisseur" },
        { id: "relances", titre: "Faire partir les relances du jour" },
        { id: "tva", titre: "Préparer la déclaration de TVA" },
      ],
    },
    {
      id: "commercial",
      nom: "Commercial",
      texte: "Les devis, les factures, le suivi des clients, les situations de chantier.",
      gestes: [
        { id: "devis", titre: "Préparer un devis" },
        { id: "situation", titre: "Établir une situation de chantier" },
        { id: "mail", titre: "Répondre à un mail préparé" },
      ],
    },
    {
      id: "expert-comptable",
      nom: "Expert-comptable",
      texte: "La lecture des comptes, les écritures d'inventaire, l'export vers son logiciel.",
      gestes: [
        { id: "comptes", titre: "Lire les comptes du dossier" },
        { id: "inventaire", titre: "Passer les écritures d'inventaire" },
        { id: "exporter", titre: "Exporter vers son logiciel" },
      ],
    },
    {
      id: "technicien",
      nom: "Technicien",
      texte: "Ses bons d'intervention, sur son téléphone.",
      gestes: [{ id: "bon", titre: "Remplir un bon d'intervention" }],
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
  /* Ce que chaque étape laisse à l'écran, dans le même ordre. */
  ecrans: {
    dossier: {
      titre: "Votre dossier",
      sous: "Maison Laurent SAS",
      lignes: [
        { nom: "Données reprises", detail: "214 clients, 86 fournisseurs" },
        { nom: "Banque connectée", detail: "Compte courant" },
        { nom: "Réglages faits", detail: "TVA, numérotation, seuils" },
      ],
      etat: "Fait",
    },
    regles: {
      titre: "Qui valide quoi",
      lignes: [
        { nom: "Un paiement", qui: "pg" as Personne },
        { nom: "Une facture fournisseur", qui: "am" as Personne },
        { nom: "Un devis", qui: "rl" as Personne },
      ],
    },
    videos: { titre: "Vos vidéos" },
    essai: {
      titre: "Relance",
      client: "Comptoir du Midi",
      piece: "FAC-0412",
      montant: "1 840,00 €",
      message: "Bonjour, votre facture FAC-0412 reste ouverte. Pouvez-vous nous donner une date de règlement ?",
      bouton: "Valider",
      note: "Envois fermés : rien ne part.",
    },
    envois: {
      // en:retirer-debut
      titre: "Envois",
      // en:retirer-fin
      // en:ajouter titre: "Sending",
      etat: "Ouverts",
      lignes: [
        { nom: "Visio avec le comptable", qui: "am" as Personne, etat: "Faite" },
        { nom: "Visio avec le commercial", qui: "rl" as Personne, etat: "Faite" },
      ],
    },
    nouveaute: { titre: "Nouveau dans votre ERX", bouton: "Voir la vidéo" },
  },
  but: "Notre but : en quatrième semaine, chacun fait son travail seul dans Omega.",
};

/* Quatre arguments, un écran du logiciel pour chacun. Données d'exemple.
   Situation : cumul 22 120, déjà facturé 13 680, ce mois-ci 8 440.
   Écriture : la facture FAC-0421 de la section 01, 680 + 390 + 214 = 1 284. */
export const POURQUOI = {
  pastille: "04 — Pourquoi nous",
  titre: "Formés par ceux qui l'ont installé.",
  vous: "Vous",
  travail: {
    titre: "Des vidéos sur votre travail, pas sur nos boutons.",
    fenetre: "Situation n° 3",
    client: "Garage du Lac",
    colonnes: ["Lot", "Avancement", "Cumul", "Déjà facturé", "Ce mois-ci"],
    lots: [
      { nom: "Dépose", part: 100, cumul: "4 200,00 €", facture: "4 200,00 €", mois: "0,00 €" },
      { nom: "Réseaux", part: 85, cumul: "8 160,00 €", facture: "5 760,00 €", mois: "2 400,00 €" },
      { nom: "Pose", part: 60, cumul: "7 440,00 €", facture: "3 720,00 €", mois: "3 720,00 €" },
      { nom: "Finitions", part: 40, cumul: "2 320,00 €", facture: "0,00 €", mois: "2 320,00 €" },
    ],
    total: { nom: "Total HT", cumul: "22 120,00 €", facture: "13 680,00 €", mois: "8 440,00 €" },
    video: "situation",
  },
  geste: {
    titre: "Une vidéo par geste, pas un long tutoriel.",
    fenetre: "Vos vidéos",
    videos: ["paiement", "decider", "acces", "coordonnees"],
  },
  arrivant: {
    titre: "Un nouvel arrivant se forme seul, avec les vidéos de son rôle.",
    arrive: "Arrivé lundi",
    prenom: "Rémi",
    videos: [
      { id: "connexion", etat: "Vue" },
      { id: "devis", etat: "Vue" },
      { id: "situation", etat: "En cours" },
      { id: "mail", etat: "À voir" },
    ],
  },
  expert: {
    titre: "Votre expert-comptable a son accès, et ses vidéos.",
    fenetre: "Écritures de décembre",
    piece: "FAC-0421",
    colonnes: ["Compte", "Libellé", "Débit", "Crédit"],
    lignes: [
      { compte: "411000", nom: "Atelier des Tilleuls", debit: "1 284,00 €", credit: "" },
      { compte: "706000", nom: "Pose et raccordement", debit: "", credit: "680,00 €" },
      { compte: "707000", nom: "Fournitures", debit: "", credit: "390,00 €" },
      { compte: "445710", nom: "TVA collectée", debit: "", credit: "214,00 €" },
    ],
    total: { nom: "Équilibrée", debit: "1 284,00 €", credit: "1 284,00 €" },
    videos: ["comptes", "exporter"],
  },
};

export const APPEL = {
  titre: "Parlons de votre équipe.",
  suite: "Une heure, offerte.",
  chapo: "Pour nous dire qui fait quoi.",
  bouton: "Réserver un appel",
};
