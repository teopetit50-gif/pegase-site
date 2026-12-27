/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/reservation.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { MODELES } from "@/components/en/modeles/donnees";
import { FORMULES_SITE } from "@/lib/en/formules-site";
/* ══════════════════════════════════════════════════════════════════════
   Contenu de /reserver-un-audit — source unique (26/07/2026)

   La page reprend l'architecture de la page tarifs de référence : un
   sélecteur à deux profils, trois formules en cartes, un comparatif à
   quatre familles de lignes, un simulateur, une FAQ.
   Ce fichier porte tout le texte pour que la page reste lisible et que la
   révision éditoriale se fasse à un seul endroit.

   ⚠ À VALIDER PAR TEO avant mise en avant commerciale : les durées, le
   contenu exact de chaque formule sont une proposition construite à
   partir de l'existant (page /audit, section Chèque TIC, articles). Les formules d'audit restent sans prix — les
   deux payantes sont « sur devis », précisément pour ne rien figer ici.
   EXCEPTION depuis le 01/09/2026 : le site catalogue a un prix public
   (990 €, décision Teo — voir /tarifs/site ; trois formules depuis le
   27/09, lues dans lib/formules-site.ts), mentionné dans le livrable
   « Devis » de l'audit complet et la FAQ « Je veux surtout un site ».
   Aucun chiffre de preuve sociale, aucun avis client : la règle posée
   dans refs-qonto/NOTES-DESIGN.md tient toujours.
   ══════════════════════════════════════════════════════════════════════ */

/* 08/09/2026 — le courriel du SERVICE CLIENT : contact@omegaai.fr existe
   (depuis le 25/11/2026 la messagerie est chez Google : c'est là que
   l'adresse mène à la boîte de Teo, plus par une redirection OVH) et remplace le vieux
   contact@pegase.gp, repli sur un domaine jamais enregistré. Il est
   affiché sur /contact, dans les mentions légales et sous le bandeau de
   /tarifs ; WhatsApp reste la porte des boutons (lienContact) — jusqu'au 14/09,
   voir le bloc « WhatsApp n'est plus une porte ». */
export const COURRIEL = "contact@omegaai.fr";

/* Le lien « écrire un e-mail » du service client — mailto avec objet,
   encodé sans « + » (URLSearchParams en met à la place des espaces, et
   certains clients mail les affichent tels quels). */
export function lienCourriel(sujet: string) {
  return `mailto:${COURRIEL}?subject=${encodeURIComponent(sujet)}`;
}

/* ══════════════════════════════════════════════════════════════════════
   14/09/2026 — WHATSAPP N'EST PLUS UNE PORTE DU SITE.

   Du 30/07 au 14/09, tout bouton de contact libre ouvrait une conversation
   WhatsApp sur le numéro du desk (+33 7 68 16 34 43, fourni par Teo le
   30/07 : « un artisan sur téléphone passe de la page à une conversation
   en un geste »). Teo, 14/09 : « des trucs renvoient encore vers le
   message WhatsApp, il faut régler ça ». Le site a depuis ses propres
   portes : le formulaire du service client (/contact, 08/09) pour tout ce
   qui s'écrit, l'agenda (/reserver) pour tout ce qui se réserve.

   lienContact mène donc au formulaire, sujet pré-choisi dans la liste
   « Votre demande concerne » (FormulaireContact lit ?sujet= au montage).
   Le numéro n'est jamais un lien de conversation. 15/09 : les mentions
   légales, seul endroit où il restait affiché, ont été retirées du site —
   plus aucun téléphone n'apparaîssait nulle part. Décision de Teo : il
   revient sur /contact, en carte « Téléphone » à côté de l'e-mail, avec
   un lien d'appel (LIEN_TELEPHONE) et pas autre chose. Les anciennes
   constantes WHATSAPP, CANAL, CANAL_LABEL, CANAL_LABEL_PHRASE et
   CANAL_VALEUR n'existent plus : chaque appelant écrit son libellé.
   ══════════════════════════════════════════════════════════════════════ */
const TELEPHONE = "33768163443";

/* Les sujets du formulaire du service client — la valeur est celle du
   <select> de components/contact/FormulaireContact.tsx, qui type sa liste
   avec ce même type : impossible de pré-choisir un sujet qui n'existe pas.
   « avant » est l'entrée des prospects (« une question avant de
   commencer »), celle que /tarifs, /commencer et la réservation d'audit
   pré-choisissent. */
