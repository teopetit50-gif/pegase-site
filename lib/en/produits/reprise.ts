/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/reprise.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* Tout le texte de la page produit RELOAD vit ici (/offres/nouvelles-affaires).
 *
 * ── Recentrage du 15/09/2026 ─────────────────────────────────────────────
 * Décision de Teo : « on s'en balec de la partie marchés publics, refais tous
 * les textes, focus uniquement sur les relances ». La moitié PUBLIQ (veille
 * du bulletin officiel des marchés publics) DISPARAÎT de la page, texte et
 * structure. Ce qui reste est un système à un seul geste : RELOAD relit le
 * fichier client et propose les relances à envoyer.
 *
 * Ce qui a été supprimé, et qu'il ne faut pas réintroduire par inadvertance :
 * le bulletin officiel des annonces, les départements surveillés, la note de
 * pertinence sur 100 et son seuil à 60, les mots-clés de secteur, les
 * épingles à numéro de département, deux des cinq secteurs, quatre questions
 * de FAQ, et la cellule « source officielle française » de la section
 * `#france`, qui citait le bulletin. Le catalogue de capacités du bloc
 * `#perimetre` a suivi, dans `lib/produits/capacites/reprise.ts`.
 *
 * LES TROIS RELANCES, qui tiennent désormais toute la page. Elles se
 * relaient dans cet ordre partout, et aucune section n'en oublie une :
 *   1. le compte qui n'a plus commandé (classé par valeur et par récence) ;
 *   2. l'échéance qui redevient due (entretien annuel, contrôle, révision,
 *      renouvellement — galeres-metier-par-secteur.md §27 motif 6) ;
 *   3. l'affaire restée en plan (la pièce arrivée que personne ne vient
 *      chercher, l'appareil réparé jamais repris — §5 et §15 du même
 *      document). C'est l'exemple que Teo a donné : « genre relance pièce ».
 *
 * LA FRONTIÈRE AVEC CASHD, à ne pas franchir en réécrivant. CASHD relance
 * les DEVIS et les FACTURES — de l'argent déjà demandé. RELOAD relance des
 * affaires qui n'ont jamais été chiffrées : un compte qui a cessé de
 * commander, une échéance qui revient, une commande que personne n'est venu
 * reprendre. Si un texte d'ici se met à parler de devis sans réponse ou
 * d'impayé, il vend CASHD, et les deux pages se cannibalisent.
 *
 * LES DEUX CADENCES sont réelles et se distinguent : la LECTURE du fichier
 * est quotidienne (7 h 30), l'ENVOI de la vague hebdomadaire (mardi 9 h).
 *
 * Aucune preuve sociale inventée : pas de client nommé, pas de chiffre de
 * traction. Aucune marque de véhicule ni d'enseigne n'est citée.
 *
 * ── Le registre, qui ne bouge pas ────────────────────────────────────────
 * Partie III de OMEGA/DOCTRINE-TEXTES-SAAS.md (registre grands comptes), qui
 * s'applique PAR-DESSUS les parties I et II. Les six règles de la partie II
 * tiennent toujours : toute phrase de prose a un sujet et un verbe conjugué,
 * deux propositions portent deux verbes, le lien logique s'écrit (donc, puis,
 * quand, parce que, ce qui), un bloc fait 2 à 3 phrases dans l'ordre ce que
 * c'est → ce que ça fait → ce qui vous reste, et une seule figure de style
 * par page — le quota est dépensé par « Il en manque une ? » sous la FAQ.
 *
 * Vocabulaire du registre : SYSTÈME (jamais « moteur »), organisation,
 * direction, service, entité, compte, périmètre, validation, traçabilité,
 * messagerie (jamais « boîte mail »), Omega.AI. Proscrits : patron, la
 * boîte, tout seul, galère, « on » (→ nous), « ça » (→ cela), tutoiement,
 * exclamation, chute aphoristique, ternaire sans verbe, fragment nominal en
 * prose. Restent nominaux, parce que ce sont des étiquettes : les règles de
 * la palette, les épingles, les bulles de conversation, les libellés de
 * tuile et d'onglet.
 *
 * ── Écarts assumés avec OMEGA/reload-site ────────────────────────────────
 * Ce fichier est l'ex-`lib/contenu.ts` du site SaaS, rapatrié le 11/09/2026.
 * Ne viennent pas : `MENU` et `PIED` (le site a les siens), ni
 * `MARQUE.espace` / `MARQUE.courriel`, qui n'étaient lus que par ce pied.
 * `MARQUE.bailleurLien` passe en chemin relatif — ici nous SOMMES omegaai.fr.
 * `APPEL.bouton.lien` est réaiguillé sur /reserver-un-audit.
 *
 * ⚠ Les deux arbres ont divergé le 14/09 (passe grands comptes) : ce fichier
 * n'est plus une copie au mot près de `reload-site`. Le recentrage du 15/09 a
 * été fait des deux côtés, chacun dans son registre. C'est ICI que vit la
 * page que voient les visiteurs ; reload-site est la vitrine SaaS d'origine,
 * qui a vocation à disparaître (RAPATRIEMENT.md).
 */

