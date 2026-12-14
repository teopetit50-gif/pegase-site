/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/capacites/reprise.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   RELOAD — catalogue de capacités, cas limites, échelle groupe (14/09/2026)

   Remplace les quatre tuiles de `CHIFFRES` sur la page (« 7 h 30 »,
   « 60 / 100 », « 1 seul », « Arrêt ») : quatre faits de conception, justes
   mais qui décrivent la machine au lieu de son étendue. Le graphique du
   même bloc, lui, RESTE sur la page — il montre ce que devient un fichier
   client que personne ne rappelle, et c'est le seul endroit où le coût de
   l'inaction se voit.

   La colonne `atteste` : voir l'en-tête de `types.ts`. Tout ce qui est à
   `false` est écrit et pas construit, à trancher avant tout partage.

   ── Recentrage du 15/09/2026 ────────────────────────────────────────────
   Les familles « Veille des marchés publics » et « Analyse d'une
   consultation » ont été retirées avec la moitié PUBLIQ du produit, et
   remplacées par les deux relances qui manquaient : « Échéances et
   renouvellements » et « Affaires restées en plan ».

   ⚠ TOUTES les lignes des deux familles neuves sont à `atteste: false`, et
   ce n'est pas de la prudence : elles relèvent du moteur CYCLE
   (`plans-et-decisions/galeres-metier-par-secteur.md` §28), qui n'est PAS
   construit. Seul REVIVE l'est, et c'est lui qui porte « Lecture du fichier
   client » et « Campagnes et cadence ». Ne pas passer une de ces lignes à
   `true` sans avoir vu le moteur tourner.
   ══════════════════════════════════════════════════════════════════════ */

import type { BlocCasLimites, BlocEchelle, Catalogue } from "@/lib/produits/capacites/types";

export const CATALOGUE: Catalogue = {
  etiquette: "The scope",
  titre: "Your inactive customers are spotted, then contacted again.",
  chapo:
    "The account that no longer orders, the service coming due again, the deal left hanging. What the agent reads, what it sets aside, what it leaves you to decide.",
  mention:
    "The agent reads your CRM, your invoicing history and your job records. Nothing else. It creates no appointments and commits to no price on your behalf.",
  familles: [
    {
      nom: "Reading the customer base",
      icone: "search",
      lignes: [
        { t: "The agent cross-references your invoicing history with your CRM's customer records.", atteste: true },
        { t: "Each account is ranked by the date of its last contact, beyond a threshold you set.", atteste: true },
        { t: "An account's usual purchase frequency is measured, then its drop-off detected.", atteste: false },
        { t: "Accounts are prioritized by expected value, not alphabetically.", atteste: false },
        { t: "Duplicate records are matched when two lines refer to the same customer.", atteste: false },
        { t: "Entities of the same customer group are grouped under a parent company.", atteste: false },
        { t: "A spreadsheet without a date column is used based on invoice dates.", atteste: false },
        { t: "Contracts and installed equipment are tracked until they come due.", atteste: false },
      ],
    },
    {
      nom: "Campaigns and cadence",
      icone: "megaphone",
      lignes: [
        { t: "Each message mentions the account's last service and how long it's been.", atteste: true },
        { t: "An account that doesn't reply receives a second message, then leaves the cycle.", atteste: true },
        { t: "Rules for tone and content are written in plain language, with no checkboxes.", atteste: true },
        { t: "An account receives two messages in total, at least three days apart.", atteste: true },
        { t: "A reply, even a negative one, stops the sequence and hands the conversation back to you.", atteste: true },
        { t: "Accounts already contacted by a sales rep are left out of the current wave.", atteste: false },
        { t: "Messages go out by email, from your company's mailbox.", atteste: true },
        { t: "Waves follow one another at the agreed pace, and each run leaves its report.", atteste: true },
      ],
    },
    {
      /* Moteur CYCLE (§28) — écrit, pas construit. Aucune ligne à `true`. */
      nom: "Due dates and renewals",
      icone: "calendar",
      lignes: [
        { t: "Periodic servicing, maintenance and inspections are tracked until they come due.", atteste: false },
        { t: "Each due date is calculated from the last recorded job.", atteste: false },
        { t: "The customer is notified the week before, not on the day it falls due.", atteste: false },
        { t: "A service already done elsewhere leaves the cycle as soon as the date is known.", atteste: false },
        { t: "Maintenance contracts lapsing for lack of renewal are flagged.", atteste: false },
        { t: "Installed equipment is linked to the account that operates it.", atteste: false },
        { t: "Equipment spread over several sites can be read site by site and consolidated.", atteste: false },
        { t: "Regulatory due dates are kept separate from commercial ones.", atteste: false },
      ],
    },
    {
      /* Moteur CYCLE (§28) — écrit, pas construit. Aucune ligne à `true`. */
      nom: "Deals left hanging",
      icone: "bell",
      lignes: [
        { t: "Orders that arrived and that no customer came to pick up are listed.", atteste: false },
        { t: "Completed jobs not collected are followed up after the delay you set.", atteste: false },
        { t: "Stock tied up by an order not picked up is costed.", atteste: false },
        { t: "A part ordered for an inactive account is linked to its record.", atteste: false },
        { t: "Deals closed with no follow-up are kept separate from those still pending.", atteste: false },
        { t: "An account followed up twice without a reply moves to a manual decision.", atteste: false },
        { t: "The pick-up reminder makes no mention of payment, which is the job of the agent that follows up quotes and invoices.", atteste: false },
        { t: "The warehouse sees in one list what's sitting idle and for how long.", atteste: false },
      ],
    },
    {
      nom: "Sales safeguards",
      icone: "shield",
      lignes: [
        { t: "An account handled directly by a sales rep is excluded from the automatic cycle.", atteste: false },
        { t: "The sales rep in charge takes back an account in a single click.", atteste: false },
        { t: "No price or lead time is put forward in a message unless you wrote it.", atteste: true },
        { t: "A request to stop means immediate and permanent removal from the cycle.", atteste: true },
        { t: "Exclusion lists are kept by account, by segment and by sales rep.", atteste: false },
        { t: "The agent stops on its own at the first doubt, and tells you.", atteste: true },
        { t: "Every message sent stays in the log, dated and available.", atteste: true },
      ],
    },
    {
      nom: "Reporting",
      icone: "chart",
      lignes: [
        { t: "The revenue put back into play can be read wave by wave.", atteste: false },
        { t: "Reactivated accounts are tracked until their first order.", atteste: false },
        { t: "Response rates are compared by segment, by channel and by message.", atteste: false },
        { t: "Services honored and orders picked up feed a tracking table.", atteste: false },
        { t: "Results can be read by entity, by site and consolidated.", atteste: false },
        { t: "Every table can be exported to a spreadsheet, on demand or on a fixed date.", atteste: false },
      ],
    },
  ],
};

