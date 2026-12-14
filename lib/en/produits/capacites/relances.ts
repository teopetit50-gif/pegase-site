/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/capacites/relances.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   CASHD — catalogue de capacités, cas limites, échelle groupe (14/09/2026)

   Remplace la bande `CHIFFRES` de la page (« 1 tableur », « 3 canaux »,
   « 4 paliers », « 0 envoi sans vous ») : quatre faits de fabrication,
   justes mais sans étendue. Ils disent ce que le système s'interdit, ils
   ne disent rien de ce qu'il couvre. Un directeur administratif et
   financier de groupe ne se décide pas sur une promesse de sobriété, il
   se décide sur le périmètre tenu et sur le sort réservé aux cas tordus —
   le litige, l'avoir, l'échéancier, le règlement sans référence.

   La colonne `atteste` : voir l'en-tête de `types.ts`. Elle est à `true`
   uniquement sur ce que la page CASHD affirme déjà (`lib/produits/
   relances.ts`) ou sur ce qui en découle directement. Tout le reste est
   ÉCRIT MAIS PAS CONSTRUIT, et se tranche ligne à ligne avant tout
   partage. En cas de doute, la ligne est restée à `false`.
   ══════════════════════════════════════════════════════════════════════ */

import type { BlocCasLimites, BlocEchelle, Catalogue } from "@/lib/produits/capacites/types";

export const CATALOGUE: Catalogue = {
  etiquette: "The scope",
  titre: "From invoice to payment.",
  chapo:
    "Six steps between issuing and collecting. The agent handles them all, including when the customer disputes, pays in installments or stops replying.",
  mention:
    "You only turn on what your departments need. Above the threshold you set, no message goes out without a person's approval.",
  familles: [
    {
      nom: "Tracking receivables",
      icone: "search",
      lignes: [
        { t: "The agent rereads your invoice book every morning, before writing a single follow-up.", atteste: true },
        { t: "Each quote shows the number of days since it was sent.", atteste: true },
        { t: "Each invoice shows its amount due, how late it is and the account concerned.", atteste: true },
        { t: "A payment received the day before leaves the day's list.", atteste: true },
        { t: "The aged balance sorts receivables by age bracket, account by account.", atteste: false },
        { t: "Each line shows the follow-up status and the next step.", atteste: true },
        { t: "A negotiated payment schedule replaces the original due date, and tracking follows its terms.", atteste: false },
        { t: "Unanswered quotes are tracked just like overdue invoices.", atteste: true },
      ],
    },
    {
      nom: "Follow-up and escalation",
      icone: "megaphone",
      lignes: [
        { t: "An overdue invoice goes through three steps: two reminders, then formal notice.", atteste: true },
        { t: "An unanswered quote is followed up on day three, then seven days after that reminder.", atteste: true },
        { t: "The firmness of the message follows the step reached, from reminder to formal notice.", atteste: true },
        { t: "Each message includes the account name, its reference, its amount and how late it is.", atteste: true },
        { t: "Follow-ups go out by email, from your company's mailbox.", atteste: true },
        { t: "Above an amount you set, the follow-up goes up to management before sending.", atteste: true },
        { t: "Each invoice follows its own sequence, with its step and its due date.", atteste: true },
        { t: "Sending respects business days, local public holidays and your time windows.", atteste: false },
        { t: "Export accounts receive their follow-up in their invoicing language.", atteste: false },
      ],
    },
    {
      nom: "Disputes and exceptions",
      icone: "scale",
      lignes: [
        { t: "A written dispute switches the invoice to disputed and takes it out of the cycle.", atteste: false },
        { t: "The sales rep in charge of the account is notified as soon as the dispute opens.", atteste: false },
        { t: "An invoice disputed on a single line leaves the rest in follow-up.", atteste: false },
        { t: "Resuming follow-ups requires a decision, never just time passing.", atteste: false },
        { t: "The billing contact receives the follow-ups, the sales contact receives the alerts.", atteste: false },
        { t: "An account can be paused or taken out of scope at any time.", atteste: true },
        { t: "The formal notice is prepared, then waits for explicit approval.", atteste: true },
        { t: "The dispute file gathers the documents, messages sent and acknowledgments of receipt.", atteste: false },
        { t: "Electronic registered mail is prepared when the claim requires it.", atteste: false },
      ],
    },
    {
      nom: "Payment and reconciliation",
      icone: "wallet",
      lignes: [
        { t: "A recorded payment stops the sequence before the next message.", atteste: true },
        { t: "Partial payments are allocated, and the balance due keeps being tracked.", atteste: false },
        { t: "Matching links each payment to the invoice it settles.", atteste: false },
        { t: "Bank entries are reconciled with receivables, day after day.", atteste: false },
        { t: "A transfer with no reference is suggested for matching against likely invoices.", atteste: false },
        { t: "Credit notes and deposits are deducted before any calculation of the balance due.", atteste: false },
        { t: "Late-payment penalties and the fixed recovery fee are calculated.", atteste: false },
        { t: "A payment link comes with the follow-up and expires as soon as payment is made.", atteste: false },
        { t: "Invoices in a foreign currency are tracked in their currency and in euros.", atteste: false },
      ],
    },
    {
      nom: "Customer risk",
      icone: "shield",
      lignes: [
        { t: "A credit limit is set per account, based on its history.", atteste: false },
        { t: "Going over the limit triggers an alert before any new order.", atteste: false },
        { t: "An order beyond the limit is blocked until a manager decides.", atteste: false },
        { t: "Your communication rules and no-go topics are carried into every message.", atteste: true },
        { t: "A deteriorating account is flagged before the delay sets in.", atteste: false },
        { t: "An account can be paused, and only comes back on your decision.", atteste: true },
        { t: "The credit insurance file is put together with the required documents.", atteste: false },
        { t: "The legal collection file is handed over complete to whoever you designate.", atteste: false },
      ],
    },
    {
      nom: "Reporting",
      icone: "chart",
      lignes: [
        { t: "Average payment time is measured account by account.", atteste: false },
        { t: "The cash-in forecast is drawn up at thirty and sixty days.", atteste: false },
        { t: "Every follow-up sent is dated and recorded, with its subject and recipient.", atteste: true },
        { t: "The response rate to follow-ups is tracked step by step.", atteste: false },
        { t: "Disputed, paused and in-collection receivables are counted continuously.", atteste: false },
        { t: "Every table can be exported to a spreadsheet, on demand or on a fixed date.", atteste: false },
        { t: "Thresholds and cadences can be changed, and every change stays dated.", atteste: false },
      ],
    },
  ],
};

