/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/metiers/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /metiers — les textes (19/12/2026)

   Une seule page « Métiers », un sélecteur qui change le contenu (Teo,
   19/12). Trois métiers au lancement : commerce de gros et quincaillerie,
   BTP, architectes. Le visiteur doit voir qu'il a Omega, plus ce que son
   métier demande. Le bouton principal mène à l'appel offert d'une heure.
   Les sections suivent le gabarit Relay (acheté par Teo le 19/12) ; ses
   témoignages, chiffres et prix ne sont pas repris (règles du site) : leur
   place porte la journée type et les trois étapes du démarrage.
   Ajouter un métier = ajouter une entrée à METIERS.

   19/12/2026, le soir — textes repris à la manière de Scale AI : un seul
   bouton, « Réserver un appel » ; la rassurance (seuil, validation,
   données) dite une seule fois, dans les questions ; le prix ne se dit
   que sur /tarifs.

   23/12/2026 — chaque métier a sa vraie page. Les trois partageaient 55
   phrases sur 77 et le même grand titre : Google n'en gardait qu'une.
   Chacune a maintenant son grand titre, son chapô et ses questions ; ce qui
   est commun (les dix-neuf modules détaillés, le démarrage) ne vit plus que
   sur /metiers, qui présente les trois métiers côte à côte. Les boutons
   mènent au formulaire de l'appel d'une heure (/reserver-un-audit).

   26/12/2026 — cinq métiers de plus (Teo : « rajoute ce qu'on proposait à
   l'époque ») : ceux des anciennes pages /secteurs, fermées le 23/12.
   Cabinets dentaires, loueurs de voitures, cabinets d'avocats, hôtels et
   groupes de sociétés. Le fond vient de ces pages (components/secteurs/),
   réécrit à la mesure d'ici ; leurs logiciels et leurs noms restent fermés.
   Dentaire : /sous-traitance-donnees n'admet les données de santé qu'après
   un accord écrit, la page le dit donc dans ses questions.

   26/12/2026, le soir — Teo : « ça fait trop de modules à défiler ; si demain
   il y en a 15, c'est trop long ». Les cartes de /metiers et les onglets des
   pages deviennent un seul champ avec recherche (ChoixMetier.tsx) : la page
   garde la même longueur quel que soit le nombre de métiers.

   27/12/2026 — Teo : chaque page doit « présenter toutes les features qu'on
   avait à l'époque pour chaque SaaS ». Elles sont dans fonctions.ts, rangées
   par sujet, pour les six métiers qui avaient leur logiciel.
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/en/reserver-un-audit";
export const STUDIO = "/en/studio";

export const COMMUN = {
  pastille: "Industries",
  titre: "Omega, set up for your industry.",
  suite: "The same ERX, plus what your industry needs.",
  texte:
    "Omega is management software set up for your industry: its modules share the same data, and AI agents do the recurring work.",
  bouton: "Book a call",
  choisir: "Your industry",
  liste: {
    sourcil: "Your industry",
    titre: "Choose your industry.",
    suite: "Each with its screens, its words and its rules.",
    lien: "See the page",
  },
  /* 26/12/2026 — le champ « Votre métier » (ChoixMetier.tsx) */
  champ: {
    invite: "Choose from {n} industries",
    chercher: "Search for an industry",
    vide: "Your industry is not on the list? Omega can be set up for any company.",
  },
  /* 27/12/2026 — toutes les fonctions du métier (fonctions.ts) */
  fonctions: {
    sourcil: "All features",
    titre: "Everything Omega does for {pour}.",
    suite: "{n} features, sorted by topic.",
  },
  court: {
    sourcil: "The rest of your management",
    titre: "All the other modules are there too.",
    suite: "On the same data, for the whole company.",
    lien: "What each module does",
  },
  socle: {
    sourcil: "For every company",
    titre: "What every company gets.",
    suite: "All your management modules, and agents that do the repetitive work.",
    /* 20/12/2026 (Teo : « l'entreprise a beaucoup plus que 6 modules ») —
       les modules de l'ERX réel de Yacer (relevé du 12/12), plus le stock. */
    /* 21/12/2026 : recalé sur « Omega pour la formation » (Yacer, tiré du code) ;
       Chantiers, Interventions et Assistant ajoutés, les modules fusionnés chez lui
       gardés séparés à la demande de Teo. */
    cases: [
      { nom: "Customers", etiquette: "Records", texte: "Each customer has a record: their quotes, invoices, messages and what they owe you." },
      { nom: "Sales", etiquette: "Quotes · signature", texte: "Quotes, orders and invoices in one place. The quote is signed online, with a code sent by text." },
      { nom: "Sites", etiquette: "Situations", texte: "Contracts, progress bills, retentions and subcontracting, site by site." },
      { nom: "Purchasing", etiquette: "Orders", texte: "Every supplier invoice received is read, its duplicates spotted and its journal entry prepared." },
      { nom: "Payments", etiquette: "Suppliers", texte: "Invoices to pay are ready on their due date, with their document." },
      { nom: "Inventory", etiquette: "Quantities", texte: "Quantities follow every sale and every delivery received." },
      { nom: "Production", etiquette: "Manufacturing", texte: "Your manufacturing is tracked together with your inventory." },
      { nom: "Banking", etiquette: "Reconciliation", texte: "Your statements arrive on their own every day, and each payment is matched with its invoice." },
      { nom: "Cash flow", etiquette: "Forecasts", texte: "What will come in and what will go out, week by week." },
      { nom: "Receipts", etiquette: "Payments", texte: "Each payment received is allocated to the right invoice." },
      { nom: "Collections", etiquette: "Follow-ups", texte: "Overdue invoices are followed up, from the polite reminder to the formal notice." },
      { nom: "Accounting", etiquette: "Entries · VAT", texte: "Entries, VAT, audit file and closing are prepared from your sales, your purchases and your bank." },
      { nom: "Fixed assets", etiquette: "Depreciation", texte: "Your assets are tracked and depreciated, year after year." },
      { nom: "Documents", etiquette: "Documents", texte: "Each document is filed by case and by customer, and each upload is recorded." },
      { nom: "Inbox", etiquette: "Emails", texte: "Each email arrives sorted, with a reply ready in one click." },
      { nom: "Field service", etiquette: "Field", texte: "Equipment, maintenance contracts, schedule and work orders on the phone." },
      { nom: "Assistant", etiquette: "Questions", texte: "You ask a question about your figures in plain language, Omega answers from your data." },
      { nom: "Data migration", etiquette: "Previous software", texte: "Your customers, your trial balance and your fixed assets are brought over from your current software." },
      { nom: "Activity log", etiquette: "Traceability", texte: "Every action, by an agent or a person, is recorded with its date." },
    ],
  },
  journee: { sourcil: "A typical day", jour: "Today" },
  demarrer: {
    sourcil: "Getting started",
    titre: "Getting started with Omega.",
    suite: "Three steps, and the first one happens on this page.",
    etapes: [
      {
        titre: "You choose your industry",
        texte: "At the top of this page. If it is not there, tell us during the call.",
      },
      {
        titre: "A one-hour call, on us",
        texte: "We look with you at what Omega changes in your company, on your own cases.",
      },
      {
        titre: "We set up Omega at your company",
        texte: "After a visit on site, Omega is set up for your industry, with your data.",
      },
    ],
    surMesure: "Need something this page does not show?",
    surMesureLien: "Omega Studio builds it.",
  },
  faq: {
    titre: "Your questions, answered.",
    questions: [
      {
        q: "Do we have to leave our current software?",
        r: "No. Omega can also run alongside the software you keep. We decide together what it takes over.",
      },
      {
        q: "Who decides what goes out?",
        r: "You do. Below the limit you set, it goes out on its own; above it, a person approves. Your data stays in Paris, encrypted.",
      },
      {
        q: "My industry is not on the list?",
        r: "Omega can be set up for any company. Whatever else your industry needs, we build it.",
      },
      {
        q: "Do we have to install software on our computers?",
        r: "No. Omega opens in your browser, on a computer or a phone.",
      },
    ],
  },
  appel: {
    sourcil: "Free call",
    titre: "It all starts with a call. One hour, on us.",
    texte: "You walk us through your day. We leave with the first tasks to hand to the agents.",
  },
};

/* ── Le tableau de bord du haut : celui de l'accueil, au contenu du métier ── */
export type Ligne = {
  initiales: string;
  fond: string;
  nom: string;
  piece: string;
  montant: string;
  reste: string;
  statut: string;
  alerte?: boolean;
  coche?: boolean;
};
export type Tableau = {
  titre: string;
  filtre: string;
  colonnes: [string, string, string, string, string];
  lignes: Ligne[];
  resume: string;
  voir: string;
  valider: string;
};

/* ── Les quatre cartes « en plus pour votre métier » (gabarit Relay) ── */
export type Colonnes = { colonnes: { nom: string; cartes: { nom: string; note: string }[] }[] };
export type Fil = { lignes: { titre: string; note: string; quand: string }[] };
export type Regle = { etapes: [string, string, string] };
export type Barres = { titre: string; lignes: { nom: string; part: number; note: string; alerte?: boolean }[] };

export type Metier = {
  slug: string;
  choix: string;
  /** 26/12 — les autres mots qui mènent à lui dans la recherche du sélecteur */
  mots: string;
  /** « En plus pour … » */
  pour: string;
  /** 23/12 — le grand titre de la page du métier et son chapô */
  h1: string;
  chapo: string;
  /** le titre et le résumé qu'affiche Google (lib/seo.ts) */
  seo: { titre: string; court: boolean; resume: string };
  /** la phrase sous son aperçu, sur /metiers */
  carte: string;
  /** le titre de la section de l'écran, et sa suite */
  ecran: { titre: string; suite: string };
  tableau: Tableau;
  enPlus: {
    a: { titre: string; texte: string } & Colonnes;
    b: { titre: string; texte: string } & Fil;
    c: { titre: string; texte: string } & Regle;
    d: { titre: string; texte: string } & Barres;
  };
  /** `bref` : le même moment en une ligne, pour le téléphone (Teo, 27/12 : « trop de texte ») */
  journee: { titre: string; texte: string; moments: { heure: string; titre: string; bref: string; texte: string }[] };
  /** les questions du métier ; « Qui décide de ce qui part ? » s'y ajoute (COMMUN.faq) */
  faq: { titre: string; questions: { q: string; r: string }[] };
};

const VERT = "#5b6b53";
const BRUN = "#8a6a4f";
const BLEU = "#4f6680";
const ROSE = "#8a5566";
const GRIS = "#6b6b66";

export const METIERS: Metier[] = [
  {
    slug: "commerce-de-gros",
    choix: "Wholesale and hardware",
    mots: "wholesaler wholesale hardware distributor distribution building materials supplies depot trade counter store",
    pour: "wholesale",
    h1: "Management software for wholesalers and hardware stores.",
    chapo:
      "Omega brings together the counter, purchasing, inventory and accounting. Each customer has their own prices, each shipment goes into stock, and you are told about customers who stopped ordering.",
    seo: {
      titre: "Management software for wholesale and hardware",
      court: true,
      resume:
        "Prices per customer, inbound shipments, counter stock, customers who stopped ordering: Omega is set up for wholesalers and hardware stores.",
    },
    carte: "The counter, inbound shipments, prices per customer and thousands of items in stock.",
    ecran: {
      titre: "A morning at the depot.",
      suite: "The counter quotes are ready. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "Counter quotes",
      filtre: "All tradespeople",
      colonnes: ["Customer", "Document", "Amount", "Discount", "Status"],
      lignes: [
        { initiales: "ML", fond: VERT, nom: "Laurent Carpentry", piece: "Quote · 42 items", montant: "€3,180", reste: "8%", statut: "Ready" },
        { initiales: "PR", fond: BLEU, nom: "Ramos Plumbing", piece: "Quote · 17 items", montant: "€1,240", reste: "5%", statut: "Ready" },
        { initiales: "JB", fond: BRUN, nom: "Joseph Building", piece: "Quote · 64 items", montant: "€7,920", reste: "10%", statut: "Stock to check", alerte: true, coche: true },
        { initiales: "EH", fond: ROSE, nom: "Hugues Electrical", piece: "Quote · 23 items", montant: "€2,310", reste: "5%", statut: "Ready" },
        { initiales: "CM", fond: GRIS, nom: "Marie Tiling", piece: "Quote · 31 items", montant: "€4,060", reste: "12%", statut: "Unusual discount", alerte: true, coche: true },
        { initiales: "TM", fond: VERT, nom: "Marc Earthworks", piece: "Quote · 9 items", montant: "€980", reste: "3%", statut: "Ready" },
        { initiales: "AR", fond: BLEU, nom: "Atelier Rosier", piece: "Quote · 12 items", montant: "€1,560", reste: "5%", statut: "Ready" },
        { initiales: "BS", fond: BRUN, nom: "Bâti Services", piece: "Quote · 28 items", montant: "€3,740", reste: "8%", statut: "Ready" },
      ],
      resume:
        "Two quotes need a look. Joseph Building is ordering more than the depot has in stock, and the discount for Marie Tiling is above their usual price.",
      voir: "See the 2 quotes",
      valider: "Send the quotes",
    },
    enPlus: {
      a: {
        titre: "Counter and quotes for tradespeople",
        texte: "Each counter quote follows its path, from the first price to delivery.",
        colonnes: [
          { nom: "Quote", cartes: [{ nom: "Laurent Carpentry", note: "€3.2k" }, { nom: "Atelier Rosier", note: "€1.6k" }] },
          { nom: "Accepted", cartes: [{ nom: "Ramos Plumbing", note: "€1.2k" }, { nom: "Bâti Services", note: "€3.7k" }] },
          { nom: "Prepared", cartes: [{ nom: "Joseph Building", note: "€7.9k" }] },
          { nom: "Delivered", cartes: [{ nom: "Marie Tiling", note: "€4.1k" }, { nom: "Marc Earthworks", note: "€0.9k" }] },
        ],
      },
      b: {
        titre: "Inbound shipments and supplier purchases",
        texte: "The container arrives: quantities go into stock, differences go to the supplier.",
        lignes: [
          { titre: "Container received", note: "312 lines checked in", quand: "8 am" },
          { titre: "2 differences found", note: "Reported to the supplier", quand: "9 am" },
          { titre: "Stock up to date", note: "Cost price recalculated", quand: "10 am" },
        ],
      },
      c: {
        titre: "Prices per customer",
        texte: "Each tradesperson has their prices. They apply on their own, at the counter and on the phone.",
        etapes: ["A customer comes to the counter", "Their prices apply to the quote", "Quote sent with their discounts"],
      },
      d: {
        titre: "Thousands of items in stock",
        texte: "You see what is left, what is coming and what to reorder, item by item.",
        lignes: [
          { nom: "Cement 35 kg", part: 72, note: "120 bags" },
          { nom: "Corrugated sheet 3 m", part: 18, note: "To reorder", alerte: true },
          { nom: "PVC pipe 100", part: 55, note: "86 lengths" },
          { nom: "Stainless screws 5×50", part: 34, note: "Arriving Thursday" },
        ],
      },
    },
    journee: {
      titre: "A day at the depot",
      texte: "Four moments, from the counter to customers who stopped ordering.",
      moments: [
        {
          heure: "7:30 am",
          titre: "At the counter", bref: "The quote is prepared at the customer's prices.",
          texte: "A tradesperson asks for a quote for their site. The salesperson prepares it with that customer's prices and the depot's real stock.",
        },
        {
          heure: "11 am",
          titre: "Inbound shipments", bref: "Stock is up to date, differences are flagged.",
          texte: "The container has arrived. The quantities received go into stock, and differences with the order are reported to the supplier.",
        },
        {
          heure: "4 pm",
          titre: "Unpaid invoices", bref: "Each late customer receives their statement.",
          texte: "Omega follows up with late customers, each with their statement, and tells the owner about large amounts.",
        },
        {
          heure: "5 pm",
          titre: "Silent customers", bref: "A message is ready for each one.",
          texte: "Three regular customers have not ordered for two months. Omega flags them and prepares a message for each one.",
        },
      ],
    },
    faq: {
      titre: "A wholesaler's questions.",
      questions: [
        {
          q: "What happens when a container arrives?",
          r: "The quantities received go into stock and the cost price is recalculated. Differences with the order are reported to the supplier.",
        },
        {
          q: "Can we keep a different price for each customer?",
          r: "Yes. Their prices and discounts apply at the counter, on the phone and on their quotes.",
        },
        {
          q: "How do you spot a customer who stopped ordering?",
          r: "Omega knows how often each customer orders. When one of them stops, you are told and a message is ready.",
        },
        {
          q: "Can we keep our current software?",
          r: "Yes. Omega can also run alongside the software you keep, and we decide together what it takes over.",
        },
      ],
    },
  },
  {
    slug: "btp",
    choix: "Construction",
    mots: "construction builder building contractor public works site mason bricklayer plumber electrician tradesperson",
    pour: "construction",
    h1: "Management software for construction companies.",
    chapo:
      "Quotes, progress bills, retentions and subcontractors are tracked site by site, with the margin on each one. Accounting is prepared from the same data.",
    seo: {
      titre: "Construction management software: sites, quotes, billing",
      court: true,
      resume:
        "Quotes, progress bills, retentions, subcontractors, margin per site: Omega is set up for construction companies.",
    },
    carte: "Sites, progress bills, retentions and subcontractors.",
    ecran: {
      titre: "The end of November.",
      suite: "The progress bills are worked out. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "November progress bills",
      filtre: "All sites",
      colonnes: ["Site", "Progress bill", "Amount", "Retention", "Status"],
      lignes: [
        { initiales: "MR", fond: VERT, nom: "Rolland house", piece: "Bill no. 4 · 65%", montant: "€18,400", reste: "€920", statut: "Ready" },
        { initiales: "RT", fond: BLEU, nom: "Les Tilleuls Residence", piece: "Bill no. 7 · 90%", montant: "€42,600", reste: "€2,130", statut: "Ready" },
        { initiales: "EJ", fond: BRUN, nom: "Jean-Moulin School", piece: "Bill no. 2 · 30%", montant: "€26,100", reste: "€1,305", statut: "Change order to sign", alerte: true, coche: true },
        { initiales: "BM", fond: ROSE, nom: "Ma Mie Bakery", piece: "Bill no. 3 · 80%", montant: "€9,750", reste: "€488", statut: "Ready" },
        { initiales: "VD", fond: GRIS, nom: "Villa Duret", piece: "Bill no. 1 · 15%", montant: "€6,300", reste: "€315", statut: "Progress to confirm", alerte: true, coche: true },
        { initiales: "CS", fond: VERT, nom: "Saint-Clair Practice", piece: "Bill no. 5 · 70%", montant: "€12,900", reste: "€645", statut: "Ready" },
        { initiales: "MG", fond: BLEU, nom: "Garnier house", piece: "Bill no. 2 · 40%", montant: "€8,200", reste: "€410", statut: "Ready" },
        { initiales: "LP", fond: BRUN, nom: "Part-Dieu unit", piece: "Bill no. 6 · 85%", montant: "€15,300", reste: "€765", statut: "Ready" },
      ],
      resume:
        "Two progress bills need a look. The change order for Jean-Moulin School is not signed, and progress at Villa Duret has not been confirmed on site.",
      voir: "See the 2 progress bills",
      valider: "Send the progress bills",
    },
    enPlus: {
      a: {
        titre: "Each site tracked",
        texte: "Each site moves from one column to the next. The owner sees where each one stands.",
        colonnes: [
          { nom: "To start", cartes: [{ nom: "Villa Duret", note: "janv." }, { nom: "Part-Dieu unit", note: "Feb" }] },
          { nom: "In progress", cartes: [{ nom: "Rolland house", note: "65%" }, { nom: "Jean-Moulin School", note: "30%" }] },
          { nom: "Handover", cartes: [{ nom: "Les Tilleuls", note: "90%" }] },
          { nom: "Finished", cartes: [{ nom: "Ma Mie Bakery", note: "100%" }, { nom: "Garnier house", note: "100%" }] },
        ],
      },
      b: {
        titre: "Subcontractors",
        texte: "Their invoices arrive by email. Omega matches them with the work done before payment.",
        lignes: [
          { titre: "Plumbing invoice received", note: "Trade 07 · Rolland house", quand: "8 am" },
          { titre: "Matched with the work done", note: "80% of the trade done", quand: "9 am" },
          { titre: "Ready to pay", note: "Amount is correct", quand: "10 am" },
        ],
      },
      c: {
        titre: "Quotes and progress bills",
        texte: "At month end, the progress bill is worked out from the site's real progress.",
        etapes: ["End of the month", "Bill worked out from progress", "Sent to the client"],
      },
      d: {
        titre: "Retentions",
        texte: "Each retention keeps its release date. Omega tells you before it is due.",
        lignes: [
          { nom: "Les Tilleuls Residence", part: 88, note: "Released in Jan", alerte: true },
          { nom: "Ma Mie Bakery", part: 60, note: "May 2027" },
          { nom: "Garnier house", part: 35, note: "Sept 2027" },
          { nom: "Saint-Clair Practice", part: 12, note: "Nov 2027" },
        ],
      },
    },
    journee: {
      titre: "A day in the company",
      texte: "Four moments, from the site to the margin.",
      moments: [
        {
          heure: "7 am",
          titre: "On site", bref: "Progress is noted on the phone.",
          texte: "The site manager notes progress on their phone. The owner follows each site from the office.",
        },
        {
          heure: "12 pm",
          titre: "The progress bill", bref: "It is worked out, retention included.",
          texte: "Month end: the progress bill is worked out from the site's real progress, retention included.",
        },
        {
          heure: "5 pm",
          titre: "Subcontractors", bref: "Their invoices are matched with the work done.",
          texte: "Subcontractors' invoices arrive. Omega matches them with the work done before they are paid.",
        },
        {
          heure: "6 pm",
          titre: "The site margin", bref: "It is up to date before you go home.",
          texte: "Purchases, hours and subcontracting are up to date. The owner sees the margin on each site before going home.",
        },
      ],
    },
    faq: {
      titre: "A construction company's questions.",
      questions: [
        {
          q: "How is a progress bill worked out?",
          r: "From the progress noted on site, less the retention. You review it before it goes to the customer.",
        },
        {
          q: "Can we see the margin on each site?",
          r: "Yes. Purchases, hours and subcontracting are counted on the site, and the margin can be read while the work is under way.",
        },
        {
          q: "Who checks subcontractors' invoices?",
          r: "Omega matches them with the work done, trade by trade. You approve before payment.",
        },
        {
          q: "Can we keep our quoting software?",
          r: "Yes. Omega can also run alongside the software you keep, and we decide together what it takes over.",
        },
      ],
    },
  },
  {
    slug: "architectes",
    choix: "Architects",
    mots: "architect architecture firm project management permit",
    pour: "architects",
    h1: "Management software for architecture firms.",
    chapo:
      "Fees by phase, site visits, punch lists and permits in one place. The invoice follows the approved phase, and the site report is ready when you get back to the office.",
    seo: {
      titre: "Management software for architecture firms",
      court: false,
      resume:
        "Fees by phase, site visits, punch lists and site reports: Omega is set up for architecture firms.",
    },
    carte: "Phases, fees, site visits and the permit calendar.",
    ecran: {
      titre: "Early December.",
      suite: "The fee invoices are ready. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "December fees",
      filtre: "All projects",
      colonnes: ["Project", "Phase", "Fees", "Balance due", "Status"],
      lignes: [
        { initiales: "PE", fond: VERT, nom: "Childcare center", piece: "Detailed design · approved", montant: "€12,400", reste: "€12,400", statut: "Ready" },
        { initiales: "ML", fond: BLEU, nom: "Lemoine house", piece: "Permit · filed", montant: "€6,800", reste: "€3,400", statut: "Ready" },
        { initiales: "GS", fond: BRUN, nom: "School complex", piece: "Bid documents · under way", montant: "€21,600", reste: "€21,600", statut: "Phase not approved", alerte: true, coche: true },
        { initiales: "VB", fond: ROSE, nom: "Villa Bellevue", piece: "Schematic design · approved", montant: "€4,200", reste: "€4,200", statut: "Ready" },
        { initiales: "CM", fond: GRIS, nom: "Martin fence", piece: "Planning notice · granted", montant: "€1,100", reste: "€1,100", statut: "Amount to check", alerte: true, coche: true },
        { initiales: "IA", fond: VERT, nom: "Les Alizés building", piece: "Sketch · approved", montant: "€3,900", reste: "€3,900", statut: "Ready" },
        { initiales: "ER", fond: BLEU, nom: "Rolland extension", piece: "Schematic design · approved", montant: "€2,700", reste: "€1,350", statut: "Ready" },
        { initiales: "SD", fond: BRUN, nom: "Dubois extra floor", piece: "Permit · filed", montant: "€5,300", reste: "€5,300", statut: "Ready" },
      ],
      resume:
        "Two invoices need a look. The bid documents phase for the school complex is not yet approved by the client, and the amount for the Martin fence is higher than planned in its contract.",
      voir: "See the 2 invoices",
      valider: "Send the invoices",
    },
    enPlus: {
      a: {
        titre: "Punch list tracked from one visit to the next",
        texte: "Each item keeps its trade, its photo and its date. At the next visit, you see what has been cleared.",
        colonnes: [
          { nom: "Reported", cartes: [{ nom: "Render crack", note: "Trade 02" }, { nom: "Door threshold", note: "Trade 05" }] },
          { nom: "Sent on", cartes: [{ nom: "Guardrail", note: "Trade 04" }] },
          { nom: "In progress", cartes: [{ nom: "Outlet, room 2", note: "Trade 08" }, { nom: "Tile grout", note: "Trade 06" }] },
          { nom: "Cleared", cartes: [{ nom: "Roller shutter", note: "Trade 03" }, { nom: "Lobby paint", note: "Trade 09" }] },
        ],
      },
      b: {
        titre: "Site visit, dictated",
        texte: "You dictate as you walk. The report is prepared while you head back.",
        lignes: [
          { titre: "Visit of December 12", note: "Dictation · 6 min", quand: "9 am" },
          { titre: "Report ready", note: "8 items, 3 photos", quand: "10 am" },
          { titre: "Sent to contractors", note: "One per trade", quand: "11 am" },
        ],
      },
      c: {
        titre: "Fees billed by phase",
        texte: "An approved phase prepares its fee invoice, at the right percentage of the contract.",
        etapes: ["Client approves detailed design", "Fee invoice prepared", "Sent to the client"],
      },
      d: {
        titre: "Permit calendar",
        texte: "Each filing, each review period and each end of appeal, in one place.",
        lignes: [
          { nom: "Childcare permit", part: 64, note: "Under review · Jan 21" },
          { nom: "Lemoine permit", part: 86, note: "Documents to provide", alerte: true },
          { nom: "Martin fence notice", part: 100, note: "Tacit approval" },
          { nom: "Dubois permit", part: 22, note: "Filed · Dec 2" },
        ],
      },
    },
    journee: {
      titre: "A day at the firm",
      texte: "Three moments, from the site to the bank.",
      moments: [
        {
          heure: "9 am",
          titre: "On site", bref: "You dictate, the report is prepared.",
          texte: "You dictate your comments as you walk. When you get back, the report is ready, punch list included.",
        },
        {
          heure: "2 pm",
          titre: "At the office", bref: "Phase approved, fee invoice ready.",
          texte: "The client approves the “detailed design” phase. The fee invoice is already ready.",
        },
        {
          heure: "5 pm",
          titre: "Banking", bref: "The payment is matched with its invoice.",
          texte: "A client's payment arrives. Omega matches it with its invoice and follows up with those who are late.",
        },
      ],
    },
    faq: {
      titre: "An architecture firm's questions.",
      questions: [
        {
          q: "How are fees billed by phase?",
          r: "When the client approves a phase, the invoice is prepared at the percentage set in the contract. You review it before it goes out.",
        },
        {
          q: "Do we have to write the report after the visit?",
          r: "No. You dictate your comments as you walk, and the report is ready with its punch list and its photos.",
        },
        {
          q: "Do we have to change drawing software?",
          r: "No. Omega handles the firm's management and leaves your drawing tools in place.",
        },
        {
          q: "What happens if a permit document is missing?",
          r: "It is flagged in the permit calendar, with the review period under way.",
        },
      ],
    },
  },
  {
    slug: "cabinets-dentaires",
    choix: "Dental practices",
    mots: "dentist dental orthodontist teeth clinic",
    pour: "dental practices",
    h1: "Management software for dental practices.",
    chapo:
      "The calendar, treatment plans, quotes and payments are tracked together. A canceled slot arrives with the patients who can take it, and each signed plan is tracked to its last payment.",
    seo: {
      titre: "Management software for dental practices",
      court: false,
      resume:
        "Canceled slots, signed plans without an appointment, lab returns, patient balances: Omega is set up for dental practices.",
    },
    carte: "Canceled slots, treatment plans, the lab and patient balances.",
    ecran: {
      titre: "Before the first patient.",
      suite: "Signed plans have their next slot. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "Plans to schedule",
      filtre: "All dentists",
      colonnes: ["Patient", "Treatment", "Quote", "Balance due", "Status"],
      lignes: [
        { initiales: "ML", fond: VERT, nom: "Ms. Lacroix", piece: "Crown · 2 sessions", montant: "€620", reste: "€120", statut: "Slot found" },
        { initiales: "MD", fond: BLEU, nom: "Mr. Dorval", piece: "Implant · 3 sessions", montant: "€1,950", reste: "€1,450", statut: "Slot found" },
        { initiales: "MR", fond: BRUN, nom: "Ms. Renaud", piece: "Bridge · 3 sessions", montant: "€1,480", reste: "€390", statut: "Insurer to chase", alerte: true, coche: true },
        { initiales: "MP", fond: ROSE, nom: "Mr. Perrin", piece: "Filling · 1 session", montant: "€95", reste: "€0", statut: "Slot found" },
        { initiales: "MF", fond: GRIS, nom: "Ms. Faure", piece: "Crown · 2 sessions", montant: "€580", reste: "€80", statut: "Quote expiring soon", alerte: true, coche: true },
        { initiales: "MC", fond: VERT, nom: "Mr. Colin", piece: "Aligner · 1 session", montant: "€320", reste: "€180", statut: "Slot found" },
        { initiales: "MA", fond: BLEU, nom: "Ms. Aubry", piece: "Denture · 4 sessions", montant: "€1,260", reste: "€240", statut: "Slot found" },
        { initiales: "MK", fond: BRUN, nom: "Mr. Keller", piece: "Inlay · 2 sessions", montant: "€390", reste: "€90", statut: "Slot found" },
      ],
      resume:
        "Two plans need a look. The insurer has not yet answered for Ms. Renaud, and the quote for Ms. Faure expires in six days.",
      voir: "See the 2 plans",
      valider: "Offer the slots",
    },
    enPlus: {
      a: {
        titre: "Canceled slots filled again",
        texte: "Each cancellation arrives with the patients who can take the slot. The assistant only has to call.",
        colonnes: [
          { nom: "Freed up", cartes: [{ nom: "Thursday 2 pm", note: "1 h" }, { nom: "Friday 10 am", note: "45 min" }] },
          { nom: "Offered", cartes: [{ nom: "Wednesday 11 am", note: "30 min" }] },
          { nom: "Filled", cartes: [{ nom: "Tuesday 9 am", note: "45 min" }, { nom: "Tuesday 4:30 pm", note: "30 min" }] },
        ],
      },
      b: {
        titre: "Lab and implants",
        texte: "Two days before fitting, Omega checks that the lab work is back and the implant is in stock.",
        lignes: [
          { titre: "Thursday's fittings checked", note: "3 fittings", quand: "8 am" },
          { titre: "One crown is missing", note: "Still at the lab", quand: "8 am" },
          { titre: "Lab contacted", note: "Message reviewed, then sent", quand: "9 am" },
        ],
      },
      c: {
        titre: "Plans tracked to the end",
        texte: "Sessions left, insurer approval, patient balance: a signed quote is no longer forgotten.",
        etapes: ["A patient signs their quote", "Their sessions are suggested", "Their payments are tracked"],
      },
      d: {
        titre: "Check-ups due",
        texte: "Patients due for a visit come up next to gaps in the calendar, from the oldest to the newest.",
        lignes: [
          { nom: "Ms. Girard", part: 100, note: "14 months", alerte: true },
          { nom: "Mr. Lenoir", part: 92, note: "13 months" },
          { nom: "Weber family", part: 86, note: "12 months" },
          { nom: "Ms. Blanc", part: 78, note: "11 months" },
        ],
      },
    },
    journee: {
      titre: "A day at the dental practice",
      texte: "Four moments, from the first patient to patient balances.",
      moments: [
        {
          heure: "7:30 am",
          titre: "The morning briefing", bref: "Freed slots, plans without an appointment, fittings to check.",
          texte: "Before the first patient, the team sees the freed slots, the signed plans without an appointment and the fittings to check.",
        },
        {
          heure: "10 am",
          titre: "A cancellation", bref: "Omega suggests three patients for this slot.",
          texte: "A patient cancels their afternoon session. Omega suggests three patients this slot suits, based on the length of the treatment and the dentist.",
        },
        {
          heure: "2 pm",
          titre: "The lab", bref: "Late crown: the assistant is told.",
          texte: "A crown expected for Thursday is not back. The assistant is told, and the message to the lab is ready.",
        },
        {
          heure: "6 pm",
          titre: "Patient balances", bref: "Late payments have their reminder ready.",
          texte: "Today's payments are matched with treatment plans. Those that are late have their reminder ready.",
        },
      ],
    },
    faq: {
      titre: "A dental practice's questions.",
      questions: [
        {
          q: "Do we have to change dental software?",
          r: "No. Omega handles the practice's management and leaves in place the software that holds your patient records.",
        },
        {
          q: "What happens to patient data?",
          r: "Health data only enters Omega after a written agreement that sets its safeguards. Omega reads no X-rays and gives no medical opinion.",
        },
        {
          q: "Who takes the place of a patient who cancels?",
          r: "You set the order. By default, an accepted plan comes before the waiting list, then check-ups due. Your assistant makes the call.",
        },
        {
          q: "And once the insurer has answered?",
          r: "Omega checks that an appointment followed the approval. It also flags a quote about to expire, before it has to be redone.",
        },
      ],
    },
  },
  {
    slug: "location-de-voitures",
    choix: "Car rental",
    mots: "car rental hire vehicle van fleet agency",
    pour: "car rental agencies",
    h1: "Management software for car rental companies.",
    chapo:
      "Each vehicle is tracked from pickup to return, and until it is resold. Return photos are compared with pickup photos, the invoice is priced from your price list and each fine finds its contract.",
    seo: {
      titre: "Management software for car rental",
      court: true,
      resume:
        "Vehicle inspections, damage billed, fines and tolls, fleet servicing: Omega is set up for car rental agencies.",
    },
    carte: "Vehicle inspections, returns to bill, fines and fleet servicing.",
    ecran: {
      titre: "Monday, before opening.",
      suite: "The weekend's returns are priced. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "Weekend returns",
      filtre: "All agencies",
      colonnes: ["Vehicle", "Return", "To invoice", "Deposit", "Status"],
      lignes: [
        { initiales: "GK", fond: VERT, nom: "City car GK-412", piece: "Missing fuel", montant: "€34", reste: "€800", statut: "Ready" },
        { initiales: "HD", fond: BLEU, nom: "Van HD-731", piece: "3 h late", montant: "€45", reste: "€1,000", statut: "Ready" },
        { initiales: "FB", fond: BRUN, nom: "SUV FB-208", piece: "Scratch on door", montant: "€290", reste: "€1,200", statut: "Photo to check", alerte: true, coche: true },
        { initiales: "GN", fond: ROSE, nom: "City car GN-640", piece: "Damaged rim", montant: "€140", reste: "€800", statut: "Ready" },
        { initiales: "FW", fond: GRIS, nom: "Minivan FW-319", piece: "Cracked windshield", montant: "€420", reste: "€1,500", statut: "Not in price list", alerte: true, coche: true },
        { initiales: "EL", fond: VERT, nom: "Sedan EL-056", piece: "Nothing to report", montant: "€0", reste: "€1,200", statut: "Deposit to return" },
        { initiales: "HA", fond: BLEU, nom: "City car HA-875", piece: "Cleaning", montant: "€60", reste: "€800", statut: "Ready" },
        { initiales: "GT", fond: BRUN, nom: "SUV GT-127", piece: "240 extra km", montant: "€72", reste: "€1,200", statut: "Ready" },
      ],
      resume:
        "Two returns need a look. The pickup photo of SUV FB-208 does not show the whole door, and your price list does not cover the windshield of minivan FW-319.",
      voir: "See the 2 returns",
      valider: "Send the invoices",
    },
    enPlus: {
      a: {
        titre: "Back on the road",
        texte: "As soon as a vehicle comes back, it is made ready again, with the time of the next pickup.",
        colonnes: [
          { nom: "Back", cartes: [{ nom: "City car GK-412", note: "8 am" }, { nom: "SUV FB-208", note: "8:30 am" }] },
          { nom: "Cleaning", cartes: [{ nom: "Sedan EL-056", note: "9 am" }] },
          { nom: "Workshop", cartes: [{ nom: "Minivan FW-319", note: "Thursday" }] },
          { nom: "Ready", cartes: [{ nom: "City car HA-875", note: "10 am" }, { nom: "Van HD-731", note: "11 am" }] },
        ],
      },
      b: {
        titre: "Inspections compared",
        texte: "The customer signs at pickup. At return, each photo is compared with the one taken from the same angle.",
        lignes: [
          { titre: "Pickup signed", note: "12 photos", quand: "Friday" },
          { titre: "Return photographed", note: "12 photos", quand: "Sunday" },
          { titre: "Scratch priced", note: "From your price list", quand: "Sunday" },
        ],
      },
      c: {
        titre: "Fines and tolls",
        texte: "Each notice is linked to that day's contract, and the driver is named in time.",
        etapes: ["A notice arrives", "Its contract is found", "The driver form is ready"],
      },
      d: {
        titre: "Servicing and leaving the fleet",
        texte: "Services fit between two bookings. A vehicle that costs more than it brings in is flagged.",
        lignes: [
          { nom: "Sedan EL-056", part: 80, note: "Service Tuesday" },
          { nom: "Van HD-731", part: 95, note: "Roadworthiness test", alerte: true },
          { nom: "City car GN-640", part: 60, note: "Tires Thursday" },
          { nom: "SUV GT-127", part: 100, note: "To resell" },
        ],
      },
    },
    journee: {
      titre: "A day at the agency",
      texte: "Four moments, from opening to fines.",
      moments: [
        {
          heure: "7:30 am",
          titre: "Before opening", bref: "Returns to bill, vehicles to prepare, today's pickups.",
          texte: "The agency sees the returns to bill, the vehicles to prepare and today's pickups.",
        },
        {
          heure: "9 am",
          titre: "A pickup", bref: "Photos, then a signature on the phone.",
          texte: "The agent photographs the vehicle, angle by angle. The customer signs the inspection on the phone.",
        },
        {
          heure: "3 pm",
          titre: "A return", bref: "The scratch is priced from your price list.",
          texte: "A scratch was not there at pickup. The two photos are side by side, and the amount follows your price list.",
        },
        {
          heure: "5 pm",
          titre: "Fines", bref: "The contract is found, the driver form is ready.",
          texte: "A fine notice has arrived. Omega finds the contract and prepares the form naming the driver.",
        },
      ],
    },
    faq: {
      titre: "A car rental company's questions.",
      questions: [
        {
          q: "How is damage billed?",
          r: "The return photo is compared with the pickup photo, then the amount is worked out from your price list. The agency approves before it goes out.",
        },
        {
          q: "What happens when a fine arrives?",
          r: "Omega links it to the contract running on that date and prepares the form naming the driver, due within 45 days.",
        },
        {
          q: "What if a customer disputes the charge?",
          r: "The signed inspection, the dated photos, the contract and the price list are gathered in one file, ready for the bank.",
        },
        {
          q: "Do we have to replace our booking software?",
          r: "No. Omega can also run alongside it and tracks what happens between two contracts.",
        },
      ],
    },
  },
  {
    slug: "avocats",
    choix: "Law firms",
    mots: "lawyer attorney law legal counsel firm",
    pour: "law firms",
    h1: "Management software for law firms.",
    chapo:
      "Cases, documents, deadlines and fees in one place. Each fact points to the document and page it rests on, and each fee invoice is tracked until it is paid.",
    seo: {
      titre: "Management software for law firms",
      court: false,
      resume:
        "Documents read and filed, procedural deadlines, fee agreements and fee invoices: Omega is set up for law firms.",
    },
    carte: "Documents, procedural deadlines, fee agreements and fee invoices.",
    ecran: {
      titre: "Month end at the firm.",
      suite: "The fee invoices are prepared. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "Fee invoices",
      filtre: "All partners",
      colonnes: ["Case", "Agreement", "Fees", "Balance due", "Status"],
      lignes: [
        { initiales: "BM", fond: VERT, nom: "Morel lease", piece: "Flat fee · trial", montant: "€2,400", reste: "€1,200", statut: "Ready" },
        { initiales: "SV", fond: BLEU, nom: "Vidal estate", piece: "Time spent · 9 h", montant: "€1,980", reste: "€1,980", statut: "Ready" },
        { initiales: "LP", fond: BRUN, nom: "Les Pins condominium", piece: "Flat fee · expert review", montant: "€3,200", reste: "€3,200", statut: "Flat fee exceeded", alerte: true, coche: true },
        { initiales: "LR", fond: ROSE, nom: "Roche dismissal", piece: "Flat fee · trial", montant: "€1,800", reste: "€900", statut: "Ready" },
        { initiales: "CL", fond: GRIS, nom: "Lambert site", piece: "Time spent · 14 h", montant: "€3,080", reste: "€3,080", statut: "Agreement to sign", alerte: true, coche: true },
        { initiales: "SD", fond: VERT, nom: "Duval company", piece: "Retainer · advice", montant: "€650", reste: "€650", statut: "Ready" },
        { initiales: "RA", fond: BLEU, nom: "Aubin appeal", piece: "Flat fee · appeal", montant: "€2,900", reste: "€2,900", statut: "Ready" },
        { initiales: "DM", fond: BRUN, nom: "Meyer divorce", piece: "Flat fee · amicable", montant: "€1,500", reste: "€750", statut: "Ready" },
      ],
      resume:
        "Two invoices need a look. The hours spent on the Les Pins condominium are above the flat fee, and the agreement for the Lambert site is not yet signed.",
      voir: "See the 2 invoices",
      valider: "Send the invoices",
    },
    enPlus: {
      a: {
        titre: "Documents in each case",
        texte: "Each document keeps its number, its source and its date. You see the ones the firm is still waiting for.",
        colonnes: [
          { nom: "Expected", cartes: [{ nom: "Bank statements", note: "Vidal" }, { nom: "Expert report", note: "Les Pins" }] },
          { nom: "Received", cartes: [{ nom: "Signed lease", note: "Morel" }] },
          { nom: "Read", cartes: [{ nom: "Official record of May 4", note: "Lambert" }, { nom: "Employment contract", note: "Roche" }] },
          { nom: "Disclosed", cartes: [{ nom: "Exhibit no. 12", note: "Morel" }] },
        ],
      },
      b: {
        titre: "Timeline linked to documents",
        texte: "Omega reads each document, even scanned. Each fact is dated and points to the page it rests on.",
        lignes: [
          { titre: "Opposing exhibits received", note: "9 documents", quand: "8 am" },
          { titre: "14 dated facts", note: "Each linked to its page", quand: "9 am" },
          { titre: "2 contradictions", note: "Shown side by side", quand: "9 am" },
        ],
      },
      c: {
        titre: "Agreements and fees",
        texte: "Before each invoice, time spent is compared with the agreement signed with the client.",
        etapes: ["A task is logged", "The flat fee is checked", "The invoice is prepared"],
      },
      d: {
        titre: "Procedural deadlines",
        texte: "Deadlines for all cases are sorted, from the nearest to the furthest.",
        lignes: [
          { nom: "Appeal brief", part: 90, note: "8 days", alerte: true },
          { nom: "Comments to the expert", part: 70, note: "14 days" },
          { nom: "Morel reply", part: 45, note: "25 days" },
          { nom: "Cross-appeal", part: 20, note: "43 days" },
        ],
      },
    },
    journee: {
      titre: "A day at the law firm",
      texte: "Four moments, from the hearing to the fees.",
      moments: [
        {
          heure: "7 am",
          titre: "Before the hearing", bref: "Deadlines and documents expected, case by case.",
          texte: "This week's deadlines and the documents expected are gathered, case by case.",
        },
        {
          heure: "11 am",
          titre: "Opposing counsel's exhibits", bref: "Omega shows what they confirm or contradict.",
          texte: "They have just arrived. Omega reads them and shows what they confirm or contradict in your case.",
        },
        {
          heure: "3 pm",
          titre: "A new client", bref: "The reply is ready, with an appointment suggested.",
          texte: "They wrote to you by email. A reply is ready, with a suggested appointment.",
        },
        {
          heure: "6 pm",
          titre: "Fees", bref: "Late invoices have their reminder ready.",
          texte: "Late invoices have their reminder ready, and a flat fee that is exceeded is flagged before the invoice.",
        },
      ],
    },
    faq: {
      titre: "A law firm's questions.",
      questions: [
        {
          q: "Does Omega draft our filings?",
          r: "No. It reads documents, dates facts and flags contradictions. Drafting and strategy stay with the firm.",
        },
        {
          q: "What about professional secrecy?",
          r: "Omega only reads the cases you open to it, and every access is logged. Your documents train no model.",
        },
        {
          q: "Does it read scanned documents?",
          r: "Yes. Each fact found points to the page of its document, which you can open to check.",
        },
        {
          q: "Can we track several types of agreement?",
          r: "Yes. Flat fee, time spent or retainer: each case follows its own, and going over is flagged.",
        },
      ],
    },
  },
  {
    slug: "hotels",
    choix: "Hotels",
    mots: "hotel hotelier hospitality rooms front desk",
    pour: "hotels",
    h1: "Management software for hotels.",
    chapo:
      "Omega tracks each stay, from the request to the last payment. Extras are checked before departure, platform commissions are verified, and accounting is prepared from the same data.",
    seo: {
      titre: "Hotel management software: stays and commissions",
      court: true,
      resume:
        "Guest requests, canceled rooms, extras on the bill, platform commissions: Omega is set up for hotels.",
    },
    carte: "Guest requests, canceled rooms, extras and platform commissions.",
    ecran: {
      titre: "A morning at the front desk.",
      suite: "The bills for today's departures are checked. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "Today's departures",
      filtre: "All rooms",
      colonnes: ["Customer", "Stay", "Bill", "Extras", "Status"],
      lignes: [
        { initiales: "EF", fond: VERT, nom: "Emma Fischer", piece: "Room 8 · 2 nights", montant: "€236", reste: "€24", statut: "Ready" },
        { initiales: "TL", fond: BLEU, nom: "Thomas Lemaire", piece: "Room 12 · 1 night", montant: "€142", reste: "€18", statut: "Ready" },
        { initiales: "FM", fond: BRUN, nom: "Moreau family", piece: "Room 21 · 3 nights", montant: "€864", reste: "€54", statut: "Parking to add", alerte: true, coche: true },
        { initiales: "CV", fond: ROSE, nom: "Claire Vasseur", piece: "Room 14 · 2 nights", montant: "€258", reste: "€0", statut: "Ready" },
        { initiales: "SA", fond: GRIS, nom: "Arvel company", piece: "Seminar · 5 rooms", montant: "€2,150", reste: "€310", statut: "Deposit to deduct", alerte: true, coche: true },
        { initiales: "PR", fond: VERT, nom: "Paul Renard", piece: "Room 3 · 4 nights", montant: "€492", reste: "€46", statut: "Ready" },
        { initiales: "LR", fond: BLEU, nom: "Lucia Romano", piece: "Room 17 · 1 night", montant: "€128", reste: "€12", statut: "Ready" },
        { initiales: "FO", fond: BRUN, nom: "Ortega family", piece: "Room 5 · 2 nights", montant: "€310", reste: "€38", statut: "Ready" },
      ],
      resume:
        "Two bills need a look. Three nights of parking are missing from the Moreau family's, and the Arvel company's deposit has not been deducted yet.",
      voir: "See the 2 invoices",
      valider: "Approve the departures",
    },
    enPlus: {
      a: {
        titre: "Canceled rooms offered again",
        texte: "A room that frees up is offered to guests who were waiting for those dates. The first to confirm gets it.",
        colonnes: [
          { nom: "Canceled", cartes: [{ nom: "Room 14, Saturday", note: "5:52 pm" }, { nom: "Room 6, Friday", note: "6:10 pm" }] },
          { nom: "Suggested", cartes: [{ nom: "Room 9, Sunday", note: "3 guests" }] },
          { nom: "Rebooked", cartes: [{ nom: "Room 21, Thursday", note: "Direct" }, { nom: "Room 3, Saturday", note: "Direct" }] },
        ],
      },
      b: {
        titre: "Guest requests",
        texte: "A guest writes at night, in their language. The answer comes from your availability and your rules.",
        lignes: [
          { titre: "Question in German", note: "Arrival after midnight", quand: "11:40 pm" },
          { titre: "Answer in German", note: "What to do on arrival", quand: "11:41 pm" },
          { titre: "Night porter told", note: "Room 8", quand: "11:41 pm" },
        ],
      },
      c: {
        titre: "Extras on the bill",
        texte: "Parking, breakfast, minibar: what was used is compared with the bill before departure.",
        etapes: ["A departure is planned", "Its extras are checked", "The bill is complete"],
      },
      d: {
        titre: "Platform commissions",
        texte: "Each platform invoice is matched with actual stays. One commission too many comes up with its reason.",
        lignes: [
          { nom: "Stay canceled", part: 100, note: "To dispute", alerte: true },
          { nom: "Stay cut short", part: 70, note: "To dispute", alerte: true },
          { nom: "Guest did not show", part: 45, note: "To check" },
          { nom: "38 other stays", part: 20, note: "Correct" },
        ],
      },
    },
    journee: {
      titre: "A day at the hotel",
      texte: "Four moments, from last night to the invoices.",
      moments: [
        {
          heure: "7 am",
          titre: "The front desk opens", bref: "Last night's requests have their answer.",
          texte: "Last night's requests have their answer, and the bills for today's departures are checked.",
        },
        {
          heure: "11 am",
          titre: "A cancellation", bref: "Three guests were waiting for this date.",
          texte: "Room 14 frees up for Saturday. Three guests were waiting for this date, and their message is ready.",
        },
        {
          heure: "3 pm",
          titre: "Arrivals", bref: "Times and special requests are known.",
          texte: "Arrival times and special requests are known. The crib for room 22 is already noted.",
        },
        {
          heure: "6 pm",
          titre: "Invoices", bref: "They are read and ready to pay.",
          texte: "Those from the laundry and suppliers are read, matched with orders and ready to pay.",
        },
      ],
    },
    faq: {
      titre: "A hotelier's questions.",
      questions: [
        {
          q: "Do we have to change booking software?",
          r: "No. Omega can also run alongside your booking software and your till, and checks what gets lost between the two.",
        },
        {
          q: "How does it answer guests?",
          r: "From your availability and the information your team has approved. What it does not know goes to the front desk.",
        },
        {
          q: "How does it check commissions?",
          r: "It compares the platform's invoice with actual stays. A difference arrives with its reason and a dispute to review.",
        },
        {
          q: "What about the restaurant or the spa?",
          r: "What is charged to the room is matched with the bill before departure. You see each activity's sales on the same page.",
        },
      ],
    },
  },
  {
    slug: "groupes",
    choix: "Company groups",
    mots: "holding subsidiary company group reporting multi-company companies",
    pour: "company groups",
    h1: "Management software for company groups.",
    chapo:
      "Each company keeps its own books, and management sees the whole. A customer, a supplier or a contract has one record across the group, with what it means for each company.",
    seo: {
      titre: "Management software for company groups",
      court: false,
      resume:
        "Each company's cash, shared customers, contracts to end, reports: Omega is set up for groups of several companies.",
    },
    carte: "Each company's figures, shared customers, contracts and reports.",
    ecran: {
      titre: "The group, this Monday.",
      suite: "Each company's figures are in. Omega flags the two that need a look.",
    },
    tableau: {
      titre: "Companies in the group",
      filtre: "All divisions",
      colonnes: ["Company", "Division", "Sales", "Cash flow", "Status"],
      lignes: [
        { initiales: "NN", fond: VERT, nom: "North Wholesale", piece: "Distribution", montant: "€412k", reste: "€186k", statut: "Up to date" },
        { initiales: "AV", fond: BLEU, nom: "Vallon Workshops", piece: "Manufacturing", montant: "€268k", reste: "€94k", statut: "Up to date" },
        { initiales: "TV", fond: BRUN, nom: "Vallon Transport", piece: "Logistics", montant: "€154k", reste: "€41k", statut: "Late report", alerte: true, coche: true },
        { initiales: "VI", fond: ROSE, nom: "Vallon Real Estate", piece: "Real estate", montant: "€73k", reste: "€210k", statut: "Up to date" },
        { initiales: "NS", fond: GRIS, nom: "South Wholesale", piece: "Distribution", montant: "€385k", reste: "€62k", statut: "Gap to explain", alerte: true, coche: true },
        { initiales: "VS", fond: VERT, nom: "Vallon Services", piece: "Services", montant: "€97k", reste: "€38k", statut: "Up to date" },
        { initiales: "GV", fond: BLEU, nom: "Vallon Garage", piece: "Automotive", montant: "€121k", reste: "€55k", statut: "Up to date" },
        { initiales: "VE", fond: BRUN, nom: "Vallon Energy", piece: "Energy", montant: "€88k", reste: "€47k", statut: "Up to date" },
      ],
      resume:
        "Two companies need a look. Vallon Transport has not sent this month's report, and sales at South Wholesale do not match its receipts.",
      voir: "See the 2 companies",
      valider: "Send the summary",
    },
    enPlus: {
      a: {
        titre: "Shared customers and suppliers",
        texte: "The same customer has three names in three companies. Omega suggests a single record, and a person confirms.",
        colonnes: [
          { nom: "To merge", cartes: [{ nom: "Harbor Hotel", note: "3 codes" }, { nom: "Vallon Town Hall", note: "2 codes" }] },
          { nom: "To confirm", cartes: [{ nom: "SCI Les Palmiers", note: "2 codes" }] },
          { nom: "Merged", cartes: [{ nom: "Morel Kitchens", note: "4 codes" }, { nom: "Central Garage", note: "2 codes" }] },
        ],
      },
      b: {
        titre: "Contracts to end",
        texte: "Each contract keeps its notice period. The letter is ready before the deadline.",
        lignes: [
          { titre: "Elevator maintenance", note: "3 months' notice", quand: "Jan 12" },
          { titre: "Copier rental", note: "6 months' notice", quand: "Jan 31" },
          { titre: "Fleet insurance", note: "2 months' notice", quand: "Feb 28" },
        ],
      },
      c: {
        titre: "Reports from each company",
        texte: "Figures arrive, they are checked, then they join the group summary.",
        etapes: ["A company closes its month", "Its figures are checked", "The summary is up to date"],
      },
      d: {
        titre: "Group cash flow",
        texte: "You see each company's cash and the group's, week by week.",
        lignes: [
          { nom: "Vallon Real Estate", part: 100, note: "€210k" },
          { nom: "North Wholesale", part: 88, note: "€186k" },
          { nom: "South Wholesale", part: 30, note: "€62k", alerte: true },
          { nom: "Vallon Transport", part: 20, note: "€41k" },
        ],
      },
    },
    journee: {
      titre: "A day at head office",
      texte: "Four moments, from the morning briefing to the reports.",
      moments: [
        {
          heure: "8 am",
          titre: "The group on one page", bref: "Sales, cash and delays, company by company.",
          texte: "Each company's sales, cash and delays are up to date. Each figure opens on the company it comes from.",
        },
        {
          heure: "11 am",
          titre: "A shared customer", bref: "One total for three companies, a single follow-up.",
          texte: "They have overdue invoices in three companies. Management sees the total and decides on a single follow-up.",
        },
        {
          heure: "3 pm",
          titre: "A contract", bref: "The notice period is counted, the letter is ready.",
          texte: "Its termination deadline is close. Omega has counted the notice period and prepared the letter.",
        },
        {
          heure: "5 pm",
          titre: "The reports", bref: "The reminder to the late company is ready.",
          texte: "One is missing. The reminder to the company concerned is ready, and the summary shows what is missing.",
        },
      ],
    },
    faq: {
      titre: "A group's questions.",
      questions: [
        {
          q: "Can each company keep its own software?",
          r: "Yes. Omega then reads its data without writing to it. A company can also move to Omega, at its own pace.",
        },
        {
          q: "How much does a customer owe the whole group?",
          r: "Their accounts in each company are gathered under a single record, with the total due and the detail by company.",
        },
        {
          q: "Who merges two records?",
          r: "Someone on your team. Omega suggests the match, they confirm or refuse it, and it can be undone.",
        },
        {
          q: "Where do we start?",
          r: "With a few companies and a first need. The others join the group once that one works.",
        },
      ],
    },
  },
];

export function trouverMetier(slug: string): Metier | undefined {
  return METIERS.find((m) => m.slug === slug);
}
