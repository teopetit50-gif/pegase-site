/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/sur-mesure/textes.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { LIEN_AUDIT } from "@/components/en/espace2/portail";

/* ══════════════════════════════════════════════════════════════════════
   /sur-mesure — les textes de la page (12/12/2026)

   La page reprend, trait pour trait, le dessin de /secteurs/btp
   (components/secteurs/btp/, lui-même porté du gabarit Vertex le 24/09).
   Teo, 12/12 : « on reprend juste exactement leur design et on change tout
   le contenu ». Ce fichier est donc ÉCRIT À NEUF : plus un mot du bâtiment.

   L'ANGLE : le sur-mesure. Vous décrivez votre façon de travailler une
   fois ; chaque demande reçoit l'une des trois réponses (elle se règle,
   elle s'ajoute, elle se construit) et tout arrive dans un seul logiciel.
   Ce qu'est un ERX se lit sur /erx, garder ou remplacer son logiciel sur
   /garder-ou-remplacer : ici, une phrase et un lien, pas plus.

   CE QUI N'Y FIGURE PAS, ET POURQUOI (docs/08, « Les textes »)
   · aucun prix : tout est « chiffré à l'audit » ;
   · aucun délai promis, aucun gain, aucun pourcentage ;
   · aucun client, aucun logiciel du marché nommé : « votre logiciel de
     gestion », « un tableur » ;
   · les fiches du héros et les maquettes sont des DONNÉES D'EXEMPLE d'une
     entreprise de négoce quelconque. Les numéros de sujet (9 à 12) se
     répondent d'un bloc à l'autre : 9 le tableau du matin, 10 l'alerte de
     stock, 11 la relance des devis, 12 le classement des documents.

   Comme sur le modèle, ce fichier ne porte que le héros, la grille de
   mots, les formules et les questions. Le reste vit avec son balisage :
   Fonctions.tsx, Chiffres.tsx, Metiers.tsx, Appel.tsx.
   ══════════════════════════════════════════════════════════════════════ */
export const MARQUE = "Omega";
export const CONTACT = {
  audit: LIEN_AUDIT,
  /* le second bouton du héros descend à la méthode (l'ancre de Fonctions.tsx) */
  methode: "#features",
};

export const HERO = {
  pastille: "Custom software",
  titre: "The way you work becomes your software.",
  texte:
    "The spreadsheet copied every morning, stockouts spotted too late, quotes never followed up. Tell us how you work: we put it in your software.",
  audit: "Book a call",
  methode: "See the method",
  signature: "You don't have to write any specifications",
};

/* Les quatre fiches de la pile : un écran par onglet, tel qu'il sert une fois en service.
   Données d'exemple (aucun client réel). `reponse` dit laquelle des trois réponses l'a produit. */
export type Activite = { type: "recit" | "reponse" | "validation"; actor: string; action: string; target: string; time: string; glyphe: string; success?: boolean };
export type Ecran = {
  id: string; accentClass: string; name: string; role: string; equipe: string; location: string;
  sujet: string; reponse: string; lastInteraction: string; glyphe: string; fil: string; summary: string;
  upcoming: { title: string; dateLine: string; day: string; date: string };
  reglage: { step: number; label: string; total: number };
  activities: Activite[];
};

export const LIBELLES_FICHE = {
  ecrire: "Open the screen",
  note: "Add a note", fusion: "Link to a topic", tache: "Request a setting", plus: "More",
  essentiel: "The essentials", resume: "Summary", fil: "What is read", avenir: "Upcoming", demande: "Your request",
  etape: "Setting no.", reglages: "Adjustments with use", activite: "Screen history", details: "Details",
  nom: "Screen", nature: "Content", equipe: "Requested by", adresse: "Read in", sujet: "Topic", dernier: "Updated",
};

const G = "/sur-mesure/glyphes";

