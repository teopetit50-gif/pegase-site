/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/factures.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   FILED — tout le texte de la page, en un seul endroit.

   RAPATRIÉ LE 11/09/2026 depuis OMEGA/filed-site/lib/contenu.ts, où il
   servait la page d'accueil du site SaaS autonome. Le site disparaît,
   sa page d'accueil devient /offres/factures-fournisseurs. Le texte est
   repris AU MOT PRÈS : les seules coupes sont celles qu'impose la
   règle 6 du rapatriement (entête, pied, comptes) — voir ci-dessous.

   DEUX RÈGLES qui priment sur la ressemblance avec la référence :

   1. AUCUNE PREUVE SOCIALE INVENTÉE. La référence place ici deux
      témoignages clients signés, avec des chiffres de résultat. FILED
      n'a pas encore de client : la section est REMPLACÉE (voir
      GARDE_FOUS) par ce que le système refuse de faire — qui est vrai,
      vérifiable, et argumente mieux.

   2. AUCUN MONTANT INVENTÉ. Les paliers ci-dessous portent `prix: null`
      tant que Teo n'a pas tranché. La page affiche alors « à définir ».
      Renseigner `prix` et `periode` suffit à publier la grille.
   ══════════════════════════════════════════════════════════════════════ */

/* `omegaLien` et `bandeau` sont partis avec l'entête et le pied du site
   source (règle 6). Le lien vers omegaai.fr n'a plus de sens sur
   omegaai.fr, et la signature Ω non plus : le site EN EST un.
   Il reste le nom du produit et son endossement, tous deux affichés dans
   le héros de la page. */
export const MARQUE = {
  nom: "Supplier invoices",
  endos: "an Omega.AI agent",
};

/* La barre de navigation d'ancres du site source (NAV) est partie avec
   son entête : le site a la sienne, et deux barres l'une sur l'autre
   n'ont jamais fait une page. Les sept ancres (#principe, #garde-fous,
   #fonctionnement, #francais, #suivi, #tarifs, #questions) existent
   toujours sur la page — elles servent les boutons secondaires. */

/* Le héros porte LA SCÈNE, pas le sommaire des fonctions.

   Avant : « Vos factures fournisseurs / lues, contrôlées, classées » —
   un titre où le lecteur n'apparaît pas, suivi d'une file d'infinitifs
   sans sujet. « Le dimanche soir » dormait tout en bas de la page, dans
   FINAL, alors que c'est la seule phrase du site qui se voit.

   `para1` n'a PAS été touché : c'est déjà la bonne phrase, et c'est elle
   qui distingue vraiment — les concurrents demandent un logiciel. */
export const HERO = {
  titre1: "Your teams will never re-enter",
  titre2: "your invoices again.",
  para1: "You connect a mailbox. That's the only thing to do.",
  para2: "The agent reads every document that comes in, cross-checks its amounts and files it all the way to your accounting folder.",
  cta1: "GET STARTED",
  /* « VOIR UNE DÉMO » promettait une démo qui n'existe pas : le bouton
     descend à #principe, qui est la suite de la page. */
  cta2: "SEE HOW IT WORKS",
};

/* Le bandeau qui défile sous le héros.

   La référence y aligne des logos de partenaires. FILED ne se branche
   aujourd'hui qu'à une boîte mail : afficher un mur d'intégrations
   promettrait des branchements qui n'existent pas. On y met donc ce qui
   est vrai — ce que le système sait recevoir et lire.

   Le composant accepte aussi des logos (nœuds React) : le jour où des
   intégrations existent, c'est cette liste qu'on remplace, rien d'autre. */
export const BANDEAU = [
  "PDF",
  "Scan",
  "Photo taken in the parking lot",
  "Attachment",
  "Amount written in the email body",
  "Factur-X",
  "Crumpled till receipt",
  "Credit note",
  "Statement",
  "Expense report",
  "Handwritten invoice",
  "Several documents in one file",
];

/* Le titre nomme la situation du lecteur avant la solution : c'est ce
   désordre-là qui l'amène ici, pas l'élégance d'un classement.

   Le champ `points` a été SUPPRIMÉ le 11/09 : il n'était plus affiché
   nulle part depuis que les trois paragraphes du principe sont devenus
   les quatre tuiles de `components/Chiffres.tsx`. Il portait pourtant la
   meilleure phrase du parc — « PDF, scan, photo de travers, montant
   écrit dans le corps du mail » —, qui n'était donc lue par personne.
   Elle est remontée au BANDEAU et dans le détail de la tuile
   « formats reconnus ». Ne pas réintroduire de texte mort ici. */
export const PRINCIPE = {
  /* ⚠️ 28 signes par ligne : au-delà, le titre casse à 390 px et laisse
     un mot orphelin. Mesuré le 11/09 — « n'importe quoi, n'importe
     quand. » (32) donnait « quand. » tout seul sur sa ligne. */
  titre1: "Your suppliers send",
  titre2: "their documents from everywhere.",
  para:
    "Connect a mailbox, once. Everything that arrives there comes out filed under the right supplier. The agent enters each document for you.",
};

