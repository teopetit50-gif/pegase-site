/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/integrations.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /integrations — métadonnées des outils (30/07/2026)

   Page de référence : ocoya.com/integrations. Les 28 marques et leurs logos
   vivent déjà dans components/offres/MediaMoteurs (tableau OUTILS, tiré de
   simple-icons) ; ce fichier n'ajoute que ce que la fiche affiche en plus du
   logo — la famille et la phrase de raccordement.

   Rien d'inventé : chaque phrase décrit ce qu'un moteur fait réellement de
   l'outil (lire, écrire, déclencher). Un outil sans entrée ici tombe sur la
   famille « Autres » et n'affiche pas de phrase — il ne faut donc jamais
   inventer pour combler.
   ══════════════════════════════════════════════════════════════════════ */

export type Famille =
  | "Messaging"
  | "Spreadsheet & database"
  | "Files"
  | "Payment"
  | "E-commerce"
  | "Calendar"
  | "Accounting"
  | "Automation"
  | "Project & CRM"
  | "Forms"
  | "Social media"
  | "Website";

/* Ordre d'affichage des familles dans le filtre et la grille. */
export const FAMILLES_OUTILS: Famille[] = [
  "Messaging",
  "Spreadsheet & database",
  "Files",
  "Payment",
  "E-commerce",
  "Calendar",
  "Accounting",
  "Automation",
  "Project & CRM",
  "Forms",
  "Social media",
  "Website",
];

type Fiche = { famille: Famille; role: string };

/* Clé = le `title` exact de simple-icons (voir OUTILS dans MediaMoteurs). */
export const OUTIL_INFOS: Record<string, Fiche> = {
  Gmail: {
    famille: "Messaging",
    role: "The agent reads incoming threads, writes the follow-ups and leaves them as drafts in your mailbox. Sending stays in your teams' hands.",
  },
  WhatsApp: {
    famille: "Messaging",
    role: "Requests received outside opening hours have their reply drafted. It goes out on its own if you've allowed it, otherwise after your approval.",
  },
  Telegram: {
    famille: "Messaging",
    role: "Notification channel: the morning briefing and alerts about large late payments arrive where your teams already look.",
  },
  "Google Sheets": {
    famille: "Spreadsheet & database",
    role: "If you track your invoices in a spreadsheet, the agent reads the due dates there and records the status of each follow-up.",
  },
  Airtable: {
    famille: "Spreadsheet & database",
    role: "Same role as a spreadsheet, with views by status, useful when several departments track the same receivables.",
  },
  Notion: {
    famille: "Spreadsheet & database",
    role: "Knowledge base for the customer requests agent: opening hours, prices, terms. It finds its answers there instead of making them up.",
  },
  "Google Drive": {
    famille: "Files",
    role: "Filed documents dropped off: every supplier invoice read is filed by sender and by month, ready for accounting.",
  },
  Dropbox: {
    famille: "Files",
    role: "Same document filing, when your folders already live there.",
  },
  Stripe: {
    famille: "Payment",
    role: "The agent reads incoming payments and stops following up a paid invoice, which avoids one reminder too many.",
  },
  PayPal: {
    famille: "Payment",
    role: "Same reading of payments, for businesses that invoice through this channel.",
  },
  Shopify: {
    famille: "E-commerce",
    role: "The inactive customers agent reads the order history to spot customers who no longer buy and rank them by value and recency.",
  },
  WooCommerce: {
    famille: "E-commerce",
    role: "Same reading of order history, for online stores running on WordPress.",
  },
  "Google Calendar": {
    famille: "Calendar",
    role: "The customer requests agent suggests slots that are really free and books the appointment, if you've allowed it.",
  },
  Calendly: {
    famille: "Calendar",
    role: "When appointment booking already goes through it, the agent connects to it rather than opening a second channel.",
  },
  "Google Meet": {
    famille: "Calendar",
    role: "Video link generated when the appointment is confirmed, attached to the reminder message.",
  },
  Zoom: {
    famille: "Calendar",
    role: "Same link generation, for businesses already using it.",
  },
  QuickBooks: {
    famille: "Accounting",
    role: "After your approval, the invoices read arrive there with their amount, VAT and supplier, with no re-entry.",
  },
  Sage: {
    famille: "Accounting",
    role: "Same invoice transfer, in the format Sage expects.",
  },
  /* ⚠ 14/08/2026 — la fiche n8n a été RETIRÉE. Elle disait « le socle sur
     lequel tournent les moteurs » : c'était nommer notre outil interne sur
     une page publique. Nos automatisations ne se nomment pas ; seuls les
     outils du client figurent ici. Ne pas la remettre. */
  Zapier: {
    famille: "Automation",
    role: "A bridge to other tools, when they aren't connected directly.",
  },
  Trello: {
    famille: "Project & CRM",
    role: "Every unanswered follow-up can open a card for the team to handle.",
  },
  Asana: {
    famille: "Project & CRM",
    role: "Same escalation of files that need handling by hand, when tracking goes through it.",
  },
  HubSpot: {
    famille: "Project & CRM",
    role: "Replies from re-contacted customers are ranked by level of interest and written to the contact record.",
  },
  /* clé « MailChimp » avec un C majuscule : c'est le `title` exact de
     simple-icons, et la fiche était silencieusement écartée sans lui */
  MailChimp: {
    famille: "Project & CRM",
    role: "Messages to inactive customers go out under your brand, approved by you or authorized in advance. Opens and unsubscribes are tracked.",
  },
  Typeform: {
    famille: "Forms",
    role: "A form response reaches the agent, which files it and prepares what comes next.",
  },
  "Google Forms": {
    famille: "Forms",
    role: "Same trigger, for businesses that already collect this way.",
  },
  Facebook: {
    famille: "Social media",
    role: "Posts scheduled at peak audience times, from the editorial calendar approved with you.",
  },
  Instagram: {
    famille: "Social media",
    role: "Same scheduling, adapted to the network's format.",
  },
  WordPress: {
    famille: "Website",
    role: "Requests received through the website form reach the customer requests agent, like any other request.",
  },
};

