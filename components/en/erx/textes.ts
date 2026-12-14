/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/erx/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { LIEN_AUDIT } from "@/components/en/espace2/portail";
import type { VueSchema } from "@/components/schema/Schema";

/* ══════════════════════════════════════════════════════════════════════
   /erx — « Un ERP range. Un ERX exécute. » : les textes (12/12/2026)

   Teo : « reprendre le design, mais changer tout l'intérieur […] un ERX,
   quoi. Et cette idée-là, essayer de la vendre au mieux », avec les mots
   des rendez-vous. La page tient UNE idée : ce qu'est un ERX. Garder ou
   remplacer son logiciel, et le sur-mesure, ont chacun leur page
   (/garder-ou-remplacer, /sur-mesure) : ici, une phrase y mène, pas plus.

   Le dessin est celui de /secteurs/groupes, un emplacement pour un
   emplacement, au même budget de signes (components/secteurs/groupes/
   textes.ts). Tous les textes sont neufs.

   L'idée, dans l'ordre où elle se dit en rendez-vous :
   1. chaque entreprise a plusieurs logiciels, tout est dispersé : l'ERP
      le règle, il réunit ;
   2. il reste que quelqu'un doit ouvrir le logiciel et y faire des
      tâches manuelles et répétitives : c'est ce que l'ERX prend ;
   3. le X veut dire exécution : des agents posés par-dessus préparent,
      la personne valide, rien ne part sans elle ;
   4. l'automatisation vient ensuite, geste par geste, quand la personne
      le décide.

   Règles maison tenues ici (docs/08, « Les textes ») :
   • le lecteur est le sujet ; une scène avant une fonction ;
   • aucun superlatif, aucune promesse de résultat ni de délai, aucun
     prix, aucun chiffre sans source ;
   • aucun client, aucun logiciel du marché nommé : « votre logiciel de
     gestion », « un tableur » ;
   • aucun outil technique nommé ; « système », jamais « moteur » ;
   • pas de témoignage : des SITUATIONS TYPES, attribuées à un rôle ;
   • les écrans sont des données d'exemple, et la légende le dit.

   Les écrans : deux captures du produit déjà publiées sur l'accueil
   (public/accueil/, données d'exemple) pour le héros, et neuf écrans
   peints en HTML dans outils/ecrans-erx/, rendus dans public/erx/ecrans/
   aux rapports largeur/hauteur des images du modèle.
   ══════════════════════════════════════════════════════════════════════ */

export const AUDIT = LIEN_AUDIT;
export const DONNEES = "/en/vos-donnees";
export const CHEMINS = "/en/garder-ou-remplacer";
export const COURRIEL = "contact@omegaai.fr";

/** Un écran : chemin, dimensions du fichier, texte de remplacement. Les
 *  dimensions servent à next/image (aucun saut de mise en page). */
export type Ecran = { src: string; l: number; h: number; alt: string };

const E = (nom: string, l: number, h: number, alt: string): Ecran => ({
  src: `/erx/ecrans/${nom}.webp`,
  l,
  h,
  alt,
});

/* ── 1. héros ──────────────────────────────────────────────────────── */
export const HEROS = {
  /* espaces insécables : « Un ERP » et « Un ERX » ne se coupent pas, chaque
     phrase garde son sujet sur sa ligne, à toutes les largeurs. */
  titre: "An ERP stores. An ERX executes.",
  chapo:
    "An ERP puts your customers, invoices and stock in one piece of software. You still have to open it every day to follow up, enter and file. An ERX takes care of that: when an invoice is ten days late, the follow-up is already written, the invoice attached, and only your click is missing. The X stands for execution.",
  bouton: "Book an audit",
  legende: "What you find when you open the software in the morning (sample data).",
  /* deux vues du logiciel actuel, peintes dans outils/ecrans-erx (plans
     `hero-aujourdhui` et `hero-boite`), données d'exemple (2160 × 1262) ;
     le modèle pose deux captures de 2880 × 1800 : la hauteur suit la
     largeur, la mise en page ne bouge pas */
  ecrans: [
    {
      src: "/erx/ecrans/hero-aujourdhui.webp",
      l: 2160,
      h: 1262,
      alt: "The software's “Today” page: the month's figures, a summary of what the agents did overnight, cash flow and the three decisions waiting for you.",
    },
    {
      src: "/erx/ecrans/hero-boite.webp",
      l: 2160,
      h: 1262,
      alt: "The mailbox inside the software: every incoming message is read and filed by an agent, and those that need a reply wait for your approval.",
    },
  ] as const,
};

