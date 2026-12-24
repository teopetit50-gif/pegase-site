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

export const NOM = "Cybersécurité";
export const CHEMIN = "/cybersecurite";
export const RESERVER = "/reserver-un-audit";
export const CONTRAT = "/sous-traitance-donnees";
export const COURRIEL = "contact@omegaai.fr";

export const META = {
  titre: "Cybersécurité : comment Omega protège votre entreprise",
  description:
    "Double authentification, droits par poste, données chiffrées et sauvegardées, contrôle des RIB modifiés : les protections de votre entreprise avec Omega.",
};

export const HEROS = {
  titre: "Chaque accès est vérifié.",
  suite: "Chaque action est tracée.",
  chapo:
    "Nous protégeons vos comptes, vos données et vos paiements, à chaque étape.",
  bouton: "Réserver un appel",
};

/* l'écran du héros : la liste des accès, dont celui d'Omega */
export const ACCES = {
  titre: "Les accès de votre entreprise",
  personnes: [
    { initiale: "M", nom: "Maya", role: "Comptable", droits: "Banque, achats, écritures" },
    { initiale: "H", nom: "Hugo", role: "Commercial", droits: "Devis, factures, clients" },
    { initiale: "", nom: "Équipe Omega", role: "Assistance", droits: "Quand vous l'ouvrez", omega: true },
  ],
  actif: "Ouvert",
  coupe: "Coupé",
  bouton: "Accès de l'équipe Omega",
  journal: "Journal",
  lignes: {
    ouvert: "Accès de l'équipe Omega ouvert par la direction",
    coupe: "Accès de l'équipe Omega coupé par la direction",
  },
  instant: "à l'instant",
};

export const CONNEXION = {
  pastille: "01 — La connexion",
  titre: "Un mot de passe volé",
  suite: "ne suffit pas pour entrer.",
  chapo: "Voici ce qui se passe à chaque connexion, pour chaque personne de votre équipe.",
  etapes: [
    { titre: "Un compte par personne", texte: "Aucun compte partagé. Chaque accès porte un nom." },
    { titre: "Un code en plus", texte: "La double authentification est obligatoire pour tous." },
    { titre: "Des droits selon le poste", texte: "Chacun ouvre ce dont son travail a besoin." },
    { titre: "Une trace au journal", texte: "La date, l'action, la personne qui a décidé." },
  ],
  dessin: {
    motDePasse: "Mot de passe",
    saisie: "Votre code",
    droits: [
      { nom: "Achats", ouvert: true },
      { nom: "Banque", ouvert: true },
      { nom: "Salaires", ouvert: false },
    ],
    journal: ["09 h 02  Maya", "09 h 14  Hugo", "09 h 31  Maya"],
  },
};

export const COUCHES = {
  pastille: "02 — Les données",
  titre: "Vos données ont leur propre espace.",
  suite: "Aucun autre client n'y entre.",
  chapo: "Quatre protections, du premier fichier importé au dernier jour du contrat.",
  /* de la couche extérieure à la couche intérieure */
  centre: ["Clients", "Factures", "Banque", "E-mails"],
  liste: "Les protections, une par une",
  cartes: [
    { titre: "Gardées en Europe", texte: "La base n'est jamais répliquée hors de l'Union européenne." },
    { titre: "Séparées", texte: "Votre espace est à vous seul. Vos données ne sont jamais mélangées à celles d'un autre client." },
    { titre: "Chiffrées", texte: "Pendant les échanges comme dans la base. Sans la clé, elles sont illisibles." },
    { titre: "Fermées à l'entraînement", texte: "Elles n'entraînent aucun modèle d'IA. C'est écrit dans nos contrats." },
  ],
  lien: { href: "/vos-donnees", label: "Où vont vos données" },
};

export const FRAUDE = {
  pastille: "03 — Le faux RIB",
  titre: "Un RIB change.",
  suite: "Le paiement attend votre accord.",
  chapo:
    "Un fraudeur se fait passer pour votre fournisseur et envoie une facture avec son propre compte. Omega compare chaque RIB à la fiche du fournisseur.",
  fournisseur: "Loca Pro",
  piece: "Facture",
  montant: "1 840,00 €",
  rib: "RIB",
  connu: { titre: "La fiche du fournisseur", fin: "4471", etat: "Compte connu" },
  recu: { titre: "La facture reçue", fin: "9026", etat: "Compte différent" },
  verdict: "Paiement bloqué",
  consigne: "Une personne de votre équipe vérifie, puis décide.",
  conseil:
    "Notre conseil : avant d'accepter un nouveau RIB, appelez votre fournisseur au numéro que vous avez déjà.",
};

