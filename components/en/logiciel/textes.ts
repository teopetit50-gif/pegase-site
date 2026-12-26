/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres, la page « Logiciel » — textes (24/12/2026)

   L'ordre des blocs vient de vesence.com/platform, le dessin est celui de
   la charte (voir app/offres/page.tsx). Les mots viennent d'Omega : ceux de l'ancienne page (commit 22dfa2f,
   components/offres-archi) et des onglets de /gestion, resserrés à la
   longueur des leurs. Les écrans sont sur données d'exemple
   (outils/ecrans-erx).
   ══════════════════════════════════════════════════════════════════════ */

export const LIENS = {
  audit: "/en/reserver-un-audit",
  erx: "/en/erx",
  surMesure: "/en/sur-mesure",
  agents: "/en/agents-ia",
  donnees: "/en/vos-donnees",
};

export const HERO = {
  pastille: "Software",
  marque: "Omega.",
  titre: "One ERX.",
  texte:
    "Sales, purchasing, stock, banking, accounting and documents, on the same data. Agents handle the day's follow-ups and data entry.",
  bouton: "Book a call",
  comprendre: "Understand the ERX",
  vues: [
    {
      nom: "Today",
      src: "/produit/tableau-de-bord.webp",
      alt: "Example of Omega's Today view, with sample data: sales, banking, decisions to approve and actions taken overnight.",
    },
    {
      nom: "Inbox",
      src: "/offres/ecrans/boite-mail.webp",
      alt: "Example of Omega's Inbox: each message received, what the agent did with it, and the two replies waiting for your approval.",
    },
    {
      nom: "Collections",
      src: "/erx/ecrans/enonce-logiciel.webp",
      alt: "Example of Omega's Collections view: invoices coming due and overdue, and the follow-ups prepared by the agents.",
    },
  ],
  pause: "Pause",
  lecture: "Play",
  exemple: "Screens with sample data",
};

export const QUESTION = {
  pastille: "Your tools",
  titre: "Connected to the tools",
  suite: "you keep.",
  texte:
    "We connect Omega to your tools and bring over the data from your old software. Then you ask your questions in your own words.",
  exemple: "Sample data",
  echanges: [
    { q: "How many invoices are unpaid?", r: "7 invoices, for €14,630.00. Three are overdue." },
    { q: "Which items have dropped below their threshold?", r: "The water pump and the 20 mm brass fitting. The order is ready." },
    { q: "Who hasn't replied to their quote?", r: "Garage du Lac, quote for €2,214.40. They've already had one follow-up." },
  ],
};

export type Module = {
  id: string;
  nom: string;
  fort: string;
  texte: string;
  lien: { libelle: string; href: string };
  alt: string;
};

export const MODULES = {
  etiquette: "Inside the software",
  titre: "Every module you need.",
  suite: "The same data.",
  sommaire: "The modules",
  liste: [
    {
      id: "ventes",
      nom: "Sales",
      fort: "From quote to payment.",
      texte: "An approved sale updates stock and accounting.",
      lien: { libelle: "See follow-ups", href: "/en/agents-ia#relances" },
      alt: "Example of the Sales module: quotes, their amount and status, from draft to invoice.",
    },
    {
      id: "achats",
      nom: "Purchasing",
      fort: "From order to invoice.",
      texte: "A delivery received updates stock, and the invoice is matched to its order.",
      lien: { libelle: "See invoices", href: "/en/agents-ia#factures" },
      alt: "Example of the Purchasing module: supplier orders, their date and status, from suggestion to matched invoice.",
    },
    {
      id: "stock",
      nom: "Inventory",
      fort: "Every item, by warehouse.",
      texte: "Sales and purchases record their movements there, with no re-entry. Below the threshold, an order is suggested.",
      lien: { libelle: "See the software", href: "/en/gestion" },
      alt: "Example of the Stock module: items by warehouse, their threshold, and two items below it with an order prepared.",
    },
    {
      id: "banque",
      nom: "Banking",
      fort: "A document for every statement line.",
      texte: "Omega suggests the match, and you see what will come in and go out over the next thirty days.",
      lien: { libelle: "See the software", href: "/en/gestion" },
      alt: "Example of the Banking module: the balance, what is still to collect and to pay, and transactions matched to their invoice.",
    },
    {
      id: "comptabilite",
      nom: "Accounting",
      fort: "Always approved by a person.",
      texte: "Sales and purchases post their entries there, and Omega tracks your VAT.",
      lien: { libelle: "See the software", href: "/en/gestion" },
      alt: "Example of the Accounting module: the month's VAT and the entries, three of them waiting for approval.",
    },
    {
      id: "documents",
      nom: "Documents",
      fort: "Renamed and filed on arrival.",
      texte: "Invoice, delivery note or statement: each document joins its customer's or supplier's folder.",
      lien: { libelle: "See what it reads", href: "/il-analyse" },
      alt: "Example of documents received: their new name, their original name and the folder they are filed in.",
    },
    {
      id: "catalogue",
      nom: "Agents",
      fort: "You set what goes out on its own.",
      texte: "Below your threshold, it goes out on its own. Above it, a person approves. Every action is logged.",
      lien: { libelle: "See the agents", href: "/en/agents-ia" },
      alt: "Example of the decision log: three messages prepared by the agents are waiting for your approval, followed by the list of what has been decided.",
    },
  ] as Module[],
  agents: [
    { nom: "Follow-ups", texte: "Unanswered quotes and overdue invoices", href: "/en/agents-ia#relances" },
    { nom: "Inactive customers", texte: "Getting back in touch with past customers", href: "/en/agents-ia#clients-inactifs" },
    { nom: "Customer requests", texte: "A reply to every request, at any hour", href: "/en/agents-ia#demandes" },
    { nom: "Supplier invoices", texte: "Every invoice read, checked and forwarded", href: "/en/agents-ia#factures" },
  ],
  surMesure: {
    titre: "Missing a module?",
    suite: "We build it into your ERX.",
    bouton: "Explore custom builds",
  },
};

export const POURQUOI = {
  etiquette: "Why",
  titre: "One database.",
  texte:
    "Sales, stock and accounting read the same figures. Nothing to install: Omega opens in the browser, at the office, in the warehouse or at a customer's.",
  outils: [
    { nom: "Gmail", logo: "gmail" },
    { nom: "WhatsApp", logo: "whatsapp" },
    { nom: "Drive", logo: "drive" },
    { nom: "Sheets", logo: "sheets" },
    { nom: "Calendar", logo: "agenda" },
    { nom: "Sage", logo: "sage" },
    { nom: "QuickBooks", logo: "quickbooks" },
    { nom: "Shopify", logo: "shopify" },
    { nom: "Stripe", logo: "stripe" },
    { nom: "Notion", logo: "notion" },
  ],
  modules: ["Sales", "Purchasing", "Inventory", "Banking", "Accounting", "Documents"],
  pause: "Pause",
  lecture: "Play",
};

export const PAROLE = {
  phrase: "The number missing at month end is an unanswered quote or an invoice nobody followed up.",
  titre: "The problem the agents solve",
  texte: "Requests come in faster than they get handled. Follow-ups depend on a single person.",
  lien: "See what they take over",
};

export const APPEL = {
  titre: "It all starts with a call.",
  texte: "One hour, on us.",
  bouton: "Book a call",
};
