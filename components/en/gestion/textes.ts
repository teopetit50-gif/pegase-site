/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/gestion/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   LES TEXTES DE /gestion (22/11/2026, repris le 23/11 pour Crystal AI,
   réécrits le 23/11 au soir dans le registre de la charte)

   Le dessin est celui de crystal-ai-v1.21st.app (gabarit Crystal AI de
   21st.dev), recopié au pixel ; le relevé et les écarts sont en tête de
   app/gestion/gestion.css. Le contenu est celui d'Omega : le logiciel de
   gestion (l'ERP), ses six modules reliés, les réglages faits par l'IA,
   le démarrage, les agents, les modules métier et le sur-mesure.

   D'OÙ VIENNENT LES FAITS. Tous sont repris de components/accueil-v3/
   textes.ts (HERO, AGENTS, ETAPES, PRIX, FAQ), des métadonnées de /tarifs
   et de ce que montrent les écrans de cette page (ECRANS, en bas, et
   components/gestion/visuels.tsx) ; aucun n'est ajouté :
     · une information saisie une fois est à jour partout ;
     · vous décrivez votre activité, l'IA pose les questions qui manquent
       puis fait les réglages (modules, TVA, plan comptable, modèles de
       documents) ; votre expert-comptable vérifie avant le démarrage ;
       nous reprenons les données de votre logiciel actuel ;
     · quatre agents (relances, demandes clients, factures fournisseurs,
       clients inactifs), et vous décidez de ce qui part ;
     · sept métiers ont leur module, et nous construisons ce qui manque ;
     · le prix est sur devis, arrêté pendant un audit offert de 30 minutes.
   AUCUN montant. « 0 € avant l'installation » et « remboursé 30 jours » ne
   valent que pour les agents : ils ne sont pas écrits ici.

   CE QUI REMPLACE CE QUE LA RÉFÉRENCE INVENTE (règles maison) :
     · « Ranked #1 » et ses huit logos de clients → une conviction d'Omega
       et les sept métiers, en mots, plus « Votre métier » ;
     · ses cinq formules à prix affiché → ce que vous recevez, en cinq
       colonnes et quatre faits vérifiables (30 minutes d'audit offert,
       6 modules, 4 agents, 7 modules métier), sans aucun montant ;
     · ses captures d'écran et ses dessins → des écrans dessinés en code
       (components/gestion/visuels.tsx), sur des données d'exemple ;
     · « We're hiring! » → les quatre agents.

   LE BUDGET DE TEXTE. Chaque emplacement porte, en commentaire, le nombre
   de signes de la référence (« réf. ») : le français s'en approche, et le
   rendu est vérifié aux cinq largeurs quand un texte le dépasse.

   L'ÉCRITURE (Teo, 23/11 : « la page gestion n'est pas assez travaillée,
   les textes sont pas assez pro », puis, devant six exemples : « Oui,
   réécris tout »). La première version était taillée au nombre de signes
   du gabarit anglais : des listes sans verbe (« Vos devis, vos commandes
   et vos factures. »), des phrases de trois mots, des « Il » et « Elle »
   seuls en tête de phrase. La prose suit maintenant la charte
   (OMEGA/DOCTRINE-TEXTES-SAAS.md, §11, 12 et 16, l'étalon Qonto) :
     1. le logiciel est sujet d'un verbe conjugué (« le module Ventes
        suit », « Omega propose ») ; « vous » arrive dans la proposition
        suivante, sujet de son propre geste ;
     2. un bloc porte deux ou trois phrases : ce que c'est, ce que cela
        fait, ce qui vous reste ;
     3. le lien logique s'écrit : comme, quand, puis, dès que, si ;
     4. les termes sont ceux du métier (bon de commande, réception, dépôt,
        seuil, relevé, plan comptable, TVA), mais seulement ceux que la
        page montre déjà dans ses écrans : aucune fonction n'est ajoutée ;
     5. une seule question sur la page, celle de l'appel final.
   Les libellés (onglets, noms de cartes, colonnes, points de liste,
   boutons) restent nominaux : ce sont des étiquettes, pas de la prose.
   « Vous » pour le lecteur, « nous » pour Omega. Devant « ? » et « : »,
   l'espace est insécable ( ) : sans elle, le signe part seul à la ligne.
   ══════════════════════════════════════════════════════════════════════ */

