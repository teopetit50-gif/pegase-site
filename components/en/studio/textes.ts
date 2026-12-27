/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/studio/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /studio — les textes (26/12/2026)

   L'idée est de Teo : la base de l'ERX, puis chaque client y ajoute ce qui
   lui manque en le disant avec ses mots, et Omega Studio le construit.
   Le nom est son choix du 26/12 au soir (avant : Kratos).

   Ce que la page dit, et qu'il a tranché le 26/12 :
     · la conversation finit sur l'écran du client, dessiné sous ses yeux ;
     · tout se paie, même le petit (« je veux que tout soit devis, même les
       petits trucs ») : Omega Studio affiche son prix, le client accepte d'un
       clic, Omega Studio construit, et c'est ajouté à la facture du mois ;
     · le moyen et le grand partent en devis, réponse sous une heure (les heures
       de réponse sont dans heures.ts, dites dans les questions) ;
     · rien n'est construit avant l'accord du client ;
     · aucun montant n'est écrit dans la page.

   Les exemples et leurs chiffres sont dans metiers.ts, tous inventés.
   ══════════════════════════════════════════════════════════════════════ */

export const CHEMIN = "/en/studio";
export const RESERVER = "/en/reserver-un-audit";
/* la même que COURRIEL de lib/reservation.ts, qui entraînerait avec elle la
   liste des modèles de site dans la page */
export const COURRIEL = "contact@omegaai.fr";

export const META = {
  titre: "Omega Studio, the AI that builds what your software is missing",
  description:
    "Say what you are missing in your own words. Omega Studio shows you the screen, then builds it into your management software as soon as you say yes.",
};

export const HEROS = {
  titre: "Say what you are missing.",
  suite: "Omega Studio builds it.",
  chapo:
    "Omega Studio is the AI that sets up your ERX, then adds what you need, the day you think of it. Pick an industry and watch.",
  bouton: "Book a call",
};

export const PARCOURS = {
  pastille: "From A to Z",
  titre: "At first, we build for you.",
  suite: "Then you build with Omega Studio.",
  chapo: "The best ideas come while you work, once the ERX is in place.",
  cartes: [
    {
      quand: "Before go-live",
      titre: "It prepares your ERX",
      texte: "It brings over your customers, items and invoices, and flags what does not add up.",
    },
    {
      quand: "Go-live day",
      titre: "Everyone finds their work ready",
      texte: "Your rules, your documents and your first agents are in place. Your team works in it.",
    },
    {
      quand: "Three days later",
      titre: "An idea nobody saw coming",
      texte: "You tell Omega Studio, without waiting for a meeting. It shows you the screen right away.",
    },
    {
      quand: "Every month",
      titre: "It reports back to you",
      texte: "What it did, what you corrected, and an idea for what comes next.",
    },
  ],
  reprise: [
    ["Customers imported", 1240],
    ["Items imported", 3618],
    ["Invoices imported", 8902],
  ] as [string, number][],
  equipe: [
    ["NB", "Nadia, accounting", "12 invoices to approve"],
    ["KL", "Karim, workshop", "Schedule ready"],
    ["JM", "Julie, sales", "Quotes imported"],
    ["PR", "Paul, warehouse", "4 orders to prepare"],
  ],
  idees: [
    "invoice the job from a voice note?",
    "know which machine will fail before the customer does?",
    "redo the routes when a truck breaks down?",
    "see which dish no longer makes money?",
  ],
  mois: { legende: "Hours given back, week by week", barres: [28, 36, 41, 55, 60, 72, 84, 100], mot: "“You redo this list every Monday. Shall I take care of it?”" },
};

export const TEMPS = {
  pastille: "Your time",
  titre: "You know what you gain.",
  suite: "Before you say yes.",
  chapo: "Take the task that weighs on you most and drag the sliders.",
};

export const ESSAI = {
  pastille: "The trial",
  titre: "You see it work.",
  suite: "On your last three months.",
  chapo:
    "Once your request is built, Omega Studio replays it on what has already happened. It shows you the cases where it has doubts first.",
};

export const VERIFICATION = {
  pastille: "The check",
  titre: "Checked before it starts.",
  suite: "Then in your hands.",
  chapo: "Omega Studio builds, we check. You decide.",
  etapes: [
    ["Omega Studio reviews its own work", "It replays your request on your last three months, case by case."],
    ["A second agent looks for mistakes", "It built none of it. It hunts for the wrong recipient, the duplicate, the wrong amount."],
    ["Someone at Omega signs off", "They look at what is new. You are told as soon as it is ready."],
    ["You switch it on", "Omega Studio prepares, you approve. You switch it off whenever you like."],
  ],
};

export const TOUS = {
  pastille: "Every industry",
  titre: "Small request, one click.",
  suite: "Bigger one, a quote within one hour.",
  chapo: "Say it the way it comes. Omega Studio answers with your screen in front of you.",
};

export const QUESTIONS = {
  pastille: "Questions",
  titre: "Your questions about Omega Studio.",
  liste: [
    { q: "Do I need to know how to code?", r: "No. You describe what takes up your time, Omega Studio asks its questions and builds." },
    {
      q: "Is it a paid service?",
      r: "Your subscription covers Omega and its automations. What you add later is paid separately, and nothing is built before you agree to the price.",
    },
    {
      q: "How quickly do you reply to a quote request?",
      r: "Within one hour, Monday to Friday from 9 am to 5 pm, Guadeloupe time (UTC−4). In the evening and on weekends, you get our reply on the morning of the next business day.",
    },
    { q: "What if Omega Studio gets it wrong?", r: "You correct it in one sentence and it remembers. At first, nothing goes out without your approval." },
    { q: "What if my request is too big for it?", r: "It tells you right away and still shows you the screen. Our team takes over with a quote." },
    { q: "Can it touch my accounting?", r: "It prepares the entries. A person always approves them." },
    {
      q: "Who sees my data?",
      r: "Your team, and the person at Omega who checks. It is stored in Paris, France, and trains no model.",
    },
  ],
};

export const APPEL = {
  titre: "Tell us what takes up your time.",
  suite: "One hour, on us.",
  chapo: "We leave with the first thing Omega Studio will build for you.",
  bouton: "Book a call",
};

/** La provenance des images, en petit tout en bas de la page. Le plan est sous
    CC BY 4.0 : son archive, sa licence et la mention « adapté » sont obligatoires. */
export const SOURCES = {
  plan: "https://commons.wikimedia.org/wiki/File:Stuttgart_Hbf-_Empfangsgeb._%C3%9Cbernachtungs-Schrankr%C3%A4ume_Grundriss_ehem.Wohnung_Hertel_-_LABW_-_Staatsarchiv_Ludwigsburg_K_412_IV_DO_11255.jpeg",
  licence: "https://creativecommons.org/licenses/by/4.0/deed.fr",
  carte: "https://www.openstreetmap.org/copyright",
};