export const MARQUE = {
  nom: "Inactive customers",
  bailleur: "an Omega.AI agent",
  /* Sur le site source, la signature d'éditeur était réduite au seul logo,
     lien vers omegaai.fr. Ici on EST omegaai.fr : le lien devient relatif, et
     il perd son `target="_blank"` — on n'ouvre pas un onglet pour aller chez
     soi. `espace` et `courriel` ne sont pas repris. */
  bailleurLien: "/",
};

export const HEROS = {
  /* Deux lignes à TOUTES les largeurs, comme la référence (72 px à 390,
     96 px à 768, 120 px de 1024 à 1440). Sous 640 le titre est plafonné à
     20 rem : au-delà d'une vingtaine de signes par ligne il passe à trois
     lignes et la composition casse. Remesurer la hauteur du h1 à 390 après
     toute retouche — c'est là que cela lâche en premier.
     Le titre porte 20 et 18 signes, contre 18 et 17 à la version « deux
     listes » : c'est la limite haute. Il affirme quelque chose qu'on peut
     contredire, et c'est la prémisse du système, qui ne fait rien d'autre
     que relire ce fichier. Repli prêt si une retouche le fait déborder :
     « Vos comptes inactifs / attendent un mot. » (19 et 17 signes).
     Vocabulaire : « base clients », « CRM », « ERP », « DMS » plutôt que
     « fichier », demandé par Teo le 15/09 — le lecteur est une direction,
     pas un artisan. Les catégories d'outils se nomment (CRM, ERP, DMS) ;
     les MARQUES, jamais : une marque citée est une promesse d'intégration
     que rien n'appuie. */
  titre: ["The agent rereads", "your customer base."],
  /* LA scène de la page, et la seule que la doctrine autorise. Deux des trois
     relances y passent, chacune en une phrase conjuguée : le compte qui
     s'éteint sans que personne le voie, et la pièce que personne ne vient
     chercher. La troisième, l'échéance qui redevient due, est portée par la
     section des fonctionnalités et par la carte du message. */
  chapo:
    "A customer who used to order twice a year no longer orders. You notice at year-end, when their line has vanished from revenue. Every morning, the agent tells you who to write to.",
  /* 15/09/2026 — LES DEUX BOUTONS DU HÉROS MENAIENT AU MÊME ENDROIT.
     Ils portaient tous les deux « /contact » : le principal et le
     secondaire d'un héros de page produit ouvraient le même formulaire,
     et aucune des deux portes n'était celle du parcours (Teo, 14/09 sur
     /modeles : « c'est censé renvoyer vers la prise d'audit »). CASHD,
     FRONTD et FILED disent tous « Réserver un audit » en principal ;
     RELOAD était la seule des quatre à ne jamais le proposer avant sa
     clôture, tout en bas. Le libellé change avec la destination : un
     bouton qui promet « vos premières relances » et ouvre un agenda
     serait faux (règle 6 du rapatriement). */
  secondaire: { texte: "Ask a question", lien: "/en/contact" },
  principal: { texte: "Book an audit", lien: "/en/reserver-un-audit" },
};