export const CAS_LIMITES: BlocCasLimites = {
  etiquette: "The difficult cases",
  titre: "The cases that make a follow-up harder.",
  chapo:
    "Twelve situations your teams know, and what the agent does with them. None is solved by following up anyway.",
  cas: [
    {
      q: "The customer paid last night, and the follow-up was ready.",
      r: "The invoice book is reread before every message, so yesterday's payment removes the account from today's list. The prepared follow-up is dropped before it's submitted to you.",
    },
    {
      q: "The customer disputes a single line of the invoice.",
      r: "The disputed line switches to disputed and the account's sales rep is notified. The rest of the invoice continues its cycle, for the undisputed amount.",
    },
    {
      q: "The customer asks to pay in installments.",
      r: "The payment schedule is entered with its dates and amounts, then replaces the original due date. A missed installment restarts the cycle; the others trigger nothing.",
    },
    {
      q: "Your contact has left the customer's company.",
      r: "The bounced message or the permanent out-of-office reply flags the address. The account goes into awaiting contact and you designate the new contact before anything resumes.",
    },
    {
      q: "Two subsidiaries of the same customer group need to be followed up separately.",
      r: "Each legal entity has its own account, receivables and billing contact. The group's consolidated view stays readable, but no follow-up mixes the two.",
    },
    {
      q: "A transfer arrives without any invoice reference.",
      r: "The amount is matched against the account's open invoices, and likely matches are suggested to you. Until the allocation is decided, the account's sequence is suspended.",
    },
    {
      q: "The amount still owed is a few euros.",
      r: "A follow-up threshold is set per entity, and balances below it leave the automatic cycle. They remain visible in receivables, and you decide whether to write them off or claim them.",
    },
    {
      q: "The customer is also one of your suppliers.",
      r: "The account is flagged as reciprocal and leaves the automatic cycle. Offsetting is a decision for the finance department, never a follow-up sent on its own.",
    },
    {
      q: "The file has gone to litigation.",
      r: "The account switches to collection and all commercial follow-up stops, including the one already written. Documents, messages sent and acknowledgments are gathered in a file handed over to whoever you designate.",
    },
    {
      q: "The customer expressly asks for follow-ups to stop.",
      r: "The request takes the account out of scope and the note stays attached to its record. Only an authorized person can put it back, and the log keeps a trace of both decisions.",
    },
    {
      q: "The quote was accepted verbally, without anything in writing.",
      r: "The quote stays awaiting a reply and continues its cadence, since nothing confirms it. You record the verbal agreement, which stops the follow-up and opens tracking of the upcoming invoicing.",
    },
    {
      q: "The invoice is waiting for a purchase order at the customer's end.",
      r: "The reason for the block is recorded and the follow-up targets the department that must issue the order, not accounting. The delay count continues meanwhile, and stays readable.",
    },
  ],
};

export const ECHELLE: BlocEchelle = {
  etiquette: "At group scale",
  titre: "Several companies and several teams track the same receivables.",
  chapo:
    "When collection is handled by a credit department, across several companies and several markets.",
  cartes: [
    {
      icone: "users",
      titre: "One entity, one scope",
      texte:
        "Each company, subsidiary or site has its own receivables, customers and rules. The finance department reads the consolidated view, each collections officer their own portfolio.",
    },
    {
      icone: "route",
      titre: "Roles and delegations",
      texte:
        "Tracking, approval, disputes, administration: four distinct roles. A delegation covers an absence and ends on the planned date.",
    },
    {
      icone: "scale",
      titre: "Follow-up thresholds by amount",
      texte:
        "The amount and the step decide who approves: account manager, credit manager or finance department. Formal notice always requires explicit approval.",
    },
    {
      icone: "lock",
      titre: "An enforceable log",
      texte:
        "Follow-ups, suspensions, dispute decisions: everything goes into a log nobody can change, us included. The proof is dated.",
    },
    {
      icone: "landmark",
      titre: "A connection to the existing system",
      texte:
        "The agent reads your invoicing and payments where they are, spreadsheets included. Without a connector, the exchange goes through file drops or an API.",
    },
    {
      icone: "chart",
      titre: "Indicators by entity",
      texte:
        "Receivables, aged balance, average payment time and cash-in forecast, by company and consolidated. Dated export.",
    },
  ],
};