export const AUDIT = "/en/reserver-un-audit";
export const TARIFS = "/en/tarifs";
export const AGENTS = "/en/offres";

export type Bouton = { libelle: string; href: string; plein?: boolean };

export const META = {
  titre: "The ERX: six modules, the same data | Omega.AI",
  description:
    "Omega brings sales, purchasing, inventory, banking, accounting and documents together in one ERX, configured for your business. Agents prepare follow-ups, replies to customers and invoice entry.",
};

/* ── le héros ── réf. h1 en deux lignes de 23 et 12 signes ; chapô 157
   signes (4 lignes de 430 px à 1440) ; boutons de 19 et 13 signes. */
export const HERO = {
  titre: ["One piece of software", "for your whole back office."],
  chapo:
    "Sales, purchasing, inventory, banking, accounting and documents, in one ERX. The modules share the same data: a document entered once is up to date everywhere.",
  principal: { libelle: "Book a free audit", href: AUDIT, plein: true } as Bouton,
  second: { libelle: "See pricing", href: TARIFS } as Bouton,
};

/* ── les onglets par module ── réf. titre 30 signes dont 9 accentués ;
   onglet 7 à 18 signes ; dans le panneau, titre 7 à 18 signes et texte
   136 signes (3 lignes de 360 px à 1440). Les onglets par secteur de la
   référence deviennent les modules ; l'identifiant désigne l'écran.
   Ces quatre textes et ce titre sont aussi lus par le bloc des onglets
   de l'accueil (components/essai/OngletsGestion). */
export type OngletTexte = { id: string; titre: string; texte: string };
export const MODULES = {
  titre: ["Six modules.", "The same data."],
  onglets: [
    {
      id: "ventes",
      titre: "Sales",
      texte:
        "Sales tracks every deal, from quote to payment. An approved sale updates inventory and accounting.",
    },
    {
      id: "achats",
      titre: "Purchasing",
      texte:
        "Purchasing tracks your supplier orders, from sending to invoice. A received delivery updates inventory.",
    },
    {
      id: "stock",
      titre: "Inventory",
      texte:
        "Inventory tracks every item by warehouse, with its alert threshold. Sales and purchasing record their movements there, with no re-entry.",
    },
    {
      id: "banque",
      titre: "Banking and accounting",
      texte:
        "Omega suggests a document for each statement line and tracks your VAT. Sales and purchasing post their entries there.",
    },
  ] as OngletTexte[],
};

/* ── le bandeau des métiers ── réf. « Trusted by innovative teams
   worldwide », 37 signes ; à gauche « Ranked #1 » (9 signes) et 79 signes
   de texte ; huit logos de clients. Ici : aucun client, aucun classement.
   À gauche une conviction d'Omega (CITATIONS de l'accueil, même esprit),
   à droite les sept métiers et le sur-mesure, en mots ; la clé désigne
   l'icône et la page du métier (components/gestion/Metiers.tsx). */
/* 25/11 (Teo : « arrête de parler ou montrer comme exemple les trucs BTP
   etc, les SaaS métier ; focus sur l'ERP, les agents qu'on vend ») — le
   bandeau ne nomme plus les sept métiers : il nomme les six modules, les
   agents et le sur-mesure, ce que vous recevez. Aucune case n'est un lien. */