/* Les libellés des quatre cartes ne sont plus ici : la grille a été
   refaite sur l'implémentation de la référence et les porte elle-même
   (`components/Bento.tsx`), parce qu'ils sont indissociables de la
   maquette qui les accompagne. Ce fichier reste la source du reste. */
export const FONCTIONNEMENT = {
  /* L'ancien titre décrivait le mécanisme (« le classement tient parce
     qu'il est vérifié ») et l'ancien chapô portait l'affirmation. Les
     deux ont été échangés : le titre affirme, le chapô nomme le coût. */
  titre1: "Your accounts only receive",
  titre2: "verified documents.",
  para:
    "A misfiled document is discovered at year-end. The agent cross-checks the net, VAT and gross of every invoice, and only files it if all three add up.",
};

export const SUIVI = {
  titre1: "You know what's going out",
  titre2: "before the statement arrives.",
  para:
    "Every document read is added to the month's committed total, supplier by supplier. What's waiting for your approval stays separate. No spreadsheet to keep.",
};

export const FRANCAIS = {
  titre1: "A French product,",
  titre2: "and you can check it.",
  para:
    "Four commitments, in black and white. You can hold us to them at any time.",
};

/* Paliers — structure arrêtée, montants à trancher par Teo. */
export const PALIERS = [
  {
    nom: "Discovery",
    prix: null as string | null,
    periode: "/ mois",
    pitch: "To try the agent on your real invoices.",
    cta: "Get started",
    lignes: [
      "20 invoices per month",
      "One connected mailbox",
      "Filing by supplier",
      "Monthly export for accounting",
      "Three months of history",
    ],
  },
  {
    nom: "Standard",
    prix: null as string | null,
    periode: "/ mois",
    pitch: "For a business that receives invoices from everywhere.",
    cta: "Get started",
    entete: "Everything in Discovery, plus:",
    lignes: [
      "100 invoices per month",
      "Two connected mailboxes",
      "Net / VAT / gross cross-check",
      "Sent straight to accounting",
      "Twelve months of history",
      "Email support",
    ],
  },
  {
    nom: "Business",
    prix: null as string | null,
    periode: "/ mois",
    pitch: "For accounting that can't wait for the quarter.",
    cta: "Get started",
    entete: "Everything in Standard, plus:",
    lignes: [
      "500 invoices per month",
      "Unlimited mailboxes",
      "Shared approval",
      "Custom purchase categories",
      "Full history",
      "Log of everything read",
      "Priority support",
    ],
  },
  {
    nom: "Group",
    prix: "Custom",
    periode: "",
    pitch: "For a group that files the documents of all its companies.",
    cta: "Write to us",
    entete: "Everything in Business, plus:",
    lignes: [
      "One space per company",
      "Overview across all companies",
      "Approval by company",
      "Categories shared across the group",
      "Dedicated contact",
    ],
  },
];

/* REMPLACE la section témoignages de la référence. Rien d'inventé :
   ce sont les règles du système, pas des avis de clients.

   SA PLACE EN DEUXIÈME SECTION A ÉTÉ CONSERVÉE — mais son texte a été
   retourné. Reproche du 11/09 : « on rassure quelqu'un qu'on n'a pas
   encore convaincu ». C'était juste du titre, pas de la position : le
   principe vient de demander au lecteur de brancher sa messagerie sur sa
   comptabilité, et l'objection naît LÀ, pas trois écrans plus bas.
   Ce qui clochait, c'était le ton défensif d'un intertitre de notice.
   Le refus est donc devenu une affirmation — « FILED lit vos
   comptes sans y toucher. » — parce que c'est l'argument le plus fort
   du produit, pas seulement une précaution. La passe correctrice du
   11/09 au soir a remplacé les deux « Il » nus du titre par le nom du
   produit (doctrine §11.A) : le pronom en tête de paragraphe répété
   donnait une notice d'appareil.

   Déplacer cette section casserait par ailleurs deux décisions déjà
   prises : l'alternance composant · texte, et la preuve avant le prix
   (voir LISEZ-MOI). */
export const GARDE_FOUS = {
  titre1: "The agent reads",
  titre2: "your accounts without touching them.",
  para:
    "Before connecting an agent to your accounting, you want to know what it will never do. These two limits are part of the product and can't be turned off.",
  cartes: [
    {
      titre: "It writes to no one.",
      texte:
        "No message in your name: not to your customers, not to your suppliers, not to your bank. Its access stops at reading. It can't pay on your behalf.",
      court: "The agent sends no message in your name, and its access stops at reading.",
      faits: [
        "Zero messages sent in your name",
        "No access to your means of payment",
      ],
    },
    {
      titre: "No document is deleted.",
      texte:
        "A duplicate is set aside, not deleted. A doubtful amount waits for your approval. Your original files stay intact, retrievable at any time.",
      court: "A duplicate is set aside instead of being deleted, and your original files are kept.",
      faits: [
        "Every document kept in its original format",
        "A log of everything read",
      ],
    },
  ],
};

