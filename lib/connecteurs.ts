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
  "Messagerie et téléphonie",
  "Tableurs et fichiers",
  "Comptabilité et facturation",
  "Banque et paiement",
  "ERP et gestion",
  "CRM et ventes",
  "E-commerce et livraison",
  "Agenda et visio",
  "Projets et tâches",
  "Support client",
  "E-mailing et publicité",
  "Réseaux sociaux et avis",
  "Formulaires et signature",
  "RH et paie",
  "Site et automatisation",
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
    famille: "Messagerie et téléphonie",
    role: "Omega lit les fils entrants, prépare réponses et relances, et les range dans vos brouillons.",
    motsCles: "google workspace mail e-mail courriel",
  },
  {
    nom: "Outlook",
    sigle: "O",
    essentiel: true,
    famille: "Messagerie et téléphonie",
    role: "Boîte de réception, agenda et contacts Microsoft : Omega lit, prépare et classe sans changer vos habitudes.",
    motsCles: "microsoft 365 office exchange mail e-mail courriel",
  },
  {
    nom: "Messagerie IMAP",
    sigle: "@",
    famille: "Messagerie et téléphonie",
    role: "Hébergeur français, serveur d'entreprise ou nom de domaine propre : toute boîte IMAP se raccorde.",
    motsCles: "mail e-mail courriel ovh ionos orange free smtp",
  },
  {
    nom: "WhatsApp Business",
    icone: siWhatsapp,
    essentiel: true,
    famille: "Messagerie et téléphonie",
    role: "Réponse aux demandes à toute heure, et relais à vos équipes dès que la question sort du cadre.",
    motsCles: "whatsapp messagerie instantanée meta",
  },
  {
    nom: "Telegram",
    icone: siTelegram,
    famille: "Messagerie et téléphonie",
    role: "Alertes et point du matin, là où vos équipes regardent déjà.",
  },
  {
    nom: "Slack",
    sigle: "Sl",
    famille: "Messagerie et téléphonie",
    role: "Les agents postent leurs alertes dans le bon canal et attendent votre feu vert pour agir.",
  },
  {
    nom: "Microsoft Teams",
    sigle: "Tm",
    famille: "Messagerie et téléphonie",
    role: "Validations, alertes et résumé du jour dans les canaux de vos équipes.",
    motsCles: "teams microsoft 365 office",
  },
  {
    nom: "Messenger",
    icone: siMessenger,
    famille: "Messagerie et téléphonie",
    role: "Les messages de votre page Facebook entrent dans le même circuit que les autres demandes.",
    motsCles: "facebook meta",
  },
  {
    nom: "Google Chat",
    icone: siGooglechat,
    famille: "Messagerie et téléphonie",
    role: "Alertes et demandes de validation dans les espaces Google de vos équipes.",
    motsCles: "google workspace",
  },
  {
    nom: "Aircall",
    icone: siAircall,
    famille: "Messagerie et téléphonie",
    role: "Chaque appel manqué devient une demande suivie, avec un rappel ou une réponse écrite préparée.",
    motsCles: "téléphone appel standard",
  },
  {
    nom: "Ringover",
    sigle: "Rg",
    famille: "Messagerie et téléphonie",
    role: "Appels, messages vocaux et SMS remontent dans Omega, rattachés au bon client.",
    motsCles: "téléphone appel standard",
  },
  {
    nom: "SMS",
    sigle: "SMS",
    famille: "Messagerie et téléphonie",
    role: "Rappels de rendez-vous et relances courtes, envoyés sous le nom de votre entreprise.",
    motsCles: "texto téléphone mobile",
  },
];

