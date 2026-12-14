/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/relances.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/**
 * CASHD — tous les textes de la page produit, au même endroit.
 *
 * RAPATRIÉ le 11/09/2026 de `OMEGA/cashd-site/lib/contenu.ts`, au mot près.
 * La matière d'origine vient de `OMEGA/textes-pages-paquets-REECRIT.md`
 * (fiche CASHD) : rien n'est inventé ici, et rien n'a été réécrit
 * en arrivant.
 *
 * Les seules coupes sont celles qu'impose la règle 6 de RAPATRIEMENT.md —
 * l'entête, le pied et les comptes du site source disparaissent :
 *   · `NAVIGATION` : la barre de navigation du site SaaS. Le site en a une.
 *   · `MARQUE.espace` / `.connexion` / `.inscription` : /espace n'existe pas
 *     ici, et la création de compte devient la réservation d'audit.
 *   · `PIED` : la carte de pied de page (colonnes, mentions, marque) faisait
 *     doublon avec le pied du site. Seul son BLOC D'APPEL survit, sous le nom
 *     `CLOTURE` — c'est du contenu, pas du châssis : il porte la dernière
 *     phrase de la page et son appel à l'action.
 *
 * ── PASSE FINALE DE RESYNCHRONISATION, 11/09/2026 ───────────────────────
 * La source a été RÉÉCRITE EN PROFONDEUR après le rapatriement, et une
 * deuxième fois après la première resynchronisation. Ce fichier est
 * maintenant REFABRIQUÉ À PARTIR DE LA SOURCE : le corps (de `HEROS` à
 * `QUESTIONS`) est un décalque octet pour octet de
 * `cashd-site/lib/contenu.ts` daté du 11/09 08:55 — valeurs ET commentaires.
 * Seules quatre choses en dévient, toutes au titre de la règle 6, et toutes
 * signalées sur place : l'entête ci-dessus, le bloc `MARQUE`, le
 * `boutonPrincipal` du héros, et `CLOTURE` en bas de fichier.
 *
 * Les espaces insécables de la source sont conservées telles quelles :
 * 9 FINES insécables (U+202F, devant les « ? ») et 5 insécables ordinaires
 * (U+00A0, devant les « : »). Elles se recopient, elles ne se retapent pas.
 *
 * Ce que la réécriture change, en substance : le sujet des phrases passe du
 * produit au patron, chaque puce et chaque légende porte désormais un verbe
 * conjugué là où elle était un groupe nominal, et les deux figures de style
 * de la page (l'antithèse du Bento, la formule des Chiffres) tombent au
 * profit d'énoncés qu'on peut contredire.
 *
 * Restent coupées, et c'est voulu : `NAVIGATION`, `PIED.presentation`,
 * `PIED.colonnes`, `PIED.legal` et `PIED.liensLegaux` (châssis du site
 * source), et `bonjour@omegaai.fr` (réaiguillé sur `contact@`).
 */

export const MARQUE = {
  nom: "Follow-ups",
  role: "quote & invoice follow-ups",
  signature: "an Omega.AI agent",
  /* 11/09 — l'adresse passe de `bonjour@` à `contact@` : c'est la seule
     adresse de ce site (dix occurrences), et deux adresses de contact sur
     un même site est un défaut, pas une nuance. Reroutage au sens de la
     règle 6 — un mailto est un appel à l'action. */
  courriel: "contact@omegaai.fr",
  /* Était `https://omegaai.fr` : on est DESSUS, donc le chemin relatif. */
  site: "/",
  /* Où va « Créer mon compte » désormais : le site SaaS n'a plus de porte
     à lui, le parcours d'Omega commence par l'audit gratuit. */
  audit: "/en/reserver-un-audit",
} as const;