/* Bandeau d'outils : les outils du CLIENT, jamais notre pile. */
export const OUTILS = {
  /* La première phrase part de ce que le lecteur possède déjà, la seconde dit
     ce que RELOAD en fait. La réponse à « encore un logiciel à déployer » est
     zéro logiciel, et c'est elle qu'on écrit ici.
     ATTENTION AU GABARIT : ce texte tient dans une colonne de 20 rem à partir
     de lg. Au-delà de ~150 signes il passe à cinq lignes et fait grandir le
     bandeau. */
  phrase:
    "Your sales history is in a CRM, an ERP or a spreadsheet. Your customers write to your mailbox. The agent reads both. Nothing to deploy.",
  /* Un seul mot par case : les cases font 5 à 7 rem, « Google Sheets » y
     passe à la ligne et chevauche ses voisines. */
  noms: ["Gmail", "Outlook", "Sheets", "Excel", "CSV"],
};

/* Grand bloc citation, révélé mot à mot au défilement. La référence y met un
   faux client ; on y met le problème que le système règle. */
export const MANIFESTE = {
  /* Le mot à mot défile sur 200 vh : à partir d'une trentaine de mots, la
     révélation devient trop lente à lire. Celle-ci en fait 25. La cause est
     écrite (« parce que »), et la phrase ne contient aucune antithèse — le
     quota de figures de la page est dépensé sous la FAQ. */
  phrase:
    "A customer who no longer orders hasn't always found something better elsewhere. Often, nobody has written to them since their last order.",
  signature: "The problem the agent solves",
  /* La règle interdit d'inventer une preuve, pas de se taire sur ce qu'on n'a
     pas. La phrase dit qui parle, et rien de plus. */
  precision: "Here we speak in our own name",
};

export const FONCTIONNALITES = {
  /* Le titre et sa suite sont rendus dans le MÊME h2 (TitreSection) : leur
     SOMME doit tenir sous ~150 signes, budget mesuré sur la référence. Ici
     40 + 100 = 140. C'est la suite qui nomme les trois relances, une fois
     pour toutes ; le reste de la page s'y adosse sans les redire en bloc. */
  titre: "A follow-up can be read in your history.",
  suite:
    "The agent finds the accounts that no longer order, the services due again and the deals left hanging.",

  /* ── Carte 1 · la lecture du fichier ────────────────────────────────── */
  carteCarte: {
    /* 7 h 30 est l'heure réelle de la lecture, pas une scène mise en décor :
       c'est pour cela qu'elle survit à la règle « une scène par page ». Les
       trois épingles portent les trois relances, dans l'ordre de la suite. */
    titre: "At 7:30 am, your follow-up list is ready.",
    suite:
      "The agent reads your CRM and your invoicing overnight. It only keeps the accounts that have been silent longer than your threshold.",
    epingles: [
      /* Le champ `drapeau` portait un numéro de département ; il porte
         maintenant la durée du silence, rendue à gauche de l'étiquette.
         Garder ces valeurs COURTES : l'étiquette est en `whitespace-nowrap`
         et celle posée à 68 % sort du cadre au-delà de ~30 signes au total. */
      { gauche: "18%", haut: "38%", delai: 0, drapeau: "18 months", texte: "Servicing skipped twice" },
      { gauche: "44%", haut: "24%", delai: 200, drapeau: "6 sem.", texte: "Part arrived, never fitted" },
      { gauche: "68%", haut: "46%", delai: 400, drapeau: "3 years", texte: "€4,200 then nothing" },
    ],
  },
  cartePalette: {
    titre: "You decide who gets a follow-up.",
    /* Les huit lignes ci-dessous sont des réglages d'interface, pas de la
       prose : elles restent nominales, la doctrine l'autorise. La suite, elle,
       porte trois verbes conjugués. */
    suite:
      "You set the period of silence and the amount that's worth a message. The rest is set aside before it reaches you.",
    intitule: "Your follow-up rules",
    espaceReserve: "Filter the customer base…",
    /* `code` est rendu dans une pastille de 5 × 5 en 8 px : au-delà de trois
       ou quatre signes il déborde. */
    lignes: [
      { code: "12m", texte: "No order for twelve months" },
      { code: "€€", texte: "At least €300 in total purchases" },
      { code: "RDV", texte: "Annual servicing due again" },
      { code: "PCE", texte: "Part arrived, never collected" },
      { code: "1/T", texte: "One message per quarter at most" },
      { code: "@", texte: "By email, from your address" },
      { code: "×", texte: "Never an account in dispute" },
      { code: "1×", texte: "A single message per account per wave" },
    ],
  },

  /* Ce bloc porte la règle du parc, et il la porte à l'endroit exact où
     l'objection naît : juste avant les deux cartes qui montrent le système en
     train d'écrire. Ne pas durcir en « rien ne part jamais sans vous » : ce
     serait faux au bout de trois semaines. C'est le seul texte que le
     recentrage du 15/09 laisse intact, parce qu'il ne parlait déjà que de
     relances. */
  citation: {
    texte:
      "“Your rules on tone, your no-go topics and your phrasing are written before the first wave. The agent doesn't step outside them, and it stops at the first doubt.”",
    signataire: "The rule that isn't negotiable",
    role: "On this agent as on every other Omega.AI agent",
  },

  /* ── Carte 3 · la consigne en français ──────────────────────────────── */
  carteLangue: {
    titre: "You set the rules in plain language.",
    suite:
      "You write a sentence, and the agent applies it to every follow-up.",
    /* `role: "moteur"` est une clé technique de composant, pas un mot rendu :
       elle ne se renomme pas (doctrine partie III, §18). */
    echanges: [
      { role: "vous" as const, texte: "Never follow up an account in dispute." },
      { role: "moteur" as const, texte: "Understood — those records are set aside." },
      { role: "vous" as const, texte: "Don't offer any discount to former customers." },
      { role: "moteur" as const, texte: "No discount in follow-ups." },
    ],
  },
  /* Le message montré ici est un exemple de rédaction, pas un client. Il
     s'ancre sur une ligne du fichier (date, référence, montant) ET sur un
     motif daté — l'entretien qui redevient dû, §27 motif 6. Une relance sans
     motif, c'est « cela fait un moment que nous ne vous avons pas vu » :
     personne n'y répond. Les dix-huit mois sont cohérents avec la date du
     15/09/2026 ; si cette date change, refaire le compte. Aucune marque de
     véhicule n'est citée, ici ni ailleurs. */
  carteTrace: {
    titre: "Each customer receives their own message.",
    suite:
      "The agent includes the date, reference and amount of their last purchase. No mass mailing to the whole base.",
    phrase: "Hello Martin, I see your",
    phraseCitee: "visit on March 14, 2025, ref. 4821, €615",
    nbSources: 3,
    fin: " : the annual servicing that goes with it is due again. Shall I hold a slot for you?",
  },
};

