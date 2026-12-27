/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/donnees/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /vos-donnees — textes (page refaite le 23/12/2026)

   ⚠ AUCUN NOM DE PRESTATAIRE (Teo, 14/08/2026). On écrit « la base »,
   « les automatisations », « le modèle d'IA », jamais l'éditeur. La liste
   nominative est annexée au contrat et donnée sur demande.

   ── D'OÙ VIENT CHAQUE AFFIRMATION ──────────────────────────────────────
   Rien de neuf n'est promis : tout était déjà publié ici ou dans l'accord
   de sous-traitance (/sous-traitance-donnees).
   · Paris, sans réplication hors de l'UE : validé par Teo le 09/12/2026.
     Aucun identifiant de région tant que l'hébergement n'est pas relevé.
   · Chiffrement en transit et au repos, accès nominatifs, journal
     exportable, aucun entraînement, 30 jours au plus chez le fournisseur
     de modèles : accord, article Sécurité.
   · Export complet sans frais, effacement de la base trente jours après la
     fin du contrat : accord, article Fin du traitement.
   · Envoi automatique ou validé, au choix du client et par type d'envoi :
     Teo, 23/12/2026 ; écrit le même jour dans l'accord et les conditions
     générales. La comptabilité est toujours validée.
   · Messagerie et WhatsApp ne sont PAS des sous-traitants d'Omega (accord,
     article Sous-traitants ultérieurs) : le tableau les range à part.

   ── CE QUE LA PAGE NE DIT PAS, EXPRÈS ──────────────────────────────────
   · que rien ne sort de l'UE : la région de l'instance qui fait tourner
     les automatisations n'a jamais été relevée. « Sans réplication hors de
     l'Union européenne » ne vaut que pour la base.
   · que « rien n'est conservé ailleurs » : le fournisseur de modèles peut
     garder le texte trente jours. La page le dit, à deux endroits.

   Les noms, montants et heures des écrans dessinés sont fictifs.
   ══════════════════════════════════════════════════════════════════════ */

export const CHEMIN = "/en/vos-donnees";
export const RESERVER = "/en/reserver-un-audit";

export const META = {
  titre: "Your data stays in Paris",
  description:
    "Your data is stored in Paris, France, or on your own servers. Encrypted, never used to train a model, exportable at any time.",
};

export const HEROS = {
  pastille: "Your data",
  titre: "Where does your data go?",
  suite: "To Paris, France.",
  chapo: "Or on your own premises, if your policy requires it. Here is who reads it, what is kept, and what we guarantee.",
  bouton: "Book a call",
  repere: "Paris",
  base: {
    titre: "Your database",
    lignes: [
      { nom: "Location", valeur: "Paris, France" },
      { nom: "Copy outside the European Union", valeur: "None" },
      { nom: "Encryption", valeur: "In transit and at rest" },
      { nom: "Training an AI", valeur: "Never" },
    ],
  },
};

export const TRAJET = {
  pastille: "01 — The path",
  titre: "It goes through five steps.",
  suite: "And stops in Paris.",
  chapo: "Omega copies neither your email nor your files. It reads what the task needs and leaves the rest where it is.",
  schema: "Omega reads your tools. It has the AI model draft, asks your team for approval when they have chosen to give it, then writes the result to your database in Paris.",
  sources: [
    { cle: "mails", nom: "Messaging", detail: "Emails and attachments" },
    { cle: "messages", nom: "WhatsApp", detail: "The connected number" },
    { cle: "fichiers", nom: "Files", detail: "Those the task needs" },
  ],
  agent: { nom: "Omega", detail: "Reads and prepares" },
  suites: [
    { cle: "modele", nom: "AI model", detail: "Drafts, then deletes" },
    { cle: "equipe", nom: "Your team", detail: "Approves or lets it go" },
    { cle: "base", nom: "Your database", detail: "Keeps the result" },
  ],
  etapes: [
    { titre: "Your tool", texte: "The original stays there." },
    { titre: "The agent reads", texte: "It takes what the task needs." },
    { titre: "The model drafts", texte: "The text is deleted within 30 days at most." },
    { titre: "You decide", texte: "It goes out on its own, or waits for your approval." },
    { titre: "Your database keeps", texte: "The result is written in Paris." },
  ],
};

/* `bref` : la limite en deux ou trois mots, pour la liste du téléphone */
export type LigneRecoit = { nom: string; role: string; recoit: string; limite: string; bref?: string };