export const PROTECTION = {
  pastille: "04 — Au quotidien",
  titre: "Votre protection ne baisse jamais.",
  suite: "Nous la tenons à jour.",
  chapo: "Vous vous occupez de votre entreprise. Nous nous occupons de sa sécurité.",
  etapes: [
    { titre: "Vos données sont sauvegardées.", texte: "Des copies chiffrées de votre base sont faites régulièrement." },
    { titre: "Un accès se coupe sur demande.", texte: "Un téléphone volé, un mot de passe partagé ? Prévenez-nous, nous fermons l'accès." },
    { titre: "Nos protections évoluent.", texte: "Nous les gardons au niveau des meilleures pratiques. Le contrat nous interdit de les affaiblir." },
  ],
  /* les trois petits écrans */
  sauvegarde: { titre: "Sauvegarde de votre base", lignes: ["Clients", "Factures", "Banque"] },
  message: { de: "Omega", instant: "à l'instant", objet: "Accès de Hugo coupé", extrait: "Les autres comptes restent ouverts." },
  actives: [
    { nom: "Double authentification", etat: "Active" },
    { nom: "Chiffrement", etat: "Actif" },
    { nom: "Contrôle des RIB", etat: "Actif" },
  ],
};

export const ECRIT = {
  pastille: "05 — Le contrat",
  titre: "Nos engagements sont écrits.",
  chapo: "Ils figurent dans l'accord de sous-traitance des données, que vous pouvez lire avant de signer.",
  lignes: [
    { sujet: "Notre équipe", engagement: "Seules les personnes qui installent ou assistent accèdent à vos données. Elles sont tenues à la confidentialité.", ancre: "confidentialite" },
    { sujet: "Nos sous-traitants", engagement: "Aucun n'est ajouté ni remplacé sans votre accord écrit. Leur liste vous est donnée sur demande.", ancre: "sous-traitants-ulterieurs" },
    { sujet: "Votre contrôle", engagement: "Vous pouvez faire réaliser un audit une fois par an, par vous-même ou par un auditeur indépendant.", ancre: "documentation-et-audits" },
    { sujet: "En cas d'incident", engagement: "Vous êtes prévenu par e-mail dans les 24\u00a0heures qui suivent sa découverte, et nous vous aidons dans les démarches.", ancre: "violations-de-donnees" },
    { sujet: "La fin du contrat", engagement: "Vous repartez avec un export complet, sans frais. La base est effacée trente jours après.", ancre: "fin-du-traitement" },
  ],
  lire: "Lire la clause",
};

export const QUESTIONS = {
  titre: "Vos questions",
  suite: "sur la sécurité.",
  aparte: "Votre responsable informatique a une liste de questions ? Envoyez-la-nous.",
  ecrire: "Nous écrire",
  liste: [
    {
      q: "Un salarié quitte l'entreprise. Que se passe-t-il ?",
      r: "Son accès est à son nom, il se coupe donc sans toucher à celui des autres. Ce qu'il a fait reste inscrit au journal.",
    },
    {
      q: "Omega peut-il écrire à un client sans mon accord ?",
      r: "Vous réglez un seuil. En dessous, l'agent agit seul. Au-dessus, une personne valide. La comptabilité est toujours validée.",
    },
    {
      q: "Pouvez-vous installer Omega sur nos propres serveurs ?",
      r: "Oui, pour les entreprises qui interdisent toute sortie de données. L'hébergement et les sauvegardes sont alors à votre charge.",
    },
    {
      q: "Que devons-nous faire de notre côté ?",
      r: "Donner un compte à chaque personne, nous signaler les départs, et protéger la messagerie que vous raccordez à Omega.",
    },
    {
      q: "J'ai repéré une faille. À qui l'écrire ?",
      r: "À contact@omegaai.fr. Dites-nous ce que vous avez vu et comment le reproduire, sans ouvrir ni copier les données d'une autre entreprise.",
    },
  ],
};

export const APPEL = {
  titre: "Une question sur la sécurité ?",
  suite: "Posez-la pendant l'appel.",
  bouton: "Réserver un appel",
};