export const CHIFFRES = {
  titre: "A customer base that's never followed up fades away in stages.",
  suite: "Here's what that loss looks like on a typical sales history.",
  /* `cellules` N'EST PLUS RENDU sur cette page depuis le 14/09 : les quatre
     tuiles ont été remplacées par le bloc `#perimetre`
     (components/produits/reprise/Perimetre.tsx). La clé est conservée pour
     que le composant `Chiffres` reste interchangeable avec celui du site
     source, et ses quatre valeurs ont été recentrées avec le reste : plus de
     note sur 100, et les deux cadences réelles à la place. */
  cellules: [
    { valeur: "7 h 30", libelle: "The customer base is reread every morning" },
    { valeur: "Tuesday 9 am", libelle: "The week's wave goes out" },
    { valeur: "Only 1", libelle: "One message per account at a time" },
    { valeur: "Stop", libelle: "A reply stops the sequence" },
  ],
  graphique: {
    intitule: "What becomes of a customer base nobody follows up",
    mention: "Sample reading, not a customer's data",
    series: [
      { tranche: "0–30 d", actifs: 186, dormants: 0 },
      { tranche: "1–3 months", actifs: 142, dormants: 24 },
      { tranche: "3–6 months", actifs: 71, dormants: 96 },
      { tranche: "6–12 months", actifs: 28, dormants: 174 },
      { tranche: "1–2 years", actifs: 9, dormants: 221 },
      { tranche: "2+ years", actifs: 3, dormants: 268 },
    ],
  },
};

/* La référence met quatre faux témoignages. On met des secteurs à la place,
   sans personne inventée. Les cinq perdent le même chiffre pour cinq raisons
   différentes, et les trois relances se répartissent entre eux : l'après-vente
   porte l'échéance, le négoce et le bâtiment le compte qui s'éteint, la
   climatisation le contrat qui meurt, le conseil la mission close.
   Les clés `cle` sont des identifiants d'onglet internes, pas des slugs de
   route : `tp` (travaux publics) est devenu `negoce` avec le recentrage. */
