/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { LIEN_AUDIT } from "@/components/en/espace2/portail";
import type { VueSchema } from "@/components/schema/Schema";

/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — tous les textes de la page (12/12/2026)

   Teo : « le fait d'avoir deux choix, soit on se branche, soit on
   remplace tout » manquait au site ; « on reprend exactement leur design
   et on change tout le contenu ». Le dessin est celui de la page Avocats
   (Radius) ; les mots sont neufs, au même budget de signes que le modèle.

   L'ANGLE DE CETTE PAGE : les deux chemins. Ce qu'est un ERX est dit sur
   /erx, le sur-mesure sur /sur-mesure ; ici, une phrase au plus.
   · Ce que le visiteur dit en rendez-vous : « on ne pensait pas que ça
     remplacerait notre logiciel ». Son logiciel a été un investissement,
     financier et humain ; il craint le changement ; il veut les deux
     propositions sur la table.
   · Chemin 1, vous gardez : Omega se connecte au logiciel et ajoute ce
     qui manque (modules, tableaux de bord, automatisations).
   · Chemin 2, vous remplacez : un seul logiciel. Ce que ce chemin
     demande est dit : reprise des données, formation, conduite du
     changement.
   · Les deux se combinent, logiciel par logiciel.

   RÈGLES MAISON (docs/08) : le lecteur est le sujet des phrases ; aucun
   superlatif, aucune promesse de résultat ni de délai, AUCUN PRIX (là où
   le modèle en affichait un : ce que vous recevez, ou « chiffré à
   l'audit ») ; aucun client, aucun logiciel du marché, aucun outil
   technique nommé ; « système », jamais « moteur ». Les fenêtres
   d'exemple portent « exemple » dans leur titre, leurs données sont
   inventées et sans nom de client.

   HÉBERGEMENT ET DONNÉES : chaque phrase qui en parle est reprise mot
   pour mot de app/vos-donnees/page.tsx (les six garanties, le titre
   « Stockées à Paris… », la description de la page). Rien n'y est
   ajouté. Les phrases sur les droits d'accès viennent de
   app/integrations/page.tsx. Si l'une de ces deux pages change, celle-ci
   suit.
   ══════════════════════════════════════════════════════════════════════ */

export const CONTACT = {
  audit: LIEN_AUDIT,
  donnees: "/en/vos-donnees",
  sousTraitance: "/en/sous-traitance-donnees",
};

export const META = {
  titre: "Keep your software, or replace it",
  description:
    "Omega installs alongside your business software, or replaces it. Either way, the agents handle the follow-ups, the morning spreadsheet and document filing.",
};

export const HERO = {
  annonce: "One call, both paths on the table",
  titre: "Keep your software, or replace it.",
  texte:
    "Omega installs alongside your business software, or replaces it. Either way, the agents do the recurring work. And the choice isn't final.",
  bouton: "Book a call",
  ecran: "/erx/ecrans/enonce-logiciel.webp",
  alt: "Business software open on the invoice list, three of them overdue; next to it, what the agents have prepared, waiting for approval (sample data)",
};

/* Le bandeau : les neuf tâches que les agents préparent, dans les deux
   chemins. Les mêmes neuf que les icônes du schéma. */
export const TACHES = {
  nom: "What the agents prepare, whether you keep your software or replace it",
  liste: ["Follow-ups", "Morning dashboard", "Documents", "Reconciliations", "Stock", "Emails", "Files", "Metrics", "Invoices"],
};

export const AMORCES = {
  chemins: "The two paths",
  pourquoi: "Your starting point",
  engagements: "Either way",
  garder: "Path 1 · You keep",
  remplacer: "Path 2 · You replace",
  situations: "Your situation",
  comparer: "Side by side",
  donnees: "Hosting and data",
  outils: "Your tools",
  questions: "In meetings",
} as const;

/* ── Le schéma : trois vues des mêmes trois tâches ───────────────────── */
export const CHEMINS = {
  titreL1: "What changes for three tasks",
  titreL2: "you do by hand",
  texte:
    "Follow-ups, the morning spreadsheet, documents to file. Switch between tabs: you see where your data is and who does the work.",
  nom: "Today, if you keep your software, if you replace it",
};

const PREPARE: VueSchema["feuilles"] = [
  { titre: "Follow-ups", legende: "sent below your threshold", icone: "relance", etiquette: "Prepared", ton: "omega" },
  { titre: "The morning spreadsheet", legende: "ready every morning", icone: "tableau", etiquette: "Prepared", ton: "omega" },
  { titre: "Documents", legende: "read, named, filed", icone: "document", etiquette: "Prepared", ton: "omega" },
];

export const VUES: VueSchema[] = [
  {
    id: "aujourdhui",
    onglet: "Today",
    phrase: "Your data is in your software. The three tasks happen beside it, by hand.",
    description:
      "Today, your business software feeds three tasks done by hand, through exports, copy-paste and re-entry: follow-ups, one at a time; the morning dashboard, rebuilt in a spreadsheet; documents, renamed and filed.",
    source: { titre: "Your business software", legende: "your customers, your invoices, your stock", icone: "logiciel" },
    fils: ["export", "copier-coller", "ressaisie"],
    pointille: true,
    feuilles: [
      { titre: "Follow-ups", legende: "one by one", icone: "relance", etiquette: "By hand", ton: "main" },
      { titre: "The morning spreadsheet", legende: "rebuilt in a spreadsheet", icone: "tableau", etiquette: "By hand", ton: "main" },
      { titre: "Documents", legende: "renamed and filed", icone: "document", etiquette: "By hand", ton: "main" },
    ],
    note: "Every task starts from scratch: someone pulls the data out, copies it, then reformats it.",
  },
  {
    id: "vous-gardez",
    onglet: "You keep",
    phrase: "Your software doesn't change. Omega connects to it and prepares the three tasks.",
    description:
      "You keep your business software, which doesn't change. Omega, set alongside it, reads your data there and prepares each task, which goes out on its own below your threshold: follow-ups, the morning spreadsheet, documents.",
    source: { titre: "Your business software", legende: "doesn't change", icone: "logiciel" },
    lien: "goes",
    pivot: {
      etiquette: "Omega, alongside",
      lignes: [
        { qui: "Omega", verbe: "prepares", quoi: "each task" },
        { qui: "You", verbe: "set", quoi: "what goes out on its own" },
      ],
    },
    feuilles: PREPARE,
    note: "Your teams keep their habits: they open the same software, and approve in Omega what exceeds their threshold.",
  },
  {
    id: "vous-remplacez",
    onglet: "You replace",
    phrase: "Your data and your tasks are in the same place: you open a single piece of software.",
    description:
      "You replace your software: everything is in one place in Omega. The agents do each task, which goes out on its own below your threshold: follow-ups, the morning spreadsheet, documents.",
    pivot: {
      etiquette: "Omega, your software",
      lignes: [
        { qui: "Everything", verbe: "is brought together", quoi: "in Omega" },
        { qui: "The agents", verbe: "prepare", quoi: "each task" },
        { qui: "You", verbe: "set", quoi: "what goes out on its own" },
      ],
    },
    feuilles: PREPARE,
    note: "This path requires migrating your data, training your teams and managing the change. We plan them with you.",
  },
];

/* ── « Votre point de départ » : ce que vous craignez, et les deux
      chemins en trois cartes ───────────────────────────────────────── */
export const POURQUOI = {
  titre: "Your current software is an investment.",
  texte:
    "Your teams have learned it, your data is in it. We lay out both paths side by side: keep it and add what's missing, or replace it.",
  cartes: [
    {
      titre: "You keep: Omega connects to your software",
      texte: "Omega reads your data in your business software. The follow-up goes out with its context.",
    },
    {
      titre: "You replace: one piece of software for the whole company",
      texte: "Your customers, your invoices and your documents move into Omega, with their history. Your teams open a single piece of software.",
    },
    {
      titre: "The two can be combined, software by software",
      texte: "You keep accounting, you replace sales tracking. The rest is decided later.",
    },
  ],
};

/* le fil de la première carte : une relance, de la facture échue à l'envoi */
export const FIL_RELANCE = {
  titre: "follow-ups · example",
  messages: [
    { de: "Your software", heure: "8:02", texte: "Invoice F-2026-104, twelve days overdue." },
    { de: "Omega", heure: "8:02", texte: "Follow-up prepared, with the amount, the due date and the last exchange. It is waiting for your approval." },
    { de: "Accounting", heure: "8:10", texte: "Approved. It goes out this morning." },
  ],
};

/* la liste de la deuxième carte : ce qui est repris quand vous remplacez */
export const REPRISE = {
  titre: "Data migration · example",
  lignes: [
    { quoi: "Customers and suppliers", etat: "repris", source: "From your business software" },
    { quoi: "Invoices and payments", etat: "repris", source: "With their history" },
    { quoi: "Documents", etat: "filed", source: "From your shared folders" },
  ],
};

/* ── Les six engagements, valables pour les deux chemins. Les textes 1,
      2 et 6 sont ceux de /vos-donnees, mot pour mot. ───────────────── */
export const ENGAGEMENTS = {
  titreL1: "Six commitments,",
  titreL2: "whichever path you take",
  texte: "They apply to both. For hosting, see the page",
  lien: "Your data",
  liste: [
    { titre: "The agents do the work", texte: "Follow-ups, morning spreadsheet, documents: the recurring work arrives done." },
    { titre: "Your data stays yours", texte: "It exports in a standard format. You leave with everything, no conversion needed." },
    { titre: "You can change paths", texte: "You keep your software at first, and replace it later if you decide to." },
    { titre: "What you already have is carried over", texte: "Your customers, your invoices and your history are read where they are, or migrated into Omega." },
    { titre: "Your teams are trained", texte: "Each person learns on their own tasks, with their own files." },
    { titre: "We check in every month", texte: "After setup, we monitor Omega at your company every month." },
  ],
};

/* ── Chemin 1 : vous gardez votre logiciel ───────────────────────────── */
export const GARDER = {
  titreL1: "Your software doesn't change.",
  titreL2: "Omega adds what is missing",
  texte:
    "Omega installs alongside your software. Your teams keep their habits, and the recurring work arrives done.",
  traits: [
    { titre: "The missing modules", texte: "What your software doesn't do is added in Omega, connected to the data it already holds." },
    { titre: "The dashboards you want to see", texte: "Your metrics are calculated from your software and brought together on a single screen, instead of the spreadsheet rebuilt every morning." },
    { titre: "Automations", texte: "The agents handle the follow-ups, the reminders and document filing." },
  ],
  plan: {
    demande: "Prepare the follow-ups for invoices that fell due this week.",
    titre: "What the agent does · example",
    etapes: [
      { titre: "Data read", texte: "Invoices and payments, in your software" },
      { titre: "Overdue invoices spotted", texte: "Amount, due date and last exchange brought together" },
      { titre: "Follow-ups drafted", texte: "One per customer, in the tone you chose" },
      { titre: "Follow-ups sent", texte: "From your address, invoice attached" },
      { titre: "Payments tracked", texte: "A customer who pays is no longer followed up" },
      { titre: "Next-day summary", texte: "What came in, what's still owed" },
    ],
  },
};

/* ── Chemin 2 : vous le remplacez. Ce que ce chemin demande est dit. ── */
export const REMPLACER = {
  titreL1: "One piece of software,",
  titreL2: "the whole company in one place",
  texte:
    "Your customers, your invoices, your stock and your documents are in Omega. This path requires three things, which we plan with you.",
  bouton: "Book a call",
  traits: [
    { titre: "Migrating your data", texte: "Your customers, your invoices and your history are migrated from your current software." },
    { titre: "Training your teams", texte: "Each person learns on their own tasks, with their own files, before working alone in Omega." },
    { titre: "Managing the change", texte: "The switch happens in stages, one piece of software after another. You decide the order and the timing." },
  ],
  point: {
    titre: "Omega · Morning briefing",
    etiquette: "Prepared",
    extrait:
      "Three follow-ups are waiting for your approval. Two supplier invoices are due for payment this week. The varnish stock is dropping below the threshold you set; an order is ready. Thursday's schedule has one absence to cover, and this month's reconciliation leaves a payment without an invoice…",
    sources: "Brought together",
    journal: { titre: "Log updated", texte: "Every action dated, with the agent and the decision" },
  },
};

/* ── Trois situations de départ, en trois cartes photo (public/photos,
      crédits dans public/photos/CREDITS.txt) ────────────────────────── */
export const SITUATIONS = {
  titre: "The right path depends on your starting point",
  cartes: [
    {
      amorce: "You keep if",
      titre: "Your software suits you",
      signes: ["Teams at ease", "Data in order", "Some tracking is missing", "Dashboards rebuilt by hand"],
      photo: "/photos/tarifs-installation-bureau.jpg",
      alt: "An open-plan office, workstations in rows",
    },
    {
      amorce: "You replace if",
      titre: "Your software can't keep up",
      signes: ["Too many pieces of software", "Double entry", "Outdated tool", "Contract coming to an end"],
      photo: "/photos/histoire-constat.jpg",
      alt: "Stacks of paper files, marked with yellow tabs",
    },
    {
      amorce: "You combine if",
      titre: "You prefer to move in stages",
      signes: ["One piece of software kept", "Another replaced", "The rest later"],
      photo: "/photos/reach.jpg",
      alt: "A meeting around a table, behind a glass wall",
    },
  ],
};

/* ── Les deux chemins côte à côte. La bascule change les deux cartes.
      Aucun prix : la grande ligne dit ce que vous recevez, ou « Chiffré à
      l'audit ». ─────────────────────────────────────────────────────── */
export type Chemin = "You keep" | "You replace";

export const COMPARER = {
  titreL1: "What you keep, what is added,",
  titreL2: "what it asks of you",
  texte: "Switch between paths: the lists change, the method stays the same.",
  note: "You compare both paths side by side before deciding.",
  nomBascule: "Path",
  bascule: ["You keep", "You replace"] as Chemin[],
  bouton: "Book a call",
  gauche: {
    titre: "What you keep",
    ligne: { "You keep": "Your software, as it is", "You replace": "Your data, migrated" } as Record<Chemin, string>,
    note: {
      "You keep": "Nothing in it is modified, your teams keep their habits",
      "You replace": "Your customers, your invoices and your history move into Omega",
    } as Record<Chemin, string>,
    liste: {
      "You keep": ["Your business software, unmodified", "Your data-entry habits", "Your data, where it is", "Your current access and permissions", "Your contract with your software vendor"],
      "You replace": ["Your customers and your suppliers", "Your invoices and your payments", "Your history", "Your documents", "Your approval rules"],
    } as Record<Chemin, string[]>,
  },
  droite: {
    titre: "What is added",
    ligne: "Installed by our team",
    note: {
      "You keep": "Omega connects to your software and works alongside it",
      "You replace": "Omega becomes your business software",
    } as Record<Chemin, string>,
    demande: {
      "You keep": "What it asks of you: read access to your software, a person who approves above your threshold, and the list of tasks you do by hand.",
      "You replace": "What it asks of you: migrating your data, training your teams and support through the change, scoped with you.",
    } as Record<Chemin, string>,
    tete: {
      "You keep": "What is added to your software:",
      "You replace": "What you find in Omega:",
    } as Record<Chemin, string>,
    liste: {
      "You keep": ["The modules your software is missing", "The dashboards you want to see", "Follow-ups, sent below your threshold", "Documents read, named and filed", "The morning briefing", "A monthly check-in"],
      "You replace": ["One piece of software for the whole company", "Your customers, your invoices and your stock in one place", "Agents on every repetitive task", "Your dashboards, with no exports", "The morning briefing", "A monthly check-in"],
    } as Record<Chemin, string[]>,
  },
};

/* ── Le bloc sombre : les mots de /vos-donnees, sans rien ajouter ────── */
export const DONNEES = {
  titre: "You stay in control.",
  texte: "Below the threshold you set, the send goes out on its own; above it, a person approves. Your data is stored in Paris, France, or on your servers.",
  faits: [
    ["Database location", "Paris, France"],
    ["Replication", "None outside the European Union"],
    ["Training", "None on your data"],
    ["Encryption", "TLS, and at rest"],
    ["Log", "Viewable and exportable"],
  ] as [string, string][],
  mention: { avant: "The details:", page: "Your data", accord: "data processing agreement" },
  sceaux: [
    { ligne1: "Stored", ligne2: "in Paris", tour: "In France · No replication outside the European Union" },
    { ligne1: "No", ligne2: "training", tour: "Neither on input nor on output · Written into our contracts" },
  ],
};

/* ── « Vos outils restent en place » : le chemin 1, côté outils. Les
      phrases sur les droits sont celles de /integrations. ───────────── */
export const OUTILS = {
  titre: "Your tools stay in place",
  liste: ["Business software", "Accounting", "Messaging", "Calendar", "Spreadsheet", "Shared folders"],
  cartes: [
    { titre: "Email and calendar", texte: "The morning briefing arrives in your inbox. Due dates are read from your software, meetings from your calendar." },
    { titre: "Business and accounting software", texte: "Omega starts read-only. Writing is only opened where you allow it, tool by tool." },
    { titre: "Spreadsheets, shared folders and exports", texte: "Even old software can be connected, through its exports. You remove an access at any time, from the tool concerned." },
  ],
  fil: {
    titre: "morning-briefing · example",
    messages: [
      { de: "Omega", heure: "7:00", texte: "3 follow-ups sent, 2 invoices to pay, 1 order ready." },
      { de: "Management", heure: "7:12", texte: "which invoice is the oldest?", mention: "@Omega" },
      { de: "Omega", heure: "7:12", texte: "F-2026-104, twelve days overdue, read from your business software." },
    ],
  },
  demande: "Match the payments received this week against open invoices.",
};

/* ── Les questions posées en rendez-vous ─────────────────────────────── */
export const QUESTIONS = {
  titreL1: "What you ask us",
  titreL2: "at the first meeting",
  texte: "They come up in every first conversation.",
  liste: [
    {
      q: "Do we have to change everything at once?",
      r: "No. You can keep your software: Omega installs alongside it. If you replace it, the switch happens in stages, in the order you decide.",
    },
    {
      q: "What happens to our data if we replace?",
      r: "We migrate your customers, your invoices and your history into Omega. They export in a standard format: you leave with everything.",
    },
    {
      q: "Will our teams have to relearn?",
      r: "If you keep your software, no. If you replace it, yes: everyone learns on their own tasks.",
    },
    {
      q: "Can we start by keeping and replace later?",
      r: "Yes. You move to the second path later, software by software. Your rules and your history remain.",
    },
    {
      q: "What if our software is old?",
      r: "It connects through its exports. Omega reads what it produces, without changing it.",
    },
    {
      q: "Where do we start?",
      r: "With a one-hour call, on us. You show us your software and what's done by hand. We leave with the first tasks to hand to the agents.",
    },
  ],
};