/* Ce que les quatre paquets qui s'installent consomment réellement. */
export const MOTEUR_OUTILS = [
  {
    system: "CASHD",
    slug: "relances-impayes",
    role: "Unanswered quotes and overdue invoices",
    outils: ["Gmail", "Google Sheets", "Stripe", "WhatsApp"],
  },
  {
    system: "REPUT",
    slug: "demandes-clients",
    role: "Replies at any hour and review requests",
    outils: ["WhatsApp", "Gmail", "Google Calendar", "Notion"],
  },
  {
    system: "FILED",
    slug: "factures-fournisseurs",
    role: "Read, checked, filed",
    outils: ["Gmail", "Google Drive", "QuickBooks", "Sage"],
  },
  {
    system: "OFFLOAD",
    slug: "nouvelles-affaires",
    role: "Contacted one by one, ranked by value",
    /* « MailChimp » : même casse que le `title` de simple-icons et que la
       clé d'OUTIL_INFOS plus haut, sans quoi le logo saute au rendu. */
    outils: ["Shopify", "Google Sheets", "MailChimp", "Gmail"],
  },
];

/* Les quatre étapes du raccordement — développement propre à Omega, la
   référence n'a pas cette section. */
export const RACCORDEMENT = [
  {
    n: "01",
    titre: "We list your tools",
    texte:
      "During the audit, we list the tools your teams really use, and the data to bring over if Omega becomes your ERX.",
  },
  {
    n: "02",
    titre: "Omega reads before it writes",
    texte:
      "Omega starts by reading: invoices, history, conversation threads. Nothing is written or sent before you've checked it.",
  },
  {
    n: "03",
    titre: "Your teams decide what goes out",
    texte:
      "The agents prepare each action. Your teams send it, correct it or drop it, then allow certain messages to go out on their own.",
  },
  {
    n: "04",
    titre: "Your data stays yours",
    texte:
      "Each business has its own encrypted space, separate from the others. If you stop, you receive the full export and we delete the space at your request.",
  },
];