/* Le héros porte l'accroche du pitch d'audit BTP au mot près
   (`commercial/02-pitch-audit.md`, §1) : « vous avez combien dehors — en
   devis restés sans réponse et en factures pas encore payées ? ». C'est
   l'unique question rhétorique de la page ; le reste est affirmatif.

   Le tableur a quitté le chapô. C'est un soulagement, pas une promesse,
   et il est déjà dit trois fois plus bas (le ruban, la bande de chiffres,
   la FAQ). Ce qui reste : ce que « dehors » contient, ce que change la
   matinée, et la limite — dès la quatrième ligne de la page.

   L'ancienne pastille, « Le facturier qui se défend tout seul », amorçait
   l'objection que la page passe ensuite à désamorcer : « tout seul » et
   « rien ne part sans vous » se contredisent à quatre lignes d'écart. */
export const HEROS = {
  /* PASSE CORRECTRICE — « Livré, facturé, toujours pas payé » était un
     ternaire nominal, sans un verbe : exactement le tic 4 de la doctrine
     §10. La pastille dit maintenant la même situation avec un sujet et un
     verbe, pour deux signes de plus. */
  pastille: "Follow-up agent",
  titre: "Every overdue invoice has its follow-up ready.",
  /* L'espace avant le « ? » est une FINE insécable (U+202F), la même que
     celle des questions de la FAQ : sur un titre de 26 signes en
     `text-balance`, une espace ordinaire laissait le point
     d'interrogation partir seul à la ligne, et une insécable large
     (U+00A0) l'éloignait visiblement plus que partout ailleurs. */
  chapo:
    "Unanswered quotes, overdue invoices: every morning, the agent writes each customer's follow-up based on how late they are and their payment history.",
  /* Libellé changé, et c'est la règle 6 qui l'impose : il disait « Créer mon
     compte » et menait à /creer-un-compte, qui n'existe plus. Un bouton qui
     promet un compte et ouvre une prise de rendez-vous serait faux. */
  boutonPrincipal: { texte: "Book an audit", href: MARQUE.audit },
  /* 15/09/2026 — le second bouton ouvrait un CLIENT MAIL (mailto:). C'est
     la même sortie de route que WhatsApp avant le 14/09 : on quitte le
     site, on ne sait pas si le message part, et rien n'arrive dans le
     service client. Les trois autres pages produit envoient « Nous
     écrire » sur /contact ; celle-ci était la dernière à ne pas le
     faire. L'adresse reste affichée en clair dans la FAQ, pour qui
     préfère écrire depuis sa propre boîte. */
  boutonSecondaire: { texte: "Write to us", href: "/en/contact" },
  mention: "One agent",
} as const;

/* Ruban défilant, sur grand écran seulement.

   La référence y fait défiler des logos de clients ; nous n'en avons pas,
   et « aucune preuve sociale inventée » prime. Le ruban nomme donc les
   outils DU CLIENT sur lesquels le moteur se branche — et seulement ceux
   que la fiche maison nomme. J'y avais ajouté Pennylane, Sage, EBP, Qonto
   et Stripe : c'était une promesse d'intégration que rien n'appuie. */
export const OUTILS = {
  titre: "Works with your current tools",
  liste: ["Google Sheets", "Excel", "Gmail", "Outlook", "WhatsApp"],
} as const;

/* Les trois cartes ouvraient toutes sur « Il » — « Il relit », « Il
   écrit », « Il s'arrête » — et le patron n'apparaissait nulle part. Les
   titres disent maintenant ce que LUI gagne, et les textes nomment le
   produit ou le mécanisme plutôt qu'un pronom (doctrine §11.A : le
   défaut n'était pas que le produit soit sujet, c'était le « Il » nu
   répété en tête de dix paragraphes).

   Les puces PORTENT LA PREUVE, et c'est à ce titre qu'elles ont été
   reprises à la passe correctrice : elles énonçaient les faits en
   groupes nominaux, donc sans jamais dire ce que la machine fait de ces
   faits. Les faits n'ont pas changé, leur syntaxe si — chaque puce est
   désormais une proposition avec son verbe, et les trois d'une même
   carte sont parallèles entre elles.

   Le sourcil porte le visage du lecteur (fiche produit, « Pensé pour » :
   les activités qui livrent d'abord et facturent ensuite), et le chapô
   porte le coût de l'inaction, qui n'était nommé nulle part sur la page.

   La carte 2 nomme la vraie raison pour laquelle une TPE ne relance pas :
   réclamer de l'argent à un client avec qui on travaille encore coûte
   cher socialement, surtout sur un petit territoire. */
