/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/cybersecurite/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /cybersecurite — textes (22/12/2026)

   Teo, 22/12 : « c'est Yacer qui gère la cybersécurité, j'étais plus dans
   l'optique de faire une page cybersécurité ». La page dit comment un
   client est protégé ; « Où vont vos données » dit où elles sont.

   Tout ce qui est affirmé ici était déjà publié :
   · l'accord de sous-traitance (/sous-traitance-donnees) : espace
     cloisonné, chiffrement, double authentification, accès de l'équipe
     limité au besoin, journal, violation notifiée sous 24 heures,
     accord écrit avant tout nouveau sous-traitant, audit, effacement ;
   · l'accueil : un compte par personne, des droits par rôle, un RIB
     modifié bloque le paiement jusqu'à l'accord du client ;
   · le même accord, article Sécurité : sauvegardes régulières et
     chiffrées, accès révocables sur simple demande, mesures revues sans
     jamais abaisser le niveau de protection (section 04) ;
   · /formation : le dirigeant ouvre ou coupe l'accès d'Omega.

   Ce que la page ne dit PAS, exprès : le nom d'un prestataire, la ville
   d'hébergement (elle est sur /vos-donnees), la fréquence des
   sauvegardes, une certification, « impossible à pirater ». À ajouter
   seulement quand Yacer l'a confirmé par écrit.

   La page RASSURE (Teo, 23/12/2026, devant « Aucun système n'est
   impossible à pirater » et ses cartes « Touché », « Déclaration à la
   CNIL » : « on ne peut pas dire, vous pouvez vous faire hacker, on vous
   promet rien ; il faut mettre l'accent sur la cybersécurité »). Elle
   montre ce qui protège le client, jamais une attaque réussie. L'alerte
   sous 24 heures reste, en une ligne, parmi les engagements écrits.
   Les prénoms, montants et numéros des écrans dessinés sont fictifs.
   ══════════════════════════════════════════════════════════════════════ */

export const NOM = "Cybersecurity";
export const CHEMIN = "/en/cybersecurite";
export const RESERVER = "/en/reserver-un-audit";
export const CONTRAT = "/en/sous-traitance-donnees";
export const COURRIEL = "contact@omegaai.fr";

export const META = {
  titre: "Cybersecurity: how Omega protects your business",
  description:
    "Two-factor authentication, access by role, encrypted and backed-up data, checks on changed bank details: how your business is protected with Omega.",
};

export const HEROS = {
  titre: "Every login is checked.",
  suite: "Every action is logged.",
  chapo:
    "We protect your accounts, your data and your payments, every step of the way.",
  bouton: "Book a call",
};

/* l'écran du héros : la liste des accès, dont celui d'Omega */
export const ACCES = {
  titre: "Who has access to your business",
  personnes: [
    { initiale: "M", nom: "Maya", role: "Accountant", droits: "Banking, purchases, entries" },
    { initiale: "H", nom: "Hugo", role: "Sales", droits: "Quotes, invoices, customers" },
    { initiale: "", nom: "Omega team", role: "Support", droits: "When you allow it", omega: true },
  ],
  actif: "On",
  coupe: "Off",
  bouton: "Omega team access",
  journal: "Log",
  lignes: {
    ouvert: "Omega team access turned on by management",
    coupe: "Omega team access turned off by management",
  },
  instant: "just now",
};

export const CONNEXION = {
  pastille: "01 — Signing in",
  titre: "A stolen password",
  suite: "is not enough to get in.",
  chapo: "Here is what happens at every login, for every person on your team.",
  etapes: [
    { titre: "One account per person", texte: "No shared accounts. Every login has a name on it." },
    { titre: "A code on top", texte: "Two-factor authentication is mandatory for everyone." },
    { titre: "Access by role", texte: "Each person opens what their job requires." },
    { titre: "A line in the log", texte: "The date, the action, the person who decided." },
  ],
  dessin: {
    motDePasse: "Password",
    saisie: "Your code",
    droits: [
      { nom: "Purchasing", ouvert: true },
      { nom: "Banking", ouvert: true },
      { nom: "Payroll", ouvert: false },
    ],
    journal: ["09:02  Maya", "09:14  Hugo", "09:31  Maya"],
  },
};

export const COUCHES = {
  pastille: "02 — Your data",
  titre: "Your data has its own space.",
  suite: "No other customer gets in.",
  chapo: "Four protections, from the first file you import to the last day of the contract.",
  /* de la couche extérieure à la couche intérieure */
  centre: ["Customers", "Invoices", "Banking", "Emails"],
  liste: "The protections, one by one",
  cartes: [
    { titre: "Kept in Europe", texte: "The database is never replicated outside the European Union." },
    { titre: "Separate", texte: "Your space is yours alone. Your data is never mixed with another customer's." },
    { titre: "Encrypted", texte: "In transit and in the database. Without the key, it cannot be read." },
    { titre: "Closed to AI training", texte: "It trains no AI model. Our contracts say so." },
  ],
  lien: { href: "/en/vos-donnees", label: "Where your data goes" },
};

export const FRAUDE = {
  pastille: "03 — Fake bank details",
  titre: "Bank details change.",
  suite: "The payment waits for your approval.",
  chapo:
    "A fraudster poses as your supplier and sends an invoice with their own account on it. Omega compares the bank details on every invoice with the supplier's record.",
  fournisseur: "Loca Pro",
  piece: "Invoice",
  montant: "€1,840.00",
  rib: "Bank account",
  connu: { titre: "The supplier's record", fin: "4471", etat: "Known account" },
  recu: { titre: "The invoice received", fin: "9026", etat: "Different account" },
  verdict: "Payment blocked",
  consigne: "Someone on your team checks, then decides.",
  conseil:
    "Our advice: before you accept new bank details, call your supplier on the number you already have.",
};

export const PROTECTION = {
  pastille: "04 — Day to day",
  titre: "We never lower your protection.",
  suite: "We keep it up to date.",
  chapo: "You run your business. We take care of its security.",
  etapes: [
    { titre: "Your data is backed up.", texte: "Encrypted copies of your database are made regularly." },
    { titre: "Access is cut off on request.", texte: "A stolen phone, a shared password? Tell us, and we close the access." },
    { titre: "Our protections keep evolving.", texte: "We keep them in line with best practice. The contract does not allow us to weaken them." },
  ],
  /* les trois petits écrans */
  sauvegarde: { titre: "Backup of your database", lignes: ["Customers", "Invoices", "Banking"] },
  message: { de: "Omega", instant: "just now", objet: "Hugo's access turned off", extrait: "The other accounts stay open." },
  actives: [
    { nom: "Two-factor authentication", etat: "Active" },
    { nom: "Encryption", etat: "Active" },
    { nom: "Bank detail checks", etat: "Active" },
  ],
};

export const ECRIT = {
  pastille: "05 — The contract",
  titre: "Our commitments are in writing.",
  chapo: "They are in the data processing agreement, which you can read before you sign.",
  lignes: [
    { sujet: "Our team", engagement: "Only the people who set up or support your system access your data. They are bound by confidentiality.", ancre: "confidentialite" },
    { sujet: "Our subprocessors", engagement: "None is added or replaced without your written approval. You get the list on request.", ancre: "sous-traitants-ulterieurs" },
    { sujet: "Your right to audit", engagement: "You can have an audit carried out once a year, by yourself or by an independent auditor.", ancre: "documentation-et-audits" },
    { sujet: "If there is an incident", engagement: "You are told by email within 24 hours of its discovery, and we help you with the formalities.", ancre: "violations-de-donnees" },
    { sujet: "The end of the contract", engagement: "You leave with a full export, free of charge. The database is erased thirty days later.", ancre: "fin-du-traitement" },
  ],
  lire: "Read the clause",
};

export const QUESTIONS = {
  titre: "Your questions",
  suite: "about security.",
  aparte: "Does your IT manager have a list of questions? Send it to us.",
  ecrire: "Write to us",
  liste: [
    {
      q: "An employee leaves the company. What happens?",
      r: "The account is in their name, so it can be shut off without touching anyone else's. What they did stays in the log.",
    },
    {
      q: "Can Omega write to a customer without my approval?",
      r: "You set a threshold. Below it, the agent acts on its own. Above it, a person approves. Accounting is always approved.",
    },
    {
      q: "Can you install Omega on our own servers?",
      r: "Yes, for companies that do not allow any data to leave. Hosting and backups are then your responsibility.",
    },
    {
      q: "What do we need to do on our side?",
      r: "Give each person their own account, tell us when someone leaves, and protect the mailbox you connect to Omega.",
    },
    {
      q: "I found a vulnerability. Who do I write to?",
      r: "To contact@omegaai.fr. Tell us what you saw and how to reproduce it, without opening or copying another company's data.",
    },
  ],
};

export const APPEL = {
  titre: "A question about security?",
  suite: "Ask it on the call.",
  bouton: "Book a call",
};
