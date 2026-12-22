/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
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

export const NOM = "Training";
export const CHEMIN = "/en/formation";
export const RESERVER = "/en/reserver-un-audit";

export const VIDEO_PROVISOIRE = { video: "/formation/case-video.mp4", affiche: "/formation/case-video.jpg" };

export type Geste = { titre: string; video?: string; affiche?: string };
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
  jauge: { omega: "Omega", vous: "You" },
  /* `omega` : la part de la barre tenue par Omega, un dessin et non une mesure */
  cartes: [
    { titre: "It handles on its own what can be calculated.", texte: "VAT, balanced entries, sorting emails.", omega: 100 },
    { titre: "It proposes what calls for judgement.", texte: "A bank match, a purchase entry, a reply.", omega: 62 },
    { titre: "You decide what commits the company.", texte: "An invoice, a payment, an email sent.", omega: 22 },
  ],
};

export const VIDEOS = {
  pastille: "02 — The videos",
  titre: "Every task has its video.",
  chapo:
    "Short, filmed by our team, with the screen alongside. They live in your ERX, next to the screen they explain.",
  onglets: "The videos, by role",
  roles: [
    {
      id: "tous",
      nom: "Everyone",
      texte: "Everyone starts here.",
      gestes: [{ titre: "Your first sign-in" }, { titre: "Import a file" }, { titre: "Invite a colleague" }],
    },
    {
      id: "dirigeant",
      nom: "Business owner",
      texte: "The decisions that commit the company.",
      gestes: [
        { titre: "Approve a payment" },
        { titre: "Decide on what Omega proposes" },
        { titre: "Open or close our access" },
        { titre: "Confirm a change of bank details" },
      ],
    },
    {
      id: "comptable",
      nom: "Bookkeeper",
      texte: "The bank, purchases, entries, today's reminders.",
      gestes: [
        { titre: "Reconcile the bank" },
        { titre: "Approve a supplier invoice" },
        { titre: "Send today's reminders" },
        { titre: "Prepare the VAT return" },
      ],
    },
    {
      id: "commercial",
      nom: "Sales",
      texte: "Quotes, invoices, customer follow-up, progress billing on site work.",
      gestes: [
        { titre: "Prepare a quote" },
        { titre: "Issue a progress bill" },
        { titre: "Reply to a prepared email" },
      ],
    },
    {
      id: "expert-comptable",
      nom: "Accountant",
      texte: "Reading the accounts, year-end entries, exporting to their software.",
      gestes: [
        { titre: "Read the company's accounts" },
        { titre: "Post year-end entries" },
        { titre: "Export to their software" },
      ],
    },
    {
      id: "technicien",
      nom: "Technician",
      texte: "Their job sheets, on their phone.",
      gestes: [{ titre: "Fill in a job sheet" }],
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
  but: "Our aim: by week four, everyone does their work in Omega on their own.",
};

export const POURQUOI = {
  pastille: "04 — Why us",
  titre: "Trained by the people who installed it.",
  cartes: [
    { titre: "Videos about your work, not our buttons." },
    { titre: "One video per task, not a long tutorial." },
    { titre: "A newcomer trains on their own, with the videos for their role." },
    { titre: "Your accountant has their own access, and their own videos." },
  ],
};

export const APPEL = {
  titre: "Let's talk about your team.",
  suite: "One hour, on us.",
  chapo: "To tell us who does what.",
  bouton: "Book a call",
};