export const METIERS = {
  titre: ["Six modules and agents.", "One ERX."],
  pari: {
    titre: "Our bet",
    texte: "Your ERX adapts to the way you work.",
  },
  cases: [
    { cle: "ventes", nom: "Sales" },
    { cle: "achats", nom: "Purchasing" },
    { cle: "stock", nom: "Inventory" },
    { cle: "banque", nom: "Banking" },
    { cle: "comptabilite", nom: "Accounting" },
    { cle: "documents", nom: "Documents" },
    { cle: "agents", nom: "AI agents" },
    { cle: "sur-mesure", nom: "Custom" },
  ],
};

/* ── les réglages par l'IA ── réf. titre 36 signes dont 13 accentués ;
   texte 211 signes (96 en gras puis 114) ; bouton 14 signes ; deux cartes :
   nom 5 signes, catégorie 14 signes, texte 75 signes (1 ligne à 1440). */
export const REGLAGES = {
  titre: ["Describe your business.", "The AI does the setup."],
  fort: "An ERX configured from a conversation.",
  suite:
    "The AI asks the missing questions, then sets up your modules, your VAT, your chart of accounts and your document templates.",
  bouton: { libelle: "Book a free audit", href: AUDIT, plein: true } as Bouton,
  cartes: [
    {
      id: "conversation",
      nom: "Conversation.",
      categorie: "You describe",
      texte: "You describe your business, then the AI asks the missing questions.",
      href: AUDIT,
    },
    {
      id: "comptes",
      nom: "Settings.",
      categorie: "The AI configures",
      texte: "The AI turns on your modules, sets up VAT and prepares your chart of accounts.",
      href: AUDIT,
    },
  ],
};

/* ── le démarrage ── réf. surtitre 14 signes entre crochets ; titre 51
   signes sur deux lignes (27 + 23) ; texte 171 signes (4 lignes de 352 px) ;
   bouton 13 signes ; quatre cartes : titre 12 à 14 signes, texte 68 à 76
   signes (2 lignes à 1440). La clé désigne l'icône (Demarrage.tsx). */
export const DEMARRAGE = {
  surtitre: "Step by step",
  titre: ["Your go-live,", "prepared with you."],
  texte:
    "Everything starts with a free 30-minute audit. The move then happens in three stages: we bring over your data, your teams start working in the ERX once your accountant has checked the setup, then your custom agents are put in place. The length of each stage is written into your proposal.",
  bouton: { libelle: "See pricing", href: TARIFS } as Bouton,
  cartes: [
    {
      cle: "audit",
      titre: "The free audit",
      texte: "30 minutes to review your business and set your price.",
    },
    {
      cle: "documents",
      titre: "Your documents",
      texte: "Your quotes, invoices and delivery notes, on your letterhead.",
    },
    {
      cle: "donnees",
      titre: "Your data",
      texte: "Your customers, items, open invoices and balances, brought over.",
    },
    {
      cle: "comptable",
      titre: "Your accountant",
      texte: "Checks the chart of accounts and VAT before go-live.",
    },
  ],
};

/* ── les agents, les métiers, le sur-mesure ── réf. titre en deux lignes
   de 13 et 17 signes ; texte 177 signes (3 lignes de 482 px) ; accordéon
   de trois volets : intitulé 5 à 10 signes, texte 125 signes (2 lignes).
   L'identifiant désigne l'écran, la clé l'icône (Mesure.tsx). */
export const MESURE = {
  titre: ["The ERX that does", "the work."],
  texte:
    "In your ERX, four agents take on the tasks that come back every day. Automations are added in one go, and if a module is missing, we build it.",
  volets: [
    {
      id: "quatre-agents",
      titre: "Four agents",
      texte:
        "Follow-ups, customer requests, supplier invoices, inactive customers: in the morning, what was prepared overnight is waiting for you.",
    },
    {
      id: "metiers",
      titre: "Automations",
      texte:
        "A stock alert, a cash threshold, a monthly report. Set up once, it works on its own.",
    },
    {
      id: "sur-mesure",
      titre: "Custom",
      texte: "A need no module covers? We build the module and add it to your ERX.",
    },
  ] as OngletTexte[],
};