/* ── 1 bis. le constat ──────────────────────────────────────────────────
   Les deux problèmes, dans les mots des rendez-vous : tout est dispersé
   (l'ERP le règle), puis il reste à faire le travail (l'ERX le prend).
   Aucun chiffre : le constat n'en a pas besoin. */
export const ENONCE_0 = {
  titre: "Everything is in the software. The work still has to be done.",
  paragraphes: [
    "In most companies, invoices are in one piece of software, stock in another and the rest in a spreadsheet. To find out whether a customer has paid, you open three windows. An ERP solves that problem: everything is in one place.",
    "Another one remains. Once the data is together, someone still has to follow up with the customer, enter the bank fees from the statement, rename the delivery note received by email, rebuild the morning spreadsheet. Often the same steps, every day, at the same time.",
    "Your software already knows which invoices are late and which orders have arrived. It does nothing with that until someone comes looking. An ERX puts it to use: it prepares the follow-up, the message to the customer, the entry.",
  ],
};

/* ── 2. énoncé 1 ───────────────────────────────────────────────────── */
export const ENONCE_1 = {
  titre: "The software first, the agents on top.",
  paragraphes: [
    "An ERX is first of all an ERP: the software that holds your customers, orders, invoices and stock. On top of it, agents read that data throughout the day and prepare what needs to be done with it.",
    "Take a follow-up. Until now, someone looked for late invoices, wrote to the customer, attached the PDF and sent it. With an ERX, the follow-up for the customer who has owed you €1,840 for ten days is ready when you arrive, invoice attached. You read it, change a sentence if needed, and it goes out.",
    "Until you click, the follow-up stays a draft. Once sent, it goes into the log: the date, the agent that prepared it, the decision, the recipient.",
  ],
  /* peint (outils/ecrans-erx, `enonce-logiciel`) : le logiciel, et ce
     que les agents y ont préparé */
  ecran: E(
    "enonce-logiciel",
    2880,
    1800,
    "Business software open on its invoices; on the right, what the agents have prepared: a follow-up, a message to a customer and filed documents, each waiting for approval.",
  ),
};

/* ── 2 bis. le schéma ──────────────────────────────────────────────────
   Le schéma des comptes rendus de rendez-vous (« à la main, à la main, à
   la main », puis « avec Omega »), au composant components/schema. Deux
   vues du même logiciel : avec un ERP, avec un ERX. Ce bloc n'existe pas
   chez le modèle : il prend le dessin de ses énoncés (même section, même
   titre). */
const LOGICIEL = {
  titre: "Your business software",
  legende: "customers, invoices, stock, banking",
  icone: "logiciel",
  etiquette: "Everything in one place",
} as const;

export const SCHEMA: { titre: string; nom: string; vues: VueSchema[] } = {
  titre: "The work changes hands.",
  nom: "Your business software, with an ERP then with an ERX",
  vues: [
    {
      id: "erp",
      onglet: "With an ERP",
      phrase: "The ERP brings your data together. Three tasks still end up being done by hand.",
      description:
        "Diagram. Your business software brings everything together. Three dotted lines come out of it, an export, a copy-paste and a re-entry, to three tasks done by hand: follow-ups one by one, the morning spreadsheet rebuilt, documents renamed and filed.",
      source: LOGICIEL,
      fils: ["export", "copier-coller", "ressaisie"],
      pointille: true,
      feuilles: [
        { titre: "Follow-ups", legende: "one by one", icone: "relance", etiquette: "By hand", ton: "main" },
        { titre: "The morning spreadsheet", legende: "rebuilt in a spreadsheet", icone: "tableau", etiquette: "By hand", ton: "main" },
        { titre: "Documents", legende: "renamed and filed", icone: "document", etiquette: "By hand", ton: "main" },
      ],
      note: "Dotted: what leaves the software and gets finished by hand.",
    },
    {
      id: "erx",
      onglet: "With an ERX",
      phrase: "The three tasks are ready when you arrive. All that's left is to review and send.",
      description:
        "Diagram. The same business software gives its data to the agents. The agents prepare each task and wait for your approval before sending. Three tasks come out prepared: your follow-ups ready to approve, your spreadsheet updated every morning, your documents filed on arrival.",
      source: LOGICIEL,
      lien: "goes",
      pivot: {
        etiquette: "The agents",
        lignes: [
          { qui: "The agents", verbe: "prepare", quoi: "each task" },
          { qui: "You", verbe: "validez", quoi: "what goes out" },
        ],
      },
      feuilles: [
        { titre: "Your follow-ups", legende: "ready to approve", icone: "relance", etiquette: "Prepared", ton: "omega" },
        { titre: "Your dashboard", legende: "updated every morning", icone: "tableau", etiquette: "Prepared", ton: "omega" },
        { titre: "Your documents", legende: "filed on arrival", icone: "document", etiquette: "Prepared", ton: "omega" },
      ],
      note: "The software and its data stay the same. What used to be done by hand arrives prepared.",
    },
  ],
};