export const METIERS = {
  /* Le titre défend le lecteur avant de lui montrer ce qu'il rate : c'est la
     seule façon de faire lire cinq onglets à quelqu'un qui va s'y
     reconnaître. Et l'impératif de la suite sert la mécanique de la section :
     on choisit son cas, on ne le regarde pas défiler. */
  titre: "You don't lose customers through negligence.",
  suite:
    "Here are five ways to lose a customer without noticing. Open the one that looks like your business.",
  /* Chaque secteur porte trois blocs, et le troisième — « ce qui reste chez
     vous » — n'est pas une précaution juridique : c'est ce qui rend les deux
     autres crédibles. Une grille toute verte ne se croit pas. Il dit aussi la
     frontière posée dans `galeres-metier-par-secteur.md` §0 : l'état des
     choses (planning, stock, atelier, caisse) reste au logiciel métier. */
  blocs: {
    echappe: "What slips past you",
    cherche: "What the agent goes after",
    reste: "What stays with you",
  },
  secteurs: [
    {
      cle: "devis",
      nom: "Quotes",
      secteur: "A quote that went nowhere",
      icone: "devis" as const,
      echappe:
        "A customer asked for a quote last year, then their project was postponed. Nobody gets back in touch. When the project comes back, they go to a competitor.",
      cherche:
        "The agent picks up quotes that went nowhere beyond your threshold and asks the customer where their project stands.",
      reste: "You keep the quote, its terms and the decision to update it.",
    },
    {
      cle: "commandes",
      nom: "Orders",
      secteur: "An account dropping off",
      icone: "negoce" as const,
      echappe:
        "A customer who ordered every month spaces out their orders, then stops. Nobody calls: nothing was claimed, and overall revenue still holds.",
      cherche:
        "The agent measures each account's usual ordering rhythm in your ERP. It flags those dropping off before the quarter shows it.",
      reste:
        "Your pricing terms, your receivables and your account assignments stay in the Omega ERX or in your current ERP. The agent reads there without ever writing.",
    },
    {
      cle: "contrats",
      nom: "Contracts",
      secteur: "A contract that lapses",
      icone: "contrat" as const,
      echappe:
        "An annual contract isn't renewed, one year and then the next. It lapses without anyone having canceled it.",
      cherche:
        "The agent keeps the list of your contracts and their due dates, and writes to the customer a month before.",
      reste: "You keep the contract terms and the price you charge.",
    },
    {
      cle: "projets",
      nom: "Projects",
      secteur: "A project delivered long ago",
      icone: "projet" as const,
      echappe:
        "You delivered a project three years ago. The customer starts a new one and goes to someone else: they haven't seen you since.",
      cherche:
        "The agent picks up your delivered projects and suggests a message to customers with no contact for longer than your threshold.",
      reste:
        "Prices, teams and next steps remain your decision.",
    },
    {
      cle: "missions",
      nom: "Assignments",
      secteur: "A closed assignment",
      icone: "bureau" as const,
      echappe:
        "The invoice is paid, the file is closed. Six months later, the customer calls a competitor, who had written to them.",
      cherche:
        "The agent spots assignments closed long enough ago for getting back in touch to make sense, without insisting.",
      reste: "You choose what you'd like to offer them, and at what price.",
    },
  ],
};

/* Ce ne sont pas des questions inventées pour remplir un accordéon : ce sont
   celles du pitch d'audit et de la fiche produit. Les quatre questions sur
   les marchés publics ont été retirées le 15/09 et remplacées par quatre
   questions de relance. */