/* ── ce que vous recevez ── la grille des cinq formules de la référence
   (Free $0, Creator $15, Pro $59, Scale $349, Enterprise « Custom »).
   Aucun montant ici : la grande valeur est un fait, le prix est sur devis.
   Réf. nom 3 à 10 signes ; valeur 2 à 6 signes, suivie de « /mo » ; bouton
   10 à 14 signes (162 px utiles à 1440 : 22 signes au plus) ; deux lignes
   de 19 à 34 signes ; intertitre 24 signes ; quatre ou cinq points de 22
   à 39 signes. Tout y est étiquette : rien ne se conjugue. */
export type Colonne = {
  nom: string;
  valeur: string;
  suffixe?: string;
  bouton: Bouton;
  lignes: [string, string];
  intertitre?: string;
  points: string[];
};
export const OFFRE: Colonne[] = [
  {
    nom: "Audit",
    valeur: "30 min",
    suffixe: "offert",
    bouton: { libelle: "Book the audit", href: AUDIT, plein: true },
    lignes: ["Before any commitment", "Your price is set there"],
    points: [
      "Your business, reviewed with you",
      "The modules and agents you need",
      "A written proposal, price included",
      "The go-live schedule",
    ],
  },
  {
    nom: "Operations",
    valeur: "6",
    suffixe: "modules",
    bouton: { libelle: "See pricing", href: TARIFS },
    lignes: ["Entered once, up to date everywhere", "Monthly, per company"],
    intertitre: "Your six modules",
    points: ["Sales", "Purchasing", "Inventory", "Banking", "Accounting", "Documents"],
  },
  {
    nom: "Agents",
    valeur: "4",
    suffixe: "AI agents",
    bouton: { libelle: "See the four agents", href: AGENTS },
    lignes: ["The tasks that come back every day", "Ready to review in the morning"],
    intertitre: "Your four agents",
    points: ["Follow-ups", "Customer requests", "Supplier invoices", "Inactive customers"],
  },
  {
    /* 27/11/2026 — pitch deck du 27/11 : les packs d'automatisations
       remplacent les automatisations à 49 € et les recharges. */
    nom: "Packs",
    valeur: "4",
    suffixe: "packs",
    bouton: { libelle: "See the packs", href: "/en/tarifs#packs" },
    lignes: ["Fixed-price setup", "Price written into your proposal"],
    intertitre: "Ten automations each",
    points: ["Unpaid invoice follow-ups", "Dormant customers", "Incoming requests", "Supplier invoices"],
  },
  {
    nom: "Custom",
    valeur: "Quoted",
    bouton: { libelle: "Book the audit", href: AUDIT, plein: true },
    lignes: ["A module you're missing", "We build it"],
    intertitre: "How we go about it",
    points: [
      "Your need, studied with you",
      "A module built for you",
      "Added to your ERX",
      "Its role and price, written in advance",
    ],
  },
];

/* ── les questions ── réf. « FAQs » (4 signes : la colonne du titre n'a que
   158 px utiles à 768 px, soit 9 signes) ; seize questions de 27 à 81
   signes. Ici six questions déjà publiées sur l'accueil (FAQ de
   components/accueil-v3/textes.ts : omega, erp, outils, installation,
   donnees, prix), recentrées sur le logiciel de gestion. Les outils cités
   sont tous dans lib/integrations.ts. */