export const PRINCIPE = {
  sourcil: "You deliver first and invoice afterwards",
  titre: "At 7 am, your follow-ups are already written.",
  chapo:
    "An overdue invoice waits for someone to find the time to follow up, and that time is often missing. After six months, the follow-up turns into a dispute.",
  cartes: [
    {
      cle: "relit",
      titre: "You know who owes what",
      texte: "The agent rereads your invoice book every morning, before writing anything.",
      /* PASSE CORRECTRICE — les deux premières puces étaient des groupes
         nominaux, la troisième une phrase : une liste qui change de nature
         en cours de route. Les trois portent maintenant un verbe conjugué,
         et les deux premières disent ce que la relecture RELÈVE plutôt que
         ce qu'elle regarde (fiche produit : « pour chaque devis, le nombre
         de jours écoulés sans réponse ; pour chaque facture, le retard, le
         montant, le client »). */
      points: [
        "Each quote shows its days without a reply",
        "Each invoice shows how late it is and its amount",
        "A payment received the day before leaves the list",
      ],
    },
    {
      cle: "ecrit",
      titre: "Every follow-up is ready before you arrive",
      texte: "The message is written before you open your workspace. All that's left is to read it.",
      /* PASSE CORRECTRICE — « Le ton suit le montant en jeu » / « Et
         l'ancienneté du retard » était UNE phrase coupée en deux chaînes,
         la seconde ouvrant sur « Et » : la scansion pure que la doctrine
         §10 décrit. Les trois variables de la fiche produit (montant,
         ancienneté, historique de paiement) tiennent maintenant en deux
         puces qui se lisent chacune seule. */
      points: [
        "The tone follows the amount and how late it is",
        "The customer's payment history counts too",
        "Each customer receives a text written for them",
      ],
    },
    {
      cle: "arrete",
      titre: "You stay in control",
      texte:
        "A follow-up only goes out after you've read it.",
      /* PASSE CORRECTRICE — « Approuver, corriger ou suspendre » était un
         ternaire d'infinitifs ; la bande de chiffres porte déjà ces trois
         gestes en phrase, donc la puce dit ici la règle et non la liste.
         « Une suspension coupe tout, immédiatement » traînait un adverbe
         posé pour le rythme : il est remplacé par ce que la suspension
         atteint vraiment, y compris les messages déjà préparés. */
      points: [
        "You correct the text before sending if needed",
        "Formal notice requires explicit approval",
        "A suspension cuts off even what's already prepared",
      ],
    },
  ],
} as const;

/* Les quatre jalons et la note sur les devis portent la preuve de la page.
   `titre` n'est affiché nulle part (components/produits/relances/Bento.tsx
   rend la frise sans en-tête) ; il est tenu à jour pour le jour où on le
   rebranchera.

   PASSE CORRECTRICE — les quatre `precision` venaient de la colonne d'un
   tableau de la fiche produit, et elles en avaient gardé la syntaxe : des
   groupes nominaux sans verbe. La doctrine §12 tolère les libellés d'un
   tableau, mais la frise n'en est plus un — chaque précision se lit sous
   son étape comme une légende de prose, et c'est le mécanisme central du
   produit qu'elle décrit. Les quatre portent donc un verbe conjugué, au
   prix de 3 à 6 signes chacune. `etape` reste un libellé, sans verbe :
   c'est le nom du jalon, pas une phrase. */
