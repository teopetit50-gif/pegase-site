/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/agents-ia/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /agents-ia — tous les textes (23/12/2026)

   La page qui répond à « agent IA pour PME » : ce qu'un agent fait, ce
   qu'il ne fait pas, par quoi commencer. Règles : aucun prix, aucune
   société nommée, aucun chiffre qu'on ne peut pas prouver. L'exemple de la
   relance reprend, ligne pour ligne, l'écran posé à côté.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/en/reserver-un-audit";

export const HEROS = {
  pastille: "AI agents",
  titre: "AI agents for your business.",
  suite: "They prepare, you approve.",
  chapo:
    "An AI agent is a program that carries out an office task from start to finish, following your rules, and hands it to you for approval.",
  bouton: "Book a call",
  ecran: {
    src: "/erx/ecrans/garantie-validation.webp",
    l: 2292,
    h: 1442,
    alt: "The list of messages prepared by the agents: an invoice follow-up, a message to a customer, a quote follow-up and bank fees. Each one stays a draft until it is approved.",
  },
};

export const TACHES = {
  pastille: "What they do",
  titre: "Four office tasks.",
  suite: "What the agent prepares, what you approve.",
  legende: "The tasks given to AI agents, what each agent prepares and what you approve",
  colonnes: ["The task", "The agent prepares", "You approve"],
  lignes: [
    {
      nom: "Chase overdue invoices",
      href: "/en/offres/relances-impayes",
      agent: "A message for each overdue invoice, based on the delay and the customer's history, with the invoice attached.",
      vous: "The message, or your correction.",
    },
    {
      nom: "Enter supplier invoices",
      href: "/en/offres/factures-fournisseurs",
      agent: "The invoice read, its amounts checked, and the document filed.",
      vous: "The entry, before it reaches accounting.",
    },
    {
      nom: "Answer customers",
      href: "/en/offres/demandes-clients",
      agent: "The reply to the email or WhatsApp message, with what your company actually knows.",
      vous: "The reply, before it goes out.",
    },
    {
      nom: "Get back in touch with inactive customers",
      href: "/en/offres/nouvelles-affaires",
      agent: "The list of customers who no longer order, and a message based on their last purchase.",
      vous: "Which customers to contact, and the message.",
    },
  ],
  autre: "Another task comes back every week?",
  autreLien: { texte: "We build the agent to order", href: "/en/sur-mesure" },
};

export const EXEMPLE = {
  pastille: "An example",
  titre: "One follow-up, from morning to send.",
  suite: "Sample data.",
  etapes: [
    { titre: "It reads", texte: "Invoice FAC-0412 was due on December 2. The bank has received no payment." },
    { titre: "It checks", texte: "This is the customer's first reminder, and they are not on your exclusion list." },
    { titre: "It writes", texte: "A short, courteous message, with the invoice attached." },
    { titre: "You approve", texte: "You read it, correct it if needed, and send it. The action is recorded in the log." },
  ],
  ecran: {
    src: "/erx/ecrans/survol-relance.webp",
    l: 1800,
    h: 1440,
    alt: "A follow-up prepared by the agent: the invoice ten days overdue, the reason for the follow-up, the message written with the invoice attached, and the buttons to approve, edit or reject.",
  },
};

export const LIMITES = {
  pastille: "Your decisions",
  titre: "What an agent does not do.",
  suite: "These decisions stay with you.",
  liste: [
    { titre: "Set a price", texte: "It applies your rates and your discounts. It does not make any up." },
    { titre: "Pay", texte: "It prepares and flags. You make the transfer yourself." },
    { titre: "Write to an excluded customer", texte: "You keep the list. It contacts no customer who is on it." },
  ],
  note: "At first, you review everything. Then you set a threshold: below it, messages go out on their own. Accounting is always approved by a person.",
};

export const COMMENCER = {
  pastille: "Get started",
  titre: "Where to start.",
  suite: "One task is enough.",
  etapes: [
    { titre: "Pick one task", texte: "The one that comes back every week and that everyone puts off. Most often, payment follow-ups." },
    { titre: "Use your real data", texte: "Your invoices, your customers, your messages. A trial on made-up data proves nothing." },
    { titre: "Compare, then expand", texte: "The agent works alongside your usual way of doing things. Once it does as well, you hand it more." },
  ],
};

export const QUESTIONS = {
  pastille: "Questions",
  titre: "Your questions about AI agents.",
  liste: [
    {
      q: "How is it different from a chatbot?",
      r: "A chatbot answers a question. An agent does the task: it reads the invoice, prepares the follow-up and waits for your approval.",
    },
    {
      q: "Can an AI agent make mistakes?",
      r: "Yes, just like a person. So every action comes with its reason and its documents, and you review everything at first.",
    },
    {
      q: "Does an agent replace someone?",
      r: "No. The person keeps their role, without having to maintain the list or write every message.",
    },
    {
      q: "Where does our data go?",
      r: "It is stored in Paris, France, encrypted, in a space reserved for your company. It is never used to train a model.",
    },
  ],
  /* cette réponse porte un lien : elle est composée dans la page */
  logiciel: {
    q: "Do we need to change software?",
    r: "No. The agents are installed alongside the software you keep, or with a new one.",
    lien: { texte: "Keep or replace your software", href: "/en/garder-ou-remplacer" },
  },
};

export const APPEL = {
  titre: "It all starts with a call.",
  suite: "One hour, on us.",
  chapo: "You walk us through your day. We leave with the first tasks to hand to the agents.",
};