export const ECRANS: Ecran[] = [
  {
    id: "tableau", accentClass: "bg-orange-500", name: "Morning dashboard", role: "Yesterday's sales, by family",
    equipe: "Management", location: "Your business software", sujet: "Topic no. 9", reponse: "Gets built",
    lastInteraction: "this morning, 7:30 am", glyphe: `${G}/tableau.svg`, fil: "Yesterday's sales",
    summary: "Yesterday's sales are in the dashboard at 7:30 am, grouped by product family. No one copies the spreadsheet before the meeting anymore.",
    upcoming: { title: "Next delivery", dateLine: "Tue, Dec 9, 7:30 am", day: "TUE", date: "09" },
    reglage: { step: 3, label: "Columns by family", total: 9 },
    activities: [
      { type: "recit", actor: "Management", action: "described", target: "their morning dashboard", time: "Appointment", glyphe: `${G}/direction.svg` },
      { type: "reponse", actor: "Omega", action: "built", target: "the dashboard", time: "Proposal", glyphe: "" },
      { type: "validation", actor: "Management", action: "approved", target: "the columns", time: "In service", glyphe: `${G}/direction.svg`, success: true },
    ],
  },
  {
    id: "relance", accentClass: "bg-emerald-500", name: "Quote follow-ups", role: "Unanswered quotes, follow-up prepared",
    equipe: "Sales", location: "Your business software", sujet: "Topic no. 11", reponse: "Gets added",
    lastInteraction: "2 h ago", glyphe: `${G}/relance.svg`, fil: "6 unanswered quotes",
    summary: "Six quotes have gone unanswered for seven days. Each follow-up is written with your usual wording.",
    upcoming: { title: "Follow-ups to approve", dateLine: "Mon, Dec 8, 9:00 am", day: "MON", date: "08" },
    reglage: { step: 2, label: "Delay set to seven days", total: 9 },
    activities: [
      { type: "recit", actor: "Sales", action: "asked for", target: "quote follow-ups", time: "Appointment", glyphe: `${G}/commerce.svg` },
      { type: "reponse", actor: "Omega", action: "added", target: "the follow-up", time: "Proposal", glyphe: "" },
      { type: "validation", actor: "Sales", action: "approves", target: "each message", time: "In service", glyphe: `${G}/commerce.svg`, success: true },
    ],
  },
  {
    id: "stock", accentClass: "bg-blue-500", name: "Stock alert", role: "Items below their threshold",
    equipe: "Warehouse", location: "Your business software", sujet: "Topic no. 10", reponse: "Gets set up",
    lastInteraction: "1 h ago", glyphe: `${G}/stock.svg`, fil: "4 items below threshold",
    summary: "Four items dropped below their threshold overnight. The list reaches the warehouse before opening, with the remaining quantity of each.",
    upcoming: { title: "Next check", dateLine: "Tue, Dec 9, 6:00 am", day: "TUE", date: "09" },
    reglage: { step: 5, label: "Threshold reviewed per item", total: 9 },
    activities: [
      { type: "recit", actor: "Warehouse", action: "reported", target: "stockouts spotted too late", time: "Appointment", glyphe: `${G}/magasin.svg` },
      { type: "reponse", actor: "Omega", action: "set up", target: "the threshold alert", time: "Proposal", glyphe: "" },
      { type: "validation", actor: "Warehouse", action: "reviewed", target: "the thresholds", time: "In service", glyphe: `${G}/magasin.svg`, success: true },
    ],
  },
  {
    id: "documents", accentClass: "bg-rose-500", name: "Filed documents", role: "Documents received, renamed and filed",
    equipe: "Administration", location: "Your inbox", sujet: "Topic no. 12", reponse: "Gets added",
    lastInteraction: "20 min ago", glyphe: `${G}/documents.svg`, fil: "14 documents filed today",
    summary: "Every document received is renamed according to your rule and filed in its customer's folder. When the folder isn't certain, the document stays aside until you file it.",
    upcoming: { title: "Documents to check", dateLine: "Mon, Dec 8, 5:00 pm", day: "MON", date: "08" },
    reglage: { step: 1, label: "Folder names", total: 9 },
    activities: [
      { type: "recit", actor: "Administration", action: "showed", target: "their naming rule", time: "Appointment", glyphe: `${G}/administratif.svg` },
      { type: "reponse", actor: "Omega", action: "added", target: "the filing", time: "Proposal", glyphe: "" },
      { type: "validation", actor: "Administration", action: "checks", target: "the doubtful documents", time: "In service", glyphe: `${G}/administratif.svg`, success: true },
    ],
  },
];

export const ONGLETS: Record<string, string> = {
  tableau: "Morning dashboard",
  relance: "Follow-up prepared",
  stock: "Stock alert",
  documents: "Filed documents",
};

/* Grille sous le héros : ce que nous entendons en rendez-vous, en mots typographiques (aucun logo).
   Sur téléphone la case fait 139 px de large et le mot ne se coupe pas : rester sous 17 signes. */