export const PROTOCOLE = {
  titre: "An unpaid invoice, day by day.",
  jalons: [
    { jalon: "D 0", etape: "Invoice issued", precision: "tracking opens automatically" },
    { jalon: "D+7", etape: "Polite reminder", precision: "the tone adjusts to the payment history" },
    {
      jalon: "D+21",
      etape: "Firm reminder",
      precision: "it summarizes the amounts due and sets a deadline",
    },
    {
      jalon: "D+30",
      etape: "Formal notice prepared",
      precision: "it waits for your signature and never goes out on its own",
    },
  ],
  note: "Quotes move faster: D+3, then D+7. A quote that cools off is lost faster than an invoice.",
} as const;

/* « Comment il travaille, précisément » était un intertitre de notice. Le
   titre affirme désormais ce que la frise démontre juste en dessous : la
   gradation n'est pas une commodité technique, c'est ce qui préserve la
   relation avec un client qu'on reverra.

   La carte « escalade » redisait mot pour mot la frise placée au-dessus
   d'elle — le LISEZ-MOI du site source note que couper la phrase que
   l'illustration dit déjà a été le troisième levier le plus efficace du
   régime mobile. Elle
   porte maintenant l'arrêt sur paiement, que rien d'autre ne disait. */
export const BENTO = {
  /* PASSE CORRECTRICE — la doctrine §10 cite nommément l'ancien titre,
     « Relancer tôt, c'est ne pas avoir à relancer fort », comme exemple
     du tic 3 (l'antithèse « ce n'est pas X, c'est Y »).

     Deuxième passe sur ce titre : « Un rappel à sept jours évite la mise
     en demeure » corrigeait bien la syntaxe, mais il promettait un
     RÉSULTAT — ce que §6 interdit — et il démentait la frise placée juste
     dessous, où la mise en demeure arrive quand même à J+30 si le silence
     continue. Le titre décrit maintenant la règle de gradation elle-même,
     que la frise démontre ligne à ligne, sans rien promettre. */
  titre: "Firmness steps up a notch when the silence lasts.",
  chapo:
    "First reminder at seven days, while the delay still costs nothing. Formal notice on day thirty, only if the silence continues.",
  cartes: [
    {
      id: "echeancier",
      /* Le titre était un fragment nominal (tic 1), et le texte le tic 4
         de la doctrine §10, cité nommément : « Jours de retard, montant,
         client. » — trois noms, pas un verbe. Le texte dit maintenant
         d'abord ce que porte une ligne, puis POURQUOI elle est juste
         quand vous l'ouvrez : c'est le lien logique (« comme ») qui
         manquait, pas le vocabulaire. */
      titre: "Your receivables stay up to date",
      texte:
        "Each line shows the customer, the amount due and the days overdue, updated at every reread. You read your real receivables without having to keep track of them.",
    },
    {
      id: "escalade",
      titre: "A payment stops the sequence",
      texte:
        "The invoice book is reread before every message. A payment received the day before stops the sequence before the next message.",
    },
    {
      id: "ton",
      titre: "The tone adapts to each customer",
      texte:
        "Each message takes into account the amount, the delay and the step reached. A first reminder doesn't read like a formal notice.",
    },
    {
      id: "journal",
      titre: "Every message leaves a trace",
      texte: "Every message is dated and archived. The day a customer claims they received nothing, the proof is there.",
    },
  ],
} as const;

/* PASSE CORRECTRICE — « Ce que vous regardez, le matin » était une tête
   nominale sans verbe principal, et la page disait déjà « matin » deux
   fois au-dessus (le titre de PRINCIPE, le chapô du héros). L'affirmation
   qui servait d'ouverture au chapô est remontée en titre, où elle porte
   enfin quelque chose qu'on pourrait contredire ; le chapô dit à la place
   ce qu'on lit sur ces écrans.

   Les quatre `sous` étaient des enfilades d'interrogatives indirectes
   sans verbe principal. Chacune commence maintenant par le geste du
   lecteur ou par l'état de la donnée. Les `alt`, eux, ne bougent pas :
   ils sont déjà au bon registre et servent de modèle interne. */
