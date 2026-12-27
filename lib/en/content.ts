/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/content.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Dessin } from "@/components/en/blog/Couverture";

/* Source unique du contenu : les paquets vendus + les articles.
   Consommé par l'accueil, /offres, /offres/[slug], le sitemap et /blog. */

/* Un paquet = ce que le client achète. Le `system` est son code (CASHD,
   RELOAD…), le `slug` son URL — volontairement descriptive, parce que
   personne ne tape « cashd » dans un moteur de recherche alors que
   « relance facture impayée » se tape. */
export type Moteur = {
  system: string;
  slug: string;
  title: string;
  /* Ce que le paquet fait, en une ligne concrète. */
  job: string;
  /* Le bénéfice tangible, en une ligne. */
  benefit: string;
};

/* Bloc preuve du header de section : soit deux chiffres du problème
   (sourcés — jamais de statistique inventée), soit une formulation
   qualitative forte quand aucun chiffre public solide n'existe. */
export type Proof =
  | {
      type: "stats";
      items: { n: string; unit?: string; label: string; src?: string }[];
    }
  | { type: "quote"; text: string; sub: string };

export type Famille = {
  id: string;
  tag: string;
  accent: string;
  title1: string;
  title2: string;
  desc: string;
  cta: string;
  proof: Proof;
  moteurs: Moteur[];
};

/* ══════════════════════════════════════════════════════════════════════
   LES PAQUETS (05/08/2026)

   Ce fichier exposait douze « moteurs » regroupés en trois familles
   (défensifs, offensifs, pépites). Six d'entre eux — POSTD, REACH, HIRED,
   BILLD, STAYD, COLLECT — n'existaient dans aucun système : ils promettaient
   du contenu éditorial, de la prospection sortante et du tri de CV, c'est-à-
   dire les trois domaines qu'Omega a explicitement décidé de ne pas couvrir.
   Deux moteurs réels, à l'inverse, n'étaient nulle part : la sollicitation
   d'avis et la mémoire d'entreprise.

   Le catalogue interne compte 29 moteurs, dont 12 en service. Le client, lui,
   n'achète pas des moteurs : il achète un assistant qui fait quatre choses,
   plus deux qui viennent avec. D'où ces six paquets, nommés par leur
   RÉSULTAT — ce qui les rend insensibles au moteur qu'on ajoute dedans.

   La grammaire des codes : un nom qui finit par D est un paquet qui
   s'installe et se facture ; PULSE et VAULT ne finissent pas par D, ils sont
   compris. Deux noms sont réservés pour la suite et ne s'affichent pas tant
   qu'ils sont vides : AHEAD (tenir le client informé) et COVERD (délais et
   obligations).

   Rien de ce qui n'existe pas ne figure ici. C'est la règle qui a été
   enfreinte, et c'est elle qui prime.
   ══════════════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════════════════
   LE NOM AFFICHÉ D'UN PAQUET (12/09/2026 — retour aux codes)

   Le 10/09, les quatre paquets qui s'installent avaient pris un nom de
   marque maison (« Omega Relances », « Omega Reprise »…). Teo est revenu
   dessus le 12/09 : les paquets s'affichent de nouveau sous leur code,
   celui qu'ils portaient depuis l'origine.

   La table reste, mais rend le code tel quel. C'est elle qui a rendu le
   retour sûr : le champ `system` n'avait jamais été renommé — il indexe
   FICHES, GABARITS, les logos, les paliers, les intégrations et les
   audits — donc seul l'affichage a bougé, dans un sens comme dans l'autre.
   Le jour où un nom commercial revient, c'est ici qu'il se pose, et nulle
   part ailleurs.

   PULSE et VAULT n'y ont jamais figuré : ils sont compris, ils n'ont pas
   de site, et le repli `?? code` les rend déjà tels quels.
   ══════════════════════════════════════════════════════════════════════ */
/* 24/11/2026 (Teo) — « les termes CASHD, FILED etc. ne doivent pas
   apparaître ». Les agents restent, leurs codes sortent de tout ce qui
   s'affiche : chaque agent se nomme par ce qu'il fait. Le champ `system`
   garde le code, il indexe toujours les fiches, les logos et les paliers ;
   c'est cette table qui le traduit, avec les libellés du menu
   (lib/menu.ts). Les anciens codes y sont aussi, pour qu'un lien ou une
   donnée restée à l'ancien nom n'affiche jamais un code. */