export type SujetContact =
  | "avant"
  | "installation"
  | "abonnement"
  | "poste"
  | "application"
  | "site"
  | "autre";

/* ══════════════════════════════════════════════════════════════════════
   28/08/2026 — LE JOUR PRÉVU PAR LE COMMENTAIRE D'EN-TÊTE EST ARRIVÉ :
   l'outil de prise de rendez-vous existe (/reserver, calendrier branché
   sur l'armoire OMEGA-Core). lienReservation n'ouvre plus WhatsApp : il
   mène au calendrier, avec le format pré-choisi. Le paramètre passe du
   LIBELLÉ (« Audit complet (90 min) ») à l'ID de formule (« complet ») —
   tous les appelants sont passés à l'ID le même jour.

   WhatsApp ne disparaît pas : lienContact (questions libres, pied de
   page, voie de secours si l'agenda ne répond pas) passe toujours par le
   desk. L'interrupteur de repli WHATSAPP → COURRIEL ne vaut plus que
   pour lui. — Dépassé le 14/09 : WhatsApp n'est plus une porte du tout,
   voir le bloc suivant. */

/* 15/09/2026 — LE MODÈLE DE SITE VOYAGE JUSQU'AU FORMULAIRE.
   « Choisir ce modèle », sur /modeles et /tarifs/site, menait à
   /reserver-un-audit?modele=<slug> depuis le 14/09 avec ce commentaire :
   « le modèle voyage en paramètre pour le jour où le formulaire le
   lira ». Ce jour-là, personne ne le lisait : les 21 boutons valaient
   exactement « Réserver un audit », et le choix se perdait entre la
   galerie et l'agenda. Le paramètre traverse maintenant les deux sauts —
   /modeles → /reserver-un-audit → /reserver — et arrive dans le message
   de la demande, où il est visible et modifiable. */
export function lienReservation(
  formuleId: string,
  modele?: string,
  estimation?: ContexteEstimation,
  /* 27/09 — la formule de SITE (essentiel, standard, complet) choisie sur
     /tarifs/site. L'identifiant seulement : /reserver relit le prix dans
     lib/formules-site.ts. `formule`, lui, reste celle de l'audit. */
  site?: string,
) {
  const q = new URLSearchParams({ formule: formuleId });
  if (modele) q.set("modele", modele);
  if (site) q.set("site", site);
  if (estimation?.postes) q.set("postes", estimation.postes);
  if (estimation?.pieces) q.set("pieces", estimation.pieces);
  return `/reserver?${q}`;
}

/* ══════════════════════════════════════════════════════════════════════
   15/09/2026 (Teo) — L'ESTIMATION VOYAGE, ELLE NE VEND RIEN.

   « Ce n'est pas un SaaS : c'est une estimation qui amène au bouton
   réserver un audit. Ça ne doit pas amener à un tarif à faire payer —
   le calculateur, c'est juste un chiffre qui va nous servir à être déjà
   calés pendant l'audit. »

   D'où le chemin : /tarifs ne mène plus à /installation (réserver et
   enregistrer un moyen de paiement) mais à /reserver-un-audit, et ce que
   le visiteur a déclaré l'accompagne — les postes qu'il vise, le volume
   qu'il traite. Le prix, lui, NE VOYAGE PAS : il se recalcule à l'arrivée
   (prixPourVolume) et n'entre dans la demande que comme une phrase du
   message, modifiable, jamais comme un montant dû.

   Deux sauts à traverser, /tarifs → /reserver-un-audit → /reserver : le
   second est porté par les boutons de la page d'audit
   (components/reservation/ModeleUrl.tsx), comme le modèle de site. */
export type ContexteEstimation = { postes?: string; pieces?: string };

/** Le lien de /tarifs vers l'audit, avec ce que le visiteur a déclaré. */
export function lienAudit(postes: readonly string[], pieces: number) {
  const q = new URLSearchParams();
  if (postes.length) q.set("postes", postes.join(","));
  if (pieces > 0) q.set("pieces", String(Math.round(pieces)));
  const s = q.toString();
  return s ? `/en/reserver-un-audit?${s}` : "/en/reserver-un-audit";
}

/* Contact libre, hors réservation : le formulaire du service client, sujet
   pré-choisi. L'ancre #ecrire pose le formulaire en haut d'écran. */
export function lienContact(sujet: SujetContact = "autre") {
  return `/en/contact?sujet=${sujet}#ecrire`;
}

