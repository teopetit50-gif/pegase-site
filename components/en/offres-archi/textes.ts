/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres au dessin de /secteurs/architectes — textes.ts

   12/12/2026 — Teo : « la page logicielle, j'aime pas le design. Prends
   le design d'une autre page qu'on avait avant », puis « Architectes ».
   On garde les MOTS de /offres et on prend le DESSIN de la page Lorani
   (components/secteurs/architectes/, copié dans ce dossier et renommé :
   rien ici ne dépend de la page métier).

   Tout ce qui est dit ici vient de l'ancienne app/offres/page.tsx (état du
   commit c14ddf0), mot pour mot. Seuls ajouts : les numéros de section du
   dessin (« 01 — », « 02 — »…), posés devant les anciennes pastilles, et
   le texte de remplacement de la capture du produit.

   19/12/2026 — réécrits à la manière de Scale AI (décision de Teo) :
   titres courts affirmés, une ou deux phrases dessous, la rassurance dite
   une seule fois (le bloc « Contrôle »), un seul bouton : « Réserver un
   appel ». Le financement (Chèque TIC) et le « prix écrit avant tout
   engagement » partent : les conditions ne se disent que sur /tarifs.
   ══════════════════════════════════════════════════════════════════════ */

export const LIENS = {
  audit: "/en/reserver-un-audit",
  erx: "/en/erx",
  surMesure: "/en/sur-mesure",
  integrations: "/reserver",
};

export const HERO = {
  /* Le texte qui tourne au-dessus du titre : la pastille « ERX » et les six
     modules du chapô. */
  cercle: ["ERX", "Sales", "Purchasing", "Inventory", "Banking", "Accounting", "Documents"],
  titre: "One ERX.",
  texte:
    "Sales, purchasing, stock, banking, accounting and documents, on the same data. Agents handle the day's follow-ups and data entry.",
  commencer: "Book a call",
  comprendre: "Understand the ERX",
};

export const OUTILS = {
  legende: "Works with your current tools",
};

export const EN_LIGNE = {
  etiquette: "01 — Online",
  titre: "Online, everywhere.",
  sous: "Your teams open it at the office, at the warehouse or at a customer's site.",
  /* L'ordre `md:` alterne plein et vide sur deux colonnes, comme les
     compteurs de la page source. */
  arguments: [
    {
      titre: "Nothing to install",
      texte: "Omega opens in the browser. We set it up at your company.",
      plein: true,
      ordre: "",
    },
    {
      titre: "Your tools connected",
      texte: "We connect Omega to the tools you keep.",
      plein: false,
      ordre: "",
    },
    {
      titre: "Your history migrated",
      texte: "We migrate the data from your old software.",
      plein: true,
      ordre: "md:order-4 xl:order-none",
    },
    {
      titre: "One database",
      texte: "Sales, stock and accounting read the same numbers.",
      plein: false,
      ordre: "md:order-3 xl:order-none",
    },
  ],
};

export const SUR_MESURE = {
  etiquette: "02 — Custom",
  titre: "Missing a module?",
  sous: "We build it into your ERX.",
  bouton: "Explore custom builds",
};

export const CONTROLE = {
  etiquette: "03 — Control",
  titre: "You stay in control.",
  sous: "You set what goes out on its own.",
  trace: "Below your threshold, the send goes out on its own.",
  traceSous: "Above it, a person approves.",
  corps:
    "Accounting is always approved. Every action is logged. Your data is stored in Paris, encrypted, and never used to train a model.",
  compatibilite: "Check compatibility",
  capture: {
    src: "/produit/tableau-de-bord.webp",
    alt: "Example of Omega's Today view, with sample data: sales, banking, decisions to approve and actions taken overnight.",
  },
};

export const AGENT = {
  etiquette: "04 — What an agent does",
  titre: "One agent per task, end to end.",
  sous: "From the request received to the message sent.",
  note: "*The request arrives through your usual channel. The reply goes back the same way.",
  rangee: "The cycle, step by step",
  cycle: [
    { titre: "Receipt", texte: "The request arrives in your tools, on its original channel." },
    { titre: "Qualification", texte: "Understood and linked to the right file." },
    { titre: "Drafting", texte: "Written according to your rules, case by case." },
    { titre: "Shipping", texte: "The reply goes out, and the file is up to date." },
  ],
};

export const AGENTS = {
  etiquette: "05 — The agents",
  /* Le titre en deux tons, comme ceux de la page source. */
  titreFonce: "Four agents",
  titreClair: "for the tasks that keep coming back.",
};

export const RESSOURCES = {
  etiquette: "06 — Resources",
  titre: "Going further",
};

export const CITATION = {
  etiquette: "07 — The problem they solve",
  phrase:
    "“The number missing at month-end is an unanswered quote or an invoice nobody followed up.”",
  signature:
    "Requests come in faster than they get handled. Follow-ups depend on a single person.",
  portee: "What the four agents take over",
  photo: "/photos/tarifs-abonnement-facade.jpg",
};

export const APPEL = {
  etiquette: "Call",
  titre: "It all starts with a call. One hour, on us.",
};