const TABLEURS: Connecteur[] = [
  {
    nom: "Google Sheets",
    icone: siGooglesheets,
    essentiel: true,
    famille: "Tableurs et fichiers",
    role: "Omega lit vos tableaux de suivi et y réécrit l'état de chaque dossier, ligne par ligne.",
    motsCles: "tableur google workspace",
  },
  {
    nom: "Excel",
    sigle: "X",
    essentiel: true,
    famille: "Tableurs et fichiers",
    role: "Omega lit vos fichiers et les tient à jour, ou les reprend dans l'ERX le jour où vous basculez.",
    motsCles: "tableur microsoft 365 office xlsx csv",
  },
  {
    nom: "Airtable",
    icone: siAirtable,
    famille: "Tableurs et fichiers",
    role: "Vos bases et leurs vues par statut alimentent les agents et reçoivent leurs mises à jour.",
    motsCles: "base de données",
  },
  {
    nom: "Notion",
    icone: siNotion,
    famille: "Tableurs et fichiers",
    role: "Votre base de connaissances devient la source des réponses : horaires, tarifs, conditions.",
    motsCles: "wiki documentation",
  },
  {
    nom: "Google Docs",
    icone: siGoogledocs,
    famille: "Tableurs et fichiers",
    role: "Devis, comptes rendus et courriers rédigés à partir de vos propres modèles.",
    motsCles: "traitement de texte google workspace",
  },
  {
    nom: "Google Drive",
    icone: siGoogledrive,
    famille: "Tableurs et fichiers",
    role: "Chaque pièce reçue est classée par émetteur et par mois, prête pour la comptabilité.",
    motsCles: "stockage dossiers documents google workspace",
  },
  {
    nom: "OneDrive",
    sigle: "OD",
    famille: "Tableurs et fichiers",
    role: "Pièces reçues déposées dans vos dossiers OneDrive, rangées par émetteur et par mois.",
    motsCles: "stockage dossiers documents microsoft 365",
  },
  {
    nom: "SharePoint",
    sigle: "SP",
    famille: "Tableurs et fichiers",
    role: "Documents rangés au bon endroit, avec les droits d'accès déjà en place.",
    motsCles: "stockage intranet documents microsoft 365",
  },
  {
    nom: "Dropbox",
    icone: siDropbox,
    famille: "Tableurs et fichiers",
    role: "Vos dossiers partagés reçoivent les pièces classées, sans changer votre arborescence.",
    motsCles: "stockage dossiers documents",
  },
  {
    nom: "Box",
    icone: siBox,
    famille: "Tableurs et fichiers",
    role: "Dépôt et classement des documents dans les espaces de vos équipes.",
    motsCles: "stockage dossiers documents",
  },
];

const COMPTABILITE: Connecteur[] = [
  {
    nom: "Pennylane",
    sigle: "P",
    essentiel: true,
    famille: "Comptabilité et facturation",
    role: "Factures fournisseurs contrôlées et transmises, encaissements lus pour mettre à jour les relances.",
    motsCles: "comptable expert-comptable",
  },
  {
    nom: "Sage",
    icone: siSage,
    famille: "Comptabilité et facturation",
    role: "Pièces transmises au format attendu, sans ressaisie ; écritures et encours clients lus directement.",
    motsCles: "comptable sage 100 ciel",
  },
  {
    nom: "QuickBooks",
    icone: siQuickbooks,
    famille: "Comptabilité et facturation",
    role: "Factures, règlements et fournisseurs synchronisés, pièces jointes comprises.",
    motsCles: "comptable intuit",
  },
  {
    nom: "Xero",
    icone: siXero,
    famille: "Comptabilité et facturation",
    role: "Factures fournisseurs transmises avec leur pièce, règlements lus pour suivre chaque encours.",
    motsCles: "comptable",
  },
  {
    nom: "Axonaut",
    sigle: "Ax",
    famille: "Comptabilité et facturation",
    role: "Devis, factures et relances suivis dans Omega, sans double saisie.",
    motsCles: "facturation gestion",
  },
  {
    nom: "Chorus Pro",
    sigle: "CP",
    famille: "Comptabilité et facturation",
    role: "Dépôt et suivi des factures adressées au secteur public.",
    motsCles: "facture électronique état administration marché public",
  },
];