export const NOM_PAQUET: Record<string, string> = {
  CASHD: "Follow-ups",
  OFFLOAD: "Inactive customers",
  REPUT: "Customer requests",
  FILED: "Supplier invoices",
  RELOAD: "Inactive customers",
  FRONTD: "Customer requests",
  PULSE: "Morning briefing",
  VAULT: "Approval",
};

/* 24/11/2026, suite — le code d'un paquet ne quitte plus le serveur. Une
   clé React ou une prop de composant client part dans le source de la page :
   c'est le slug de l'offre qui voyage (« relances-impayes »), jamais le
   code. Les tables se lisent donc par code OU par slug, et `codePaquet`
   ramène l'un à l'autre. */
export const SLUG_PAQUET: Record<string, string> = {
  CASHD: "relances-impayes",
  OFFLOAD: "nouvelles-affaires",
  REPUT: "demandes-clients",
  FILED: "factures-fournisseurs",
  PULSE: "point-du-matin",
  VAULT: "securite",
};

const CODE_DU_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_PAQUET).map(([code, slug]) => [slug, code]),
);

export const codePaquet = (codeOuSlug: string) => CODE_DU_SLUG[codeOuSlug] ?? codeOuSlug;

export const nomPaquet = (codeOuSlug: string) => NOM_PAQUET[codePaquet(codeOuSlug)] ?? codeOuSlug;

/* La forme qui désigne un agent depuis une autre page que la sienne :
   « Voir l'agent de relance », « Logo de l'agent de relance ». Sur sa
   propre page, un agent s'écrit « l'agent » tout court. */
export const AGENT_PAQUET: Record<string, string> = {
  CASHD: "the follow-up agent",
  OFFLOAD: "the inactive customers agent",
  REPUT: "the customer requests agent",
  FILED: "the supplier invoices agent",
  RELOAD: "the inactive customers agent",
  FRONTD: "the customer requests agent",
  PULSE: "the morning briefing",
  VAULT: "the approval system",
};

export const agentPaquet = (codeOuSlug: string) => AGENT_PAQUET[codePaquet(codeOuSlug)] ?? "the agent";

/* Le rôle d'un paquet = son titre amputé de son nom affiché
   (« Relances · encaissements » → « encaissements »). Un titre qui n'est
   que le nom est rendu tel quel. */
export const sansNomPaquet = (titre: string, code: string) => {
  const nom = nomPaquet(code);
  if (!titre.startsWith(nom)) return titre;
  return titre.slice(nom.length).replace(/^[\s:·•–—-]+/, "") || titre;
};

