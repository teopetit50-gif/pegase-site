/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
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

export const NOM = "Training";
export const CHEMIN = "/en/formation";
export const RESERVER = "/en/reserver-un-audit";

/* Le dossier des extraits, un par geste. */
export const EXTRAITS = {
  dossier: "/formation/gestes/en",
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
  titre: "Your team trained on video, role by role",
  description:
    "We install Omega, then each person gets the videos for their job and practises on your real files. Nothing reaches your customers until your team is ready.",
};

export const HEROS = {
  titre: "Your team trained on video,",
  suite: "role by role.",
  chapo:
    "We install Omega, then each person gets the videos for their job and practises on your real files. Nothing reaches your customers until your team is ready.",
  bouton: "Book a call",
  lecteur: "Welcome to Omega",
};

export const FILM = {
  video: "/formation/welcome-en.mp4",
  leger: "/formation/welcome-en-720.mp4",
  affiche: "/formation/welcome-en.jpg",
  lire: "Play video",
  pause: "Pause",
  son: "Turn sound on",
  muet: "Mute",
};

export const REFLEXE = {
  pastille: "01 — The first reflex",
  titre: "Omega prepares.",
  suite: "You decide.",
  chapo: "It is the first thing our videos teach, whatever the job.",
  cartes: [
    { titre: "It handles on its own what can be calculated.", texte: "VAT, balanced entries, sorting emails." },
    { titre: "It proposes what calls for judgement.", texte: "A bank match, a purchase entry, a reply." },
    { titre: "You decide what commits the company.", texte: "An invoice, a payment, an email sent." },
  ],
  /* La facture qui se prépare sous les yeux : données d'exemple, les mêmes
     clients inventés que dans le film. 680 + 390 = 1 070 ; TVA 214 ; total 1 284. */
  facture: {
    exemple: "Example",
    nom: "Invoice",
    numero: "FAC-0421",
    client: "Atelier des Tilleuls",
    sous: "Fitting and connection",
    echeance: "Due 15 January",
    total: "€1,284.00",
    lignes: [
      { nom: "Fitting and connection", montant: "€680.00" },
      { nom: "Supplies", montant: "€390.00" },
      { nom: "VAT 20%", montant: "€214.00" },
    ],
    jalons: ["Omega calculates", "Omega proposes", "You decide"],
    etats: [
      { pastille: "Calculating", pied: "Omega calculates the VAT and the total." },
      { pastille: "To approve", pied: "The invoice is ready. Nothing has been sent." },
      { pastille: "Approved by you", pied: "The invoice goes to your customer." },
    ],
    bouton: "Approve",
    fait: "Approved",
  },
  journal: {
    titre: "Prepared by Omega",
    lignes: [
      { nom: "Email sorting", detail: "Filed by customer", etat: "Done", ton: "vert" },
      { nom: "November VAT", detail: "Calculated and checked", etat: "Done", ton: "vert" },
      { nom: "Transfer from Serres du Vallon", detail: "Match proposed", etat: "To check", ton: "ambre" },
    ],
  },
};

export const VIDEOS = {
  pastille: "02 — The videos",
  titre: "Every task has its video.",
  chapo:
    "Short, filmed by our team, with the screen alongside. They live in your ERX, next to the screen they explain.",
  roles: [
    {
      id: "tous",
      nom: "Everyone",
      texte: "Everyone starts here.",
      gestes: [{ id: "connexion", titre: "Your first sign-in" }, { id: "importer", titre: "Import a file" }, { id: "inviter", titre: "Invite a colleague" }],
    },
    {
      id: "dirigeant",
      nom: "Business owner",
      texte: "The decisions that commit the company.",
      gestes: [
        { id: "paiement", titre: "Approve a payment" },
        { id: "decider", titre: "Decide on what Omega proposes" },
        { id: "acces", titre: "Open or close our access" },
        { id: "coordonnees", titre: "Confirm a change of bank details" },
      ],
    },
    {
      id: "comptable",
      nom: "Bookkeeper",
      texte: "The bank, purchases, entries, today's reminders.",
      gestes: [
        { id: "banque", titre: "Reconcile the bank" },
        { id: "fournisseur", titre: "Approve a supplier invoice" },
        { id: "relances", titre: "Send today's reminders" },
        { id: "tva", titre: "Prepare the VAT return" },
      ],
    },
    {
      id: "commercial",
      nom: "Sales",
      texte: "Quotes, invoices, customer follow-up, progress billing on site work.",
      gestes: [
        { id: "devis", titre: "Prepare a quote" },
        { id: "situation", titre: "Issue a progress bill" },
        { id: "mail", titre: "Reply to a prepared email" },
      ],
    },
    {
      id: "expert-comptable",
      nom: "Accountant",
      texte: "Reading the accounts, year-end entries, exporting to their software.",
      gestes: [
        { id: "comptes", titre: "Read the company's accounts" },
        { id: "inventaire", titre: "Post year-end entries" },
        { id: "exporter", titre: "Export to their software" },
      ],
    },
    {
      id: "technicien",
      nom: "Technician",
      texte: "Their job sheets, on their phone.",
      gestes: [{ id: "bon", titre: "Fill in a job sheet" }],
    },
  ] satisfies Role[],
};

