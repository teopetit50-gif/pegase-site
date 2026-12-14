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
    "Omega connects to the business software you already have, or replaces it. Either way, follow-ups, the morning dashboard and document filing arrive ready.",
};

export const HERO = {
  annonce: "One audit, both proposals on the table",
  titre: "Keep your software, or replace it.",
  texte:
    "Omega connects to the business software you already have, or replaces it. Either way, follow-ups, the morning dashboard and the documents to file arrive ready. And the choice isn't final: you can keep your software at first, then replace your tools one by one, when you decide.",
  bouton: "Book an audit",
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
    "Follow-ups, the morning dashboard, the documents to file. Switch from one tab to another: you see where your data lives, who prepares and who approves, depending on the path you take.",
  nom: "Today, if you keep your software, if you replace it",
};

const PREPARE: VueSchema["feuilles"] = [
  { titre: "Follow-ups", legende: "drafted, ready to approve", icone: "relance", etiquette: "Prepared", ton: "omega" },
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
      "You keep your business software, which doesn't change. Omega, set up alongside, reads your data there and prepares each task, which waits for your approval before it goes out: follow-ups, the morning dashboard, documents.",
    source: { titre: "Your business software", legende: "doesn't change", icone: "logiciel" },
    lien: "goes",
    pivot: {
      etiquette: "Omega, alongside",
      lignes: [
        { qui: "Omega", verbe: "prepares", quoi: "each task" },
        { qui: "You", verbe: "validez", quoi: "what goes out" },
      ],
    },
    feuilles: PREPARE,
    note: "Your teams keep their habits: they open the same software, and approve in Omega what is ready.",
  },
  {
    id: "vous-remplacez",
    onglet: "You replace",
    phrase: "Your data and your tasks are in the same place: you open a single piece of software.",
    description:
      "You replace your software: everything is brought together in Omega. The agents prepare each task, which waits for your approval before it goes out: follow-ups, the morning dashboard, documents.",
    pivot: {
      etiquette: "Omega, your software",
      lignes: [
        { qui: "Everything", verbe: "is brought together", quoi: "in Omega" },
        { qui: "The agents", verbe: "prepare", quoi: "each task" },
        { qui: "You", verbe: "validez", quoi: "what goes out" },
      ],
    },
    feuilles: PREPARE,
    note: "This path requires migrating your data, training your teams and support through the change. We scope them with you at the audit.",
  },
];

/* ── « Votre point de départ » : ce que vous craignez, et les deux
      chemins en trois cartes ───────────────────────────────────────── */