export const QUESTIONS = {
  titre: "Frequently asked questions",
  /* « Il en manque une ? » est la SEULE figure courte qui reste sur la page,
     et c'est aussi l'unique question rhétorique que la doctrine autorise :
     elle amorce le lien « Écrivez-nous », elle ne cherche pas un effet. Ne
     rien ajouter du même ordre ailleurs sans retirer celle-ci. */
  suite: "Is one missing?",
  lienTexte: "Write to us",
  lien: "/en/contact",
  items: [
    {
      q: "What does this agent actually do?",
      r: "Every morning, the agent reads your customer base and pulls out three lists: accounts that haven't ordered within your threshold, services due again, and deals left hanging. For each one, it writes a message based on the last purchase, which goes out from your address once approved. The agent works with your current tools, or in the Omega ERX if you choose it.",
    },
    {
      q: "Will our customers feel pestered?",
      r: "No. One message per account per quarter, on a single channel. As soon as a reply comes in, even a negative one, the sequence stops and the conversation goes back to your sales rep. An account that doesn't reply leaves the cycle.",
    },
    {
      q: "How many accounts does the base need for this to be worth it?",
      r: "It all depends on what a reactivated account is worth: two hundred large customers don't weigh the same as two thousand small ones. We do the calculation with your numbers during the audit. If following up by hand remains simpler for you, we tell you.",
    },
    {
      q: "Our data is spread between a CRM, an ERP and paper files. Is it usable?",
      r: "Yes. A CSV export from your CRM or ERP is enough, and so is a spreadsheet. Each line needs an account identifier, a date and an amount. Paper doesn't go in on its own: we decide together what's worth entering.",
    },
    {
      q: "Can the agent write anything it likes to our customers?",
      r: "No. You write the rules in plain language: tone, no-go topics, discounts, length. They apply to every message. Never an invented price or lead time. Your teams review the first wave name by name. After that, a message only goes out without review if you've allowed it.",
    },
    {
      q: "What happens if something goes wrong?",
      r: "The agent stops at the first doubt. An account receives a single message per wave, and a name that's been removed doesn't come back. Every message is time-stamped in a log.",
    },
  ],
};

/* Section imposée par Teo : la page doit dire que le produit est français.
   Trois affirmations, toutes vérifiables — et rien de plus. Deux mentions
   sont interdites ici, et pour la même raison : une phrase fausse sur cette
   section-là se retourne contre nous plus vite que partout ailleurs.
   — « hébergé en France » : les fonctions tournent dans l'Union européenne,
     pas sur le territoire ;
   — « vos données ne quittent jamais l'Europe », sous quelque formulation
     que ce soit : la rédaction des messages passe par un prestataire.
   La cellule du milieu disait « source officielle française » et citait le
   bulletin des marchés publics : elle est tombée avec la moitié PUBLIQ, le
   15/09. Ce qui la remplace est vrai sans elle — la langue des relances.
   ⚠ La clé d'icône `source` devient `langue` : voir le tableau ICONES de
   components/produits/reprise/Francais.tsx. */
export const FRANCAIS = {
  titre: "This product is written in France.",
  suite:
    "Omega.AI publishes and maintains it. The contract says where your data goes and what we do with it.",
  cellules: [
    {
      icone: "editeur" as const,
      titre: "Made in France",
      texte:
        "Designed and maintained in France. When you write, someone on the team answers you.",
    },
    {
      icone: "langue" as const,
      titre: "Written in your words",
      texte:
        "Messages use your company's vocabulary, its phrasing and its no-go topics.",
    },
    {
      /* Ancien intitulé : « Vos données restent en Europe ». Il disait la
         deuxième mention interdite sans l'écrire — rien ne garantit qu'une
         donnée ne sorte jamais de l'UE, la rédaction des messages passe par
         un prestataire. Ce qu'on peut tenir : le lieu d'hébergement, la
         non-revente, la liste des prestataires au contrat, et la sortie. */
      icone: "donnees" as const,
      titre: "Your customers stay yours",
      texte:
        "Their data is stored in Paris, France, and never resold. The list of providers is annexed to the contract. If you stop, everything is returned to you, then deleted.",
    },
  ],
};

/* En bas de page, répéter l'ouverture ne referme rien : ce titre dit le coût
   de ne rien faire, qui est le seul argument qui reste à cet endroit. */
export const APPEL = {
  titre: "Getting back in touch with your former customers",
  texte:
    "Every morning, the agent spots silent customers and writes each one a message based on their last purchase, sent from your address.",
  /* Réaiguillé sur le parcours du site : le site source envoyait sur son
     propre /contact, qui n'existe pas ici sous cette forme. */
  bouton: { texte: "Get started", lien: "/en/reserver-un-audit" },
};