/* ── 3. survol ─────────────────────────────────────────────────────── */
export const SURVOL = {
  avant: "Four moments in a day with an ERX:",
  lien: "Talk to us",
  bouton: "Book an audit",
  /* bas = l'image dans le flux. Rapports du modèle : 1800 × 1440,
     1800 × 1586, 1800 × 1500, 1800 × 1440. Le modèle pose une vignette
     par-dessus deux de ses écrans (`dessus`) ; ici chaque scène tient
     dans un seul écran. */
  entrees: [
    {
      texte: "The prepared follow-up",
      bas: E(
        "survol-relance",
        1800,
        1440,
        "A follow-up prepared by the agent: the invoice ten days overdue, the reason for the follow-up, the message written with the invoice attached, and the buttons to approve, edit or reject.",
      ),
      dessus: null as Ecran | null,
    },
    {
      texte: "Your part has arrived",
      bas: E(
        "survol-piece",
        1800,
        1586,
        "An order received this morning, and the message prepared for the customer who was waiting for it: “your part has arrived”, waiting for approval.",
      ),
      dessus: null as Ecran | null,
    },
    {
      texte: "Asking the numbers",
      bas: E(
        "survol-question",
        1800,
        1500,
        "A question asked in plain words, “how many invoices are unpaid?”, and the answer: the number, the amount and the list of invoices.",
      ),
      dessus: null as Ecran | null,
    },
    {
      texte: "Documents file themselves",
      bas: E(
        "survol-documents",
        1800,
        1440,
        "Documents received by email, read, renamed and filed by the agent in the right supplier's folder.",
      ),
      dessus: null as Ecran | null,
    },
  ],
};

/* ── 4. carrousel ──────────────────────────────────────────────────── */
export const CARROUSEL = {
  titre: "Eight typical situations",
  etiquette: "Typical situation",
  lien: "Talk to us",
  /* chaque carte : la situation, telle qu'elle se dit en rendez-vous ;
     qui la vit (un rôle, jamais une personne ni une société) ; et, en
     gris, ce que l'ERX lui apporte */
  cartes: [
    {
      citation:
        "Every morning, I copy the figures from the software into a spreadsheet to get my dashboard.",
      role: "Business owner",
      liste: "The dashboard up to date when you open it",
    },
    {
      citation:
        "To get a figure out, you have to speak the software's jargon. So I ask someone, and I wait.",
      role: "Sales management",
      liste: "You ask the question in your own words",
    },
    {
      citation:
        "The software knows the stock and warns no one. We find out about the stockout in front of the customer.",
      role: "Warehouse manager",
      liste: "An alert as soon as the threshold is reached",
    },
    {
      citation:
        "Quotes go out, and nobody follows them up. We no longer know which ones are waiting for an answer.",
      role: "Sales assistant",
      liste: "The quote follow-up, ready to approve",
    },
    {
      citation:
        "I enter bank fees line by line, the statement on one side and the software on the other.",
      role: "Accountant",
      liste: "Entries ready, to check",
    },
    {
      citation:
        "Every document I receive, I open, rename and file in the right folder. Every day.",
      role: "Purchasing manager",
      liste: "Read, renamed and filed on arrival",
    },
    {
      citation:
        "The customer balance comes out of the software unreadable. I rebuild it in a spreadsheet before every meeting.",
      role: "Finance department",
      liste: "A readable balance, kept up to date",
    },
    {
      citation:
        "Everyone uses their own free AI, with company data. I don't know where it ends up.",
      role: "Managing director",
      liste: "Agents inside your software, data in Paris",
    },
  ],
};

