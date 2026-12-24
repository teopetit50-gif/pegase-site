/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/connecteurs.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /integrations — le catalogue des connecteurs (29/11/2026)

   Teo, 29/11 : « refais la page intégration complète avec tous les
   connecteurs d'Omega ». Ce fichier remplace, pour /integrations seule, les
   28 outils de lib/integrations.ts (qui reste en place : /offres/sur-mesure
   et ses panneaux lisent encore OUTIL_INFOS).

   CE QUI FAIT FOI. Règle de vente du 14/11/2026 (mémoire
   `vendre-sans-distinguer-existant-et-sur-mesure`) : tout ce qu'Omega peut
   livrer s'écrit comme « ce que vous recevez », sans drapeau « prêt » ou
   « en préparation », et chaque support dit que l'outil absent se raccorde
   sur mesure. Le catalogue ne retient donc que des outils qui ouvrent leurs
   données (API publique, webhooks, export) : chaque ligne est un
   raccordement qu'on sait construire, et chaque phrase dit ce que les
   agents font de l'outil (lire, préparer, mettre à jour).

   GARDE-FOUS.
   • Seuls les outils DU CLIENT figurent ici. Aucun outil de notre propre
     pile (automatisations, base de données, fournisseur de modèles) : voir
     la mémoire `jamais-nommer-nos-outils-sur-le-site`. Les bases SQL sont
     dites en mots, dans la section « sur mesure », jamais par une marque.
   • Aucun nom de code d'agent (CASHD, FILED…) : ils sont sortis du site
     le 26/11. On écrit « Omega » ou « les agents ».
   • Logo : `simple-icons` quand la marque y figure. Sinon un SIGLE
     typographique — on ne dessine pas le logo d'une marque qu'on n'a pas
     (methode-site, règles maison : « un mot-symbole tient la composition
     et n'engage rien »).
   • Un rôle tient en une ou deux lignes de carte (≤ 110 signes).
   ══════════════════════════════════════════════════════════════════════ */

import type { SimpleIcon } from "simple-icons";
import {
  siAircall,
  siAirtable,
  siAsana,
  siBox,
  siBrevo,
  siCaldotcom,
  siCalendly,
  siClickup,
  siDropbox,
  siFacebook,
  siGmail,
  siGoogle,
  siGoogleads,
  siGooglecalendar,
  siGooglechat,
  siGoogledocs,
  siGoogledrive,
  siGoogleforms,
  siGooglemeet,
  siGooglesheets,
  siHubspot,
  siInstagram,
  siIntercom,
  siJira,
  siMailchimp,
  siMake,
  siMessenger,
  siNotion,
  siOdoo,
  siPaypal,
  siPrestashop,
  siQuickbooks,
  siRevolut,
  siSage,
  siSap,
  siShopify,
  siSquarespace,
  siStripe,
  siTelegram,
  siTiktok,
  siTrello,
  siTripadvisor,
  siTrustpilot,
  siTypeform,
  siWebflow,
  siWhatsapp,
  siWix,
  siWoocommerce,
  siWordpress,
  siXero,
  siYoutube,
  siZapier,
  siZendesk,
  siZoho,
  siZoom,
} from "simple-icons";

/* Ordre d'affichage des familles dans le filtre. */
export const FAMILLES_CONNECTEURS = [
  "Messaging and telephony",
  "Spreadsheets and files",
  "Accounting and invoicing",
  "Banking and payments",
  "ERP and operations",
  "CRM and sales",
  "E-commerce and shipping",
  "Calendar and video calls",
  "Projects and tasks",
  "Customer support",
  "Email marketing and advertising",
  "Social media and reviews",
  "Forms and e-signature",
  "HR and payroll",
  "Website and automation",
] as const;

export type FamilleConnecteur = (typeof FAMILLES_CONNECTEURS)[number];

export type Connecteur = {
  nom: string;
  famille: FamilleConnecteur;
  role: string;
  /* le logo officiel quand simple-icons l'a, sinon `sigle` */
  icone?: SimpleIcon;
  sigle?: string;
  /* dans la sélection « Essentiels » affichée par défaut */
  essentiel?: boolean;
  /* ce qu'un visiteur peut taper pour le trouver sans connaître le nom */
  motsCles?: string;
};

const MESSAGERIE: Connecteur[] = [
  {
    nom: "Gmail",
    icone: siGmail,
    essentiel: true,
    famille: "Messaging and telephony",
    role: "Omega reads incoming threads, prepares replies and follow-ups, and puts them in your drafts.",
    motsCles: "google workspace mail e-mail courriel",
  },
  {
    nom: "Outlook",
    sigle: "O",
    essentiel: true,
    famille: "Messaging and telephony",
    role: "Microsoft inbox, calendar and contacts: Omega reads, prepares and files without changing your habits.",
    motsCles: "microsoft 365 office exchange mail e-mail courriel",
  },
  {
    nom: "IMAP email",
    sigle: "@",
    famille: "Messaging and telephony",
    role: "French host, company server or your own domain name: any IMAP mailbox can be connected.",
    motsCles: "mail e-mail courriel ovh ionos orange free smtp",
  },
  {
    nom: "WhatsApp Business",
    icone: siWhatsapp,
    essentiel: true,
    famille: "Messaging and telephony",
    role: "Replies to requests at any hour, and handover to your teams as soon as a question goes beyond the scope.",
    motsCles: "whatsapp instant messaging meta",
  },
  {
    nom: "Telegram",
    icone: siTelegram,
    famille: "Messaging and telephony",
    role: "Alerts and morning briefing, where your teams already look.",
  },
  {
    nom: "Slack",
    sigle: "Sl",
    famille: "Messaging and telephony",
    role: "The agents post their alerts in the right channel and wait for your go-ahead to act.",
  },
  {
    nom: "Microsoft Teams",
    sigle: "Tm",
    famille: "Messaging and telephony",
    role: "Approvals, alerts and daily summary in your teams' channels.",
    motsCles: "teams microsoft 365 office",
  },
  {
    nom: "Messenger",
    icone: siMessenger,
    famille: "Messaging and telephony",
    role: "Messages from your Facebook page enter the same flow as other requests.",
    motsCles: "facebook meta",
  },
  {
    nom: "Google Chat",
    icone: siGooglechat,
    famille: "Messaging and telephony",
    role: "Alerts and approval requests in your teams' Google spaces.",
    motsCles: "google workspace",
  },
  {
    nom: "Aircall",
    icone: siAircall,
    famille: "Messaging and telephony",
    role: "Every missed call becomes a tracked request, with a call-back or a written reply prepared.",
    motsCles: "phone call switchboard",
  },
  {
    nom: "Ringover",
    sigle: "Rg",
    famille: "Messaging and telephony",
    role: "Calls, voicemails and text messages come into Omega, linked to the right customer.",
    motsCles: "phone call switchboard",
  },
  {
    nom: "SMS",
    sigle: "SMS",
    famille: "Messaging and telephony",
    role: "Appointment reminders and short follow-ups, sent under your company's name.",
    motsCles: "sms text phone mobile",
  },
];

const TABLEURS: Connecteur[] = [
  {
    nom: "Google Sheets",
    icone: siGooglesheets,
    essentiel: true,
    famille: "Spreadsheets and files",
    role: "Omega reads your tracking spreadsheets and writes back the status of each file, line by line.",
    motsCles: "spreadsheet google workspace",
  },
  {
    nom: "Excel",
    sigle: "X",
    essentiel: true,
    famille: "Spreadsheets and files",
    role: "Omega reads your files and keeps them up to date, or brings them into the ERX the day you switch over.",
    motsCles: "spreadsheet microsoft 365 office xlsx csv",
  },
  {
    nom: "Airtable",
    icone: siAirtable,
    famille: "Spreadsheets and files",
    role: "Your bases and their views by status feed the agents and receive their updates.",
    motsCles: "database",
  },
  {
    nom: "Notion",
    icone: siNotion,
    famille: "Spreadsheets and files",
    role: "Your knowledge base becomes the source of replies: opening hours, prices, terms.",
    motsCles: "wiki documentation",
  },
  {
    nom: "Google Docs",
    icone: siGoogledocs,
    famille: "Spreadsheets and files",
    role: "Quotes, reports and letters drafted from your own templates.",
    motsCles: "word processing google workspace",
  },
  {
    nom: "Google Drive",
    icone: siGoogledrive,
    famille: "Spreadsheets and files",
    role: "Every document received is filed by sender and by month, ready for accounting.",
    motsCles: "storage folders documents google workspace",
  },
  {
    nom: "OneDrive",
    sigle: "OD",
    famille: "Spreadsheets and files",
    role: "Documents received dropped into your OneDrive folders, filed by sender and by month.",
    motsCles: "storage folders documents microsoft 365",
  },
  {
    nom: "SharePoint",
    sigle: "SP",
    famille: "Spreadsheets and files",
    role: "Documents filed in the right place, with access rights already in place.",
    motsCles: "storage intranet documents microsoft 365",
  },
  {
    nom: "Dropbox",
    icone: siDropbox,
    famille: "Spreadsheets and files",
    role: "Your shared folders receive the filed documents, without changing your folder structure.",
    motsCles: "storage folders documents",
  },
  {
    nom: "Box",
    icone: siBox,
    famille: "Spreadsheets and files",
    role: "Documents dropped and filed in your teams' spaces.",
    motsCles: "storage folders documents",
  },
];

const COMPTABILITE: Connecteur[] = [
  {
    nom: "Pennylane",
    sigle: "P",
    essentiel: true,
    famille: "Accounting and invoicing",
    role: "Supplier invoices checked and forwarded, payments read to update follow-ups.",
    motsCles: "comptable expert-comptable",
  },
  {
    nom: "Sage",
    icone: siSage,
    famille: "Accounting and invoicing",
    role: "Documents sent in the expected format, with no re-entry; entries and customer balances read directly.",
    motsCles: "accounting sage 100 ciel",
  },
  {
    nom: "QuickBooks",
    icone: siQuickbooks,
    famille: "Accounting and invoicing",
    role: "Invoices, payments and suppliers synced, attachments included.",
    motsCles: "accounting intuit",
  },
  {
    nom: "Xero",
    icone: siXero,
    famille: "Accounting and invoicing",
    role: "Supplier invoices forwarded with their document, payments read to track each balance.",
    motsCles: "comptable",
  },
  {
    nom: "Axonaut",
    sigle: "Ax",
    famille: "Accounting and invoicing",
    role: "Quotes, invoices and follow-ups tracked in Omega, with no double entry.",
    motsCles: "invoicing management",
  },
  {
    nom: "Chorus Pro",
    sigle: "CP",
    famille: "Accounting and invoicing",
    role: "Submission and tracking of invoices sent to the public sector.",
    motsCles: "e-invoicing government administration public procurement",
  },
];

const BANQUE: Connecteur[] = [
  {
    nom: "Qonto",
    sigle: "Q",
    essentiel: true,
    famille: "Banking and payments",
    role: "Every transfer received is matched to its invoice, which immediately leaves the follow-up list.",
    motsCles: "bank business account transfer",
  },
  {
    nom: "Stripe",
    icone: siStripe,
    essentiel: true,
    famille: "Banking and payments",
    role: "Payments read in real time, a payment link attached to every follow-up.",
    motsCles: "online card payment",
  },
  {
    nom: "PayPal",
    icone: siPaypal,
    famille: "Banking and payments",
    role: "Payments received matched to orders and invoices.",
    motsCles: "online payment",
  },
  {
    nom: "GoCardless",
    sigle: "GC",
    famille: "Banking and payments",
    role: "Direct debits tracked, failures spotted and a follow-up prepared the same day.",
    motsCles: "direct debit sepa subscription",
  },
  {
    nom: "Mollie",
    sigle: "Mo",
    famille: "Banking and payments",
    role: "Online payments matched to invoices and orders.",
    motsCles: "online card payment",
  },
  {
    nom: "SumUp",
    sigle: "SU",
    famille: "Banking and payments",
    role: "Payments taken at the terminal feed into the day's revenue.",
    motsCles: "card terminal point of sale pos",
  },
  {
    nom: "Revolut Business",
    icone: siRevolut,
    famille: "Banking and payments",
    role: "Account movements read to match payments and invoices.",
    motsCles: "bank business account transfer",
  },
];

const ERP: Connecteur[] = [
  {
    nom: "Odoo",
    icone: siOdoo,
    famille: "ERP and operations",
    role: "The agents connect to it. And the day you move to Omega, we bring over your data.",
    motsCles: "erp management",
  },
  {
    nom: "SAP",
    icone: siSap,
    famille: "ERP and operations",
    role: "Orders, invoices and stock read in SAP, actions prepared by the agents.",
    motsCles: "erp management business one s/4hana",
  },
  {
    nom: "Microsoft Dynamics 365",
    sigle: "D",
    famille: "ERP and operations",
    role: "Customers, sales and invoices synced with Omega's agents.",
    motsCles: "erp crm management microsoft navision business central",
  },
  {
    nom: "NetSuite",
    sigle: "NS",
    famille: "ERP and operations",
    role: "Balances, orders and suppliers read to follow up and file at the right time.",
    motsCles: "erp management oracle",
  },
  {
    nom: "Cegid",
    sigle: "Cg",
    famille: "ERP and operations",
    role: "Accounting and sales data read, or brought over if Omega becomes your ERX.",
    motsCles: "erp management accounting",
  },
];

const CRM: Connecteur[] = [
  {
    nom: "HubSpot",
    icone: siHubspot,
    essentiel: true,
    famille: "CRM and sales",
    role: "Every reply from a prospect is ranked by level of interest and written to the contact record.",
    motsCles: "crm prospecting",
  },
  {
    nom: "Salesforce",
    sigle: "SF",
    famille: "CRM and sales",
    role: "Accounts, opportunities and activities updated by the agents, with no data entry.",
    motsCles: "crm prospecting",
  },
  {
    nom: "Pipedrive",
    sigle: "Pd",
    famille: "CRM and sales",
    role: "Every exchange moves the deal to the right stage of the pipeline.",
    motsCles: "crm prospecting",
  },
  {
    nom: "Zoho CRM",
    icone: siZoho,
    famille: "CRM and sales",
    role: "Contacts and deals completed with every exchange handled by Omega.",
    motsCles: "crm prospecting",
  },
  {
    nom: "Sellsy",
    sigle: "Sy",
    famille: "CRM and sales",
    role: "Unanswered quotes followed up, deals and invoices kept up to date.",
    motsCles: "crm quotes invoicing",
  },
  {
    nom: "folk",
    sigle: "fk",
    famille: "CRM and sales",
    role: "Your contact lists feed the follow-ups and receive their replies.",
    motsCles: "crm contacts",
  },
];

const ECOMMERCE: Connecteur[] = [
  {
    nom: "Shopify",
    icone: siShopify,
    essentiel: true,
    famille: "E-commerce and shipping",
    role: "Omega reads the order history, spots inactive customers and ranks them by value.",
    motsCles: "online store e-commerce",
  },
  {
    nom: "WooCommerce",
    icone: siWoocommerce,
    famille: "E-commerce and shipping",
    role: "Orders from your WordPress store read to spot inactive customers and get back in touch.",
    motsCles: "online store e-commerce wordpress",
  },
  {
    nom: "PrestaShop",
    icone: siPrestashop,
    famille: "E-commerce and shipping",
    role: "Orders, customers and carts read to follow up at the right time.",
    motsCles: "online store e-commerce",
  },
  {
    nom: "Adobe Commerce",
    sigle: "AC",
    famille: "E-commerce and shipping",
    role: "Catalog, orders and customers synced with Omega.",
    motsCles: "magento online store e-commerce",
  },
  {
    nom: "Wix",
    icone: siWix,
    famille: "E-commerce and shipping",
    role: "Website orders and forms enter Omega's flow.",
    motsCles: "website online store",
  },
  {
    nom: "Amazon Seller Central",
    sigle: "Az",
    famille: "E-commerce and shipping",
    role: "Orders and buyer messages tracked in Omega, along with those from your other channels.",
    motsCles: "amazon marketplace",
  },
  {
    nom: "Sendcloud",
    sigle: "Sc",
    famille: "E-commerce and shipping",
    role: "Labels and shipment tracking linked to each order.",
    motsCles: "shipping transport parcels logistics",
  },
  {
    nom: "Colissimo",
    sigle: "Co",
    famille: "E-commerce and shipping",
    role: "Tracking number sent to the customer, and any delay flagged as soon as the carrier records it.",
    motsCles: "la poste shipping transport parcels logistics",
  },
];

const AGENDA: Connecteur[] = [
  {
    nom: "Google Calendar",
    icone: siGooglecalendar,
    essentiel: true,
    famille: "Calendar and video calls",
    role: "Omega reads your availability, suggests free slots and puts the appointment in your calendar.",
    motsCles: "agenda rendez-vous google workspace",
  },
  {
    nom: "Calendly",
    icone: siCalendly,
    famille: "Calendar and video calls",
    role: "Your booking links stay in place, and Omega tracks every appointment booked.",
    motsCles: "calendar appointment booking",
  },
  {
    nom: "Cal.com",
    icone: siCaldotcom,
    famille: "Calendar and video calls",
    role: "Every booking is tracked in Omega, and a reminder goes out before the appointment.",
    motsCles: "calendar appointment booking",
  },
  {
    nom: "Google Meet",
    icone: siGooglemeet,
    famille: "Calendar and video calls",
    role: "Video link created on confirmation, attached to the reminder message.",
    motsCles: "video conferencing meeting",
  },
  {
    nom: "Zoom",
    icone: siZoom,
    famille: "Calendar and video calls",
    role: "Zoom meeting scheduled as soon as the appointment is confirmed, link sent with the reminder.",
    motsCles: "video conferencing meeting",
  },
];

const PROJETS: Connecteur[] = [
  {
    nom: "Trello",
    icone: siTrello,
    famille: "Projects and tasks",
    role: "Every file that needs handling by hand becomes a card, in the right list.",
    motsCles: "tasks kanban",
  },
  {
    nom: "Asana",
    icone: siAsana,
    famille: "Projects and tasks",
    role: "Tasks arising from a customer exchange arrive assigned, with their context.",
    motsCles: "tasks project management",
  },
  {
    nom: "monday.com",
    sigle: "mo",
    famille: "Projects and tasks",
    role: "Your boards move forward with every step an agent completes.",
    motsCles: "monday tasks project management",
  },
  {
    nom: "ClickUp",
    icone: siClickup,
    famille: "Projects and tasks",
    role: "Tasks opened and closed as replies come in, with no copy-pasting.",
    motsCles: "tasks project management",
  },
  {
    nom: "Jira",
    icone: siJira,
    famille: "Projects and tasks",
    role: "Customers' technical requests become complete tickets.",
    motsCles: "tickets atlassian",
  },
];

const SUPPORT: Connecteur[] = [
  {
    nom: "Zendesk",
    icone: siZendesk,
    famille: "Customer support",
    role: "Tickets sorted, replies prepared from your knowledge base.",
    motsCles: "ticket customer service after-sales",
  },
  {
    nom: "Intercom",
    icone: siIntercom,
    famille: "Customer support",
    role: "Website conversations are qualified and passed to the right person.",
    motsCles: "chat customer service",
  },
  {
    nom: "Freshdesk",
    sigle: "Fd",
    famille: "Customer support",
    role: "Tickets sorted by topic and urgency, replies prepared to approve in one click.",
    motsCles: "ticket customer service after-sales",
  },
  {
    nom: "Crisp",
    sigle: "Cr",
    famille: "Customer support",
    role: "Your website chat replies at any hour, within the limits you set.",
    motsCles: "chat customer service",
  },
  {
    nom: "Gorgias",
    sigle: "Gg",
    famille: "Customer support",
    role: "Order questions are handled with the customer's history in view.",
    motsCles: "service client sav e-commerce",
  },
];

const EMAILING: Connecteur[] = [
  {
    /* « MailChimp » est le `title` de simple-icons ; on affiche la casse
       de la marque, le logo vient de l'objet, pas du nom */
    nom: "Mailchimp",
    icone: siMailchimp,
    famille: "Email marketing and advertising",
    role: "Win-back campaigns sent under your brand, unsubscribes respected.",
    motsCles: "newsletter e-mailing",
  },
  {
    nom: "Brevo",
    icone: siBrevo,
    famille: "Email marketing and advertising",
    role: "Lists kept up to date by the agents, emails and texts sent from your account.",
    motsCles: "sendinblue newsletter e-mailing sms",
  },
  {
    nom: "Klaviyo",
    sigle: "Kl",
    famille: "Email marketing and advertising",
    role: "Segments fed by purchase history, sends triggered at the right time.",
    motsCles: "newsletter e-mailing e-commerce",
  },
  {
    nom: "ActiveCampaign",
    sigle: "Ac",
    famille: "Email marketing and advertising",
    role: "Scenarios triggered by what the agents learn about each customer.",
    motsCles: "newsletter e-mailing automatisation marketing",
  },
  {
    nom: "Google Ads",
    icone: siGoogleads,
    famille: "Email marketing and advertising",
    role: "Requests coming from your campaigns are tracked until the quote is signed.",
    motsCles: "advertising sea adwords",
  },
];

const RESEAUX: Connecteur[] = [
  {
    nom: "Google Business Profile",
    icone: siGoogle,
    essentiel: true,
    famille: "Social media and reviews",
    role: "Every review gets a reply, and all your customers are invited to leave one.",
    motsCles: "google business profile my business reviews maps",
  },
  {
    nom: "Facebook",
    icone: siFacebook,
    famille: "Social media and reviews",
    role: "Page posts scheduled, comments tracked and replies prepared.",
    motsCles: "social media meta",
  },
  {
    nom: "Instagram",
    icone: siInstagram,
    famille: "Social media and reviews",
    role: "Posts scheduled, and a reply prepared for every direct message.",
    motsCles: "social media meta",
  },
  {
    nom: "LinkedIn",
    sigle: "in",
    famille: "Social media and reviews",
    role: "Company page posts scheduled from the approved calendar.",
    motsCles: "social media",
  },
  {
    nom: "TikTok",
    icone: siTiktok,
    famille: "Social media and reviews",
    role: "Videos scheduled, comments passed on to your teams.",
    motsCles: "social media video",
  },
  {
    nom: "YouTube",
    icone: siYoutube,
    famille: "Social media and reviews",
    role: "Videos published with their description, comments tracked.",
    motsCles: "social media video",
  },
  {
    nom: "Trustpilot",
    icone: siTrustpilot,
    famille: "Social media and reviews",
    role: "Invitation to leave a review after every order, replies prepared.",
    motsCles: "customer reviews",
  },
  {
    nom: "Tripadvisor",
    icone: siTripadvisor,
    famille: "Social media and reviews",
    role: "Reviews tracked and replies prepared, for hotels and restaurants.",
    motsCles: "customer reviews hotel restaurant",
  },
];

const FORMULAIRES: Connecteur[] = [
  {
    nom: "Typeform",
    icone: siTypeform,
    famille: "Forms and e-signature",
    role: "A response triggers what comes next: qualification, acknowledgment, then follow-up.",
    motsCles: "form survey",
  },
  {
    nom: "Google Forms",
    icone: siGoogleforms,
    famille: "Forms and e-signature",
    role: "Your forms stay in place; every response triggers the acknowledgment and the follow-up.",
    motsCles: "form survey google workspace",
  },
  {
    nom: "Tally",
    sigle: "Tl",
    famille: "Forms and e-signature",
    role: "Every completed form becomes a complete file in Omega.",
    motsCles: "form survey",
  },
  {
    nom: "Jotform",
    sigle: "J",
    famille: "Forms and e-signature",
    role: "Responses and attachments brought over with no re-entry.",
    motsCles: "form survey",
  },
  {
    nom: "Yousign",
    sigle: "Ys",
    famille: "Forms and e-signature",
    role: "Quotes sent for signature, followed up until they're signed.",
    motsCles: "e-signature contract quote",
  },
  {
    nom: "DocuSign",
    sigle: "Ds",
    famille: "Forms and e-signature",
    role: "Contracts and purchase orders go out for signature; every signature updates the file.",
    motsCles: "e-signature contract",
  },
];

const RH: Connecteur[] = [
  {
    nom: "PayFit",
    sigle: "Pf",
    famille: "HR and payroll",
    role: "Absences and expense reports passed on, payroll documents filed.",
    motsCles: "payroll salaries hr",
  },
  {
    nom: "Lucca",
    sigle: "Read",
    famille: "HR and payroll",
    role: "Leave, expense reports and time read to prepare payroll.",
    motsCles: "leave expense reports hr",
  },
  {
    nom: "Factorial",
    sigle: "Fa",
    famille: "HR and payroll",
    role: "HR data synced, employee requests tracked.",
    motsCles: "hr employees",
  },
];

const SITE: Connecteur[] = [
  {
    nom: "WordPress",
    icone: siWordpress,
    famille: "Website and automation",
    role: "Every request sent through your website form opens a file in Omega.",
    motsCles: "website form",
  },
  {
    nom: "Webflow",
    icone: siWebflow,
    famille: "Website and automation",
    role: "Your website's forms and content connected to Omega.",
    motsCles: "website form",
  },
  {
    nom: "Squarespace",
    icone: siSquarespace,
    famille: "Website and automation",
    role: "Website orders and forms tracked like any other request.",
    motsCles: "website form store",
  },
  {
    nom: "Zapier",
    icone: siZapier,
    famille: "Website and automation",
    role: "Your existing automations keep running, connected to Omega.",
    motsCles: "automatisation",
  },
  {
    nom: "Make",
    icone: siMake,
    famille: "Website and automation",
    role: "Your current scenarios stay as they are and talk to Omega.",
    motsCles: "integromat automation",
  },
];

export const CONNECTEURS: Connecteur[] = [
  ...MESSAGERIE,
  ...TABLEURS,
  ...COMPTABILITE,
  ...BANQUE,
  ...ERP,
  ...CRM,
  ...ECOMMERCE,
  ...AGENDA,
  ...PROJETS,
  ...SUPPORT,
  ...EMAILING,
  ...RESEAUX,
  ...FORMULAIRES,
  ...RH,
  ...SITE,
];

/* Ce qu'un composant client reçoit : du sérialisable seulement, jamais
   l'objet simple-icons (le module entier partirait dans le bundle). */
export type ConnecteurAffiche = {
  nom: string;
  famille: FamilleConnecteur;
  role: string;
  hex?: string;
  path?: string;
  sigle?: string;
  essentiel: boolean;
  /* nom, famille et mots-clés, en minuscules et sans accents */
  cles: string;
};

export const sansAccents = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const aplatir = (c: Connecteur): ConnecteurAffiche => ({
  nom: c.nom,
  famille: c.famille,
  role: c.role,
  hex: c.icone?.hex,
  path: c.icone?.path,
  sigle: c.icone ? undefined : c.sigle ?? c.nom.slice(0, 2),
  essentiel: c.essentiel ?? false,
  cles: sansAccents(`${c.nom} ${c.famille} ${c.motsCles ?? ""}`),
});

export const connecteur = (nom: string) => CONNECTEURS.find((c) => c.nom === nom);

/* Les outils que chaque agent lit et met à jour le plus souvent, pour la
   section « Chaque agent, ses outils ». `href` mène à sa ligne sur
   /agents-ia ; les rôles reprennent ceux de lib/integrations.ts. */
export const AGENT_CONNECTEURS = [
  {
    slug: "relances-impayes",
    href: "/en/agents-ia#relances",
    role: "Unanswered quotes and overdue invoices",
    outils: ["Gmail", "Outlook", "Excel", "Pennylane", "Qonto", "Stripe"],
  },
  {
    slug: "demandes-clients",
    href: "/en/agents-ia#demandes",
    role: "Replies at any hour and review requests",
    outils: ["WhatsApp Business", "Gmail", "Google Calendar", "Google Business Profile", "Notion"],
  },
  {
    slug: "factures-fournisseurs",
    href: "/en/agents-ia#factures",
    role: "Read, checked, filed",
    outils: ["Gmail", "Outlook", "Google Drive", "Pennylane", "Sage"],
  },
  {
    slug: "nouvelles-affaires",
    href: "/en/agents-ia#clients-inactifs",
    role: "Contacted one by one, ranked by value",
    outils: ["Shopify", "HubSpot", "Brevo", "Google Sheets", "Gmail"],
  },
];