export const ECRANS = {
  titre: "Four screens show all your receivables.",
  chapo:
    "Who owes you money, where each follow-up stands, what went out yesterday, what should come in.",
  onglets: [
    {
      cle: "encours",
      titre: "Debtors",
      sous: "You see who owes you money, since when, and where the follow-up stands.",
      apercu: "encours",
      alt: "The Debtors screen: one line per customer, with their status — overdue, paused, do not contact —, where the follow-up stands and the amount due.",
    },
    {
      cle: "brouillon",
      titre: "Follow-ups",
      sous: "You track what has just fallen due, what has gone out and what is waiting for your decision.",
      apercu: "brouillon",
      alt: "The Follow-ups screen: receivables arranged in columns by follow-up status, from the invoice that has just fallen due to the formal notice file.",
    },
    {
      cle: "journal",
      titre: "Sent",
      sous: "You find every follow-up sent, its channel and its subject.",
      apercu: "journal",
      alt: "The Sent screen: the log of follow-ups sent, with the recipient, time, subject, channel and status.",
    },
    {
      cle: "suivi",
      titre: "Cash flow",
      sous: "Your receivables are sorted by age, with the average payment time.",
      apercu: "suivi",
      alt: "The Cash flow screen: the aged balance of receivables, by age bracket, with the average payment time.",
    },
  ],
  preuves: ["No tool to replace", "You decide what goes out on its own", "Data hosted in Paris"],
} as const;

/* Bande d'indicateurs. Quatre chiffres qui sont des FAITS DE CONCEPTION,
   pas des performances : rien ici ne prétend mesurer un résultat client.
   La règle « aucun chiffre inventé » interdit le reste, et aucun chiffre
   de marché n'est posé sur cette page — les seuls disponibles pour le BTP
   (8-12 h hebdomadaires hors chantier, 4,5 mois-homme par an) sont
   marqués 【V】 dans `galeres-metier-par-secteur.md`, donc non citables.

   Le libellé parlait d'installation là où il fallait l'engagement : les
   quatre chiffres ne disent pas ce qu'il faut fournir, ils disent ce à
   quoi on se tient. Et « 4 paliers » désigne les quatre temps de la
   frise — l'ancien texte en citait cinq, ce qui démentait le chiffre
   juste au-dessus de lui.

   PASSE CORRECTRICE — « Le contrat tient en quatre chiffres » avait bien
   un verbe, mais c'était une formule : le quota d'une figure par page est
   déjà pris par la question du héros, « vous avez combien dehors ? ». Le
   sourcil redevient ce qu'il est, une étiquette de section, et il dit ce
   que la bande contient vraiment — pas un contrat, un engagement. */
export const CHIFFRES = {
  titre: "Our four commitments, in figures.",
  liste: [
    { valeur: "1", unite: "tableur", texte: "You keep yours, with its columns. No migration." },
    { valeur: "3", unite: "canaux", texte: "Email, WhatsApp or letter. You choose the channel, customer by customer." },
    { valeur: "4", unite: "paliers", texte: "D 0, D+7, D+21 and D+30 for an invoice. D+3 then D+7 for a quote." },
    { valeur: "0", unite: "messages sent without you", texte: "Each message is submitted to you: you approve it, correct it or block it." },
  ],
} as const;

/* Section « produit français ». Chaque ligne est vérifiable : la société
   est française, l'hébergement est européen, la
   facturation est en euros et l'assistance se fait en français. */
export const FRANCE = {
  /* PASSE CORRECTRICE — « D'ici, pas d'ailleurs » était l'antithèse du
     tic 3, en trois mots et sans verbe, juste au-dessus d'un titre qui
     dit déjà la même chose. Le sourcil redevient une étiquette de
     section : il annonce la question, le titre y répond. */
  sourcil: "Where this agent comes from",
  titre: "A French product",
  chapo:
    "The day something goes wrong, you want to know who answers you, in what language and under what law.",
  points: [
    {
      titre: "Designed and developed in France",
      texte:
        "The agent is developed in France, by our own team.",
    },
    {
      titre: "Your data is stored in Paris, France",
      texte:
        "An encrypted space, reserved for your company. The agent only takes what it needs, never your whole invoice book.",
    },
    {
      titre: "Support is provided in French",
      texte:
        "Your questions are handled by the team that installed the agent for you.",
    },
    {
      titre: "Billing in euros, French law",
      texte:
        "Billed in euros, French VAT, contract under French law.",
    },
  ],
} as const;

