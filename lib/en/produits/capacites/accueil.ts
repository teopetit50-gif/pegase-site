/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/capacites/accueil.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   FRONTD — catalogue de capacités, cas limites, échelle groupe (14/09/2026)

   Remplace les trois cartes de `CAPACITES` sur la page (réception,
   qualification, avis). Elles disent l'essentiel de la promesse, mais
   trois cartes ne montrent pas une étendue : une direction des opérations
   y voit un répondeur écrit, pas un système d'accueil.

   La colonne `atteste` : voir l'en-tête de `types.ts`. Tout ce qui est à
   `false` est écrit et pas construit, à trancher avant tout partage.
   ══════════════════════════════════════════════════════════════════════ */

import type { BlocCasLimites, BlocEchelle, Catalogue } from "@/lib/produits/capacites/types";

export const CATALOGUE: Catalogue = {
  etiquette: "The scope",
  titre: "From request to appointment.",
  chapo:
    "A request comes in, it's understood, it gets a reply, then becomes an appointment or goes up to your teams. The agent handles all five steps.",
  mention:
    "The agent only replies from the knowledge base you approved. The rest is handed over to your teams, with a summary of the exchange.",
  familles: [
    {
      nom: "Channels and intake",
      icone: "inbox",
      lignes: [
        { t: "Messages arrive through your email and your website form.", atteste: true },
        { t: "Your website form enters the same flow as the other channels.", atteste: true },
        { t: "The website's live chat follows the same rules as everything else.", atteste: false },
        { t: "Messages received on social media join the same queue.", atteste: false },
        { t: "An unanswered call is transcribed, then handled like a written request.", atteste: false },
        { t: "An acknowledgment goes out within a minute, under your signature.", atteste: true },
        { t: "Attachments are kept and linked to the request.", atteste: false },
        { t: "Your opening hours are quoted in replies, exactly as you wrote them.", atteste: true },
      ],
    },
    {
      nom: "Understanding and qualification",
      icone: "brain",
      lignes: [
        { t: "The customer is recognized from their number or address before any reply.", atteste: false },
        { t: "Their contract, history and past jobs are read at the same time.", atteste: false },
        { t: "Each request is classified by type before entering a flow.", atteste: true },
        { t: "Each request is routed according to its category, following the rules set at installation.", atteste: true },
        { t: "A request involving two departments goes to the first one concerned.", atteste: false },
        { t: "Urgency is detected from the substance of the message, not from the presence of a word.", atteste: true },
        { t: "The same request received on two channels is recognized as a single file.", atteste: false },
        { t: "The customer's language is identified from the first message.", atteste: false },
      ],
    },
    {
      nom: "Replies and knowledge",
      icone: "message",
      lignes: [
        { t: "The reply is drawn from the knowledge base built with your teams.", atteste: true },
        { t: "Outside that base, the agent makes no assumptions and hands over.", atteste: true },
        { t: "The knowledge base is versioned: each rule carries its date and author.", atteste: false },
        { t: "A change in prices or hours applies from the next reply.", atteste: false },
        { t: "Tone, signature and wording are set entity by entity.", atteste: false },
        { t: "Replies are given in several languages, with the same scope of content.", atteste: false },
        { t: "The disclosure that a reply is automated appears in the words you choose.", atteste: false },
        { t: "Every exchange stays archived, handed over or not, and remains available.", atteste: true },
      ],
    },
    {
      nom: "Appointments and calendar",
      icone: "calendar",
      lignes: [
        { t: "Appointment requests are qualified, then passed to the department concerned.", atteste: true },
        { t: "Each request is recorded with its channel, its type and its time of arrival.", atteste: true },
        { t: "A reminder goes out before the date, on the channel the customer wrote from.", atteste: false },
        { t: "The customer reschedules or cancels through the same channel, without calling anyone.", atteste: false },
        { t: "The duration offered depends on the type of job requested.", atteste: false },
        { t: "Unavailable resources and people are excluded from the slots offered.", atteste: false },
        { t: "An appointment requested outside the scope is passed to the person who can book it.", atteste: true },
      ],
    },
    {
      nom: "Escalation and on-call",
      icone: "bell",
      lignes: [
        { t: "Each type of request has a handling time that you set.", atteste: false },
        { t: "When the time is exceeded, the request goes up to the department manager.", atteste: false },
        { t: "An emergency triggers a call to the on-call person, according to the current rota.", atteste: false },
        { t: "A complaint is identified as such and leaves the regular flow.", atteste: false },
        { t: "A customer with an open dispute receives no automated reply.", atteste: false },
        { t: "A request to speak to a person is honored without argument.", atteste: false },
        { t: "A request outside the scope is handed over with its escalation record.", atteste: true },
      ],
    },
    {
      nom: "Reporting",
      icone: "chart",
      lignes: [
        { t: "Request volume can be read by channel, by department and by hour of the day.", atteste: false },
        { t: "First-response time is measured, request by request.", atteste: false },
        { t: "The share of requests handled without human intervention is tracked over time.", atteste: false },
        { t: "Recurring topics are flagged, and they feed the knowledge base.", atteste: false },
        { t: "Reviews obtained after a job are counted by department and by site.", atteste: false },
        { t: "Every table can be exported to a spreadsheet, on demand or on a fixed date.", atteste: false },
      ],
    },
  ],
};