/* Mise en forme lisible du numéro. Le découpage dépend de l'indicatif — un
   numéro français fait 11 chiffres (33 + 9), un guadeloupéen 12 (590 + 9) —
   d'où le traitement par préfixe plutôt qu'un seul gabarit. Tout indicatif
   non prévu s'affiche brut : mieux vaut un numéro non formaté qu'un numéro
   mal coupé. */
function formateNumero(n: string) {
  if (n.startsWith("590") && n.length === 12) {
    const s = n.slice(3);
    return `+590 ${s.slice(0, 3)} ${s.slice(3, 5)} ${s.slice(5, 7)} ${s.slice(7)}`;
  }
  if (n.startsWith("33") && n.length === 11) {
    const s = n.slice(2);
    return `+33 ${s.slice(0, 1)} ${s.slice(1, 3)} ${s.slice(3, 5)} ${s.slice(5, 7)} ${s.slice(7)}`;
  }
  return `+${n}`;
}

export const TELEPHONE_AFFICHE = formateNumero(TELEPHONE);

/** Lien d'appel — `tel:`, jamais une conversation. */
export const LIEN_TELEPHONE = `tel:+${TELEPHONE}`;

/* ——— les deux profils du sélecteur ——— */

export type Point = { texte: string; fort?: string; surligne?: boolean };

export type Formule = {
  id: string;
  nom: string;
  /* le grand chiffre de la carte : ici une durée, pas un prix */
  duree: string;
  suffixe: string;
  /* la sous-ligne grise, à la place du « facturé annuellement » */
  conditions: string;
  promesse?: string;
  /* true = la promesse tient sa place — même hauteur de tête, même repli de
     lignes — mais ne s'affiche pas (Teo, 02/08 : « la phrase disparaît,
     l'espace reste »). La retirer du JSX changerait la hauteur mobile,
     où la tête n'a pas de min-height. */
  promesseFantome?: boolean;
  cta: string;
  souscta: string;
  phare?: boolean;
  badge?: string;
  enteteListe: string;
  points: Point[];
};

export type Profil = {
  id: string;
  label: string;
  formules: [Formule, Formule, Formule];
};

