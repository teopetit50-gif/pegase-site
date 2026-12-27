/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/il-analyse/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — textes (21/12/2026, deuxième écriture)

   Teo, 20/12 : « on ne vend pas des agents, on vend des trucs précis ».
   La page remplace l'entrée « Agents » du menu (avant : /offres#catalogue).

   Teo, 21/12, après la première version : des textes « ultra propres,
   poussés, optimisés », moins de comparaison avec l'extérieur (le cabinet
   de conseil est retiré), et l'accent sur ce que fait l'ERX dans
   l'entreprise : il analyse, il comprend, il s'adapte, il se fond dans la
   boîte et en tire le meilleur. Écartés avant : « Il s'améliore » (laisse
   croire que le logiciel n'est pas fini), « Il apprend ».

   Pris aux pages IA de Ramp, Linear, Attio et Rippling (relevées le
   21/12) : le titre en deux temps (« Approves when it's safe. Escalates
   when it's not. ») ; des cartes nommées par le résultat ; « l'IA qui
   connaît vos données » dit comme la raison de lui faire confiance ;
   « based on how your team already works » ; chaque action tracée.

   Exactitude : le document de Yacer « Omega pour la formation » (21/12,
   tiré du code). Omega fait seul ce qui se calcule, propose ce qui demande
   un jugement, une personne valide tout ce qui engage l'entreprise
   (écriture, facture, paiement). Les envois (mail, relance) partent seuls
   ou sont validés : le client choisit (Teo, 23/12/2026). Le stock et la lecture IA
   des factures scannées sont prévus : la page n'en parle pas. Aucun prix,
   aucun nom de client, aucun chiffre de client ; le « 10 jours » est
   l'exemple de la démonstration de Yacer à la R1 Sodimat du 3/12.

   Les clés (TRAVAIL, CONNAIT, CONSEIL…) gardent leur nom d'origine parce
   que app/il-analyse/page.tsx et Ecrans.tsx les lisent ; CONSEIL porte
   désormais le tableau « Avant / Avec Omega ».

   LE NOM. Pour le changer : NOM et CHEMIN ici, le dossier app/il-analyse,
   puis le libellé et le lien des menus (components/Header.tsx,
   components/accueil-sx/gen/SxNav.tsx, components/accueil-sx/SxMenuMobile.tsx)
   et des pieds de page (components/charte/PiedSite.tsx,
   components/accueil-sx/gen/SxPied.tsx).
   ══════════════════════════════════════════════════════════════════════ */

export const NOM = "It analyzes";
export const CHEMIN = "/en/il-analyse";
export const RESERVER = "/en/reserver-un-audit";

export const HEROS = {
  titre: "An ERX that understands your company.",
  suite: "And brings out its best.",
  chapo:
    "Omega analyzes every figure, understands how your company runs, adapts to the way you work and tells you, every day, what could go better.",
  bouton: "Book a call",
};

/* La carte du héros : une analyse telle que l'ERX l'affiche. */
export const PROPOSITION = {
  etiquette: "Analysis",
  constat: "Over the last three months, you have followed up with customers 10 days after the due date on average.",
  question: "Shall I prepare these follow-ups every day, at day 10?",
  note: "They go out on their own, or wait for your approval.",
  oui: "Yes, prepare them",
  non: "Not now",
};

export const TRAVAIL = {
  pastille: "01 — It settles in",
  titre: "It takes on the recurring work.",
  chapo: "From day one, what your team redoes every week goes through it. That is how it sees the way you work.",
  cartes: [
    {
      titre: "Unpaid invoice follow-ups",
      texte: "Today's list is ready, one reminder per customer with all their invoices.",
      href: "/en/agents-ia#relances",
      ecran: {
        titre: "Today's follow-ups",
        lignes: [
          { quoi: "A restaurant", detail: "Three overdue invoices", etat: "Reminder ready", fait: false },
          { quoi: "A garage", detail: "One overdue invoice", etat: "Reminder ready", fait: false },
          { quoi: "A hotel", detail: "Two overdue invoices", etat: "Reminder ready", fait: false },
        ],
      },
    },
    {
      titre: "Customers to win back",
      texte: "Customers who stopped buying are spotted, and the message is prepared.",
      href: "/en/agents-ia#clients-inactifs",
      ecran: {
        titre: "Customers to win back",
        lignes: [
          { quoi: "A bakery", detail: "Stopped buying", etat: "Message prepared", fait: false },
          { quoi: "A developer", detail: "Stopped buying", etat: "Message prepared", fait: false },
          { quoi: "A school", detail: "Stopped buying", etat: "Message prepared", fait: false },
        ],
      },
    },
    {
      titre: "Emails and requests",
      texte: "Every email arrives sorted, with a reply ready.",
      href: "/en/agents-ia#demandes",
      ecran: {
        titre: "This morning's emails",
        lignes: [
          { quoi: "A quote request", detail: "Arrived overnight", etat: "Reply ready", fait: false },
          { quoi: "A question about an invoice", detail: "Arrived overnight", etat: "Reply ready", fait: false },
          { quoi: "An ad", detail: "Arrived overnight", etat: "Sorted", fait: true },
        ],
      },
    },
    {
      titre: "Supplier invoices",
      texte: "Every invoice is read, its duplicates spotted, its journal entry suggested.",
      href: "/en/agents-ia#factures",
      ecran: {
        titre: "Invoice received",
        lignes: [
          { quoi: "Reading", detail: "Supplier, amounts, VAT", etat: "Read", fait: true },
          { quoi: "Duplicates", detail: "Compared with invoices already received", etat: "Checked", fait: true },
          { quoi: "Journal entry", detail: "Prepared for accounting", etat: "To approve", fait: false },
        ],
      },
    },
    {
      titre: "Banking",
      texte: "Bank statements arrive on their own every day, and matches are suggested.",
      href: null,
      ecran: {
        titre: "Today's statement",
        lignes: [
          { quoi: "A transfer received", detail: "One invoice matches", etat: "Match proposed", fait: false },
          { quoi: "A direct debit", detail: "One supplier invoice matches", etat: "Match proposed", fait: false },
          { quoi: "The statement", detail: "Arrived on its own", etat: "Received", fait: true },
        ],
      },
    },
    {
      titre: "Payments received",
      texte: "Every payment is allocated to its invoice.",
      href: null,
      ecran: {
        titre: "Payments received",
        lignes: [
          { quoi: "A transfer", detail: "One invoice paid", etat: "Allocated", fait: true },
          { quoi: "A check", detail: "Two invoices paid", etat: "Allocated", fait: true },
          { quoi: "A deposit", detail: "One invoice partly paid", etat: "Allocated", fait: true },
        ],
      },
    },
    {
      titre: "Selling price",
      texte: "Worked out from the cost price, with the margin visible internally.",
      href: null,
      ecran: {
        titre: "Price of an item",
        lignes: [
          { quoi: "Cost price", detail: "Purchase and fees", etat: "Calculated", fait: true },
          { quoi: "Margin", detail: "Visible internally only", etat: "Applied", fait: true },
          { quoi: "Selling price", detail: "The one the customer sees", etat: "To approve", fait: false },
        ],
      },
    },
    {
      titre: "Maintenance contracts",
      texte: "The reminder is ready as soon as a contract comes up for renewal.",
      href: null,
      ecran: {
        titre: "Contracts to renew",
        lignes: [
          { quoi: "An air conditioner", detail: "Up for renewal", etat: "Reminder ready", fait: false },
          { quoi: "An elevator", detail: "Up for renewal", etat: "Reminder ready", fait: false },
          { quoi: "A gate", detail: "Up for renewal", etat: "Reminder ready", fait: false },
        ],
      },
    },
  ],
  /* les huit tâches rangées par ce qu'on veut obtenir : deux par onglet
     (rangs dans `cartes`) */
  onglets: [
    { nom: "Get paid", note: "Follow-ups and payments", taches: [0, 5] },
    { nom: "Sell", note: "Customers and prices", taches: [1, 6] },
    { nom: "Reply", note: "Emails and contracts", taches: [2, 7] },
    { nom: "Do the books", note: "Invoices and banking", taches: [3, 4] },
  ],
  lien: "Learn more",
  autre: "Your task is not on the list?",
  autreLien: { texte: "Omega Studio builds it into your ERX.", href: "/en/studio" },
};

export const CONNAIT = {
  pastille: "02 — It understands",
  titre: "It understands how your company runs.",
  chapo: "Sales, purchasing, banking, accounting, emails: everything goes through the same ERX. It connects what separate software never connects.",
  /* trois lignes par savoir : deux faits relevés dans l'ERX, puis ce qu'il en
     déduit. Montants d'exemple, aux totaux justes ; aucun client réel. */
  cartes: [
    {
      titre: "Who buys what",
      texte: "Each customer, what they buy, how often and at what price.",
      faits: [
        ["A restaurant", "Every 15 days"],
        ["Usual order", "€480"],
        ["Next order", "Monday"],
      ],
    },
    {
      titre: "What each sale brings in",
      texte: "The cost price, the margin, and what makes it move.",
      faits: [
        ["Selling price", "€1,200"],
        ["Cost price", "€840"],
        ["Margin", "€360, or 30%"],
      ],
    },
    {
      titre: "Where the money goes",
      texte: "What comes in, what goes out, and when, recorded every day.",
      faits: [
        ["In this week", "€18,400"],
        ["Out this week", "€12,900"],
        ["What is left", "€5,500"],
      ],
    },
    {
      titre: "Who pays, and when",
      texte: "Each customer's real payment time, not the one in your terms.",
      faits: [
        ["Your terms", "30 days"],
        ["A hotel pays in", "41 days"],
        ["Usually late by", "11 days"],
      ],
    },
    {
      titre: "What your emails say",
      texte: "Requests, reminders and disputes, sorted as they arrive.",
      faits: [
        ["Quote requests", "4"],
        ["Supplier reminders", "2"],
        ["Dispute", "1, to read first"],
      ],
    },
    {
      titre: "Who does what",
      texte: "Every role, every approval, every action recorded.",
      faits: [
        ["Invoice prepared by", "Omega"],
        ["Approved by", "The accountant"],
        ["Sent", "This morning, 9:14 am"],
      ],
    },
  ],
};

export const ANALYSE = {
  pastille: "03 — It analyzes",
  titre: "It spots what costs you money.",
  chapo: "Every day, it compares your figures with each other and over time. Whatever drifts shows up right away.",
  cartes: [
    { titre: "A shrinking margin", texte: "The supplier raised their price, your selling price did not move.", legende: ["Selling price", "Purchase price"] },
    { titre: "A customer drifting away", texte: "They order less often than before.", legende: ["Orders", "Expected"] },
    { titre: "A delay setting in", texte: "A customer pays a little later every month.", legende: ["Due date", "Delay"] },
    { titre: "A duplicate invoice", texte: "The same supplier invoice, received twice.", legende: ["Received", "Received again"] },
  ],
};

export const PROPOSE = {
  pastille: "04 — It suggests",
  titre: "It tells you what to do.",
  chapo: "What it saw and what it would do, in one sentence. You answer in one click.",
  cartes: [
    {
      question: "This supplier has raised prices since March, and your selling prices have not moved. Shall I prepare the update?",
      titre: "Win back a margin",
      texte: "Before it shrinks for the whole year.",
    },
    {
      question: "This customer used to order every month, and nothing for three months. Shall I prepare a message?",
      titre: "Keep a customer",
      texte: "Before they go elsewhere.",
    },
    {
      question: "This customer pays later and later. Shall I send their reminders sooner?",
      titre: "Get paid sooner",
      texte: "Before being late becomes a habit.",
    },
  ],
};

export const DECIDE = {
  pastille: "05 — It adapts",
  titre: "It works your way.",
  chapo: "Your terms, your thresholds, your approvals: it takes your rules as they are. You choose what goes out on its own and what waits for your approval.",
  liste: "Your rules",
  seul: "Do it alone",
  valider: "Prepare for approval",
  lignes: [
    { tache: "Payments received allocated to their invoices", mode: "seul" as const },
    { tache: "Today's follow-ups, at day 10 instead of day 15", mode: "valider" as const },
    { tache: "Selling prices updated when a supplier raises theirs", mode: "valider" as const },
    { tache: "Replies to customer emails", mode: "valider" as const },
  ],
};

/* Les lignes « Avant / Avec Omega » (la clé CONSEIL est celle que lit
   Sections.tsx : colonnes.cabinet = « Avant », colonnes.omega = « Avec Omega »). */
export const CONSEIL = {
  pastille: "06 — It blends into the company",
  titre: "It becomes the way you work.",
  suite: "With nothing to relearn.",
  chapo: "The same tasks, the same people, the same rules. But the work is done, prepared or checked before you think of it.",
  colonnes: { cabinet: "Before", omega: "With Omega" },
  lignes: [
    { critere: "Banking", cabinet: "Statements downloaded and reconciled by hand.", omega: "Statements arrive on their own, and matches are suggested." },
    { critere: "Follow-ups", cabinet: "Done by hand, when someone thinks of it.", omega: "Today's list is ready, every morning." },
    { critere: "Emails", cabinet: "Read and answered one by one.", omega: "Sorted as they arrive, with a reply ready." },
    { critere: "Prices", cabinet: "Worked out by hand, the margin estimated.", omega: "Worked out from the cost price, the margin known." },
    { critere: "A question", cabinet: "A spreadsheet to build, an export to ask for.", omega: "Asked in one sentence, answered from your data." },
  ],
};

export const MATIN = {
  pastille: "07 — Every morning",
  titre: "Every morning, the daily briefing.",
  chapo: "What it handled overnight, and what it suggests today.",
  fait: "Done overnight",
  faits: ["Bank statements received, matches suggested", "Today's follow-ups prepared", "Emails sorted, replies ready"],
  propose: "To decide",
  propositions: [
    "Update a supplier's prices",
    "Contact two customers who stopped ordering",
    "Check an invoice received twice",
  ],
};

export const MAIN = {
  pastille: "Control",
  titre: "You stay in control.",
  chapo: "Each message goes out on its own or waits for your approval, as you choose. Journal entries and payments always wait for a click. Everything is recorded.",
  etapes: [
    { titre: "Omega prepares", texte: "The entry, the message or the payment." },
    { titre: "A person approves", texte: "Except the messages you let go out." },
    { titre: "The action is recorded", texte: "With who did it." },
  ],
};

export const APPEL = {
  titre: "It all starts with a call.",
  suite: "One hour, on us.",
  bouton: "Book a call",
};
