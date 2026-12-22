/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — textes (21/12/2026)

   Teo, 21/12 : « Il faut refaire la page tarif d'Omega. J'aime pas du tout.
   […] même DA […] mais avec des différences, avec des sections que tu vas
   récupérer sur 21st.dev ». Les pages se ressemblaient (en-tête à
   pastille + grille de cartes partout) : celle-ci garde la charte (Cadre,
   Google Sans, filets, encre #121212, gris #84877f) et change de blocs.

   Les règles qui tiennent toujours :
   · aucun montant d'Omega (décision du 07/12) : un mot ou une barre grise
     à la place du chiffre, jamais « à partir de » ;
   · ce que Teo a tranché le 13/12 : forfait par société, utilisateurs
     illimités, IA de tous les jours comprise ; installation à prix fixe
     écrite à la signature (acompte, puis solde le jour où vos équipes
     travaillent dans l'ERX) ; la proposition s'ouvre sur un travail fait
     et ses critères de réussite ; le délai se promet en trois temps ;
   · la manière Scale AI (19/12) : titres courts, « nous » agit, un seul
     bouton « Réserver un appel » ;
   · le parcours client (09/12) : appel, démonstration sur vos données,
     proposition, signature (accès et référent demandés le même jour),
     installation testée sur vos vrais cas à côté de l'ancien logiciel,
     démarrage.
   Les quinze modules sont ceux de l'ERX réel (commit 2d5ff398, 20/12) ;
   la rangée « L'analyse » redit la page /il-analyse.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/en/reserver-un-audit";
export const BOUTON = "Book a call";

export const META = {
  titre: "Pricing",
  description:
    "A monthly flat fee per company, unlimited users and everyday AI included, and an installation at a fixed price. The amounts are written in your proposal.",
};

/* ── 1 · Le héros coupé en deux (wrapcoders · split-hero-pricing) ── */
export const HEROS = {
  pastille: "Pricing",
  titre: "One flat fee per company.",
  suite: "A fixed price for installation.",
  chapo:
    "Unlimited users, everyday AI included. We set the amounts based on your numbers and write them in your proposal.",
  note: "The call lasts one hour. It is free, with no commitment.",
  lienNote: { texte: "Need something not listed? We build it to measure.", href: "/en/sur-mesure" },
};

export type Offre = {
  cle: "erx" | "installation";
  bascule: string;
  etiquette: string;
  nom: string;
  description: string;
  points: { texte: string; icone: string }[];
  mot: string;
  precision: string;
};

export const OFFRES: Offre[] = [
  {
    cle: "erx",
    bascule: "The ERX",
    etiquette: "All included",
    nom: "The Omega ERX",
    description: "Every module of your business management, on the same data.",
    points: [
      { texte: "Unlimited users", icone: "utilisateurs" },
      { texte: "All fifteen modules included", icone: "modules" },
      { texte: "Everyday AI included", icone: "ia" },
      { texte: "Data stored in Paris", icone: "lieu" },
      { texte: "Backups and monitoring", icone: "bouclier" },
      { texte: "50 GB of documents", icone: "dossier" },
      { texte: "Every approval logged", icone: "trace" },
      { texte: "Full export, no fees", icone: "export" },
    ],
    mot: "Monthly",
    precision: "per company",
  },
  {
    cle: "installation",
    bascule: "The installation",
    etiquette: "One-time",
    nom: "The installation",
    description: "We install the ERX at your company, until the day your teams work in it.",
    points: [
      { texte: "On-site audit", icone: "lieu" },
      { texte: "Your modules configured", icone: "modules" },
      { texte: "Your tools connected", icone: "lien" },
      { texte: "Your threshold set", icone: "seuil" },
      { texte: "Tested on your real cases", icone: "test" },
      { texte: "Your teams trained", icone: "utilisateurs" },
      { texte: "A deposit at signing", icone: "trace" },
      { texte: "The balance at go-live", icone: "calendrier" },
    ],
    mot: "Fixed price",
    precision: "written down at signing",
  },
];

/* ── 2 · Tout est compris (vora-aryan · prestige-marquee-rows) ── */
export const COMPRIS = {
  pastille: "Included",
  titre: "Everything is in the flat fee.",
  suite: "No add-ons to buy.",
  chapo: "The fee does not change with headcount. Add a colleague, and they have an account the same day.",
  rangees: [
    {
      nom: "The modules",
      elements: [
        "Customers",
        "Sales",
        "Purchasing",
        "Payments",
        "Inventory",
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
      nom: "The analysis",
      elements: [
        "The morning briefing",
        "Shrinking margins",
        "Customers drifting away",
        "Idle stock",
        "Late payments",
        "A proposed fix",
        "You decide in one click",
      ],
    },
    {
      nom: "The service",
      elements: [
        "Unlimited users",
        "Data stored in Paris",
        "Backups",
        "Monitoring",
        "Updates",
        "50 GB of documents",
        "One account per person",
        "Full export",
      ],
    },
  ],
};

/* ── 3 · La proposition (xevrion · xevrion-feature-spotlight) ── */
export const PROPOSITION = {
  pastille: "Proposal",
  titre: "Your price, written line by line.",
  chapo: "After the demonstration, we send you a proposal. Every amount is written in it before you sign.",
  lignes: [
    {
      spot: "objectif",
      titre: "The work done, and how to measure it",
      texte: "It opens with what we will have done at your company, and the criteria that will say it worked.",
    },
    {
      spot: "forfait",
      titre: "The ERX fee",
      texte: "One amount per month for your company. Unlimited users, everyday AI included.",
    },
    {
      spot: "packs",
      titre: "Your automation packs",
      texte: "Reminders, inactive customers, customer requests, supplier invoices: 3, 6 or 10 automations per pack.",
    },
    {
      spot: "installation",
      titre: "The installation, at a fixed price",
      texte: "A deposit at signing, the balance on the day your teams work in the ERX. Never billed by the hour.",
    },
    {
      spot: "delai",
      titre: "The timeline, in three stages",
      texte: "Three dates, written before signing. You know when each part goes live.",
    },
  ],
  /* le document dessiné : aucun montant, des barres grises à la place */
  document: {
    entete: "Proposal",
    pour: "For: your company",
    objectif: "Goal",
    objectifTexte: "Your reminders go out on their own, and your supplier invoices are read and matched.",
    criteres: ["No overdue invoice without a reminder", "Every invoice checked against its order"],
    lignes: [
      { libelle: "ERX fee", detail: "Per company, monthly", spot: "forfait" },
      { libelle: "Reminders pack", detail: "6 automations", spot: "packs" },
      { libelle: "Supplier invoices pack", detail: "3 automations", spot: "packs" },
      { libelle: "Installation", detail: "Fixed price · deposit, then balance", spot: "installation" },
    ],
    temps: ["Stage 1", "Stage 2", "Stage 3"],
    signature: "Approved",
  },
};

/* ── 4 · Le parcours (floodesign · process-stepper-line-art) ── */
export const PARCOURS = {
  titre: "Six steps,",
  suite: "from the first call to the first month.",
  etapes: [
    {
      titre: "The call",
      texte: "One hour, free. You tell us about your day, your tools and what costs you time.",
    },
    {
      titre: "The demonstration",
      texte: "We show you the ERX on your own data, with answers to what you told us.",
    },
    {
      titre: "The proposal",
      texte: "Your price, written line by line, with the work to do and its success criteria.",
    },
    {
      titre: "The signing",
      texte: "A deposit. The same day, you give us access and name a point of contact.",
    },
    {
      titre: "The installation",
      texte: "We come on site. We test on your real cases, alongside your current software.",
    },
    {
      titre: "The first month",
      texte: "Your teams work in the ERX. The balance is paid that day, then the fee each month.",
    },
  ],
  scenes: {
    appel: { titre: "Call · 1 h", jour: "Tuesday", heure: "10:00", mot: "Free" },
    demo: { titre: "Your ERX", lignes: ["Your customers", "Your invoices", "Your stock", "Your follow-ups"], note: "On your data" },
    signature: ["Deposit paid", "Access granted", "Contact named", "Export received"],
    installation: ["On site", "Tested on your real cases", "Teams trained"],
    mois: { titre: "ERX fee", detail: "Per company · unlimited users", mot: "Every month" },
  },
};

/* ── 5 · La FAQ sur deux colonnes (shadcn · dual-column-faq) ── */
export const FAQ = {
  pastille: "Questions",
  titre: "Questions about pricing.",
  chapo: "A question that isn't here?",
  lien: { texte: "Write to us", href: "/en/contact" },
  questions: [
    {
      q: "How much does Omega cost?",
      r: "The ERX is paid through a monthly flat fee per company, unlimited users and everyday AI included. The installation has a fixed price. We set the amounts on your figures, and you receive them in writing before any commitment.",
    },
    {
      q: "Why is no price shown?",
      r: "Two companies of the same size have neither the same tasks nor the same volumes. Your price is therefore calculated on your figures, and you receive it in writing.",
    },
    {
      q: "What's in a pack?",
      r: "Ten automations around one task: unpaid invoice reminders, inactive customers, customer requests or supplier invoices. You take 3, 6 or all 10, and add more later. A need outside these packs is built to measure, on quote.",
    },
    {
      q: "Is AI included in the price?",
      r: "Yes: everyday AI is part of the fee. The work of the agents you choose is priced in your proposal.",
    },
    {
      q: "How is the ERX billed?",
      r: "Through a monthly flat fee per company. Unlimited users, every module included, no percentage of your receipts. 50 GB of documents are included; beyond that, storage is billed in blocks, at the price written in your proposal.",
    },
    {
      q: "What are the payment terms?",
      r: "Card or SEPA direct debit. A deposit at signing covers the on-site audit; the installation balance is paid on the day your teams work in the ERX. Prices exclude tax, VAT added at the applicable rate.",
    },
    {
      q: "What does the installation include?",
      r: "The on-site audit, the setup of your modules and automations, the setting of your threshold, the connection of your tools, tests on your real cases and the training of your teams. A specific connection or a history migration is priced before any commitment.",
    },
    {
      q: "What happens if the offer isn't right for us?",
      r: "You receive the full export of your data, free of charge. The exit terms are written in your proposal, before any commitment.",
    },
    {
      q: "Does the Chèque TIC grant apply here?",
      r: "The Chèque TIC, funded by the Guadeloupe Region, can cover part of the installation, not the subscription. If you qualify, we prepare the application with you.",
    },
    {
      q: "Several departments approve at our company: does the price change?",
      r: "The ERX fee stays the same. The installation counts one set of rules per approving department: we record your volumes department by department, and the proposal follows from them.",
    },
  ],
};

/* ── 6 · L'appel final (karaui · cta-section) ── */
export const APPEL = {
  titre: "It all starts with a call.",
  chapo: "You walk us through your day. You then receive your price in writing.",
  points: ["One hour", "Free", "No commitment"],
};
