/* ══════════════════════════════════════════════════════════════════════
   /vos-donnees — textes (page refaite le 23/12/2026)

   ⚠ AUCUN NOM DE PRESTATAIRE (Teo, 14/08/2026). On écrit « la base »,
   « les automatisations », « le modèle d'IA », jamais l'éditeur. La liste
   nominative est annexée au contrat et donnée sur demande.

   ── D'OÙ VIENT CHAQUE AFFIRMATION ──────────────────────────────────────
   Rien de neuf n'est promis : tout était déjà publié ici ou dans l'accord
   de sous-traitance (/sous-traitance-donnees).
   · Paris, sans réplication hors de l'UE : validé par Teo le 09/12/2026.
     Aucun identifiant de région tant que l'hébergement n'est pas relevé.
   · Chiffrement en transit et au repos, accès nominatifs, journal
     exportable, aucun entraînement, 30 jours au plus chez le fournisseur
     de modèles : accord, article Sécurité.
   · Export complet sans frais, effacement de la base trente jours après la
     fin du contrat : accord, article Fin du traitement.
   · Envoi automatique ou validé, au choix du client et par type d'envoi :
     Teo, 23/12/2026 ; écrit le même jour dans l'accord et les conditions
     générales. La comptabilité est toujours validée.
   · Messagerie et WhatsApp ne sont PAS des sous-traitants d'Omega (accord,
     article Sous-traitants ultérieurs) : le tableau les range à part.

   ── CE QUE LA PAGE NE DIT PAS, EXPRÈS ──────────────────────────────────
   · que rien ne sort de l'UE : la région de l'instance qui fait tourner
     les automatisations n'a jamais été relevée. « Sans réplication hors de
     l'Union européenne » ne vaut que pour la base.
   · que « rien n'est conservé ailleurs » : le fournisseur de modèles peut
     garder le texte trente jours. La page le dit, à deux endroits.

   Les noms, montants et heures des écrans dessinés sont fictifs.
   ══════════════════════════════════════════════════════════════════════ */

export const CHEMIN = "/vos-donnees";
export const RESERVER = "/reserver-un-audit";

export const META = {
  titre: "Vos données restent à Paris",
  description:
    "Vos données sont stockées à Paris, en France, ou sur vos propres serveurs. Chiffrées, jamais utilisées pour entraîner un modèle, exportables à tout moment.",
};

export const HEROS = {
  pastille: "Vos données",
  titre: "Où vont vos données ?",
  suite: "À Paris, en\u00a0France.",
  chapo: "Ou dans vos locaux, si votre politique l'exige. Voici qui les lit, ce qui est gardé, et ce que nous garantissons.",
  bouton: "Réserver un appel",
  repere: "Paris",
  base: {
    titre: "Votre base de données",
    lignes: [
      { nom: "Lieu", valeur: "Paris, France" },
      { nom: "Copie hors de l'Union européenne", valeur: "Aucune" },
      { nom: "Chiffrement", valeur: "En transit et au repos" },
      { nom: "Entraînement d'une IA", valeur: "Jamais" },
    ],
  },
};

export const TRAJET = {
  pastille: "01 — Le trajet",
  titre: "Elles passent par cinq étapes.",
  suite: "Et s'arrêtent à Paris.",
  chapo: "Omega ne copie ni votre messagerie ni vos fichiers. Il lit ce qui sert à la tâche et laisse le reste à sa place.",
  schema: "Vos outils sont lus par Omega. Omega fait rédiger le modèle d'IA, demande l'accord de votre équipe quand elle l'a choisi, puis écrit le résultat dans votre base à Paris.",
  sources: [
    { cle: "mails", nom: "Messagerie", detail: "E-mails et pièces jointes" },
    { cle: "messages", nom: "WhatsApp", detail: "Le numéro branché" },
    { cle: "fichiers", nom: "Fichiers", detail: "Ceux de la tâche" },
  ],
  agent: { nom: "Omega", detail: "Lit et prépare" },
  suites: [
    { cle: "modele", nom: "Modèle d'IA", detail: "Rédige, puis efface" },
    { cle: "equipe", nom: "Votre équipe", detail: "Valide ou laisse partir" },
    { cle: "base", nom: "Votre base", detail: "Garde le résultat" },
  ],
  etapes: [
    { titre: "Votre outil", texte: "L'original y reste." },
    { titre: "L'agent lit", texte: "Il prend ce qui sert à la tâche." },
    { titre: "Le modèle rédige", texte: "Le texte est effacé en 30 jours au plus." },
    { titre: "Vous décidez", texte: "L'envoi part seul, ou attend votre accord." },
    { titre: "Votre base garde", texte: "Le résultat est écrit à Paris." },
  ],
};

/* `bref` : la limite en deux ou trois mots, pour la liste du téléphone */
export type LigneRecoit = { nom: string; role: string; recoit: string; limite: string; bref?: string };

