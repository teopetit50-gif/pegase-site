/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/erx/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { LIEN_AUDIT } from "@/components/en/espace2/portail";
import type { VueSchema } from "@/components/schema/Schema";

/* ══════════════════════════════════════════════════════════════════════
   /erx — « Un ERP range. Un ERX exécute. » : les textes (12/12/2026)
   19/12/2026 — réécrits à la manière de Scale AI (décision de Teo) :
   titres courts affirmés, « nous » qui agit, une ou deux phrases sous
   chaque titre, la rassurance dite une seule fois (le bloc « Vous gardez
   la main »), un seul bouton : « Réserver un appel ».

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
    "Your software holds your customers, your invoices and your stock. Omega also does the recurring work: follow-ups, data entry, filing. We install it at your company and follow up every month.",
  bouton: "Book a call",
  legende: "What you find when you open the software in the morning (sample data).",
  /* deux vues du logiciel actuel, peintes dans outils/ecrans-erx (plans
     `hero-tableau-de-bord` et `hero-boite`), données d'exemple (2160 × 1262) ;
     le modèle pose deux captures de 2880 × 1800 : la hauteur suit la
     largeur, la mise en page ne bouge pas */
  ecrans: [
    {
      src: "/erx/ecrans/hero-tableau-de-bord.webp",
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

/* ── 1 ter. la définition ──────────────────────────────────────────────
   23/12/2026 — la réponse à « qu'est-ce qu'un ERX ? », juste sous le
   premier écran : une définition qu'on peut citer telle quelle, un vrai
   tableau, puis trois questions repliées en bas de page. Le cabinet
   Gartner est la seule source nommée ; aucun logiciel du marché ne l'est.
   MAJ : la date affichée. À changer seulement quand le texte change. */
export const DEFINITION = {
  pastille: "Definition",
  titre: "What is an ERX?",
  texte:
    "An ERX is business management software that does part of the work, where an ERP only records it.",
  origine:
    "The three letters stand for Enterprise Resource Execution. The research firm Gartner coined the term in May 2026 for the generation that follows ERP.",
  maj: { iso: "2026-12-23", texte: "Updated December 23, 2026" },
  tableau: {
    legende: "The same working day with an ERP, then with an ERX",
    colonnes: ["What comes in", "With an ERP", "With an ERX"],
    lignes: [
      ["An invoice is overdue", "You see it in a list.", "The follow-up is ready, you approve it."],
      ["A supplier invoice arrives", "Someone keys it in.", "An agent reads it and checks its amounts."],
      ["A customer writes in the evening", "The message waits until morning.", "A reply is prepared right away."],
      ["A decision is needed", "You decide.", "You decide."],
    ],
  },
};

export const QUESTIONS_ERX = {
  pastille: "Questions",
  titre: "ERP or ERX?",
  suite: "What we are asked most.",
  liste: [
    {
      q: "Does an ERX replace an ERP?",
      r: "It can replace it or work alongside it. With Omega, you keep your software and add the agents, or you bring everything together in one place.",
    },
    {
      q: "How is it different from an ERP with AI?",
      r: "Most of the time, the AI in an ERP answers a question or sums up a figure. In an ERX, it moves the task forward: it prepares the follow-up, checks the invoice, files the document.",
    },
    {
      q: "Is it only for large groups?",
      r: "No. A small team often gains more, because the same person handles the sale, the invoice and the follow-up.",
    },
  ],
};

/* ── 1 bis. le constat ──────────────────────────────────────────────────
   Les deux problèmes, dans les mots des rendez-vous : tout est dispersé
   (l'ERP le règle), puis il reste à faire le travail (l'ERX le prend).
   Aucun chiffre : le constat n'en a pas besoin. */
export const ENONCE_0 = {
  titre: "Everything is in the software. Nothing happens on its own.",
  paragraphes: [
    "Your customers, your invoices and your stock are in one place.",
    "Follow-ups, data entry and filing are still done by hand.",
    "Every day, the same tasks, by the same people.",
  ],
};

/* ── 2. énoncé 1 ───────────────────────────────────────────────────── */
export const ENONCE_1 = {
  titre: "The software first. The agents on top.",
  paragraphes: [
    "Omega handles your sales, purchasing, stock, banking, accounting and documents.",
    "Agents read this data all day and do the recurring work.",
    "The follow-up for the late customer is ready before you arrive, invoice attached.",
  ],
  /* l'écran du logiciel, avec ce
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
      phrase: "Your data is in one place. The work is still to be done.",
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
      phrase: "The work is ready when you arrive.",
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
  avant: "A day with Omega:",
  lien: "Talk to us",
  bouton: "Book a call",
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
  titre: "What changes, role by role",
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
        "Below the threshold you set, the send goes out on its own. Above it, a person approves. Accounting is always approved.",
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
        "Every action comes with its reason and its documents.",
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
        "At first, you review everything. Then you automate task by task.",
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
        "Your data is stored in Paris, France, or on your servers. It's encrypted and never used to train a model.",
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
  titre: "It all starts with a call. One hour, on us.",
  paragraphes: [
    "You walk us through your day.",
    "We leave with what's still done by hand and the first tasks to hand to the agents.",
  ],
  renvoi: {
    avant: "",
    lien: { texte: "Keep your software or replace it", href: CHEMINS },
    apres: " : we discuss it on the call.",
  },
  boutons: [{ texte: "Book a call", href: AUDIT }],
};