/* Deux objections du pitch d'audit manquaient, et ce sont les deux
   premières qui sortent en rendez-vous : « votre truc va écrire n'importe
   quoi à mes clients » (traitée ici sous l'angle de la relation, la
   validation étant déjà dans « Cadre ») et « j'ai déjà quelqu'un qui fait
   ça / c'est ma femme qui gère ». Elles ajoutent deux lignes repliées au
   mobile, pour les deux arguments les plus décisifs de la page. */
export const QUESTIONS = {
  titre: "Frequently asked questions",
  chapoAvant: "Your question isn't here? ",
  chapoLien: "Write to us",
  chapoApres: ".",
  categories: [
    {
      id: "fonctionnement",
      titre: "How it works",
      items: [
        {
          q: "What if a customer pays between two follow-ups?",
          r: "The agent rereads your invoice book before every action. A recorded payment stops the sequence: a customer who has paid isn't followed up.",
        },
        {
          q: "Who writes the messages?",
          r: "Message templates are written with you at installation, then adapted by the agent to each case. The tone stays yours.",
        },
        {
          q: "Could my customers take it badly?",
          r: "Rarely. A polite reminder at seven days goes down better than an irritated call after six months of silence. The message uses the tone chosen with you at installation.",
        },
      ],
    },
    {
      id: "reglages",
      titre: "Settings",
      items: [
        {
          q: "Can I exclude certain customers?",
          r: "Yes. Public bodies, key accounts, personal relationships: you set the exclusion list at installation and change it whenever you like. Only you can bring a contact back in.",
        },
        {
          q: "Do I need to change invoicing software?",
          r: "No. The agent reads the spreadsheet or software where your invoicing already lives, with your columns. It also works in the Omega ERX, if you choose it. Nothing to migrate.",
        },
        {
          q: "Someone on our team already handles this.",
          r: "They stay in control: the agent prepares the follow-ups, they read and send them. They no longer have to keep the list of who owes what by hand.",
        },
      ],
    },
    {
      id: "cadre",
      titre: "Framework",
      items: [
        {
          q: "Where does my data go?",
          r: "Into an encrypted space, reserved for your company and hosted in Paris, France. To write a message, the agent only sends the model what's strictly necessary: one customer, one invoice, one history.",
        },
        {
          q: "Can a message go out without me?",
          r: "Only if you decide so. At the start, you approve, correct or suspend each message. Then you set the threshold below which a follow-up goes out on its own. Formal notice always requires explicit approval.",
        },
        {
          q: "What does it cost?",
          r: "Setting up the Unpaid invoice follow-ups pack has a fixed price, depending on the number of automations chosen: 3, 6 or all 10. This price is set during the audit and written into your proposal. You pay a deposit on signing, then the balance on the day your teams start working in the ERX.",
        },
      ],
    },
  ],
} as const;

/* Le bloc d'appel qui ouvrait le pied du site source. Le reste du pied —
   marque, quatre colonnes de liens, mentions légales — est supprimé : le
   site a le sien (components/Footer.tsx, servi par PageShell).

   Le bloc referme sur l'enjeu du héros — « dehors » y répond à « vous avez
   combien dehors ? » — et non sur le mécanisme. L'ancien titre promettait
   en plus un encours qui « se relance tout seul », ce que la page passe
   dix sections à démentir. */
export const CLOTURE = {
  titre: "The money you're owed won't come in on its own.",
  chapo:
    "Start from the spreadsheet you already keep: the agent rereads it every morning and prepares the day's follow-ups.",
  /* Même reroutage que le bouton du héros. */
  bouton: "Book an audit",
} as const;