const BANQUE: Connecteur[] = [
  {
    nom: "Qonto",
    sigle: "Q",
    essentiel: true,
    famille: "Banque et paiement",
    role: "Chaque virement reçu est rapproché de sa facture, qui sort aussitôt de la liste des relances.",
    motsCles: "banque compte pro virement",
  },
  {
    nom: "Stripe",
    icone: siStripe,
    essentiel: true,
    famille: "Banque et paiement",
    role: "Encaissements lus en temps réel, lien de paiement joint à chaque relance.",
    motsCles: "paiement carte en ligne",
  },
  {
    nom: "PayPal",
    icone: siPaypal,
    famille: "Banque et paiement",
    role: "Paiements reçus rapprochés des commandes et des factures.",
    motsCles: "paiement en ligne",
  },
  {
    nom: "GoCardless",
    sigle: "GC",
    famille: "Banque et paiement",
    role: "Prélèvements suivis, échecs repérés et relance préparée le jour même.",
    motsCles: "prélèvement sepa abonnement",
  },
  {
    nom: "Mollie",
    sigle: "Mo",
    famille: "Banque et paiement",
    role: "Paiements en ligne rapprochés des factures et des commandes.",
    motsCles: "paiement carte en ligne",
  },
  {
    nom: "SumUp",
    sigle: "SU",
    famille: "Banque et paiement",
    role: "Les paiements encaissés au terminal remontent dans le chiffre du jour.",
    motsCles: "terminal carte bancaire caisse tpe",
  },
  {
    nom: "Revolut Business",
    icone: siRevolut,
    famille: "Banque et paiement",
    role: "Mouvements du compte lus pour rapprocher règlements et factures.",
    motsCles: "banque compte pro virement",
  },
];

const ERP: Connecteur[] = [
  {
    nom: "Odoo",
    icone: siOdoo,
    famille: "ERP et gestion",
    role: "Les agents s'y branchent. Et le jour où vous passez sur Omega, nous reprenons vos données.",
    motsCles: "erp gestion",
  },
  {
    nom: "SAP",
    icone: siSap,
    famille: "ERP et gestion",
    role: "Commandes, factures et stocks lus dans SAP, actions préparées par les agents.",
    motsCles: "erp gestion business one s/4hana",
  },
  {
    nom: "Microsoft Dynamics 365",
    sigle: "D",
    famille: "ERP et gestion",
    role: "Clients, ventes et factures synchronisés avec les agents d'Omega.",
    motsCles: "erp crm gestion microsoft navision business central",
  },
  {
    nom: "NetSuite",
    sigle: "NS",
    famille: "ERP et gestion",
    role: "Encours, commandes et fournisseurs lus pour relancer et classer au bon moment.",
    motsCles: "erp gestion oracle",
  },
  {
    nom: "Cegid",
    sigle: "Cg",
    famille: "ERP et gestion",
    role: "Données comptables et commerciales lues, ou reprises si Omega devient votre ERX.",
    motsCles: "erp gestion comptable",
  },
];

const CRM: Connecteur[] = [
  {
    nom: "HubSpot",
    icone: siHubspot,
    essentiel: true,
    famille: "CRM et ventes",
    role: "Chaque réponse d'un prospect est classée par niveau d'intérêt et écrite dans la fiche du contact.",
    motsCles: "crm prospection",
  },
  {
    nom: "Salesforce",
    sigle: "SF",
    famille: "CRM et ventes",
    role: "Comptes, opportunités et activités mis à jour par les agents, sans saisie.",
    motsCles: "crm prospection",
  },
  {
    nom: "Pipedrive",
    sigle: "Pd",
    famille: "CRM et ventes",
    role: "Chaque échange fait avancer l'affaire au bon stade du pipeline.",
    motsCles: "crm prospection",
  },
  {
    nom: "Zoho CRM",
    icone: siZoho,
    famille: "CRM et ventes",
    role: "Contacts et affaires complétés à chaque échange traité par Omega.",
    motsCles: "crm prospection",
  },
  {
    nom: "Sellsy",
    sigle: "Sy",
    famille: "CRM et ventes",
    role: "Devis sans réponse relancés, affaires et factures tenues à jour.",
    motsCles: "crm devis facturation",
  },
  {
    nom: "folk",
    sigle: "fk",
    famille: "CRM et ventes",
    role: "Vos listes de contacts alimentent les relances et reçoivent leurs réponses.",
    motsCles: "crm contacts",
  },
];