export const POURQUOI = {
  titre: "Your current software was an investment, both financial and human.",
  texte:
    "Your teams learned it, your data is in it, and changing tools is worrying. At the audit, you receive both proposals side by side: keep this software and add what is missing, or replace it.",
  cartes: [
    {
      titre: "You keep: Omega connects to your software",
      texte: "Omega connects to your business software and reads your data there. The follow-up reaches you ready, with its context. It goes out once you have approved it.",
    },
    {
      titre: "You replace: one piece of software for the whole company",
      texte: "Your customers, your invoices and your documents are migrated into Omega, with their history. Your teams open a single piece of software, and you run things from the same screen.",
    },
    {
      titre: "The two can be combined, software by software",
      texte: "You keep the accounting, you replace sales tracking, and you decide on the rest later. Each piece of software changes path when you decide.",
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
  titreL2: "whether you keep or replace",
  texte: "You may hesitate between the two paths: what follows applies to both. For hosting and data, the details are on the page",
  lien: "Your data",
  liste: [
    { titre: "You decide what goes out on its own", texte: "Below the threshold you set, the agent acts on its own. Above it, sending is submitted to the authorized person at your company, and it stays a draft until they have approved it." },
    { titre: "Your data stays yours", texte: "Your automations export as readable files, your data in a standard format. No proprietary format. You leave with everything, with no conversion." },
    { titre: "You can change paths", texte: "You start by keeping your software, and you replace it later if you decide to. The switch happens software by software." },
    { titre: "What you already have is carried over", texte: "When you keep, your data is read where it is. When you replace, we migrate your customers, your invoices and your history into Omega." },
    { titre: "Your teams are trained", texte: "Each person learns on their own tasks, with their own files. Training is part of the setup, on both paths." },
    { titre: "Every action leaves a trace", texte: "The log records the date, the agent, the decision and the recipient of every action. You view and export it whenever you like, including for an inspection." },
  ],
};

/* ── Chemin 1 : vous gardez votre logiciel ───────────────────────────── */
export const GARDER = {
  titreL1: "Your software doesn't change.",
  titreL2: "Omega adds what is missing",
  texte:
    "Omega connects to your business software and works alongside it; your teams change nothing in their habits. At first, Omega can come down to one screen: your morning metrics and the first automations.",
  traits: [
    { titre: "The missing modules", texte: "What your software doesn't do is added in Omega, connected to the data it already holds." },
    { titre: "The dashboards you want to see", texte: "Your metrics are calculated from your software and brought together on a single screen, instead of the spreadsheet rebuilt every morning." },
    { titre: "Automations", texte: "Follow-ups, reminders and documents to file arrive prepared, ready to review." },
  ],
  plan: {
    demande: "Prepare the follow-ups for invoices that fell due this week.",
    titre: "What the agent does · example",
    etapes: [
      { titre: "Data read", texte: "Invoices and payments, in your software" },
      { titre: "Overdue invoices spotted", texte: "Amount, due date and last exchange brought together" },
      { titre: "Follow-ups drafted", texte: "One per customer, in the tone you chose" },
      { titre: "Submitted for approval", texte: "The authorized person reads, corrects, approves" },
      { titre: "Sent after approval", texte: "Without approval, the follow-up stays a draft" },
      { titre: "Line added to the log", texte: "Date, agent, decision, recipient" },
    ],
  },
};

/* ── Chemin 2 : vous le remplacez. Ce que ce chemin demande est dit. ── */
export const REMPLACER = {
  titreL1: "One piece of software,",
  titreL2: "the whole company in one place",
  texte:
    "Your customers, your invoices, your stock and your documents are in Omega. You have fewer pieces of software to hold together. This path asks three things of you, which we scope with you at the audit.",
  bouton: "Book an audit",
  traits: [
    { titre: "Migrating your data", texte: "Your customers, your invoices and your history are migrated from your current software. The scope of the migration is set with you at the audit." },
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
  texte: "Switch from one path to the other: the lists change, the method stays the same. Each proposal is priced at the audit, before any commitment.",
  note: "Both proposals are priced at the same audit. You compare them side by side before deciding.",
  nomBascule: "Path",
  bascule: ["You keep", "You replace"] as Chemin[],
  bouton: "Book an audit",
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
    ligne: "Priced at the audit",
    note: {
      "You keep": "Omega connects to your software and works alongside it",
      "You replace": "Omega becomes your business software",
    } as Record<Chemin, string>,
    demande: {
      "You keep": "What it asks of you: read access to your software, one person authorized to approve, and the list of tasks you do by hand.",
      "You replace": "What it asks of you: migrating your data, training your teams and support through the change, scoped with you.",
    } as Record<Chemin, string>,
    tete: {
      "You keep": "What is added to your software:",
      "You replace": "What you find in Omega:",
    } as Record<Chemin, string>,
    liste: {
      "You keep": ["The modules your software is missing", "The dashboards you want to see", "Follow-ups prepared, ready to approve", "Documents read, named and filed", "The morning briefing", "The log of every action"],
      "You replace": ["One piece of software for the whole company", "Your customers, your invoices and your stock in one place", "Agents on every repetitive task", "Your dashboards, with no exports", "The morning briefing", "The log of every action"],
    } as Record<Chemin, string[]>,
  },
};

/* ── Le bloc sombre : les mots de /vos-donnees, sans rien ajouter ────── */
export const DONNEES = {
  titre: "Stored in Paris, with no replication outside the European Union.",
  texte: "Your data is stored in Paris, France, or on your own servers.",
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
      { de: "Omega", heure: "7:00", texte: "3 follow-ups to approve, 2 invoices to pay, 1 order ready." },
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
  texte: "These six questions come up at every first conversation. The answers apply to any company; the audit makes them specific to yours.",
  liste: [
    {
      q: "Do we have to change everything at once?",
      r: "No. You can keep your software and change nothing in your habits: Omega connects to it. If you replace, the switch happens in stages, one piece of software after another, in the order you decide.",
    },
    {
      q: "What happens to our data if we replace?",
      r: "We migrate your data into Omega: customers, invoices, history. It stays yours. It exports in a standard format, with no proprietary format: you leave with everything if you stop.",
    },
    {
      q: "Will our teams have to relearn?",
      r: "If you keep your software, no: they open it as before, and review in Omega what has been prepared. If you replace, yes. Training is part of the setup, and everyone learns on their own tasks.",
    },
    {
      q: "Can we start by keeping and replace later?",
      r: "Yes. The two paths can be combined. You start with the first and move to the second later, software by software. Your rules and your history remain.",
    },
    {
      q: "Who decides what goes out to a customer?",
      r: "You do. At first, every send is submitted to the authorized person at your company. Then you set the threshold below which a send goes out on its own. Accounting is always approved.",
    },
    {
      q: "Where do we start?",
      r: "With an audit. You show us your software and the tasks you do by hand. You leave with both proposals, each with what it keeps, what it adds and what it asks of you.",
    },
  ],
};