export const CAS_LIMITES: BlocCasLimites = {
  etiquette: "The difficult cases",
  titre: "The cases that make front-desk work harder.",
  chapo:
    "Twelve situations your teams know, and what the agent does with them. None is solved by replying anyway.",
  cas: [
    {
      q: "The customer writes in a foreign language.",
      r: "The language is identified and the reply goes out in the same language, with the content of your knowledge base. If the language isn't covered, the exchange is handed over.",
    },
    {
      q: "The same request arrives by email and by WhatsApp.",
      r: "Both messages are recognized as a single file. The customer gets one reply, not two, on the channel they used last.",
    },
    {
      q: "Two customers ask for the same slot in the same minute.",
      r: "Both requests are recorded with their time of arrival, then passed to the department that manages the schedule. It decides, and the second customer receives an alternative.",
    },
    {
      q: "The customer has an open dispute with you.",
      r: "No automated reply goes out. The exchange is handed over to the manager in charge of the file, with the full history.",
    },
    {
      q: "The question is about a price that isn't in the knowledge base.",
      r: "The agent doesn't make it up. It says the point will be checked, then hands the request over to the person who can answer.",
    },
    {
      q: "The message is a complaint, not a request.",
      r: "It is identified as such and leaves the regular flow. The customer receives an acknowledgment, and the department manager is notified.",
    },
    {
      q: "The customer threatens to go elsewhere.",
      r: "The tone of the message is taken into account and the request goes up immediately. This case isn't handled with a template reply.",
    },
    {
      q: "The message contains only a photo, without a word.",
      r: "The attachment is kept and linked to the file. The agent asks for the missing detail rather than guessing the request.",
    },
    {
      q: "The customer replies three weeks later on the same thread.",
      r: "The thread picks up where it left off, with its history. The customer has nothing to explain again.",
    },
    {
      q: "The request belongs to a different department from the one that received it.",
      r: "It is routed to the right department according to the rules defined with you, and the customer is informed.",
    },
    {
      q: "The number writing in isn't linked to any known customer.",
      r: "The request is handled as a prospect's, within the public scope of your knowledge base. No account data is shared.",
    },
    {
      q: "The customer asks to speak to a person.",
      r: "The request is honored without insisting. The exchange is handed over and the customer knows who they're now talking to.",
    },
  ],
};

export const ECHELLE: BlocEchelle = {
  etiquette: "At group scale",
  titre: "Several departments and several sites share a single front door.",
  chapo:
    "When requests come in to an organization, with its opening hours, on-call rotas and response-time commitments.",
  cartes: [
    {
      icone: "users",
      titre: "One entity, one scope",
      texte:
        "Each company, site or department has its own knowledge base, hours and signature. Management reads the consolidated view, each manager their own site.",
    },
    {
      icone: "route",
      titre: "Roles and routing",
      texte:
        "The type of request decides which department receives it. You set the rules. No request is left without a recipient.",
    },
    {
      icone: "scale",
      titre: "Handling times tracked by request type",
      texte:
        "Each type of request has its handling time. Going over it escalates the file, and is measured instead of discovered.",
    },
    {
      icone: "lock",
      titre: "An enforceable log",
      texte:
        "Messages received, replies, handovers: everything goes into a log nobody can change. The proof is there.",
    },
    {
      icone: "landmark",
      titre: "A connection to the existing system",
      texte:
        "The agent sits behind your current channels and writes in your calendars. Your customers write to the same number and address as before.",
    },
    {
      icone: "chart",
      titre: "Indicators by entity",
      texte:
        "Volume by channel, first-response time, handed-over requests and recurring topics, by site and consolidated. Dated export.",
    },
  ],
};