const ECOMMERCE: Connecteur[] = [
  {
    nom: "Shopify",
    icone: siShopify,
    essentiel: true,
    famille: "E-commerce et livraison",
    role: "Omega lit l'historique de commandes, repère les clients inactifs et les classe par valeur.",
    motsCles: "boutique en ligne e-commerce",
  },
  {
    nom: "WooCommerce",
    icone: siWoocommerce,
    famille: "E-commerce et livraison",
    role: "Commandes de votre boutique WordPress lues pour repérer les clients inactifs et les recontacter.",
    motsCles: "boutique en ligne e-commerce wordpress",
  },
  {
    nom: "PrestaShop",
    icone: siPrestashop,
    famille: "E-commerce et livraison",
    role: "Commandes, clients et paniers lus pour relancer au bon moment.",
    motsCles: "boutique en ligne e-commerce",
  },
  {
    nom: "Adobe Commerce",
    sigle: "AC",
    famille: "E-commerce et livraison",
    role: "Catalogue, commandes et clients synchronisés avec Omega.",
    motsCles: "magento boutique en ligne e-commerce",
  },
  {
    nom: "Wix",
    icone: siWix,
    famille: "E-commerce et livraison",
    role: "Commandes et formulaires du site entrent dans le circuit d'Omega.",
    motsCles: "site boutique en ligne",
  },
  {
    nom: "Amazon Seller Central",
    sigle: "Az",
    famille: "E-commerce et livraison",
    role: "Commandes et messages des acheteurs suivis dans Omega, avec ceux de vos autres canaux.",
    motsCles: "amazon marketplace place de marché",
  },
  {
    nom: "Sendcloud",
    sigle: "Sc",
    famille: "E-commerce et livraison",
    role: "Étiquettes et suivi d'expédition rattachés à chaque commande.",
    motsCles: "expédition transport colis logistique",
  },
  {
    nom: "Colissimo",
    sigle: "Co",
    famille: "E-commerce et livraison",
    role: "Numéro de suivi transmis au client, et tout retard signalé dès que le transporteur l'enregistre.",
    motsCles: "la poste expédition transport colis logistique",
  },
];

const AGENDA: Connecteur[] = [
  {
    nom: "Google Calendar",
    icone: siGooglecalendar,
    essentiel: true,
    famille: "Agenda et visio",
    role: "Omega lit vos disponibilités, propose des créneaux libres et pose le rendez-vous dans votre agenda.",
    motsCles: "agenda rendez-vous google workspace",
  },
  {
    nom: "Calendly",
    icone: siCalendly,
    famille: "Agenda et visio",
    role: "Vos liens de réservation restent en place, et Omega suit chaque rendez-vous pris.",
    motsCles: "agenda rendez-vous réservation",
  },
  {
    nom: "Cal.com",
    icone: siCaldotcom,
    famille: "Agenda et visio",
    role: "Chaque réservation est suivie dans Omega, et un rappel part avant le rendez-vous.",
    motsCles: "agenda rendez-vous réservation",
  },
  {
    nom: "Google Meet",
    icone: siGooglemeet,
    famille: "Agenda et visio",
    role: "Lien de visio créé à la confirmation, joint au message de rappel.",
    motsCles: "visioconférence réunion",
  },
  {
    nom: "Zoom",
    icone: siZoom,
    famille: "Agenda et visio",
    role: "Réunion Zoom programmée dès que le rendez-vous est confirmé, lien envoyé avec le rappel.",
    motsCles: "visioconférence réunion",
  },
];

const PROJETS: Connecteur[] = [
  {
    nom: "Trello",
    icone: siTrello,
    famille: "Projets et tâches",
    role: "Chaque dossier à reprendre à la main devient une carte, dans la bonne liste.",
    motsCles: "tâches kanban",
  },
  {
    nom: "Asana",
    icone: siAsana,
    famille: "Projets et tâches",
    role: "Les tâches nées d'un échange client arrivent assignées, avec leur contexte.",
    motsCles: "tâches gestion de projet",
  },
  {
    nom: "monday.com",
    sigle: "mo",
    famille: "Projets et tâches",
    role: "Vos tableaux avancent à chaque étape franchie par un agent.",
    motsCles: "monday tâches gestion de projet",
  },
  {
    nom: "ClickUp",
    icone: siClickup,
    famille: "Projets et tâches",
    role: "Tâches ouvertes et fermées au fil des réponses, sans copier-coller.",
    motsCles: "tâches gestion de projet",
  },
  {
    nom: "Jira",
    icone: siJira,
    famille: "Projets et tâches",
    role: "Les demandes techniques des clients deviennent des tickets complets.",
    motsCles: "tickets atlassian",
  },
];