export const PROFILS: [Profil, Profil] = [
  {
    id: "tpe",
    label: "Freelancer & small business",
    formules: [
      {
        id: "diagnostic",
        nom: "Diagnostic",
        duree: "30 min",
        suffixe: "by video call",
        conditions: "Free, no commitment",
        promesse:
          "Identify the problem that costs you the most, and leave with a figure rather than an impression.",
        promesseFantome: true,
        cta: "Book this slot",
        souscta: "Slot held immediately, confirmed the same day",
        enteteListe: "The meeting includes:",
        points: [
          {
            texte:
              "Review of the day-to-day: invoicing, customer requests, online presence, admin",
            fort: "invoicing, customer requests, online presence",
          },
          { texte: "Pricing of the most costly role", fort: "most costly role" },
          { texte: "A verbal recommendation, on the spot", fort: "verbal recommendation" },
          {
            texte: "Check of your eligibility for the Chèque TIC grant",
            fort: "Chèque TIC eligibility",
          },
        ],
      },
      {
        id: "complet",
        nom: "Full audit",
        duree: "90 min",
        suffixe: "by video call or on site",
        conditions: "Free, no commitment",
        promesse:
          "Review the whole chain and price all three roles: not just the one you can see.",
        promesseFantome: true,
        cta: "Book this slot",
        souscta: "Slot held immediately, confirmed the same day",
        phare: true,
        badge: "Recommended",
        enteteListe: "Everything in the Diagnostic, plus:",
        points: [
          {
            texte:
              "Written pricing of the three roles: unpaid invoices, lost requests, admin hours",
            fort: "Written pricing",
            surligne: true,
          },
          {
            texte: "Map of your current tools: email, spreadsheet, WhatsApp, till",
            fort: "Map of your tools",
          },
          {
            texte:
              "State of your online presence: what you capture, what never arrives for lack of a website",
            fort: "online presence",
          },
          {
            texte:
              `Quote for the recommended system and the matching website template (catalog website: three plans, priced at the audit), valid for 30 days`,
            fort: "Quotes",
          },
          {
            texte: "Chèque TIC funding application put together by us",
            fort: "Chèque TIC",
          },
        ],
      },
      {
        id: "site",
        nom: "On-site audit",
        duree: "½ day",
        suffixe: "at your premises",
        conditions: "On quote, deducted from the setup",
        promesse:
          "Observe the real work, with your files and your teams in front of us rather than reconstructing it.",
        promesseFantome: true,
        cta: "Request a quote",
        souscta: "At your premises, travel to be agreed",
        enteteListe: "Everything in the Full audit, plus:",
        points: [
          {
            texte: "Workstation observation: the work as it is really done",
            fort: "Workstation observation",
            surligne: true,
          },
          {
            texte: "Survey of your real files: payment schedule, mailbox, WhatsApp history",
            fort: "real files",
          },
          {
            texte: "Mockup of the system built on your own data",
            fort: "Mockup of the system",
          },
          { texte: "Follow-up meeting at 30 days, included", fort: "Follow-up meeting at 30 days" },
        ],
      },
    ],
  },
  {
    id: "equipe",
    label: "Company & teams",
    formules: [
      {
        id: "cadrage",
        nom: "Scoping",
        duree: "45 min",
        suffixe: "by video call",
        conditions: "Free, no commitment",
        promesse:
          "Set the scope: which departments, which volumes, which approval constraints before going further.",
        promesseFantome: true,
        cta: "Book this slot",
        souscta: "Slot held immediately, confirmed the same day",
        enteteListe: "The meeting includes:",
        points: [
          {
            texte:
              "Inventory of the departments concerned, their volumes and incoming requests",
            fort: "departments concerned",
          },
          {
            texte: "Identification of mandatory approval points",
            fort: "approval points",
          },
          { texte: "First order of magnitude of the expected gain", fort: "order of magnitude" },
          { texte: "Check of eligibility for the Chèque TIC grant", fort: "Chèque TIC" },
        ],
      },
      {
        id: "process",
        nom: "Process audit",
        duree: "2 h",
        suffixe: "by video call or on site",
        conditions: "Free, no commitment",
        promesse:
          "Walk through the process end to end and put a figure on every break in the chain, role by role.",
        promesseFantome: true,
        cta: "Book this slot",
        souscta: "Slot held immediately, confirmed the same day",
        phare: true,
        badge: "Recommended",
        enteteListe: "Everything in Scoping, plus:",
        points: [
          {
            texte: "Written pricing by department: lead times, rework, data-entry time",
            fort: "Written pricing by department",
            surligne: true,
          },
          {
            texte:
              "One-on-one interviews with the people who run the tools: never in a group meeting",
            fort: "One-on-one interviews",
          },
          {
            texte: "Map of the tools and access in place",
            fort: "Map of the tools",
          },
          { texte: "Quote for the recommended system, valid for 30 days", fort: "Quotes" },
          { texte: "Chèque TIC application put together by us", fort: "Chèque TIC" },
        ],
      },
      {
        id: "atelier",
        nom: "Audit + workshop",
        duree: "1 day",
        suffixe: "at your premises",
        conditions: "On quote, deducted from the setup",
        promesse:
          "Audit in the morning, train the team in the afternoon: approving messages isn't something you improvise.",
        promesseFantome: true,
        cta: "Request a quote",
        souscta: "At your premises, travel to be agreed",
        enteteListe: "Everything in the Process audit, plus:",
        points: [
          {
            texte: "Two-hour workshop with the people who will approve",
            fort: "Two-hour workshop",
            surligne: true,
          },
          { texte: "Survey of your real files and mailboxes", fort: "fichiers" },
          { texte: "Mockup of the system on your own data", fort: "Mockup" },
          { texte: "Follow-up meeting at 30 days, included", fort: "Follow-up meeting at 30 days" },
        ],
      },
    ],
  },
];

/* ——— comparatif ———
   `valeurs` suit l'ordre des formules du profil affiché. Le tiret « — »
   signifie « non compris » : la référence utilise le même signe plutôt
   qu'une croix, qui se lit comme un reproche.

   27/09/2026 — LE COMPARATIF NE GARDE QUE CE QUI DIFFÈRE. Il est rendu
   en tableau à trois colonnes (<TableauFormats>, reprise de
   `comparison-3` sur 21st.dev) :
   · la ligne « Durée » est sortie — la durée est le grand chiffre de la
     tête de chaque colonne, lu dans les formules : le tableau ne peut
     plus contredire les cartes (le correctif du 15/09, qui dérivait cette
     ligne des formules, devient sans objet) ;
   · la famille « Après l'audit » est sortie — trois de ses quatre
     lignes valaient la même chose pour les trois formats (réponse le
     jour même, aucun engagement, aucune donnée conservée). Ce ne sont
     pas des différences mais des règles : elles sont devenues des
     articles de <Protocole>, plus bas sur la page. Le point de suivi,
     lui, diffère d'un format à l'autre : il rejoint « Ce que vous
     recevez ».
   Le drapeau `repliee` (familles cachées derrière « Voir tous les
   points ») disparaît avec l'ancien tableau : tout tient à l'écran. */