export const FAMILLES: Famille[] = [
  {
    id: "installes",
    tag: "The agents",
    accent: "text-gold",
    title1: "Four tasks",
    title2: "taken care of.",
    desc: "Securing payments, reviving the revenue sleeping in your history, replying at any hour, handling incoming documents. Four agents, in the Omega software or on your teams' tools.",
    cta: "See the four agents",
    proof: {
      type: "quote",
      text: "A business doesn't lose revenue all at once. It loses it through an unanswered quote, a missed call, an invoice nobody followed up.",
      sub: "One department waiting for another's approval, requests arriving faster than they can be handled, follow-ups depending on one person being available.",
    },
    moteurs: [
      {
        system: "CASHD",
        slug: "relances-impayes",
        title: "Follow-ups · payments",
        job: "Unanswered quotes and overdue invoices get graduated follow-ups, written case by case according to the amount at stake, how late it is and the account's history. Collection keeps moving, however busy your team is.",
        benefit: "Follow-ups at D+3, D+7, D+21, nothing sent without your approval.",
      },
      {
        system: "OFFLOAD",
        slug: "nouvelles-affaires",
        title: "Inactive customers · re-engagement",
        job: "Inactive customers are identified in your sales history, ranked by value and recency, then contacted one by one with a message grounded in what they actually bought. Services coming due again and orders nobody came to pick up go into the same list.",
        benefit: "Inactive customers ranked by value, one message per account per quarter.",
      },
      {
        system: "REPUT",
        slug: "demandes-clients",
        title: "Customer requests · replies and reviews",
        job: "Requests received by email and WhatsApp (opening hours, prices, availability, appointment booking) get a reply at any hour, drawn from the knowledge base approved by your teams and never made up. Every satisfied customer is then asked for a review at the moment they're most likely to leave one.",
        benefit: "A request received at 9 pm gets its reply at 9 pm, on its own channel.",
      },
      {
        system: "FILED",
        slug: "factures-fournisseurs",
        title: "Supplier invoices · incoming documents",
        /* 15/09/2026 (Teo) — « on parle pas que des factures, c'est tous les
           documents, peu importe le doc que l'entreprise reçoit ; il sait
           lire ET rédiger pour tout type de document ». Ces deux champs
           disaient « facture fournisseur » alors que le `title` juste
           au-dessus dit déjà « flux documentaires » : le paquet se
           contredisait lui-même. Ils sont lus à huit endroits (MotorCard,
           PepitesSection, les trois gabarits d'offre, Publics, /offres et
           /offres/[system]), donc la correction vaut pour tout le site.
           La facture reste NOMMÉE, en tête des exemples : c'est le cas le
           plus démontrable, et celui que tient toute la page
           /offres/factures-fournisseurs — qui, elle, est encore écrite au
           périmètre étroit. */
        job: "Every document received is read, whatever its type and format — invoice, delivery note, contract, letter —, its information extracted then checked, the document filed in the right folder and the reply it calls for drafted. No re-entry, no document hunted down in a hurry.",
        benefit: "Every document received, read and checked, filed in the right folder, the reply drafted.",
      },
    ],
  },
  {
    id: "compris",
    tag: "Included",
    accent: "text-sky",
    title1: "Two systems",
    title2: "included in every deployment.",
    desc: "A report on the business every morning, and the guarantee that nothing goes out without approval. They're not options: they come with every installation from day one.",
    cta: "See the two included systems",
    proof: {
      type: "quote",
      text: "A system that writes to your customers must first prove what it refuses to send.",
      sub: "A customer who has paid, a customer who said stop, a Sunday evening at 11 pm: three messages no setting can authorize.",
    },
    moteurs: [
      {
        system: "PULSE",
        slug: "point-du-matin",
        title: "Morning briefing · the business in one message",
        job: "Every morning, a single message brings together what went out the day before, what is waiting for approval, what was blocked and the state of outstanding amounts. Every week, the system suggests what it has learned from your corrections: you accept or reject, and it only keeps what you accepted.",
        benefit: "The real state of the business in one message, read in two minutes.",
      },
      {
        system: "VAULT",
        slug: "securite",
        title: "Approval · checks and locks",
        job: "Nothing goes out without approval. A customer's request to stop halts everything, permanently and on every channel. Twelve checks written into the database itself refuse what must not go out: following up an account that has paid, writing on a Sunday evening, sending two messages back to back to the same person.",
        benefit: "Twelve checks before every message, and a log of everything that went out.",
      },
    ],
  },
];

export type Post = {
  slug: string;
  initials: string;
  author: string;
  date: string;
  /** la même date pour les machines (balise time, plan du site) */
  iso: string;
  cat: string;
  title: string;
  excerpt: string;
  /** le résumé pour Google, Bing et les partages : 160 caractères au plus
      (23/12/2026, relevé de Bing). `excerpt` reste le texte affiché. */
  resume: string;
  /** la couverture dessinée (components/blog/Couverture.tsx) : jamais de
      photo de banque d'images sur le blog (Teo, 23/12/2026) */
  dessin: Dessin;
  /** en ligne et dans le plan du site, mais ni dans la liste du blog ni sous
      « À lire ensuite » : pour Google et les IA (Teo, 24/12/2026) */
  discret?: boolean;
  /** un bloc : titre, question, paragraphe, liste, étapes, tableau, dans cet
      ordre. Dans un texte : **gras** et [texte](/adresse). */
  body: {
    h?: string;
    q?: string;
    p?: string;
    liste?: string[];
    etapes?: string[];
    tableau?: { legende: string; colonnes: string[]; lignes: string[][] };
  }[];
};

/* 25/11 — trois articles perdent leur métier (Teo : « arrête de parler ou
   montrer comme exemple les trucs BTP etc ») et leur adresse avec : les
   anciennes renvoient en 308 vers les nouvelles (app/blog/[slug]/page.tsx). */
export const ANCIENNES_ADRESSES: Record<string, string> = {
  "garage-fichier-clients": "anciens-clients",
  "btp-devis-jamais-relances": "devis-sans-relance",
  "immobilier-repondre-en-premier": "repondre-en-premier",
};