export const RECOIT = {
  pastille: "02 — The recipients",
  titre: "Who receives what.",
  suite: "And nothing more.",
  chapo: "Each provider, each tool, and what it sees of your data.",
  colonnes: { qui: "Who", recoit: "What it receives", limite: "Its limit" },
  groupes: [
    {
      nom: "Our providers",
      lignes: [
        {
          nom: "The database",
          role: "Hosting",
          recoit: "Your customer records, your invoices, the action log",
          limite: "In Paris, encrypted at rest",
          bref: "In Paris, encrypted",
        },
        {
          nom: "Automations",
          role: "The agents' work",
          recoit: "The login details for your tools",
          limite: "No content archive",
          bref: "No archive",
        },
        {
          nom: "The AI model",
          role: "Reading and drafting",
          recoit: "The text to process",
          limite: "No training, deleted within 30 days at most",
          bref: "No training",
        },
        {
          nom: "This website's host",
          role: "Public website",
          recoit: "The pages you are reading here",
          limite: "No customer data",
        },
      ],
    },
    {
      nom: "Your tools, already yours",
      lignes: [
        {
          nom: "Your email",
          role: "Your emails",
          recoit: "Your emails and attachments",
          limite: "Nothing changes: it had them before Omega",
          bref: "Nothing changes",
        },
        {
          nom: "Your WhatsApp",
          role: "Your messages",
          recoit: "Conversations on the connected number",
          limite: "No other number",
        },
      ],
    },
  ],
  note: "No other third party is involved. The list of names, with each one's country and guarantees, is attached to the contract and given on request.",
  lien: { href: "/en/sous-traitance-donnees", label: "Read the data processing agreement" },
};

export const GARANTIES = {
  pastille: "03 — The guarantees",
  titre: "Your data stays yours.",
  suite: "Try it yourself.",
  chapo: "What we forbid ourselves, and what stays in your hands.",
  entrainement: {
    titre: "None of your data is used to train an AI model.",
    texte: "Neither what you entrust to us nor what the agents produce. It is written in the contract.",
    legende: "Train a model with",
    lignes: ["Your invoices", "Your emails", "What the agent writes"],
    repos: "These switches stay off.",
    refus: "Not possible: the contract forbids it.",
  },
  chiffrement: {
    titre: "Encrypted",
    texte: "In transit and in the database. Every access carries a name and is cut off on request.",
    bouton: "Read with the key",
    lignes: [
      { nom: "Customer", clair: "Garage du Lac", chiffre: "q7X2 b9Kd 0mRz" },
      { nom: "Invoice", clair: "€1,240.00", chiffre: "Zt4e W81s pL6v" },
      { nom: "Due date", clair: "15 January", chiffre: "8hNc 3yQa Uf5j" },
    ],
  },
  envois: {
    titre: "You choose what goes out on its own",
    texte: "Each type of message goes out on its own, or waits for your approval.",
    lignes: [
      { nom: "Follow-ups", seul: true },
      { nom: "Customer requests", seul: false },
      { nom: "Inactive customers", seul: false },
    ],
    seul: "Automatic",
    accord: "To approve",
    reglage: "automatic sending",
    comptabilite: { nom: "Accounting", etat: "Always approved" },
  },
  journal: {
    titre: "Everything is logged",
    texte: "The date, the agent, the decision, the recipient. It can be exported at any time.",
    lignes: [
      { heure: "09:02", action: "Follow-up sent", qui: "Garage du Lac" },
      { heure: "09:14", action: "Approved by Maya", qui: "Atelier Colin" },
      { heure: "09:31", action: "Invoice filed", qui: "Loca Pro" },
    ],
  },
  export: {
    titre: "You leave with everything",
    texte: "A full export, in a standard format and free of charge.",
    lignes: ["Customer records", "Invoices", "Log", "Automations"],
    etat: "Ready",
  },
  lien: { href: "/en/cybersecurite", label: "How we protect your access" },
};

export const HEBERGEMENT = {
  pastille: "04 — Hosting",
  titre: "In Paris or on your premises.",
  suite: "You choose.",
  chapo: "Two places to keep your database. We install either one.",
  dessin: { bureaux: "Your company", equipe: "The team", paris: "Paris", base: "The database", dehors: "Outside", rien: "No database" },
  options: [
    {
      cle: "paris" as const,
      titre: "With Omega, in Paris",
      texte: "You have no machine to buy or to run.",
      points: [
        "A database in Paris, encrypted at rest",
        "Backups and monitoring included",
        "A full export in one click, at any time",
        "The database deleted thirty days after the contract ends",
      ],
      savoir: "Encrypted backups are then deleted, at the end of their cycle.",
    },
    {
      cle: "local" as const,
      titre: "With you, on your servers",
      texte: "For companies that forbid any data from leaving.",
      points: [
        "The agents installed on your machine, in your network",
        "No outside call without your permission",
        "An installation that keeps running if the contract ends",
        "The documentation to take over",
      ],
      savoir: "Backups are your responsibility. If every outside call is forbidden, an open model runs on the machine, and it writes less well.",
    },
  ],
  savoir: "Good to know",
};

export const APPEL = {
  titre: "Choose your hosting.",
  suite: "In a one-hour call, free.",
  bouton: "Book a call",
};