const SUPPORT: Connecteur[] = [
  {
    nom: "Zendesk",
    icone: siZendesk,
    famille: "Support client",
    role: "Tickets triés, réponses préparées à partir de votre base de connaissances.",
    motsCles: "ticket service client sav",
  },
  {
    nom: "Intercom",
    icone: siIntercom,
    famille: "Support client",
    role: "Les conversations du site sont qualifiées et transmises à la bonne personne.",
    motsCles: "chat service client",
  },
  {
    nom: "Freshdesk",
    sigle: "Fd",
    famille: "Support client",
    role: "Tickets triés par sujet et par urgence, réponses préparées à valider en un clic.",
    motsCles: "ticket service client sav",
  },
  {
    nom: "Crisp",
    sigle: "Cr",
    famille: "Support client",
    role: "Le chat de votre site répond à toute heure, dans le cadre que vous fixez.",
    motsCles: "chat service client",
  },
  {
    nom: "Gorgias",
    sigle: "Gg",
    famille: "Support client",
    role: "Les questions de commande sont traitées avec l'historique du client sous les yeux.",
    motsCles: "service client sav e-commerce",
  },
];

const EMAILING: Connecteur[] = [
  {
    /* « MailChimp » est le `title` de simple-icons ; on affiche la casse
       de la marque, le logo vient de l'objet, pas du nom */
    nom: "Mailchimp",
    icone: siMailchimp,
    famille: "E-mailing et publicité",
    role: "Campagnes de réactivation envoyées sous votre marque, désinscriptions respectées.",
    motsCles: "newsletter e-mailing",
  },
  {
    nom: "Brevo",
    icone: siBrevo,
    famille: "E-mailing et publicité",
    role: "Listes tenues à jour par les agents, e-mails et SMS envoyés depuis votre compte.",
    motsCles: "sendinblue newsletter e-mailing sms",
  },
  {
    nom: "Klaviyo",
    sigle: "Kl",
    famille: "E-mailing et publicité",
    role: "Segments nourris par l'historique d'achat, envois déclenchés au bon moment.",
    motsCles: "newsletter e-mailing e-commerce",
  },
  {
    nom: "ActiveCampaign",
    sigle: "Ac",
    famille: "E-mailing et publicité",
    role: "Scénarios déclenchés par ce que les agents apprennent de chaque client.",
    motsCles: "newsletter e-mailing automatisation marketing",
  },
  {
    nom: "Google Ads",
    icone: siGoogleads,
    famille: "E-mailing et publicité",
    role: "Les demandes issues de vos campagnes sont suivies jusqu'au devis signé.",
    motsCles: "publicité sea adwords",
  },
];

const RESEAUX: Connecteur[] = [
  {
    nom: "Fiche d'établissement Google",
    icone: siGoogle,
    essentiel: true,
    famille: "Réseaux sociaux et avis",
    role: "Chaque avis reçoit une réponse, et tous vos clients sont invités à en laisser un.",
    motsCles: "google business profile my business avis maps",
  },
  {
    nom: "Facebook",
    icone: siFacebook,
    famille: "Réseaux sociaux et avis",
    role: "Publications de la page programmées, commentaires suivis et réponses préparées.",
    motsCles: "réseaux sociaux meta",
  },
  {
    nom: "Instagram",
    icone: siInstagram,
    famille: "Réseaux sociaux et avis",
    role: "Publications programmées, et une réponse préparée à chaque message privé.",
    motsCles: "réseaux sociaux meta",
  },
  {
    nom: "LinkedIn",
    sigle: "in",
    famille: "Réseaux sociaux et avis",
    role: "Publications de la page entreprise programmées à partir du calendrier validé.",
    motsCles: "réseaux sociaux",
  },
  {
    nom: "TikTok",
    icone: siTiktok,
    famille: "Réseaux sociaux et avis",
    role: "Vidéos programmées, commentaires remontés à vos équipes.",
    motsCles: "réseaux sociaux vidéo",
  },
  {
    nom: "YouTube",
    icone: siYoutube,
    famille: "Réseaux sociaux et avis",
    role: "Vidéos publiées avec leur description, commentaires suivis.",
    motsCles: "réseaux sociaux vidéo",
  },
  {
    nom: "Trustpilot",
    icone: siTrustpilot,
    famille: "Réseaux sociaux et avis",
    role: "Invitation à laisser un avis après chaque commande, réponses préparées.",
    motsCles: "avis clients",
  },
  {
    nom: "Tripadvisor",
    icone: siTripadvisor,
    famille: "Réseaux sociaux et avis",
    role: "Avis suivis et réponses préparées, pour l'hôtellerie et la restauration.",
    motsCles: "avis clients hôtel restaurant",
  },
];