export type LigneComparatif = {
  libelle: string;
  aide: string;
  valeurs: [string, string, string];
};

export type FamilleComparatif = {
  titre: string;
  lignes: LigneComparatif[];
};

export const COMPARATIF: FamilleComparatif[] = [
  {
    titre: "How the meeting goes",
    lignes: [
      {
        libelle: "Format",
        aide: "A video call is enough in the vast majority of cases: what we examine is your files and your mailboxes, not your premises.",
        valeurs: ["Video call", "Video call or on site", "On site, at your premises"],
      },
      {
        libelle: "Who takes part",
        aide: "An audit is done with the people who actually run the tools, not just the one who signs. With a team, interviews are one-on-one: what we measure is the gap between management's view and the real day-to-day.",
        valeurs: [
          "The business owner",
          "Business owner, and the accountant if useful",
          "Business owner and team concerned",
        ],
      },
      {
        libelle: "What you prepare",
        aide: "Nothing administrative to produce: we work on what already exists at your company, as it is.",
        valeurs: [
          "Nothing",
          "Your last three months of due dates",
          "Read access to your tools",
        ],
      },
      {
        libelle: "Time to get a slot",
        aide: "Observed lead times, excluding closure periods. The online calendar only shows slots that are really free: you book yours yourself.",
        valeurs: ["Within 72 h", "Within 5 business days", "Within 10 business days"],
      },
    ],
  },
  /* La famille « Ce que nous mesurons » a été resserrée puis SUPPRIMÉE le
     02/08 à la demande de Teo ; « Ce que vous recevez » est resserrée à
     3 lignes le même jour. Les anciens découpages restent dans git. */
  {
    titre: "What you receive",
    lignes: [
      {
        libelle: "Recommendation and pricing",
        aide: "The system to deploy first, the project to plan next, what we advise against automating, and the amount for each role, verifiable in your own documents.",
        valeurs: [
          "Verbal, at the end of the meeting",
          "Written, within 72 h",
          "Detailed PDF, with a mockup on your data",
        ],
      },
      {
        libelle: "System quote",
        aide: "The quote is independent of the audit: you can take it and install nothing.",
        valeurs: ["On request", "Included, valid for 30 days", "Included, valid for 30 days"],
      },
      {
        libelle: "Chèque TIC application",
        aide: "The Guadeloupe Region's scheme can fund part of a digital project, for an eligible business.",
        valeurs: [
          "Eligibility checked",
          "Application put together",
          "Application put together and review followed",
        ],
      },
      {
        libelle: "Follow-up meeting",
        aide: "Thirty days after the audit, we go back over the figures, what has changed and what hasn't moved, and the map is updated accordingly.",
        /* Le Cadrage n'a pas de point de suivi : « — », le signe de
           « non compris » posé en tête du comparatif. La cellule portait
           « , » — une virgule seule, reste d'une valeur effacée. Elle
           s'affichait telle quelle en production (repéré le 16/08). */
        valeurs: ["—", "At 30 days, on request", "At 30 days, included"],
      },
    ],
  },
];

/* ——— FAQ ———
   27/09/2026 — chaque question porte un THÈME (le filtre de la FAQ de
   /reserver-un-audit, <FaqAudit>) et, quand une page du site en dit plus,
   des LIENS « pour aller plus loin ». Les liens ne mènent qu'à des pages
   ou des ancres qui existent : #comparatif et #engagements sont sur la
   page elle-même. */

export type ThemeFaq = "Terms" | "How it works" | "Confidentiality" | "Funding" | "Scope";

export type QuestionFaq = {
  q: string;
  r: string[];
  theme: ThemeFaq;
  liens?: { label: string; href: string }[];
};