export const POSTS: Post[] = [
  {
    slug: "agent-ia-ou-chatbot",
    discret: true,
    initials: "AC",
    author: "The Omega team",
    date: "Dec 23, 2026",
    iso: "2026-12-23",
    cat: "Agents",
    dessin: "deuxReponses",
    title: "AI agent or chatbot: what is the difference for a small business?",
    excerpt:
      "A chatbot answers a question, an AI agent does the task. One table, one example and five questions to choose what your business needs.",
    resume:
      "A chatbot answers a question, an AI agent does the task. One table, one example and five questions to choose what your business needs.",
    body: [
      {
        p: "A chatbot answers a question. An AI agent does the task: it finds the information in your tools, prepares the work and shows it to you. If your customers always ask the same questions, a chatbot is enough. If the work behind the question is what takes your time, you need an agent.",
      },
      {
        h: "The difference in one simple case",
        p: "A customer writes to you: “Where is my order?”",
      },
      {
        p: "A chatbot gives the answer planned for that question, such as the usual delivery time or the number to call. Someone on your team still has to open the software, find the order and reply.",
      },
      {
        p: "An agent finds the order, checks whether it has shipped and prepares the reply with the right date. If the order is stuck, it alerts the person in charge of it.",
      },
      {
        p: "Some recent chatbots can also look up an order, and the line between the two is not always clear. The safest test is to look at what you still have to do once the answer is given.",
      },
      {
        h: "Chatbot and AI agent, point by point",
        tableau: {
          legende: "What sets a chatbot apart from an AI agent, point by point",
          colonnes: ["What we compare", "Chatbot", "AI agent"],
          lignes: [
            ["What starts it", "A question", "A question, an overdue invoice, a document received or a set time"],
            ["What it looks at", "The answers and documents it was given", "Your customers, your orders, your invoices and your messages"],
            ["What you get", "An answer", "A task prepared or finished"],
            ["What is left for you to do", "The work the question calls for", "Approve or correct"],
            ["What it takes to set up", "A list of questions and answers", "Access to your data and written rules"],
          ],
        },
      },
      {
        h: "When a chatbot is enough",
        p: "A chatbot is enough when these three points are true:",
        liste: [
          "your customers always ask the same questions, about opening hours, the address, delivery times or returns;",
          "the answer is the same for everyone;",
          "nobody has anything to do after the answer.",
        ],
      },
      { p: "A well-written questions page on your website may even do the job." },
      {
        h: "When you need an AI agent",
        p: "An agent becomes useful when the task looks like this:",
        liste: [
          "the answer depends on the customer, their order or their history;",
          "the task comes back every week and follows rules you can explain;",
          "it means going from the inbox to the software, then to the spreadsheet;",
          "it has to get done even when nobody asks for it.",
        ],
      },
      {
        p: "[Following up on invoices](/en/agents-ia#relances) is the best example. A chatbot never chases anyone, because it waits to be spoken to. An agent looks at the overdue invoices every morning, checks that the payment has not arrived and prepares a message for each customer. You read it, correct it if needed and send it.",
      },
      {
        h: "Five questions to ask before you choose",
        p: "The word “agent” sells, and not everything that carries the name is one. In June 2025, the research firm Gartner [warned](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) about chatbots and older automation tools simply renamed “agents”. It estimated that, out of thousands of vendors, about 130 offered real agents.",
      },
      {
        p: "These five questions help you sort them out:",
        etapes: [
          "**What does it do when nobody is talking to it?** An agent also starts from a date, a document or an overdue invoice.",
          "**Which tools can it read, and which ones can it write to?** Ask for the exact list.",
          "**What goes out without my approval?** You are the one who sets that limit, and you must be able to change it.",
          "**Where can I see what it has done?** Every action must keep its date and its reason.",
          "**What does it do when it does not know?** It must stop and alert a person, without making up an answer.",
        ],
      },
      {
        p: "Then ask for a trial on three of your real invoices or three of your real messages, rather than a demo on made-up data.",
      },
      {
        h: "What the law requires",
        p: "Since August 2, 2026, [the European AI Act](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act) has applied to tools that talk directly to your customers. Anyone exchanging with a chatbot or an agent must know that it is an AI, unless it is obvious. The obligation falls on the provider of the tool: check with them that the notice appears from the very first exchange.",
      },
      {
        h: "Where to start",
        p: "Choose a single task, the one that comes back every week and that everyone puts off. For one week, write down how much time it takes you. Then hand it to the agent, review everything it prepares and compare.",
      },
      {
        p: "This is how we work at Omega. [Our agents](/en/agents-ia) work inside Omega, [our ERX (Enterprise Resource Execution)](/en/offres#erx), which means business software that does part of the work. It replaces your current software or runs alongside it. At first, you approve everything. You then decide what can go out on its own, and accounting is always approved by a person.",
      },
      {
        h: "Frequently asked questions",
        q: "Is a consumer AI assistant an agent?",
        p: "Not on its own. It answers what you ask, but it knows neither your customers nor your invoices until it is connected to your tools.",
      },
      {
        q: "Can you have both?",
        p: "Yes. The chatbot answers the simple questions on your website, and the agent handles the ones that call for real work.",
      },
      {
        q: "Are AI agents only for large companies?",
        p: "No. In a small team, the same person often handles the sale, the invoice and the follow-up, and that person is the one who gains time.",
      },
      {
        q: "Do you have to change software to have an AI agent?",
        p: "No. An agent can work with the software you already have, as long as it can read its data.",
      },
    ],
  },
  {
    slug: "facturation-electronique-2026",
    initials: "PB",
    author: "The Omega team",
    date: "Sep 1, 2026",
    iso: "2026-09-01",
    cat: "Compliance",
    dessin: "facture",
    title: "E-invoicing: what changes on September 1, 2026",
    excerpt:
      "All businesses will have to receive electronic invoices. What the law requires, the real timeline, and why waiting until December will cost more than getting started now.",
    resume:
      "Electronic invoicing in France: what the law requires, the real timeline, and what to prepare to receive and then send your invoices.",
    body: [
      {
        p: "The e-invoicing reform is no longer a distant horizon: from September 1, 2026, all businesses established in France, whatever their size, must be able to receive electronic invoices in a structured format. Large companies and mid-sized companies will also have to issue them from that date; SMEs and micro-businesses will follow for issuing on September 1, 2027.",
      },
      {
        h: "What the law actually requires",
        p: "An electronic invoice under the reform is not a PDF sent by email. It is a structured file (Factur-X, UBL or CII) that goes through an approved platform and whose data is passed on to the tax authorities. Every business will need to be connected to the public invoicing portal or to a registered partner platform, and its invoices will need to carry additional details: the customer's SIREN number, the delivery address if different, the nature of the transaction.",
      },
      {
        h: "What it changes for your business",
        p: "From September 2026, your suppliers can switch their invoices to the electronic channel. A business that isn't connected will no longer receive some invoices through the usual channels: with the processing delays and penalties that implies. On the issuing side, waiting for the 2027 deadline to get equipped means cramming migration, training and data corrections into the same weeks as thousands of other businesses.",
      },
      {
        h: "The real risk: the data, not the tool",
        p: "The experience of countries that have already switched to e-invoicing shows it: the bottleneck rarely comes from the software, and almost always from data quality. Customer files without SIREN numbers, incomplete addresses, approximate VAT rates: every anomaly becomes an invoice rejected by the platform. Cleaning up your database ahead of time, calmly, takes a few hours. Doing it in a rush, one rejected invoice at a time, takes weeks.",
      },
      {
        h: "What Omega.AI does, and what it doesn't",
        p: "We don't sell compliance: connecting to a registered platform and converting to the Factur-X format are the job of your invoicing tool and your accountant, and that's as it should be. What we bring is the starting point nobody does: the real state of your customer file, SIREN by SIREN, address by address. That's where rejected invoices come from, and it's work that takes a few hours done calmly versus weeks in a rush.",
      },
      {
        p: "The timeline is known, the texts are published, the platforms are registered. What remains open is the order in which businesses will get started, and the last ones will pay for their delay in hours of corrections. A one-hour call is enough to measure where you stand.",
      },
    ],
  },
  {
    slug: "anciens-clients",
    initials: "PM",
    author: "The Omega team",
    date: "Aug 3, 2026",
    iso: "2026-08-03",
    cat: "Agents",
    dessin: "anciensClients",
    title: "Your former customers are your best advertising",
    excerpt:
      "A satisfied customer will come back, to you or to a competitor. How a small business brings its customers back at the right time, without hiring anyone to call them.",
    resume:
      "A satisfied customer will come back, to you or to a competitor. How a small business brings customers back at the right time, without hiring.",
    body: [
      {
        p: "A small business doesn't have a customer problem: it sees them come through all year. Its problem is what happens after the last invoice. The file closes, and nobody thinks about it anymore, until the customer comes back on their own, in a year, later or never. Yet the date of their next need is often written in advance: a service is redone every year, a contract comes to an end, stock runs out at the same pace. Someone will answer that need. The only question is who.",
      },
      {
        h: "The file sleeps, the team is swamped",
        p: "Most businesses have this file: years of customers, with the date of the last purchase and what was sold. Nobody has time to use it, because the days go by serving today's customers. Calling each customer back when their need returns would be the most profitable work of the week, and it's precisely the work that always gets skipped.",
      },
      {
        h: "What the inactive customers agent does",
        p: "The agent reads the file and spots customers whose next need is approaching, or who haven't ordered within the period you set. Each one receives a personal message (the last purchase, the service performed, an offer to check in), never a mass campaign, at the pace you set, and anyone who replies STOP will never be contacted again. The customer feels they're dealing with a business that follows their file; you fill your schedule with deals you would have lost.",
      },
      {
        h: "Meanwhile, requests get an answer",
        p: "Appointment and quote requests come in through the website form, on WhatsApp in the evening and by email at any hour. The customer requests agent gathers them in a single queue, asks the right questions (the need, the quantity, the timeline, availability) and replies from the knowledge base built with you, prices and slots included. Anything that isn't there is passed on to you with a summary of the exchange.",
      },
      {
        h: "And invoices follow the same path",
        p: "For customers who pay on receipt, the follow-up agent writes on the right dates, with messages you approve, offering a bank transfer or payment in installments. The morning briefing gives you the picture in two minutes: orders to deliver, quotes pending, follow-ups sent.",
      },
      {
        p: "The agents work in Omega, with your sales and your accounting; if you'd rather start with them, they first connect to your customer file, your email and WhatsApp. And installation starts with a measurement: together we count the usable dormant customers in the file and the requests left unanswered. If the figure doesn't justify an agent, the recommendation is to install nothing.",
      },
    ],
  },
  {
    slug: "devis-sans-relance",
    initials: "PM",
    author: "The Omega team",
    date: "Aug 3, 2026",
    iso: "2026-08-03",
    cat: "Agents",
    dessin: "suiviDevis",
    title: "The quotes nobody ever follows up",
    excerpt:
      "Hours spent pricing, then nothing: the quote goes out and the follow-up stops, because the day's work comes first. What organized follow-up changes for a small business, without spending your evenings on it.",
    resume:
      "The quote goes out, then follow-up stops because the day's work comes first. What organised follow-up changes for a small business.",
    body: [
      {
        p: "A quote is expensive to produce: understanding the need, pricing, checking supplier prices, laying it out, often an hour or two per proposal. And then it goes out, and nothing more happens. The day's work takes over, follow-up happens “when we think of it”, meaning late, or never. The customer, meanwhile, has often asked for several quotes: they frequently sign with the company that called back first, not the cheapest one.",
      },
      {
        h: "Why follow-up always gets skipped",
        p: "It isn't negligence, it's a matter of days: you don't follow up a prospect at 7 pm between two emergencies, and on Monday there's something more urgent. Following up quotes is regular office work that nobody has time to do regularly. It's exactly the kind of task you hand over to an agent.",
      },
      {
        h: "What the follow-up agent does with quotes",
        p: "The agent picks up every quote sent and tracks it: a few days without a reply, and a follow-up message goes out, friendly wording, never the word “reminder”, offering to talk about it or set up a meeting. Two more follow-ups come if needed, at D+7 and D+21, then the agent stops: it never insists to the point of damaging the relationship. Each message is written in your vocabulary and, at the start, you approve the list of outgoing messages every morning.",
      },
      {
        h: "On the invoice side, the same discipline",
        p: "Once the service has been delivered, invoices follow the same path: a reminder on the due date, progressive follow-ups, an offer of installments for large amounts, and formal notice only with your express approval. The details of this flow, and what it changes for cash flow, are in our article on the cost of unpaid invoices.",
      },
      {
        h: "Incoming requests and supplier documents follow",
        p: "The customer requests agent welcomes quote requests that come in by email and WhatsApp (the need, the quantity, the timeline, the attachments), and flags anything that looks urgent to you immediately. The supplier invoices agent reads those that arrive by email and records them in the purchase journal after checking them, ready for your accountant.",
      },
      {
        p: "The agents work in Omega, with your sales and your accounting; if you'd rather start with them, they first connect to your current tools. Installation starts with a measurement, not a promise: together we count the quotes left without follow-up over the last three months and their total value. It's often the most surprising figure of the meeting, and if the numbers don't justify anything, the recommendation is to install nothing.",
      },
    ],
  },
  {
    slug: "repondre-en-premier",
    initials: "PM",
    author: "The Omega team",
    date: "Aug 2, 2026",
    iso: "2026-08-02",
    cat: "Agents",
    dessin: "heures",
    title: "The first to reply wins the customer",
    excerpt:
      "Requests come in through the website, WhatsApp, email and phone, while the days are spent elsewhere. How a small business answers every written request without hiring, and what we measure before installing anything.",
    resume:
      "Requests come in through the website, WhatsApp, email and phone. How a small business answers every written request without hiring.",
    body: [
      {
        p: "A customer who is looking never contacts just one business: they write to every one that seems to meet their need, often the same evening they search. And they judge one thing first: the speed and quality of the first reply. The business that replies first gains the advantage, and it's rarely a question of skill, almost always a question of availability.",
      },
      {
        h: "Where requests come from, and where they get lost",
        p: "A small business receives its requests through the website form, email, WhatsApp and phone, including during meetings, precisely when nobody can answer. Each channel lives its own life: nothing brings requests together in one place, nothing tracks those left unanswered. Evening and weekend messages wait until Monday; the prospect doesn't wait: they've already written to the next business on their list.",
      },
      {
        h: "What a late reply really costs",
        p: "The cost isn't limited to the lost deal. A poorly qualified request wastes everyone's time: meetings booked without knowing the need, budget never discussed, back-and-forth for information that fit in three questions. And while requests overflow, the file sleeps: prospects whose project didn't go ahead, those who were “waiting to see”, quotes that went nowhere. Nobody has time to call them back, even though they're the cheapest deals to close.",
      },
      {
        h: "What the customer requests agent does",
        p: "The customer requests agent gathers incoming requests (email, WhatsApp) in a single queue. It drafts the reply right away, which goes out on its own if you've allowed it, and asks the questions that avoid pointless meetings: the need, the timeline, the budget. It replies from the knowledge base built with you, prices and slots included; anything that isn't there is passed on to you with a summary of the exchange. Every request has its reply drafted as soon as it arrives, and every conversation is logged.",
      },
      {
        h: "Inactive customers: the dormant database is worth gold",
        p: "Every business has a file of contacts that went nowhere, and were never contacted again. The inactive customers agent works through this base at a controlled pace: a personal message, adapted to the contact's history, never a mass campaign. Anyone who replies leaves the automatic flow and comes back to you; anyone who asks not to be contacted again never is. The work nobody has time to do gets done, properly.",
      },
      {
        h: "In the morning, two minutes to see everything",
        p: "The morning briefing sets out the previous day: requests received, those waiting for a decision, re-engagement messages sent. It reads in two minutes before the first meeting. Our rule applies here as everywhere: template messages are approved by you before going live, and anything outside the scope goes up to a human instead of going out unchecked.",
      },
      {
        p: "The agents work in Omega, with your sales and your accounting; if you'd rather start with them, they first connect to your email, WhatsApp and your contacts spreadsheet. And installation starts with a measurement, not a promise: together we count the requests left unanswered within twenty-four hours and the usable dormant contacts. If the figure doesn't justify an agent, the recommendation is to install nothing.",
      },
    ],
  },
  {
    slug: "cheque-tic-financement",
    initials: "PF",
    author: "The Omega team",
    date: "Jul 15, 2026",
    iso: "2026-07-15",
    cat: "Funding",
    dessin: "dossier",
    title: "Chèque TIC: what the Region can fund",
    excerpt:
      "The Guadeloupe Region's scheme can fund part of an automation project, for eligible businesses registered there. We explain who can benefit, the expenses covered and how we put the application together with you.",
    resume:
      "Chèque TIC: who qualifies in Guadeloupe, which expenses the Region can fund and how we put the application together with you.",
    body: [
      {
        p: "The Guadeloupe Region supports the digital transformation of businesses through the Chèque TIC scheme: a grant that covers part of the cost of a digital project, depending on the type of expenses. The share funded and the cap are set by the Region, which decides on each application; we check your eligibility with you during the call. An Omega.AI automation project (installing an agent, connecting tools, training) may fall under this scheme.",
      },
      {
        h: "Who is eligible",
        p: "The scheme is for very small businesses registered in Guadeloupe for at least one year, up to date with their social and tax obligations. The precise criteria (headcount, revenue, priority sectors, caps) are set by the Region and change with the budgets voted. It's the first thing we check during the call: your eligibility is confirmed before any commitment, not after.",
      },
      {
        h: "What the scheme covers",
        p: "The grant covers the expenses of the digital project: the installation service, tool configuration, onboarding support. In practice, on a quoted installation, the share left for the business to pay can be brought down to a fraction of the total: which completely changes the return-on-investment calculation for a follow-up agent or an automated front desk.",
      },
      {
        h: "How the application is put together",
        p: "A grant application requires administrative documents, a detailed quote, and a description of the project and its impact. It's work most business owners put off, and that's exactly why we take it on. Omega.AI puts the application together with you: we write the technical description, prepare the quote in the expected format, and follow the review until the decision.",
      },
      {
        p: "Timing matters: regional budgets are voted then used up, and applications filed early in the year are reviewed faster. If your business is eligible, every month of waiting is a month of grant potentially lost and of a problem left untreated. The call is on us and includes the eligibility check: it's the starting point.",
      },
    ],
  },
  {
    slug: "rgpd-donnees-locales",
    initials: "PD",
    author: "The Omega team",
    date: "Jun 2, 2026",
    iso: "2026-06-02",
    cat: "Data",
    dessin: "donnees",
    title: "GDPR: where your data is hosted at Omega.AI",
    excerpt:
      "A dedicated space per customer: encrypted, hosted in Paris, France, never mixed, never resold, deletable on request. What it changes for a business responsible for its customer file.",
    resume:
      "One space per client, encrypted, hosted in Paris, never mixed or resold, erased on request. What that changes for your business.",
    body: [
      {
        p: "Automating your business means giving machines access to its most sensitive assets: the customer file, invoices, sales exchanges. Where that data goes and who can access it is not a technical detail: it's a legal obligation and a strategic choice.",
      },
      {
        h: "What the GDPR requires of a business",
        p: "The regulation applies to all businesses, with no size threshold. A business that uses a customer file must know where it is stored and who accesses it, and be able to respond to an access or deletion request. Every tool that touches this data is a processor within the meaning of the regulation, and the business owner remains responsible for the whole chain, including the tools they connected “just to try”.",
      },
      {
        h: "The problem with opaque tools",
        p: "Most consumer automation tools mix your data with that of thousands of other accounts, in a database where you don't know where it is, who accesses it, or what's left after you cancel. For a customer file with names, phone numbers and purchase histories, that's an exposure nothing forces you to accept.",
      },
      {
        h: "The Omega.AI choice: a dedicated space per customer",
        p: "At Omega.AI, each business has its own data space: encrypted, hosted in Paris, France, strictly separate from other customers'. You keep your everyday tools (email, spreadsheet, WhatsApp), and that's where the agents work. The artificial intelligence models used receive only what each task strictly needs, never an entire file, and nothing is reused for other purposes.",
      },
      {
        h: "What it changes in practice",
        p: "In the event of an inspection or a customer request, you know how to answer: the data is in your dedicated space, processed by this agent, for this purpose. The record of processing activities is documented at installation. And the day you stop, the full export is handed over to you and the space is deleted: it's contractual, not a verbal promise.",
      },
    ],
  },
  {
    slug: "impayes-cout-attendre",
    initials: "PC",
    author: "The Omega team",
    date: "May 12, 2026",
    iso: "2026-05-12",
    cat: "Cash",
    dessin: "attente",
    title: "The real cost of waiting for a payment",
    excerpt:
      "Late payments tie up part of your cash at your customers'. How much your business leaves sleeping, and how systematic follow-up recovers it.",
    resume:
      "Late payments lock up your cash at your customers'. How much your business leaves sleeping, and how to recover it.",
    body: [
      {
        p: "Late payment is a structural problem: a contractual 30-day term that gets paid at sixty, an overdue invoice nobody chases, a quote left unanswered. Behind the general picture lies a reality for each business: tens of thousands of euros of work already delivered, already invoiced, and still not paid.",
      },
      {
        h: "What an unpaid invoice really costs",
        p: "The invoice amount is only the visible part. Growing receivables are cash that has to be made up for: with an overdraft the bank charges for, a supplier you make wait in turn, an investment pushed back. It's also the business owner's time: every manual follow-up means finding the file, checking what was said, choosing the tone. At ten follow-ups a week, that's half a day lost.",
      },
      {
        h: "Why manual follow-up fails",
        p: "Since nobody likes chasing payments, follow-up goes out late, targets large amounts and forgets small ones, and skips a week as soon as work piles up. Customers quickly learn who follows up systematically and who lets things slide, and pay the organized suppliers first. Irregular follow-up is exactly what makes it ineffective.",
      },
      {
        h: "What systematic follow-up changes",
        p: "A follow-up agent doesn't get tired and forgets nothing: quote followed up at D+3 then D+7, overdue invoice followed up at D+7 then D+21, formal notice prepared beyond that, each message adapted to how late the payment is, each message submitted for your approval as soon as it goes above the threshold you set. Businesses that switch to systematic follow-up see the same thing: customers pay first the suppliers who follow up regularly.",
      },
      {
        p: "The calculation is simple: add up your invoices more than thirty days overdue, add the quotes left unanswered last month, and compare with the cost of a follow-up agent. That's exactly the figure we work out with you during the call, on us. For a business registered in Guadeloupe, we also check its eligibility for the Chèque TIC grant, run by the Region, which can fund part of the setup.",
      },
    ],
  },
];