export const RECOIT = {
  pastille: "02 — Les destinataires",
  titre: "Qui reçoit quoi.",
  suite: "Et rien de plus.",
  chapo: "Chaque prestataire, chaque outil, et ce qu'il voit de vos données.",
  colonnes: { qui: "Qui", recoit: "Ce qu'il reçoit", limite: "Sa limite" },
  groupes: [
    {
      nom: "Nos prestataires",
      lignes: [
        {
          nom: "La base de données",
          role: "Hébergement",
          recoit: "Vos fiches clients, vos factures, le journal des actions",
          limite: "À Paris, chiffrée au repos",
          bref: "À Paris, chiffrée",
        },
        {
          nom: "Les automatisations",
          role: "Le travail des agents",
          recoit: "Les identifiants de connexion à vos outils",
          limite: "Aucune archive de contenu",
          bref: "Aucune archive",
        },
        {
          nom: "Le modèle d'IA",
          role: "Lecture et rédaction",
          recoit: "Le texte à traiter",
          limite: "Aucun entraînement, effacé en 30\u00a0jours au plus",
          bref: "Aucun entraînement",
        },
        {
          nom: "L'hébergeur de ce site",
          role: "Site vitrine",
          recoit: "Les pages que vous lisez ici",
          limite: "Aucune donnée client",
        },
      ],
    },
    {
      nom: "Vos outils, déjà chez vous",
      lignes: [
        {
          nom: "Votre messagerie",
          role: "Vos e-mails",
          recoit: "Vos e-mails et vos pièces jointes",
          limite: "Rien ne change : elle les avait avant Omega",
          bref: "Rien ne change",
        },
        {
          nom: "Votre WhatsApp",
          role: "Vos messages",
          recoit: "Les conversations du numéro branché",
          limite: "Aucun autre numéro",
        },
      ],
    },
  ],
  note: "Aucun autre tiers n'intervient. La liste nominative, avec le pays et les garanties de chacun, est annexée au contrat et donnée sur demande.",
  lien: { href: "/sous-traitance-donnees", label: "Lire l'accord de sous-traitance" },
};

export const GARANTIES = {
  pastille: "03 — Les garanties",
  titre: "Vos données restent à vous.",
  suite: "Essayez vous-même.",
  chapo: "Ce que nous nous interdisons, et ce que vous gardez en main.",
  entrainement: {
    titre: "Aucune de vos données ne sert à entraîner un modèle d'IA.",
    texte: "Ni ce que vous nous confiez, ni ce que les agents produisent. C'est écrit au contrat.",
    legende: "Entraîner un modèle avec",
    lignes: ["Vos factures", "Vos e-mails", "Ce que l'agent écrit"],
    repos: "Ces interrupteurs restent fermés.",
    refus: "Impossible : le contrat l'interdit.",
  },
  chiffrement: {
    titre: "Chiffrées",
    texte: "Pendant les échanges comme dans la base. Chaque accès porte un nom et se coupe sur demande.",
    bouton: "Lire avec la clé",
    lignes: [
      { nom: "Client", clair: "Garage du Lac", chiffre: "q7X2 b9Kd 0mRz" },
      { nom: "Facture", clair: "1 240,00 €", chiffre: "Zt4e W81s pL6v" },
      { nom: "Échéance", clair: "15 janvier", chiffre: "8hNc 3yQa Uf5j" },
    ],
  },
  envois: {
    titre: "Vous choisissez ce qui part seul",
    texte: "Chaque type d'envoi part tout seul, ou attend votre accord.",
    lignes: [
      { nom: "Relances", seul: true },
      { nom: "Demandes clients", seul: false },
      { nom: "Clients inactifs", seul: false },
    ],
    seul: "Automatique",
    accord: "À valider",
    reglage: "envoi automatique",
    comptabilite: { nom: "Comptabilité", etat: "Toujours validée" },
  },
  journal: {
    titre: "Tout est au journal",
    texte: "La date, l'agent, la décision, le destinataire. Il s'exporte à tout moment.",
    lignes: [
      { heure: "09 h 02", action: "Relance envoyée", qui: "Garage du Lac" },
      { heure: "09 h 14", action: "Accord de Maya", qui: "Atelier Colin" },
      { heure: "09 h 31", action: "Facture classée", qui: "Loca Pro" },
    ],
  },
  export: {
    titre: "Vous repartez avec tout",
    texte: "Un export complet, dans un format standard et sans frais.",
    lignes: ["Fiches clients", "Factures", "Journal", "Automatisations"],
    etat: "Prêt",
  },
  lien: { href: "/cybersecurite", label: "Comment nous protégeons vos accès" },
};

export const HEBERGEMENT = {
  pastille: "04 — L'hébergement",
  titre: "À Paris ou chez vous.",
  suite: "Vous choisissez.",
  chapo: "Deux endroits où garder votre base. Nous installons l'un ou l'autre.",
  dessin: { bureaux: "Votre entreprise", equipe: "L'équipe", paris: "Paris", base: "La base", dehors: "Extérieur", rien: "Aucune base" },
  options: [
    {
      cle: "paris" as const,
      titre: "Chez Omega, à Paris",
      texte: "Vous n'avez aucune machine à acheter ni à administrer.",
      points: [
        "Une base à Paris, chiffrée au repos",
        "Les sauvegardes et la supervision comprises",
        "Un export complet en un clic, à tout moment",
        "La base effacée trente jours après la fin du contrat",
      ],
      savoir: "Les sauvegardes chiffrées s'effacent ensuite, à la fin de leur cycle.",
    },
    {
      cle: "local" as const,
      titre: "Chez vous, sur vos serveurs",
      texte: "Pour les entreprises qui interdisent toute sortie de données.",
      points: [
        "Les agents installés sur votre machine, dans votre réseau",
        "Aucun appel vers l'extérieur sans votre autorisation",
        "Une installation qui continue si le contrat prend fin",
        "La documentation pour reprendre la main",
      ],
      savoir: "Les sauvegardes sont à votre charge. Si tout appel externe est interdit, un modèle ouvert tourne sur la machine, et il rédige moins bien.",
    },
  ],
  savoir: "À savoir",
};

export const APPEL = {
  titre: "Choisissez votre hébergement.",
  suite: "En un appel d'une heure, offert.",
  bouton: "Réserver un appel",
};