export const FAQ: QuestionFaq[] = [
  {
    q: "Is the audit really free?",
    theme: "Terms",
    liens: [
      { label: "Compare formats", href: "#comparatif" },
    ],
    r: [
      "Scoping and the Process audit are, and stay that way: no invoice arrives afterwards, nothing is asked in return. You leave with the pricing and the recommendation, whether or not you install a system.",
      "The on-site format is billed because it takes a day of travel and data gathering. Its amount is deducted from the setup if you decide to go further.",
    ],
  },
  {
    q: "What actually happens after my request?",
    theme: "How it works",
    r: [
      "Your slot is held the moment you choose it: the calendar only shows real availability, nobody else can take the same one. You receive a confirmation the same day, by WhatsApp or email, with the video call link. If your request calls for a different format from the one you ticked, we tell you then.",
      "After the meeting, the written pricing goes out within 72 hours for the formats that include it. There is no sales follow-up afterwards: if you don't take it further, the file is closed.",
    ],
  },
  {
    q: "Do we need to prepare documents?",
    theme: "How it works",
    liens: [
      { label: "What each format requires", href: "#comparatif" },
    ],
    r: [
      "For Scoping, nothing. We work from what you already know, and that's enough to identify the most costly role.",
      "For the Process audit, your last three months of due dates make the pricing much more accurate: an export from invoicing software or a spreadsheet is enough. Nothing needs formatting: we take the files as they are.",
    ],
  },
  {
    q: "Nothing is formalized at our company — is that a problem?",
    theme: "How it works",
    r: [
      "No, that's the case for most of the businesses we audit: decisions are made verbally and habits live in people's memories. It isn't an obstacle to the meeting, which is precisely about having you describe how things work.",
      "It's even part of the work. The map lays out how you work, in black and white, and a system can only be deployed on a formalized process. By the end of the audit, yours is, whether or not you install a system.",
    ],
  },
  {
    q: "Do my figures stay confidential?",
    theme: "Confidentiality",
    liens: [
      { label: "Where your data goes", href: "/en/vos-donnees" },
    ],
    r: [
      "Yes. The amounts and files shared during the meeting don't leave the audit and are only kept with your explicit agreement. Nothing is copied into a third-party database for analysis: the audit is done on your files, read-only.",
    ],
  },
  {
    q: "Is the Chèque TIC automatic?",
    theme: "Funding",
    liens: [
      { label: "How the price is set", href: "/en/tarifs" },
    ],
    r: [
      "No. It's a Guadeloupe Region scheme that can fund part of a digital project, for a business registered in Guadeloupe for at least one year and up to date with its social and tax obligations. The criteria and budgets change.",
      "Your eligibility is checked during the audit, before any commitment. If you're not eligible, we tell you then rather than after signing.",
    ],
  },
  {
    /* 04/08 — ajoutée avec la page /modeles. C'est littéralement la
       question de quelqu'un qui arrive de la galerie de sites : il vient
       chercher une vitrine et tombe sur une page qui parle d'impayés. La
       réponse dit oui, puis explique pourquoi on regarde d'abord ce qui se
       passe APRÈS le clic — sans quoi on livre une vitrine qui dort. */
    q: "I'm mainly looking for a website — do you offer that?",
    theme: "Scope",
    liens: [
      { label: "See the templates", href: "/en/modeles" },
      { label: "Website plans", href: "/en/tarifs/site" },
    ],
    r: [
      /* Le compte n'est plus écrit à la main : il vient de MODELES.length
         (components/modeles/donnees.ts). Il avait déjà dérivé deux fois —
         au retrait d'AssetX le 06/08, puis à l'arrivée des templates 21st
         le 15/09 — et c'est cette réponse-là qui restait en arrière. */
      /* 01/09 — le prix devient public (voir /tarifs/site) : la réponse
         le donne plutôt que de le garder pour l'audit. */
      `Yes, and you can already visit ${MODELES.length}: every template in the catalog is online and can be browsed for real. You choose the look, we rewrite all the content for your trade. Three plans, ${FORMULES_SITE.map((f) => f.nom).join(", ")}, depending on the number of pages and revision rounds; the price is set at the audit.`,
      "The audit is for looking at what happens once a visitor has clicked: where the request goes, who sees it, how long it takes to get a reply, and what becomes of the quote. That's the part we price first, because it decides what the website brings in, at three requests a week or at three hundred.",
    ],
  },
  {
    q: "Do you work all over France?",
    theme: "Scope",
    r: [
      "Yes for all remote formats, wherever you are. For formats at your premises, travel is checked with you before the appointment is confirmed.",
      "Deploying a system doesn't require any permanent presence: integration is done on your existing tools.",
    ],
  },
  {
    q: "And if the audit concludes there's nothing to automate?",
    theme: "Terms",
    liens: [
      { label: "Our commitments", href: "#engagements" },
    ],
    r: [
      "It happens, and it's a valid conclusion. A system is only justified if the problem it handles costs more than it does: when that's not the case, the recommendation is to install nothing.",
      "That's precisely why the audit prices before recommending, and never the other way round.",
    ],
  },
];