/* Fait réglementaire — repris de la position déjà publiée par Omega :
   on ne vend pas de mise en conformité. Ne pas durcir ce texte. */
export const CONFORMITE = {
  titre: "E-invoicing",
  texte:
    "Since September 1, 2026, every business established in France must be able to receive electronic invoices. We don't sell this compliance: the connection is the job of your invoicing tool.",
};

/* La FAQ. Chaque réponse est vérifiable sur le produit — aucune ne
   promet ce qui n'existe pas. Deux d'entre elles disent explicitement ce
   que FILED NE fait PAS : c'est ce qu'un acheteur cherche
   d'abord, et c'est ce qui évite un client déçu au premier mois. */
export const FAQ = {
  titre1: "The questions asked",
  titre2: "before signing.",
  para: "Short answers. If yours isn't here, write to us.",
  questions: [
    {
      q: "What needs to be installed?",
      r: "Nothing. You connect a mailbox, and the agent reads what arrives there. No file to import.",
    },
    {
      q: "What if my supplier sends a crooked photo?",
      r: "It gets read anyway. PDF, scan, photo, attachment, or an amount written directly in the email body: the agent reads all these formats.",
    },
    {
      /* Ajoutée le 11/09. C'est l'objection la plus fréquente et elle
         n'était nulle part : le comptable est le premier frein cité en
         rendez-vous. La réponse vient de la fiche produit. */
      q: "Does my accounting team have to change its tools?",
      r: "No. It receives a filed folder, in its usual format, on the agreed date. Its method doesn't change.",
    },
    {
      q: "Does the agent write to my customers or suppliers?",
      r: "Never. It reads, cross-checks, files and sends to your accounting team. It sends no message in your name and has no access to any means of payment.",
    },
    {
      q: "What happens if it gets an amount wrong?",
      r: "It doesn't file. Net, VAT and gross are cross-checked against each other; if the three don't add up, the document is set aside and flagged to you. No doubtful document is filed without you having seen it.",
    },
    {
      q: "Where are my invoices?",
      r: "They're stored in Paris, France. Your original files are kept as they are; you can retrieve them or delete everything at any time.",
    },
    {
      q: "Does the agent ensure e-invoicing compliance?",
      r: "No, and nobody should present it to you that way. Connecting to a registered platform is the job of your invoicing tool and your accounting team. The agent reads and files what comes to you, whatever the channel.",
    },
    {
      q: "Can I stop at any time?",
      r: "Yes, without notice. You leave with your documents.",
    },
  ],
};

/* « Arrêtez de ressaisir. Le dimanche soir aussi. » était la meilleure
   phrase du site — et elle était enterrée tout en bas. Elle a été
   remontée au HÉROS, où elle travaille. La clôture ne pouvait donc plus
   la redire : elle prend l'autre moitié du pitch d'audit, celle que
   personne d'autre n'écrit sur une vitrine — « si ça ne vaut pas le coup
   chez vous, je vous le dis aussi et je m'en vais »
   (commercial/02-pitch-audit.md, §4). Un refus juste avant le bouton
   vaut mieux qu'une relance de plus. */
export const FINAL = {
  titre1: "Don't connect anything",
  titre2: "if your documents are already filed.",
  para:
    "If they come in from everywhere and pile up, one connected mailbox is enough to put everything back in order.",
};

/* ══════════════════════════════════════════════════════════════════════
   PIED — SUPPRIMÉ AU RAPATRIEMENT (règle 6).

   Le site source portait son propre pied de page : quatre colonnes de
   liens, dont dix pointaient sur `https://omegaai.fr/...`. Ce site EST
   omegaai.fr, et PageShell fournit déjà son pied. Le garder aurait posé
   deux pieds l'un sur l'autre, et des liens absolus vers la page qu'on
   est en train de lire.

   Ce que le pied disait, et où c'est passé :
     · l'accroche produit              → dit par le héros
     · les 6 ancres « Produit »        → les sections existent toujours,
                                         atteignables au défilement
     · Omega / Les autres systèmes     → /offres, dans le pied du site
     · Espace client                   → https://app.omegaai.fr, inchangé,
                                         c'est le cockpit — mais il vit
                                         dans l'entête du site, pas ici
     · Contact                         → /contact, dans le pied du site
     · Confidentialité / Conditions    → /vos-donnees, /mentions-legales,
                                         tous deux dans le pied du site
     · « État du service »             → pointait sur `#`, un lien mort ;
                                         il ne revient pas.
   ══════════════════════════════════════════════════════════════════════ */
