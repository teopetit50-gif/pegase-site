import type { Dessin } from "@/components/blog/Couverture";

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
  CASHD: "Relances",
  OFFLOAD: "Clients inactifs",
  REPUT: "Demandes clients",
  FILED: "Factures fournisseurs",
  RELOAD: "Clients inactifs",
  FRONTD: "Demandes clients",
  PULSE: "Point du matin",
  VAULT: "Validation",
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
  CASHD: "l'agent de relance",
  OFFLOAD: "l'agent des clients inactifs",
  REPUT: "l'agent des demandes clients",
  FILED: "l'agent des factures fournisseurs",
  RELOAD: "l'agent des clients inactifs",
  FRONTD: "l'agent des demandes clients",
  PULSE: "le point du matin",
  VAULT: "le système de validation",
};

export const agentPaquet = (codeOuSlug: string) => AGENT_PAQUET[codePaquet(codeOuSlug)] ?? "l'agent";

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
    tag: "Les agents",
    accent: "text-gold",
    title1: "Quatre tâches",
    title2: "prises en charge.",
    desc: "Sécuriser les encaissements, réactiver le chiffre qui dort dans votre historique, répondre à toute heure, traiter les documents reçus. Quatre agents, dans le logiciel Omega ou sur les outils de vos équipes.",
    cta: "Voir les quatre agents",
    proof: {
      type: "quote",
      text: "Une entreprise ne perd pas son chiffre d'un coup. Elle le perd par un devis sans réponse, un appel manqué, une facture jamais relancée.",
      sub: "Un service qui attend la validation d'un autre, des demandes qui arrivent plus vite qu'on ne les traite, des relances suspendues à la disponibilité d'une personne.",
    },
    moteurs: [
      {
        system: "CASHD",
        slug: "relances-impayes",
        title: "Relances · encaissements",
        job: "Les devis restés sans réponse et les factures échues font l'objet d'une relance graduée, rédigée au cas par cas selon le montant en jeu, l'ancienneté du retard et l'historique du compte. Le recouvrement suit son cours, quelle que soit la charge de votre équipe.",
        benefit: "Relance à J+3, J+7, J+21, aucun envoi sans votre validation.",
      },
      {
        system: "OFFLOAD",
        slug: "nouvelles-affaires",
        title: "Clients inactifs · reprise de contact",
        job: "Les clients inactifs sont identifiés dans votre historique de ventes, classés par valeur et par récence, puis recontactés un par un avec un message ancré dans ce qu'ils ont réellement acheté. Les entretiens qui redeviennent dus et les commandes que personne n'est venu reprendre entrent dans la même liste.",
        benefit: "Les clients inactifs classés par valeur, un message par compte et par trimestre.",
      },
      {
        system: "REPUT",
        slug: "demandes-clients",
        title: "Demandes clients · réponses et avis",
        job: "Les demandes reçues par e-mail et par WhatsApp (horaires, tarifs, disponibilités, prise de rendez-vous) obtiennent une réponse à toute heure, tirée de la base de connaissances validée par vos équipes et jamais inventée. Chaque client satisfait se voit ensuite demander un avis au moment où il est le plus enclin à le laisser.",
        benefit: "Une demande reçue à 21 h reçoit sa réponse à 21 h, sur son canal.",
      },
      {
        system: "FILED",
        slug: "factures-fournisseurs",
        title: "Factures fournisseurs · documents reçus",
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
        job: "Chaque document reçu est lu, quels qu'en soient le type et le format — facture, bon de livraison, contrat, courrier —, ses informations extraites puis contrôlées, la pièce classée au bon dossier et la réponse qu'elle appelle rédigée. Aucune ressaisie, aucune pièce recherchée en urgence.",
        benefit: "Tout document reçu, lu et contrôlé, classé au bon dossier, la réponse rédigée.",
      },
    ],
  },
  {
    id: "compris",
    tag: "Inclus",
    accent: "text-sky",
    title1: "Deux systèmes",
    title2: "inclus dans chaque déploiement.",
    desc: "Un état de l'activité chaque matin, et la garantie que rien ne part sans validation. Ce ne sont pas des options : ils accompagnent chaque installation dès le premier jour.",
    cta: "Voir les deux systèmes inclus",
    proof: {
      type: "quote",
      text: "Un système qui écrit à vos clients doit d'abord prouver ce qu'il refuse d'envoyer.",
      sub: "Un client qui a réglé, un client qui a dit stop, un dimanche soir à 23 h\u00a0: trois envois qu'aucun réglage ne peut autoriser.",
    },
    moteurs: [
      {
        system: "PULSE",
        slug: "point-du-matin",
        title: "Point du matin · l'activité en un message",
        job: "Chaque matin, un message unique rassemble ce qui est parti la veille, ce qui attend validation, ce qui a été bloqué et l'état de l'encours. Chaque semaine, le système vous propose ce qu'il a compris de vos corrections : vous validez ou refusez, et il ne retient que ce que vous avez accepté.",
        benefit: "L'état réel de l'activité en un message, lu en deux minutes.",
      },
      {
        system: "VAULT",
        slug: "securite",
        title: "Validation · contrôles et verrous",
        job: "Rien ne part sans validation. La demande d'arrêt d'un client interrompt tout, définitivement et sur tous les canaux. Douze contrôles inscrits dans la base de données elle-même refusent ce qui ne doit pas partir : relancer un compte qui a réglé, écrire un dimanche soir, envoyer deux messages coup sur coup au même interlocuteur.",
        benefit: "Douze contrôles avant chaque envoi, et un journal de tout ce qui est parti.",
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
    author: "L'équipe Omega",
    date: "23 déc. 2026",
    iso: "2026-12-23",
    cat: "Agents",
    dessin: "deuxReponses",
    title: "Agent IA ou chatbot\u00a0: quelle différence pour une PME\u00a0?",
    excerpt:
      "Un chatbot répond à une question, un agent IA fait la tâche. Un tableau, un exemple et cinq questions pour choisir ce qu'il faut à votre PME.",
    resume:
      "Un chatbot répond à une question, un agent IA fait la tâche. Un tableau, un exemple et cinq questions pour choisir ce qu'il faut à votre PME.",
    body: [
      {
        p: "Un chatbot répond à une question. Un agent IA fait la tâche : il cherche l'information dans vos outils, prépare le travail et vous le présente. Si vos clients posent toujours les mêmes questions, un chatbot suffit. Si c'est le travail derrière la question qui vous prend du temps, il vous faut un agent.",
      },
      {
        h: "La différence sur un cas simple",
        p: "Un client vous écrit : « Où en est ma commande ? »",
      },
      {
        p: "Un chatbot donne la réponse prévue pour cette question, par exemple le délai habituel ou le numéro à appeler. Quelqu'un chez vous doit encore ouvrir le logiciel, retrouver la commande et répondre.",
      },
      {
        p: "Un agent retrouve la commande, regarde si elle est partie et prépare la réponse avec la bonne date. Si la commande est bloquée, il prévient la personne qui s'en occupe.",
      },
      {
        p: "Certains chatbots récents savent aussi consulter une commande, et la limite entre les deux n'est pas toujours nette. Le plus sûr est de regarder ce qu'il vous reste à faire une fois la réponse donnée.",
      },
      {
        h: "Chatbot et agent\u00a0IA, point par point",
        tableau: {
          legende: "Ce qui distingue un chatbot d'un agent IA, point par point",
          colonnes: ["Ce qu'on compare", "Chatbot", "Agent IA"],
          lignes: [
            ["Ce qui le fait démarrer", "Une question", "Une question, une facture échue, un document reçu ou une heure fixée"],
            ["Ce qu'il consulte", "Les réponses et les documents qu'on lui a donnés", "Vos clients, vos commandes, vos factures et vos messages"],
            ["Ce que vous obtenez", "Une réponse", "Une tâche préparée ou terminée"],
            ["Ce qu'il vous reste à faire", "Le travail que la question demande", "Valider ou corriger"],
            ["Ce qu'il faut pour l'installer", "Une liste de questions et de réponses", "Un accès à vos données et des règles écrites"],
          ],
        },
      },
      {
        h: "Quand un chatbot suffit",
        p: "Un chatbot suffit quand ces trois points sont vrais :",
        liste: [
          "vos clients posent toujours les mêmes questions, sur les horaires, l'adresse, les délais ou les retours ;",
          "la réponse est la même pour tout le monde ;",
          "personne n'a rien à faire après la réponse.",
        ],
      },
      { p: "Une page de questions bien écrite sur votre site peut même faire l'affaire." },
      {
        h: "Quand il vous faut un agent IA",
        p: "Un agent devient utile quand la tâche ressemble à ceci :",
        liste: [
          "la réponse dépend du client, de sa commande ou de son historique ;",
          "la tâche revient chaque semaine et suit des règles que vous savez expliquer ;",
          "elle oblige à passer de la messagerie au logiciel, puis au tableur ;",
          "elle doit se faire même quand personne ne la demande.",
        ],
      },
      {
        p: "La [relance des factures](/agents-ia#relances) est le meilleur exemple. Un chatbot ne relance personne, parce qu'il attend qu'on lui parle. Un agent regarde chaque matin les factures échues, vérifie que le règlement n'est pas arrivé et prépare un message pour chaque client. Vous lisez, vous corrigez si besoin et vous envoyez.",
      },
      {
        h: "Cinq questions à poser avant de choisir",
        p: "Le mot « agent » fait vendre, et tout ce qui porte ce nom n'en est pas un. En juin 2025, le cabinet Gartner [a alerté](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) sur des chatbots et d'anciens outils d'automatisation simplement rebaptisés « agents ». Il estimait que, sur des milliers de vendeurs, environ 130 proposaient de vrais agents.",
      },
      {
        p: "Ces cinq questions vous aident à faire le tri :",
        etapes: [
          "**Que fait-il quand personne ne lui parle ?** Un agent démarre aussi à partir d'une date, d'un document ou d'une facture échue.",
          "**Dans quels outils peut-il lire, et dans lesquels peut-il écrire ?** Demandez la liste exacte.",
          "**Qu'est-ce qui part sans mon accord ?** C'est à vous de fixer cette limite, et de pouvoir la changer.",
          "**Où puis-je voir ce qu'il a fait ?** Chaque action doit garder sa date et sa raison.",
          "**Que fait-il quand il ne sait pas ?** Il doit s'arrêter et prévenir une personne, sans inventer de réponse.",
        ],
      },
      {
        p: "Demandez ensuite un essai sur trois de vos vraies factures ou trois de vos vrais messages, plutôt qu'une démonstration sur des données inventées.",
      },
      {
        h: "Ce que la loi demande",
        p: "Depuis le 2 août 2026, [le règlement européen sur l'IA](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act) s'applique aux outils qui parlent directement à vos clients. Une personne qui échange avec un chatbot ou un agent doit savoir qu'il s'agit d'une IA, sauf quand c'est évident. L'obligation porte sur le fournisseur de l'outil : vérifiez avec lui que l'information apparaît dès le premier échange.",
      },
      {
        h: "Par quoi commencer",
        p: "Choisissez une seule tâche, celle qui revient chaque semaine et que tout le monde repousse. Notez pendant une semaine le temps qu'elle vous prend. Confiez-la ensuite à l'agent, relisez tout ce qu'il prépare et comparez.",
      },
      {
        p: "C'est ainsi que nous travaillons chez Omega. [Nos agents](/agents-ia) travaillent dans Omega, [notre ERX](/offres#erx), c'est-à-dire un logiciel de gestion qui fait une partie du travail. Il remplace votre logiciel actuel ou s'installe à côté. Au départ, vous validez tout. Vous décidez ensuite de ce qui peut partir seul, et la comptabilité reste toujours validée par une personne.",
      },
      {
        h: "Questions fréquentes",
        q: "Un assistant IA grand public est-il un agent ?",
        p: "Pas à lui seul. Il répond à ce que vous lui demandez, mais il ne connaît ni vos clients ni vos factures tant qu'il n'est pas relié à vos outils.",
      },
      {
        q: "Peut-on avoir les deux ?",
        p: "Oui. Le chatbot répond aux questions simples sur votre site, et l'agent traite celles qui demandent un vrai travail.",
      },
      {
        q: "Un agent IA est-il réservé aux grandes entreprises ?",
        p: "Non. Dans une petite équipe, la même personne fait souvent la vente, la facture et la relance, et c'est elle qui gagne du temps.",
      },
      {
        q: "Faut-il changer de logiciel pour avoir un agent IA ?",
        p: "Non. Un agent peut travailler avec le logiciel que vous avez déjà, à condition de pouvoir en lire les données.",
      },
    ],
  },
  {
    slug: "facturation-electronique-2026",
    initials: "PB",
    author: "L'équipe Omega",
    date: "1 sept. 2026",
    iso: "2026-09-01",
    cat: "Conformité",
    dessin: "facture",
    title: "Facturation électronique\u00a0: ce qui change au 1ᵉʳ septembre 2026",
    excerpt:
      "Toutes les entreprises devront recevoir des factures électroniques. Ce que la loi impose, le calendrier réel, et pourquoi attendre décembre coûtera plus cher que s'y mettre maintenant.",
    resume:
      "Facture électronique\u00a0: ce que la loi impose aux entreprises, le calendrier réel et ce qu'il faut préparer pour recevoir puis envoyer vos factures.",
    body: [
      {
        p: "La réforme de la facturation électronique n'est plus un horizon lointain\u00a0: au 1ᵉʳ septembre 2026, toutes les entreprises établies en France, quelle que soit leur taille, doivent être en mesure de recevoir des factures électroniques au format structuré. Les grandes entreprises et les ETI devront également en émettre à cette date\u00a0; les PME, TPE et micro-entreprises suivront pour l'émission au 1ᵉʳ septembre 2027.",
      },
      {
        h: "Ce que la loi impose concrètement",
        p: "Une facture électronique au sens de la réforme n'est pas un PDF envoyé par mail. C'est un fichier structuré (Factur-X, UBL ou CII) qui transite par une plateforme agréée et dont les données sont transmises à l'administration fiscale. Chaque entreprise devra être raccordée au portail public de facturation ou à une plateforme partenaire immatriculée, et ses factures devront comporter des mentions supplémentaires\u00a0: numéro SIREN du client, adresse de livraison si elle diffère, nature de l'opération.",
      },
      {
        h: "Ce que cela change pour votre entreprise",
        p: "Dès septembre 2026, vos fournisseurs peuvent basculer leurs envois vers le circuit électronique. Une entreprise qui n'est pas raccordée ne recevra plus certaines factures par les canaux habituels\u00a0: avec les retards de traitement et les pénalités que cela implique. Côté émission, attendre l'échéance de 2027 pour s'équiper, c'est concentrer la migration, la formation et les corrections de données sur les mêmes semaines que des milliers d'autres entreprises.",
      },
      {
        h: "Le vrai risque\u00a0: les données, pas l'outil",
        p: "L'expérience des pays déjà passés à la facture électronique le montre\u00a0: le blocage vient rarement du logiciel, presque toujours de la qualité des données. Fichiers clients sans SIREN, adresses incomplètes, taux de TVA approximatifs\u00a0: chaque anomalie devient une facture rejetée par la plateforme. Nettoyer sa base en amont, à froid, coûte quelques heures. Le faire en urgence, facture par facture rejetée, coûte des semaines.",
      },
      {
        h: "Ce qu'Omega.AI fait, et ce qu'il ne fait pas",
        p: "Nous ne vendons pas de mise en conformité\u00a0: le raccordement à une plateforme immatriculée et la conversion au format Factur-X relèvent de votre outil de facturation et de votre comptable, et c'est très bien ainsi. Ce que nous apportons, c'est le point de départ que personne ne fait\u00a0: l'état réel de votre fichier client, SIREN par SIREN, adresse par adresse. C'est là que se logent les factures rejetées, et c'est un travail qui coûte quelques heures à froid contre des semaines dans l'urgence.",
      },
      {
        p: "Le calendrier est connu, les textes sont publiés, les plateformes sont immatriculées. Ce qui reste ouvert, c'est l'ordre dans lequel les entreprises s'y mettront, et les dernières paieront leur retard en heures de correction. Un appel d'une heure suffit à mesurer où vous en êtes.",
      },
    ],
  },
  {
    slug: "anciens-clients",
    initials: "PM",
    author: "L'équipe Omega",
    date: "3 août 2026",
    iso: "2026-08-03",
    cat: "Agents",
    dessin: "anciensClients",
    title: "Vos anciens clients sont votre meilleure publicité",
    excerpt:
      "Un client satisfait reviendra, chez vous ou chez un concurrent. Comment une PME fait revenir ses clients au bon moment, sans embaucher personne pour les rappeler.",
    resume:
      "Un client satisfait reviendra, chez vous ou chez un concurrent. Comment une PME fait revenir ses clients au bon moment, sans embaucher.",
    body: [
      {
        p: "Une PME n'a pas un problème de clients\u00a0: elle en voit passer toute l'année. Son problème, c'est ce qui se passe après la dernière facture. Le dossier se ferme, et plus personne n'y pense, jusqu'à ce que le client revienne de lui-même, dans un an, plus tard ou jamais. Pourtant la date de son prochain besoin est souvent écrite d'avance\u00a0: un entretien se refait à l'année, un contrat arrive à échéance, un stock s'épuise au même rythme. Ce besoin-là, quelqu'un y répondra. La seule question est de savoir qui.",
      },
      {
        h: "Le fichier dort, l'équipe déborde",
        p: "La plupart des entreprises ont ce fichier\u00a0: des années de clients, avec la date du dernier achat et ce qui a été vendu. Personne n'a le temps de l'exploiter, parce que les journées passent à servir les clients du jour. Rappeler chaque client au moment où son besoin revient serait le travail le plus rentable de la semaine, et c'est précisément celui qui saute toujours.",
      },
      {
        h: "Ce que fait l'agent des clients inactifs",
        p: "L'agent lit le fichier et repère les clients dont le prochain besoin approche, ou qui n'ont plus commandé depuis le délai que vous fixez. Chacun reçoit un message personnel (le dernier achat, la prestation réalisée, une proposition de faire le point), jamais une campagne de masse, à la cadence que vous fixez, et celui qui répond STOP ne sera plus jamais contacté. Le client a le sentiment d'une entreprise qui suit son dossier\u00a0; vous remplissez votre carnet avec des affaires que vous auriez perdues.",
      },
      {
        h: "Pendant ce temps, les demandes trouvent une réponse",
        p: "Les demandes de rendez-vous et de devis arrivent par le formulaire du site, par WhatsApp le soir et par mail à toute heure. L'agent des demandes clients les rassemble dans une seule file, pose les bonnes questions (le besoin, la quantité, le délai, les disponibilités) et répond à partir de la base construite avec vous, tarifs et créneaux compris. Tout ce qui n'y figure pas vous est transmis avec le résumé de l'échange.",
      },
      {
        h: "Et les factures suivent le même chemin",
        p: "Pour les clients qui règlent à réception, l'agent de relance écrit aux bonnes dates, avec des messages que vous validez, en proposant le virement ou un règlement en plusieurs fois. Le point du matin pose l'état en deux minutes\u00a0: les commandes à livrer, les devis en attente, les relances parties.",
      },
      {
        p: "Les agents travaillent dans Omega, avec vos ventes et votre comptabilité\u00a0; si vous préférez commencer par eux, ils se branchent d'abord sur votre fichier clients, votre messagerie et WhatsApp. Et l'installation commence par une mesure\u00a0: nous comptons avec vous les clients dormants exploitables du fichier et les demandes restées sans réponse. Si le chiffre ne justifie pas un agent, la recommandation est de ne rien installer.",
      },
    ],
  },
  {
    slug: "devis-sans-relance",
    initials: "PM",
    author: "L'équipe Omega",
    date: "3 août 2026",
    iso: "2026-08-03",
    cat: "Agents",
    dessin: "suiviDevis",
    title: "Les devis qu'on ne relance jamais",
    excerpt:
      "Des heures à chiffrer, puis plus rien\u00a0: le devis part et le suivi s'arrête, parce que le travail du jour passe d'abord. Ce qu'une relance organisée change pour une PME, sans y passer ses soirées.",
    resume:
      "Le devis part, puis le suivi s'arrête parce que le travail du jour passe d'abord. Ce qu'une relance organisée change pour une PME.",
    body: [
      {
        p: "Un devis coûte cher à produire\u00a0: comprendre le besoin, chiffrer, vérifier les prix fournisseurs, mettre en page, souvent une heure ou deux par proposition. Et puis il part, et il ne se passe plus rien. Le travail du jour prend le dessus, la relance se fait « quand on y pense », c'est-à-dire tard, ou jamais. Le client, lui, a souvent demandé plusieurs devis\u00a0: il signe fréquemment avec l'entreprise qui a rappelé la première, pas avec la moins chère.",
      },
      {
        h: "Pourquoi le suivi saute toujours",
        p: "Ce n'est pas de la négligence, c'est une question de journées\u00a0: on ne relance pas un prospect à 19 heures entre deux urgences, et le lundi il y a plus pressé. Le suivi des devis est un travail de bureau régulier, que personne n'a le temps de faire régulièrement. C'est exactement le genre de tâche qui se confie à un agent.",
      },
      {
        h: "Ce que fait l'agent de relance sur les devis",
        p: "L'agent reprend chaque devis envoyé et le suit\u00a0: quelques jours sans réponse, et un message de suivi part, formulation cordiale, jamais le mot « relance », en proposant d'en parler ou de fixer un rendez-vous. Deux relances suivent si besoin, à J+7 et à J+21, puis l'agent s'arrête\u00a0: il n'insiste jamais au point d'abîmer la relation. Chaque message est rédigé dans votre vocabulaire et, au départ, vous validez chaque matin la liste des messages qui partent.",
      },
      {
        h: "Côté factures, la même discipline",
        p: "Une fois la prestation livrée, les factures suivent le même chemin\u00a0: rappel à l'échéance, relances progressives, proposition d'échelonnement pour les gros montants, et mise en demeure uniquement sur votre validation expresse. Le détail de ce circuit, et de ce qu'il change pour la trésorerie, est dans notre article consacré au coût des impayés.",
      },
      {
        h: "Les demandes entrantes et les pièces fournisseurs suivent",
        p: "L'agent des demandes clients accueille les demandes de devis qui arrivent par mail et WhatsApp (le besoin, la quantité, le délai, les pièces jointes), et vous signale immédiatement tout ce qui ressemble à une urgence. L'agent des factures fournisseurs lit celles qui arrivent par mail et les range au journal d'achats après les avoir contrôlées, prêtes pour votre expert-comptable.",
      },
      {
        p: "Les agents travaillent dans Omega, avec vos ventes et votre comptabilité\u00a0; si vous préférez commencer par eux, ils se branchent d'abord sur vos outils actuels. L'installation commence par une mesure, pas par une promesse\u00a0: nous comptons avec vous les devis restés sans relance sur les trois derniers mois et leur montant cumulé. C'est souvent le chiffre le plus surprenant de l'entretien, et si le calcul ne justifie rien, la recommandation est de ne rien installer.",
      },
    ],
  },
  {
    slug: "repondre-en-premier",
    initials: "PM",
    author: "L'équipe Omega",
    date: "2 août 2026",
    iso: "2026-08-02",
    cat: "Agents",
    dessin: "heures",
    title: "Le premier qui répond décroche le client",
    excerpt:
      "Les demandes arrivent par le site, WhatsApp, le mail et le téléphone, pendant que les journées se passent ailleurs. Comment une PME répond à chaque demande écrite sans embaucher, et ce qu'on mesure avant d'installer quoi que ce soit.",
    resume:
      "Les demandes arrivent par le site, WhatsApp, le mail et le téléphone. Comment une PME répond à chaque demande écrite sans embaucher.",
    body: [
      {
        p: "Un client qui cherche ne contacte jamais une seule entreprise\u00a0: il écrit à toutes celles qui semblent répondre à son besoin, souvent le soir même de sa recherche. Et il juge d'abord une chose\u00a0: la vitesse et la tenue de la première réponse. L'entreprise qui répond en premier prend l'avantage, et c'est rarement une question de compétence, presque toujours une question de disponibilité.",
      },
      {
        h: "D'où viennent les demandes, et où elles se perdent",
        p: "Une PME reçoit ses demandes par le formulaire du site, le mail, WhatsApp et le téléphone, y compris pendant les rendez-vous, précisément quand personne ne peut répondre. Chaque canal vit sa vie\u00a0: rien ne rassemble les demandes au même endroit, rien ne trace celles qui sont restées sans réponse. Les messages du soir et du week-end attendent le lundi\u00a0; le prospect, lui, n'attend pas\u00a0: il a déjà écrit à l'entreprise suivante de sa liste.",
      },
      {
        h: "Ce qu'une réponse tardive coûte vraiment",
        p: "Le coût ne se limite pas à l'affaire manquée. Une demande mal qualifiée fait perdre du temps à tout le monde\u00a0: rendez-vous pris sans connaître le besoin, budget jamais posé, allers-retours pour des informations qui tenaient en trois questions. Et pendant que les demandes débordent, le fichier dort\u00a0: les prospects dont le projet n'a pas abouti, ceux qui « attendaient de voir », les devis restés sans suite. Personne n'a le temps de les rappeler, alors que ce sont les affaires les moins chères à conclure.",
      },
      {
        h: "Ce que fait l'agent des demandes clients",
        p: "L'agent des demandes clients rassemble les demandes entrantes (mail, WhatsApp) dans une seule file. Il rédige aussitôt la réponse, qui part seule si vous l'avez autorisé, et pose les questions qui évitent les rendez-vous pour rien\u00a0: le besoin, le calendrier, le budget. Il répond à partir de la base construite avec vous, tarifs et créneaux compris\u00a0; tout ce qui n'y figure pas vous est transmis avec le résumé de l'échange. Chaque demande a sa réponse rédigée dès son arrivée, et chaque conversation reste journalisée.",
      },
      {
        h: "Clients inactifs\u00a0: la base dormante vaut de l'or",
        p: "Chaque entreprise possède un fichier de contacts qui n'ont pas abouti, et qui n'ont jamais été recontactés. L'agent des clients inactifs reprend cette base à cadence maîtrisée\u00a0: un message personnel, adapté à l'historique du contact, jamais une campagne de masse. Celui qui répond sort du circuit automatique et revient vers vous\u00a0; celui qui demande à ne plus être contacté ne l'est plus jamais. Le travail que personne n'a le temps de faire se fait, proprement.",
      },
      {
        h: "Le matin, deux minutes pour tout voir",
        p: "Le point du matin pose l'état de la veille\u00a0: les demandes arrivées, celles qui attendent une décision, les reprises de contact parties. Il se lit en deux minutes avant le premier rendez-vous. Notre règle s'applique ici comme partout\u00a0: les messages types sont validés par vous avant la mise en route, et tout ce qui sort du cadre remonte à un humain au lieu de partir sans contrôle.",
      },
      {
        p: "Les agents travaillent dans Omega, avec vos ventes et votre comptabilité\u00a0; si vous préférez commencer par eux, ils se branchent d'abord sur votre messagerie, WhatsApp et votre tableur de contacts. Et l'installation commence par une mesure, pas par une promesse\u00a0: nous comptons avec vous les demandes restées sans réponse sous vingt-quatre heures et les contacts dormants exploitables. Si le chiffre ne justifie pas un agent, la recommandation est de ne rien installer.",
      },
    ],
  },
  {
    slug: "cheque-tic-financement",
    initials: "PF",
    author: "L'équipe Omega",
    date: "15 juil. 2026",
    iso: "2026-07-15",
    cat: "Financement",
    dessin: "dossier",
    title: "Chèque TIC\u00a0: ce que la Région peut financer",
    excerpt:
      "Le dispositif de la Région Guadeloupe peut financer une partie d'un projet d'automatisation, pour les entreprises éligibles qui y sont immatriculées. Nous détaillons qui peut en bénéficier, les dépenses couvertes et la façon dont nous montons le dossier avec vous.",
    resume:
      "Chèque TIC\u00a0: qui peut en bénéficier en Guadeloupe, quelles dépenses la Région peut financer et comment nous montons le dossier avec vous.",
    body: [
      {
        p: "La Région Guadeloupe soutient la transformation numérique des entreprises à travers le dispositif Chèque TIC\u00a0: une subvention qui prend en charge une partie du coût d'un projet numérique, selon la nature des dépenses. La part financée et le plafond sont fixés par la Région, qui décide de chaque dossier\u00a0; nous vérifions votre éligibilité avec vous pendant l'appel. Un projet d'automatisation Omega.AI (installation d'un agent, raccordement aux outils, formation) peut relever de ce dispositif.",
      },
      {
        h: "Qui est éligible",
        p: "Le dispositif s'adresse aux très petites entreprises immatriculées en Guadeloupe depuis au moins un an, à jour de leurs obligations sociales et fiscales. Les critères précis (effectif, chiffre d'affaires, secteurs prioritaires, plafonds) sont fixés par la Région et évoluent selon les enveloppes votées. C'est la première chose que nous vérifions pendant l'appel\u00a0: votre éligibilité est confirmée avant tout engagement, pas après.",
      },
      {
        h: "Ce que le dispositif couvre",
        p: "La subvention porte sur les dépenses du projet numérique\u00a0: la prestation d'installation, le réglage des outils, l'accompagnement à la prise en main. Concrètement, sur une installation devisée, la part restant à la charge de l'entreprise peut être ramenée à une fraction du montant total\u00a0: ce qui change complètement le calcul de retour sur investissement d'un agent de relance ou d'un accueil automatisé.",
      },
      {
        h: "Comment le dossier se monte",
        p: "Un dossier de subvention demande des pièces administratives, un devis détaillé, une description du projet et de son impact. C'est un travail que la plupart des dirigeants repoussent, et c'est exactement pour cela que nous le prenons en charge. Omega.AI constitue le dossier avec vous\u00a0: nous rédigeons la description technique, préparons le devis au format attendu, et suivons l'instruction jusqu'à la décision.",
      },
      {
        p: "Le calendrier joue un rôle\u00a0: les enveloppes régionales sont votées puis consommées, et les dossiers déposés tôt dans l'exercice sont instruits plus vite. Si votre entreprise est éligible, chaque mois d'attente est un mois de subvention potentiellement perdue et de problème non traité. L'appel, offert, comprend la vérification d'éligibilité\u00a0: c'est le point de départ.",
      },
    ],
  },
  {
    slug: "rgpd-donnees-locales",
    initials: "PD",
    author: "L'équipe Omega",
    date: "2 juin 2026",
    iso: "2026-06-02",
    cat: "Données",
    dessin: "donnees",
    title: "RGPD : où sont hébergées vos données chez Omega.AI",
    excerpt:
      "Un espace dédié par client\u00a0: chiffré, hébergé à Paris, en France, jamais mélangé, jamais revendu, effaçable sur demande. Ce que cela change pour une entreprise responsable de son fichier clients.",
    resume:
      "Un espace par client, chiffré, hébergé à Paris, jamais mélangé ni revendu, effaçable sur demande. Ce que cela change pour votre entreprise.",
    body: [
      {
        p: "Automatiser son entreprise, c'est confier à des machines l'accès à ce qu'elle a de plus sensible\u00a0: le fichier clients, les factures, les échanges commerciaux. La question de savoir où ces données transitent et qui peut y accéder n'est pas un détail technique\u00a0: c'est une obligation légale et un choix stratégique.",
      },
      {
        h: "Ce que le RGPD exige d'une entreprise",
        p: "Le règlement s'applique à toutes les entreprises, sans seuil de taille. Une entreprise qui utilise un fichier clients doit savoir où il est stocké, qui y accède, et être capable de répondre à une demande d'accès ou de suppression. Chaque outil qui touche à ces données est un sous-traitant au sens du règlement, et le dirigeant reste responsable de la chaîne complète, y compris des outils qu'il a branchés « pour essayer ».",
      },
      {
        h: "Le problème des outils opaques",
        p: "La plupart des outils d'automatisation grand public mélangent vos données avec celles de milliers d'autres comptes, dans une base dont vous ne savez ni où elle est, ni qui y accède, ni ce qu'il en reste après résiliation. Pour un fichier de clients avec noms, téléphones et historiques d'achats, c'est une exposition que rien n'oblige à accepter.",
      },
      {
        h: "Le choix Omega.AI\u00a0: un espace dédié par client",
        p: "Chez Omega.AI, chaque entreprise a son espace de données propre\u00a0: chiffré, hébergé à Paris, en France, strictement séparé de celui des autres clients. Vous gardez vos outils de tous les jours (messagerie, tableur, WhatsApp), et c'est là que les agents travaillent. Les modèles d'intelligence artificielle utilisés reçoivent le strict nécessaire à chaque tâche, jamais l'intégralité d'un fichier, et rien n'est réutilisé à d'autres fins.",
      },
      {
        h: "Ce que cela change concrètement",
        p: "En cas de contrôle ou de demande d'un client, vous savez répondre\u00a0: les données sont dans votre espace dédié, traitées par cet agent, pour cette finalité. Le registre des traitements est documenté à l'installation. Et le jour où vous arrêtez, l'export complet vous est remis et l'espace est effacé\u00a0: c'est contractuel, pas une promesse orale.",
      },
    ],
  },
  {
    slug: "impayes-cout-attendre",
    initials: "PC",
    author: "L'équipe Omega",
    date: "12 mai 2026",
    iso: "2026-05-12",
    cat: "Cash",
    dessin: "attente",
    title: "Le vrai coût d'attendre un paiement",
    excerpt:
      "Les retards de paiement immobilisent une part de votre trésorerie chez vos clients. Combien votre entreprise laisse dormir, et comment une relance systématique le récupère.",
    resume:
      "Les retards de paiement bloquent votre trésorerie chez vos clients. Combien votre entreprise laisse dormir, et comment le récupérer.",
    body: [
      {
        p: "Le retard de paiement est un mal structurel\u00a0: un délai contractuel à trente jours qui se règle à soixante, une facture échue que personne ne rappelle, un devis resté sans réponse. Derrière le constat général, une réalité par entreprise\u00a0: des dizaines de milliers d'euros de travail déjà livré, déjà facturé, et toujours pas payé.",
      },
      {
        h: "Ce qu'un impayé coûte vraiment",
        p: "Le montant de la facture n'est que la partie visible. Un encours qui gonfle, c'est de la trésorerie qu'il faut compenser\u00a0: par un découvert facturé par la banque, un fournisseur qu'on fait attendre à son tour, un investissement repoussé. C'est aussi du temps de dirigeant\u00a0: chaque relance manuelle demande de retrouver le dossier, vérifier ce qui a été dit, choisir le ton. À dix relances par semaine, c'est une demi-journée perdue.",
      },
      {
        h: "Pourquoi la relance manuelle échoue",
        p: "Comme personne n'aime relancer, la relance part tard, vise les gros montants en oubliant les petits, et saute une semaine dès que le travail déborde. Le client, lui, apprend vite qui relance systématiquement et qui laisse filer, et paie en priorité les fournisseurs organisés. L'irrégularité de la relance est exactement ce qui la rend inefficace.",
      },
      {
        h: "Ce qu'une relance systématique change",
        p: "Un agent de relance ne se fatigue pas et n'oublie rien\u00a0: devis relancé à J+3 puis J+7, facture échue relancée à J+7 puis J+21, mise en demeure préparée au-delà, chaque message adapté à l'ancienneté du retard, chaque envoi soumis à votre validation dès qu'il dépasse le seuil que vous réglez. Les entreprises qui passent à la relance systématique constatent le même phénomène\u00a0: les clients paient d'abord les fournisseurs qui relancent avec régularité.",
      },
      {
        p: "Le calcul à faire est simple\u00a0: additionnez vos factures échues de plus de trente jours, ajoutez les devis restés sans réponse le mois dernier, et comparez au coût d'un agent de relance. C'est précisément le chiffre que nous établissons avec vous pendant l'appel, offert. Pour une entreprise immatriculée en Guadeloupe, nous vérifions aussi son éligibilité au Chèque TIC, porté par la Région, qui peut financer une partie de l'installation.",
      },
    ],
  },
];
