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
   ══════════════════════════════════════════════════════════════════════ */

export const LIENS = {
  audit: "/en/reserver-un-audit",
  erx: "/en/erx",
  surMesure: "/en/sur-mesure",
  integrations: "/en/integrations",
};

export const HERO = {
  /* Le texte qui tourne au-dessus du titre : la pastille « ERX » et les six
     modules du chapô. */
  cercle: ["ERX", "Sales", "Purchasing", "Inventory", "Banking", "Accounting", "Documents"],
  titre: "One ERX.",
  texte:
    "Sales, purchasing, inventory, banking, accounting and documents, on the same data. In the morning, the day's follow-ups and data entry are already prepared.",
  commencer: "Get started",
  comprendre: "Understand the ERX",
};

export const OUTILS = {
  legende: "Works with your current tools",
};

export const EN_LIGNE = {
  etiquette: "01 — Online",
  titre: "Accessible anywhere.",
  sous: "Omega works online, with nothing to install. Your teams can access it wherever they are.",
  /* L'ordre `md:` alterne plein et vide sur deux colonnes, comme les
     compteurs de la page source. */
  arguments: [
    {
      titre: "Integration",
      texte: "Omega connects to your tools and brings over the data from your old software.",
      plein: true,
      ordre: "",
    },
    {
      titre: "Control",
      texte: "Roles and permissions by department: you decide who views and who sends.",
      plein: false,
      ordre: "",
    },
    {
      titre: "Security",
      texte: "Each customer has an isolated space, with encrypted data and traced access.",
      plein: true,
      ordre: "md:order-4 xl:order-none",
    },
    {
      titre: "Funding",
      texte:
        "The Guadeloupe Region's Chèque TIC grant can fund part of the setup, for businesses registered there.",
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
  etiquette: "03 — Human control",
  titre: "You decide what goes out.",
  sous: "Above the threshold you set, a prepared message stays a draft until you approve it.",
  trace: "Everything is traced.",
  traceSous: "What goes out, and who approved it.",
  corps:
    "Every message sent leaves a trace: what, to whom, under which rule, approved by whom. At the start, everything goes through you. Then you set the threshold below which messages go out on their own, and you can go back whenever you like.",
  compatibilite: "Check compatibility",
  capture: {
    src: "/produit/aujourdhui.webp",
    alt: "Example of Omega's Today view, with sample data: sales, banking, decisions to approve and actions taken overnight.",
  },
};

export const AGENT = {
  etiquette: "04 — What an agent does",
  titre: "One agent per task, end to end.",
  sous: "From the request received to the message sent.",
  note: "*Requests arrive through your usual channels, and replies go out through the same ones.",
  rangee: "The cycle, step by step",
  cycle: [
    { titre: "Receipt", texte: "The request arrives in your tools, on its original channel." },
    { titre: "Qualification", texte: "Understood and linked to the right file." },
    { titre: "Drafting", texte: "Written according to your rules, case by case." },
    { titre: "Approval", texte: "Your approval, or a rule you set." },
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
    "“The figure missing at the end of the month is often a quote left unanswered or an invoice nobody followed up.”",
  signature:
    "Requests come in faster than they're handled, and follow-ups depend on a single person.",
  portee: "What the four agents take over",
  photo: "/photos/tarifs-abonnement-facade.jpg",
};

export const APPEL = {
  etiquette: "Price",
  titre: "A written price before you commit to anything.",
};