export const LU = {
  aria: "What we hear in meetings",
  items: [
    { name: "Morning dashboard", fontFamily: "var(--font-jakarta)", fontWeight: 600, fontSize: 16 },
    { name: "Stock alert", fontFamily: "var(--font-geist-mono)", fontWeight: 500, fontSize: 13, uppercase: true, letterSpacing: "0.06em" },
    { name: "Follow-ups", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" },
    { name: "Bank fees", fontFamily: "var(--font-jakarta)", fontWeight: 500, fontSize: 17, italic: true },
    { name: "Filing", fontWeight: 600, fontSize: 16, uppercase: true, letterSpacing: "0.06em" },
    { name: "Customer balance", fontWeight: 500, fontSize: 16, letterSpacing: "-0.01em" },
    { name: "Intercompany", fontFamily: "var(--font-geist-mono)", fontWeight: 600, fontSize: 14 },
    { name: "Online sales", fontFamily: "var(--font-jakarta)", fontWeight: 700, fontSize: 17 },
    { name: "Quotes", fontWeight: 800, fontSize: 20, letterSpacing: "0.08em" },
    { name: "Banking", fontFamily: "var(--font-geist-mono)", fontWeight: 500, fontSize: 16, uppercase: true, letterSpacing: "0.14em" },
  ],
};

/* Les trois points de départ. Aucun prix : chacun est chiffré à l'audit. */
export const FORMULES = {
  titre: "You choose where to start",
  sous: "A module, a piece of software alongside yours, or your whole software.",
  renvoi: { avant: "Keep your software or replace it: both paths are compared on the page", label: "Keep or replace", href: "/en/garder-ou-remplacer" },
  prix: "Custom",
  prixSous: "built on your summary",
  repere: "No migration",
  plans: [
    {
      id: "module", name: "A module", cta: "Book a call",
      pour: "To handle one specific request, without touching the rest.",
      lignes: [
        "One topic from your summary, handled end to end",
        "Connected to your current business software",
        "Your rules, your words, your document templates",
        "Adjustments continued with use",
        "Installed by us, support included",
      ],
    },
    {
      id: "a-cote", name: "Alongside yours", cta: "Book a call", popular: true,
      pour: "Custom software placed alongside your business software, which stays in place.",
      lignes: [
        "Several topics brought together in one piece of software",
        "Your morning screens, your alerts, your follow-ups",
        "Your business software keeps working",
        "Roles and permissions by department",
        "Adjustments continued with use",
      ],
    },
    {
      id: "tout", name: "Your whole software", cta: "Book a call",
      pour: "Your business software replaced by a single one, built around the way you work.",
      lignes: [
        "Sales, purchasing, inventory, banking and accounting",
        "Your custom requests in the same software",
        "Your customers, items and open invoices brought over",
        "One place for the whole company",
        "Monthly check-in",
      ],
    },
  ],
};

export type Question = { question: string; answer: string; lien?: { href: string; label: string } };

export const FAQ: { titre: string; sous: string; aria: string; categories: { id: string; label: string; onglet: string; items: Question[] }[] } = {
  titre: "Frequently asked questions",
  sous: "The questions management asks before handing over the way it works.",
  aria: "Question categories",
  categories: [
    { id: "methode", label: "The method", onglet: "Method", items: [
      { question: "Who writes the specifications?", answer: "We do. You tell us how you work, we give it back to you in writing, as numbered topics. This corrected summary serves as the specification." },
      { question: "Do we need to prepare anything before the meeting?", answer: "No. Come with what you have in mind, even if it's messy. A spreadsheet you keep redoing is enough to start." },
      { question: "What if my request doesn't exist anywhere?", answer: "It gets built, on the same foundation as the rest, in the same software. Examples are described on the page", lien: { href: "/offres/sur-mesure", label: "Custom work in detail" } },
    ] },
    { id: "logiciel", label: "Your software", onglet: "Software", items: [
      { question: "Do I have to change software?", answer: "No. Omega installs alongside your business software, which stays in place. You can also replace it. Both paths are compared on the page", lien: { href: "/en/garder-ou-remplacer", label: "Keep or replace" } },
      { question: "What happens when my organization changes?", answer: "You tell us, and we adjust. What your teams notice in use is taken into account." },
      { question: "Who approves what goes out to my customers?", answer: "You do. Below the threshold you set, a message goes out on its own; above it, the person you designate approves. Your data stays in Paris, France." },
    ] },
    { id: "prix", label: "Price and ownership", onglet: "Price", items: [
      { question: "How much does it cost?", answer: "It depends on what you ask for: a setting, an addition and a build aren't the same amount of work. The price is written in your proposal." },
      { question: "Who owns what gets built?", answer: "Your data stays yours and exports on request. Your automations export as readable files, with no proprietary format. The details are on the page", lien: { href: "/en/vos-donnees", label: "Where your data goes" } },
    ] },
  ],
};