export const ETAPES = {
  pastille: "03 — From A to Z",
  titre: "Six steps, in this order.",
  chapo: "From moving your data over to the day your team works on its own.",
  etapes: [
    { titre: "We prepare your workspace.", texte: "Your data moved over, your bank connected, your settings done." },
    { titre: "The manager goes first.", texte: "They set who approves what." },
    { titre: "Each person gets their videos.", texte: "Those for their role, and nothing else." },
    {
      titre: "Your team practises, with no risk.",
      texte: "On your real files: while sending is switched off, nothing reaches your customers.",
    },
    {
      titre: "We switch sending on.",
      texte: "When your team is ready. A short video call per role goes over what is blocking.",
    },
    { titre: "Every new feature comes with its video.", texte: "When the ERX changes, the video follows." },
  ],
  /* Ce que chaque étape laisse à l'écran, dans le même ordre. */
  ecrans: {
    dossier: {
      titre: "Your account",
      sous: "Maison Laurent SAS",
      lignes: [
        { nom: "Data brought over", detail: "214 customers, 86 suppliers" },
        { nom: "Bank connected", detail: "Current account" },
        { nom: "Settings done", detail: "VAT, numbering, limits" },
      ],
      etat: "Done",
    },
    regles: {
      titre: "Who approves what",
      lignes: [
        { nom: "A payment", qui: "pg" as Personne },
        { nom: "A supplier invoice", qui: "am" as Personne },
        { nom: "A quote", qui: "rl" as Personne },
      ],
    },
    videos: { titre: "Your videos" },
    essai: {
      titre: "Reminder",
      client: "Comptoir du Midi",
      piece: "FAC-0412",
      montant: "€1,840.00",
      message: "Hello, your invoice FAC-0412 is still open. Could you give us a payment date?",
      bouton: "Approve",
      note: "Sending off: nothing goes out.",
    },
    envois: {
      titre: "Sending",
      etat: "On",
      lignes: [
        { nom: "Video call with the bookkeeper", qui: "am" as Personne, etat: "Done" },
        { nom: "Video call with the sales rep", qui: "rl" as Personne, etat: "Done" },
      ],
    },
    nouveaute: { titre: "New in your ERX", bouton: "Watch the video" },
  },
  but: "Our aim: by week four, everyone does their work in Omega on their own.",
};

/* Quatre arguments, un écran du logiciel pour chacun. Données d'exemple.
   Situation : cumul 22 120, déjà facturé 13 680, ce mois-ci 8 440.
   Écriture : la facture FAC-0421 de la section 01, 680 + 390 + 214 = 1 284. */
export const POURQUOI = {
  pastille: "04 — Why us",
  titre: "Trained by the people who installed it.",
  vous: "You",
  travail: {
    titre: "Videos about your work, not our buttons.",
    fenetre: "Progress bill no. 3",
    client: "Garage du Lac",
    colonnes: ["Work package", "Progress", "To date", "Already billed", "This month"],
    lots: [
      { nom: "Strip-out", part: 100, cumul: "€4,200.00", facture: "€4,200.00", mois: "€0.00" },
      { nom: "Pipework", part: 85, cumul: "€8,160.00", facture: "€5,760.00", mois: "€2,400.00" },
      { nom: "Fitting", part: 60, cumul: "€7,440.00", facture: "€3,720.00", mois: "€3,720.00" },
      { nom: "Finishing", part: 40, cumul: "€2,320.00", facture: "€0.00", mois: "€2,320.00" },
    ],
    total: { nom: "Total excl. VAT", cumul: "€22,120.00", facture: "€13,680.00", mois: "€8,440.00" },
    video: "situation",
  },
  geste: {
    titre: "One video per task, not a long tutorial.",
    fenetre: "Your videos",
    videos: ["paiement", "decider", "acces", "coordonnees"],
  },
  arrivant: {
    titre: "A newcomer trains on their own, with the videos for their role.",
    arrive: "Started Monday",
    prenom: "Rémi",
    videos: [
      { id: "connexion", etat: "Watched" },
      { id: "devis", etat: "Watched" },
      { id: "situation", etat: "Watching" },
      { id: "mail", etat: "To watch" },
    ],
  },
  expert: {
    titre: "Your accountant has their own access, and their own videos.",
    fenetre: "December entries",
    piece: "FAC-0421",
    colonnes: ["Account", "Description", "Debit", "Credit"],
    lignes: [
      { compte: "411000", nom: "Atelier des Tilleuls", debit: "€1,284.00", credit: "" },
      { compte: "706000", nom: "Fitting and connection", debit: "", credit: "€680.00" },
      { compte: "707000", nom: "Supplies", debit: "", credit: "€390.00" },
      { compte: "445710", nom: "Output VAT", debit: "", credit: "€214.00" },
    ],
    total: { nom: "Balanced", debit: "€1,284.00", credit: "€1,284.00" },
    videos: ["comptes", "exporter"],
  },
};

export const APPEL = {
  titre: "Let's talk about your team.",
  suite: "One hour, on us.",
  chapo: "To tell us who does what.",
  bouton: "Book a call",
};