/* ── 5. accordéon ──────────────────────────────────────────────────── */
export const ACCORDEON = {
  /* quatre garanties. La première et la dernière reprennent les
     engagements de /vos-donnees mot pour mot (validation avant tout
     envoi, journal, hébergement à Paris ou chez le client, chiffrement,
     aucun entraînement) : aucun prestataire nommé, comme là-bas. */
  titre: "You stay in control",
  /* rapports du modèle : 2292 × 1442 ; 2400 × 1274 ; 3200 × 1644 ;
     2400 × 1600 */
  elements: [
    {
      titre: "You decide what goes out on its own",
      texte:
        "A follow-up or a message to a customer goes out on its own below the threshold you set. Above it, it stays a draft until the authorized person on your side approves it. An accounting entry is always approved. The log keeps every message sent: the date, the agent, the decision, the recipient.",
      lien: { texte: "Where your data lives", href: DONNEES },
      ecran: E(
        "garantie-validation",
        2292,
        1442,
        "The queue of messages prepared by the agents: each one stays a draft until the authorized person has approved it.",
      ),
    },
    {
      titre: "The agent says why",
      texte:
        "Every proposal comes with its reason: the invoice ten days overdue, the order received this morning, the matching line on the statement. The documents are attached. You see what the agent read, and you correct it before sending.",
      lien: { texte: "Talk to us", href: AUDIT },
      ecran: E(
        "garantie-pourquoi",
        2400,
        1274,
        "An agent's proposal and its reason: the facts read in the software, one by one, and the attachments.",
      ),
    },
    {
      titre: "Automation comes next",
      texte:
        "At the start, the threshold is zero: you review everything. Then you set it task by task, and messages that stay below it go out on their own. The rest keeps waiting for your approval.",
      lien: { texte: "Talk to us", href: AUDIT },
      ecran: E(
        "garantie-automatisation",
        3200,
        1644,
        "The software notices that the same follow-up is approved every week without changes, and suggests automating it; the choice stays with the user.",
      ),
    },
    {
      titre: "Your data in Paris",
      texte:
        "Your data is stored in Paris, France, or on your own servers. Connections are encrypted, and so is data at rest. Our model providers do not train their models on your data, neither inputs nor outputs: it's written into our contracts.",
      lien: { texte: "Where your data lives", href: DONNEES },
      ecran: E(
        "garantie-donnees",
        2400,
        1600,
        "Hosting settings and the log: data stored in Paris, encrypted, and every action recorded with its date, agent, decision and recipient.",
      ),
    },
  ],
};

/* ── 6. énoncé 2 ───────────────────────────────────────────────────────
   Comment ça commence : l'audit. Le dernier paragraphe mène à la page
   voisine (`renvoi` : un lien dans la phrase, seul ajout au composant du
   modèle). */
export const ENONCE_2 = {
  titre: "First, you tell us about your day.",
  paragraphes: [
    "Everything starts with an audit. You tell us how you work: who opens the software in the morning, what gets copied into a spreadsheet, what gets followed up from memory, what gets filed by hand. We listen, we look at your screens with you, and we leave with the list of what is still done by hand.",
    "From that list, we choose the first tasks to hand over to the agents: the ones that come back every day and take the most time. For each one, you see what the agent will prepare, from which data, and what you will have to review.",
  ],
  renvoi: {
    avant:
      "One question remains, which the audit settles with you: put the agents on top of the software you already have, or change software. Both paths are described on the page ",
    lien: { texte: "Keep your software, or replace it", href: CHEMINS },
    apres: ".",
  },
  boutons: [
    { texte: "Book an audit", href: AUDIT },
    { texte: "Where your data lives", href: DONNEES },
  ],
};