export const CAS_LIMITES: BlocCasLimites = {
  etiquette: "The difficult cases",
  titre: "The cases that make reactivation harder.",
  chapo:
    "Twelve situations your sales reps know, and what the agent does with them. None is solved by writing anyway.",
  cas: [
    {
      q: "The account was already called last week by a sales rep.",
      r: "The last known contact is read before any outreach. If a recent exchange appears in your tools, the account leaves the current wave.",
    },
    {
      q: "The customer company has ceased trading.",
      r: "The message bounces and the account goes to verification. It doesn't go into any wave until its status is settled.",
    },
    {
      q: "The contact has left the company since the last order.",
      r: "The out-of-office reply is recognized and the account is flagged for reassignment. The agent doesn't guess the successor.",
    },
    {
      q: "The same group appears under three company names.",
      r: "The three records are matched under a parent entity. The outreach cap applies to the group, not to each line.",
    },
    {
      q: "The customer had their servicing done elsewhere last month.",
      r: "The due date is closed as soon as the date appears in your records. As long as there's no trace, the account stays pending and isn't followed up a second time.",
    },
    {
      q: "The ordered part has arrived, but the customer no longer replies.",
      r: "The account receives a pick-up reminder, then just one more after the delay you set. After that it moves to a manual decision, with the tied-up amount alongside.",
    },
    {
      q: "The account has an overdue invoice with you.",
      r: "It leaves the sales outreach wave, because a payment follow-up and a sales follow-up never cross. Collection is the job of the agent that follows up quotes and invoices, not this one.",
    },
    {
      q: "Two entities of the same group each have their own due date.",
      r: "Each entity keeps its due dates, because they concern separate equipment. The outreach cap, however, applies to the group.",
    },
    {
      q: "Your CRM export has no date column.",
      r: "Dates are reconstructed from the invoicing history. If nothing allows an account to be dated, it is shown separately.",
    },
    {
      q: "Two records clearly refer to the same customer.",
      r: "The match is suggested with the evidence behind it. The merge only happens after your agreement.",
    },
    {
      q: "The customer asked not to be contacted again.",
      r: "Removal is immediate and applies on every channel. Only someone on your team can put them back in the flow.",
    },
    {
      q: "A sales rep wants to take back an account in the middle of a wave.",
      r: "The account leaves the cycle on the spot, even if a message was prepared. The wave's history stays attached to the record.",
    },
  ],
};

export const ECHELLE: BlocEchelle = {
  etiquette: "At group scale",
  titre: "Several entities and several sales reps follow the same rule.",
  chapo:
    "When reactivation depends on a sales department, across several companies and several territories.",
  cartes: [
    {
      icone: "users",
      titre: "One entity, one scope",
      texte:
        "Each company, branch or territory has its own accounts and sales reps. Management reads the consolidated view, each branch manager their own.",
    },
    {
      icone: "handshake",
      titre: "Assigned accounts",
      texte:
        "Each account has its sales rep. Strategic accounts stay handled directly, outside the automatic cycle.",
    },
    {
      icone: "scale",
      titre: "Outreach rules",
      texte:
        "Cap per account, quarantine, excluded segments: settings, not habits. Every change is dated and attributed.",
    },
    {
      icone: "lock",
      titre: "An enforceable log",
      texte:
        "Messages, accounts set aside, removals: everything goes into a log nobody can change. You know what was said, to whom and when.",
    },
    {
      icone: "landmark",
      titre: "A connection to the existing system",
      texte:
        "The agent reads your CRM or your ERP, where your accounts live. Without a connector, the exchange goes through exports and file drops.",
    },
    {
      icone: "chart",
      titre: "Indicators by entity",
      texte:
        "Reactivated accounts, revenue put back into play, services honored and orders picked up, by entity and consolidated. Dated export.",
    },
  ],
};