export const QUESTIONS = {
  titre: "Questions",
  liste: [
    {
      id: "omega",
      q: "What is Omega?",
      r: "An ERX, made in France. Sales, purchasing, inventory, banking, accounting and documents share the same data. The AI configures it for your business, then agents prepare the repetitive tasks: follow-ups, customer requests, supplier invoices, inactive customers. If a module is missing, we build it.",
    },
    {
      id: "erp",
      q: "How is it different from a traditional ERP?",
      r: "Omega is an ERX, the name Gartner gave in 2026 to the generation that follows the ERP: an ERP records sales, purchasing and accounting; an ERX also does part of the work. In practice, three things change. Omega replaces your business software and the tools around it. It is set up by our AI models: you describe your business, the AI configures the modules, VAT and chart of accounts, and your accountant checks them. And agents do the repetitive tasks: they act on their own below a threshold you set, and you approve above it.",
    },
    {
      id: "outils",
      q: "Do we have to change our tools?",
      r: "It's your choice. Omega can become your ERX: we then bring over the data from your current software. Or you can start with agents connected to your current tools: your email, your spreadsheets, your accounting software or your customer file.",
    },
    {
      id: "installation",
      q: "Who takes care of the installation?",
      r: "We handle it from start to finish, in three stages: your data is brought over, your teams start working in the ERX, then your custom agents are put in place. The AI configures the ERX from what you describe, and your accountant checks the setup before go-live. The length and conditions of each stage are written into your proposal.",
    },
    {
      id: "donnees",
      q: "Where is my data?",
      r: "In a space reserved for your company, encrypted and hosted in Paris, France. The AI receives only what each task strictly needs. Nothing is reused.",
    },
    {
      id: "prix",
      q: "How much does the ERX cost?",
      r: "The ERX is a flat monthly fee per company. Users are unlimited, all six modules are included and everyday AI is included. We take no percentage of what you collect. Setup has a fixed price, written down at signing. The amounts are set during the audit and appear in your proposal.",
    },
  ],
};

/* ── l'appel final ── réf. titre 33 signes ; deux cartes : 15 à 18 signes
   en gras puis 88 à 92 signes, un bouton ; bandeau du bas : 13 signes,
   une icône, 42 signes, un bouton de 14 signes. Le titre est la seule
   question de la page ; les deux amorces en gras y répondent. */
export const APPEL = {
  titre: "Where do we start?",
  cartes: [
    {
      fort: "With a free 30-minute audit.",
      texte: "We review your business and set your price with you.",
      bouton: { libelle: "Book a free audit", href: AUDIT, plein: true } as Bouton,
    },
    {
      fort: "Or with pricing.",
      texte: "The ERX is paid monthly, per company, with no user limit. The price is set at the audit.",
      bouton: { libelle: "See pricing", href: TARIFS } as Bouton,
    },
  ],
  bandeau: {
    titre: "Four AI agents",
    texte: "Follow-ups, customer requests, supplier invoices and inactive customers.",
    bouton: { libelle: "See the four agents", href: AGENTS } as Bouton,
  },
};

/* ── ce que montre chaque écran dessiné ── lu par les lecteurs d'écran à
   la place du dessin (role="img"). Les noms et les montants des écrans
   sont des exemples : un négoce de matériel électrique. */
export const ECRANS = {
  tableau:
    "Sample screen: the ERX dashboard, with the month's sales, what's left to collect and to pay, the bank balance, today's tasks and the latest documents.",
  devis: "Sample screen: a quote being written, with its lines, its total and the stock status.",
  commande: "Sample screen: a purchase order sent to a supplier, with its expected delivery.",
  article: "Sample screen: an item record, its stock by warehouse and its latest movements.",
  rapprochement:
    "Sample screen: the month's bank statement and the invoices suggested for each line.",
  conversation: "Sample screen: the conversation where the AI asks its questions before doing the setup.",
  comptes: "Sample screen: the chart of accounts and VAT prepared by the AI, to be checked by the accountant.",
  modele: "Sample screen: an invoice template on the company's letterhead.",
  reprise:
    "Sample screen: customers, suppliers, items and invoices brought over from the current software.",
  nuit: "Sample screen: the four agents' overnight work, ready to approve in the morning.",
  modules: "Sample screen: the six active modules and the automations to add.",
  planning: "Sample screen: a custom-built module, the team's weekly schedule.",
};
