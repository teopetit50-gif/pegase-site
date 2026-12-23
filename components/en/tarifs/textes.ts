/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — textes (22/12/2026, deuxième écriture)

   Teo, 22/12 : « toute la page tarif est mal écrite […] regarde sur toutes
   les autres startups comment ils écrivent ». Dix-sept pages lues (Rillet,
   Campfire, DualEntry, Light, DOSS, Puzzle, Rippling, Ramp, Sierra, Linear,
   Attio, Stripe, Pennylane, Qonto, Mercury, Odoo, Scale). Ce qu'elles font
   et que la première version ne faisait pas :
   · le titre dit ce que le client y gagne, pas le mode de facturation ;
   · une phrase parle de lui, de son équipe et de sa journée, jamais du
     document (« Elle s'ouvre sur… ») ;
   · les mots sont les siens : plus de seuil, de référent, de jeu de
     règles, de « Temps 1 » ;
   · chaque étape dit ce qu'il a en main à la fin ;
   · une réponse de FAQ commence par oui ou non et tient en deux phrases ;
   · une chose est dite une seule fois sur la page.

   Les règles qui tiennent toujours :
   · aucun montant d'Omega (décision du 07/12), jamais « à partir de » ;
   · ce que Teo a tranché le 13/12 : forfait par société, utilisateurs
     illimités, IA de tous les jours comprise ; installation à prix fixe
     (acompte à la signature, solde le jour où l'équipe travaille dans
     l'ERX) ; la proposition s'ouvre sur le résultat visé et la façon de le
     vérifier ; trois dates : données reprises, équipe dans l'ERX, agents ;
   · un seul bouton, « Réserver un appel » ; la rassurance (une heure,
     offert, sans engagement) est dite une fois, à la fin ;
   · le parcours client (09/12).
   Les seize modules sont ceux de l'ERX réel (20/12, plus Production le 23/12) ;
   la rangée « Pour décider » redit la page /il-analyse.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/en/reserver-un-audit";
export const BOUTON = "Book a call";

export const META = {
  titre: "Pricing",
  description:
    "One flat fee for your whole team and a fixed-price installation. The amount depends on your volumes, and you get it in writing before you sign.",
};

/* ── 1 · Les deux cartes de prix (AetherFlow · pricing) ── */
export const HEROS = {
  pastille: "Pricing",
  titre: "One flat fee",
  suite: "for the whole team.",
  chapo:
    "Sales, purchasing, stock, banking, accounting: your team does it all in one place, and AI takes on the repetitive work.",
  note: "The amount depends on your volumes.",
  lienNote: { texte: "See what a proposal contains", href: "#proposition" },
};

export type Offre = {
  cle: "erx" | "installation";
  nom: string;
  description: string;
  points: { texte: string; icone: string }[];
  mot: string;
  precision: string;
  /** le lien de la carte, quand ce n'est pas la réservation */
  lien?: { texte: string; href: string };
};

export const OFFRES: Offre[] = [
  {
    cle: "erx",
    nom: "The Omega ERX",
    description: "AI prepares the work, your team decides.",
    points: [
      { texte: "Unlimited users", icone: "utilisateurs" },
      { texte: "All sixteen modules open", icone: "modules" },
      { texte: "Everyday AI", icone: "ia" },
      { texte: "Your data kept in Paris", icone: "lieu" },
      { texte: "Backups", icone: "bouclier" },
      { texte: "50 GB for your documents", icone: "dossier" },
      { texte: "Who approved what, and when", icone: "trace" },
      { texte: "Your data, ready to export", icone: "export" },
    ],
    mot: "One flat fee",
    precision: "per company",
  },
  {
    cle: "installation",
    nom: "The installation",
    description: "We stay until your team is working in it.",
    points: [
      { texte: "An on-site visit", icone: "lieu" },
      { texte: "The ERX set up around your work", icone: "modules" },
      { texte: "Your tools connected", icone: "lien" },
      { texte: "Your limits set for the AI", icone: "seuil" },
      { texte: "Testing on your real files", icone: "test" },
      { texte: "Your team trained", icone: "utilisateurs" },
      { texte: "A deposit at signing", icone: "trace" },
      { texte: "The balance at go-live", icone: "calendrier" },
    ],
    mot: "Fixed price",
    precision: "paid once",
    lien: { texte: "See the steps", href: "#parcours" },
  },
];

/* ── 2 · Ce qu'un collègue trouve (Folio · suggested queries) ── */
export const COMPRIS = {
  pastille: "Included",
  titre: "Your team grows,",
  suite: "your fee stays the same.",
  chapo: "A new colleague gets an account the same day. Here is what they find in it.",
  rangees: [
    {
      nom: "To get work done",
      texte: "All sixteen modules, open to everyone.",
      elements: [
        "Customers",
        "Sales",
        "Purchasing",
        "Payments",
        "Inventory",
        "Production",
        "Banking",
        "Cash flow",
        "Receipts",
        "Collections",
        "Accounting",
        "Fixed assets",
        "Documents",
        "Inbox",
        "Data migration",
        "Activity log",
      ],
    },
    {
      nom: "To decide",
      texte: "What the AI has spotted, and what it suggests.",
      elements: [
        "The morning briefing",
        "Shrinking margins",
        "Customers drifting away",
        "Idle stock",
        "Late payments",
        "What to do about it",
        "Your answer in one click",
      ],
    },
    {
      nom: "Day to day",
      texte: "We keep the service running, your team gets on with work.",
      elements: [
        "One account per person",
        "Updates",
        "Backups",
        "Service monitoring",
        "Your documents filed",
        "A full export",
      ],
    },
  ],
};

/* ── 3 · La proposition (kedhareswer · dot-matrix-feature-accordion) ── */
export const PROPOSITION = {
  pastille: "Your proposal",
  titre: "You see everything",
  suite: "before signing.",
  chapo: "After the demo, we write you a proposal in four parts, amounts included.",
  /* `mot` : le rythme de cette partie, écrit en grand sur la carte au repos */
  parties: [
    {
      cle: "resultat",
      mot: "The goal",
      titre: "The target result",
      texte: "It comes first, along with how you can check that we got there.",
    },
    {
      cle: "forfait",
      mot: "Monthly",
      titre: "Your monthly fee",
      texte: "A single amount for the whole company, with no user count.",
    },
    {
      cle: "taches",
      mot: "You choose",
      titre: "Your automations",
      texte: "You choose which tasks AI takes on, and which one comes first.",
    },
    {
      cle: "installation",
      mot: "One-time",
      titre: "Your installation",
      texte: "The price is fixed, and your three dates are in writing.",
    },
  ],
  /* les quatre dessins : des exemples, sans montant */
  dessins: {
    resultat: {
      titre: "We check",
      exemple: "Example",
      points: ["Invoices chased", "Purchases checked", "Stock up to date"],
    },
    forfait: { equipe: "Your team", forfait: "Your flat fee", mois: ["January", "February", "March"] },
    taches: [
      { nom: "Follow-ups", mis: true },
      { nom: "Inactive customers", mis: false },
      { nom: "Customer requests", mis: false },
      { nom: "Supplier invoices", mis: true },
    ],
    installation: ["Your data", "Your team", "Your agents"],
  },
};

/* ── 4 · Le parcours (floodesign · process-stepper-line-art) ── */
export const PARCOURS = {
  titre: "We guide you",
  suite: "every step of the way.",
  recu: "At the end, you have",
  etapes: [
    {
      titre: "The call",
      texte: "You tell us about your day and what takes up your time.",
      recu: "A written list of your problems",
    },
    {
      titre: "The demonstration",
      texte: "We show you the ERX filled with your customers, your invoices and your stock.",
      recu: "Your ERX, with your numbers",
    },
    {
      titre: "The proposal",
      texte: "We write down the result to reach, the price and the dates.",
      recu: "Your price, in writing",
    },
    {
      titre: "The signing",
      texte: "You give us access and name the person who will answer our questions.",
      recu: "Your launch date",
    },
    {
      titre: "The installation",
      texte: "We come to you. Your current software keeps running while we test.",
      recu: "A trained team",
    },
    {
      titre: "Go-live",
      texte: "Your team works in the ERX. You pay the balance, then the fee each month.",
      recu: "A follow-up every month",
    },
  ],
  scenes: {
    appel: {
      jour: "Tuesday",
      titre: "Call with Omega",
      heure: "10:00",
      mot: "What takes up your time",
      problemes: ["Monday's payment reminders", "Stock counted by hand again"],
    },
    demo: {
      titre: "Your ERX",
      note: "Your data",
      lignes: [
        { nom: "Your customers", mot: "to win back" },
        { nom: "Your invoices", mot: "to chase" },
        { nom: "Your stock", mot: "to reorder" },
        { nom: "Your bank", mot: "to reconcile" },
      ],
    },
    proposition: { titre: "Your proposal", lignes: ["The result", "The flat fee", "The installation", "The dates"] },
    signature: ["Proposal signed", "Access granted", "Contact named", "Launch date set"],
    installation: ["On-site visit", "Tests on your real files", "Team trained"],
    mois: {
      titre: "Your team is in the ERX",
      lignes: [
        { nom: "Today's reminders", mot: "ready" },
        { nom: "The bank statement", mot: "reconciled" },
        { nom: "Our review together", mot: "monthly" },
      ],
    },
  },
};

/* ── 5 · Les questions en cartes (AetherFlow · FAQ) ── */
export const FAQ = {
  pastille: "Questions",
  titre: "What people ask us about price.",
  chapo: "Have another question?",
  aide: "Someone from our team will reply.",
  lien: { texte: "Write to us", href: "/en/contact" },
  questions: [
    {
      q: "Why is the price not shown?",
      r: "Because it depends on your volumes. We go through them with you, then you get your price in writing.",
    },
    {
      q: "Do we pay per user?",
      r: "No. The fee covers the whole company, so add whoever you like.",
    },
    {
      q: "Does AI cost extra?",
      r: "No, everyday AI is included. Only the automations you choose have their own price.",
    },
    {
      q: "What is in an automation pack?",
      r: "Ten automations for a single task, such as reminders or supplier invoices. Take three, six or all ten, and add more whenever you like.",
    },
    {
      q: "Can we keep our current software?",
      r: "Yes, the ERX can work alongside it. If it replaces it, you switch only when your team is ready.",
    },
    {
      q: "What if our need is not covered?",
      r: "We build it for you. You get a quote before we start.",
    },
    {
      q: "Can there be extra costs?",
      r: "Yes, in three cases: an unusual integration, moving over a long history, and storage beyond 50 GB. You know the price of each before you sign.",
    },
    {
      q: "How do we pay?",
      r: "By card or SEPA direct debit. Prices exclude tax.",
    },
    {
      q: "Can we leave with our data?",
      r: "Yes. We hand you a full export, free of charge.",
    },
    {
      q: "Can the Chèque TIC help us?",
      r: "Yes, if you are eligible. This grant from the Guadeloupe Region can fund part of the installation, and we put the application together with you.",
    },
  ],
};

/* ── 6 · L'appel final (karaui · cta-section) ── */
export const APPEL = {
  titre: "Tell us what takes up your time.",
  chapo: "We will tell you frankly whether the ERX can help you, and how.",
  points: ["One hour", "Free", "No commitment"],
};