const FORMULAIRES: Connecteur[] = [
  {
    nom: "Typeform",
    icone: siTypeform,
    famille: "Formulaires et signature",
    role: "Une réponse lance la suite : qualification, accusé de réception, puis suivi.",
    motsCles: "formulaire questionnaire",
  },
  {
    nom: "Google Forms",
    icone: siGoogleforms,
    famille: "Formulaires et signature",
    role: "Vos formulaires restent en place ; chaque réponse déclenche l'accusé de réception et le suivi.",
    motsCles: "formulaire questionnaire google workspace",
  },
  {
    nom: "Tally",
    sigle: "Tl",
    famille: "Formulaires et signature",
    role: "Chaque formulaire rempli devient un dossier complet dans Omega.",
    motsCles: "formulaire questionnaire",
  },
  {
    nom: "Jotform",
    sigle: "J",
    famille: "Formulaires et signature",
    role: "Réponses et pièces jointes reprises sans ressaisie.",
    motsCles: "formulaire questionnaire",
  },
  {
    nom: "Yousign",
    sigle: "Ys",
    famille: "Formulaires et signature",
    role: "Devis envoyés à la signature, relancés tant qu'ils ne sont pas signés.",
    motsCles: "signature électronique contrat devis",
  },
  {
    nom: "DocuSign",
    sigle: "Ds",
    famille: "Formulaires et signature",
    role: "Contrats et bons de commande partent à la signature ; chaque signature met le dossier à jour.",
    motsCles: "signature électronique contrat",
  },
];

const RH: Connecteur[] = [
  {
    nom: "PayFit",
    sigle: "Pf",
    famille: "RH et paie",
    role: "Absences et notes de frais remontées, documents de paie classés.",
    motsCles: "paie salaires rh",
  },
  {
    nom: "Lucca",
    sigle: "Lu",
    famille: "RH et paie",
    role: "Congés, notes de frais et temps lus pour préparer la paie.",
    motsCles: "congés notes de frais rh",
  },
  {
    nom: "Factorial",
    sigle: "Fa",
    famille: "RH et paie",
    role: "Données RH synchronisées, demandes des salariés suivies.",
    motsCles: "rh salariés",
  },
];

const SITE: Connecteur[] = [
  {
    nom: "WordPress",
    icone: siWordpress,
    famille: "Site et automatisation",
    role: "Chaque demande envoyée par le formulaire de votre site ouvre un dossier dans Omega.",
    motsCles: "site internet formulaire",
  },
  {
    nom: "Webflow",
    icone: siWebflow,
    famille: "Site et automatisation",
    role: "Formulaires et contenus de votre site reliés à Omega.",
    motsCles: "site internet formulaire",
  },
  {
    nom: "Squarespace",
    icone: siSquarespace,
    famille: "Site et automatisation",
    role: "Commandes et formulaires du site suivis comme les autres demandes.",
    motsCles: "site internet formulaire boutique",
  },
  {
    nom: "Zapier",
    icone: siZapier,
    famille: "Site et automatisation",
    role: "Vos automatisations existantes continuent de tourner, branchées sur Omega.",
    motsCles: "automatisation",
  },
  {
    nom: "Make",
    icone: siMake,
    famille: "Site et automatisation",
    role: "Vos scénarios en place restent tels quels et dialoguent avec Omega.",
    motsCles: "integromat automatisation",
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
    href: "/agents-ia#relances",
    role: "Devis sans réponse et factures échues",
    outils: ["Gmail", "Outlook", "Excel", "Pennylane", "Qonto", "Stripe"],
  },
  {
    slug: "demandes-clients",
    href: "/agents-ia#demandes",
    role: "Réponse à toute heure et demande d'avis",
    outils: ["WhatsApp Business", "Gmail", "Google Calendar", "Fiche d'établissement Google", "Notion"],
  },
  {
    slug: "factures-fournisseurs",
    href: "/agents-ia#factures",
    role: "Lues, contrôlées, classées",
    outils: ["Gmail", "Outlook", "Google Drive", "Pennylane", "Sage"],
  },
  {
    slug: "nouvelles-affaires",
    href: "/agents-ia#clients-inactifs",
    role: "Recontactés un par un, classés par valeur",
    outils: ["Shopify", "HubSpot", "Brevo", "Google Sheets", "Gmail"],
  },
];
