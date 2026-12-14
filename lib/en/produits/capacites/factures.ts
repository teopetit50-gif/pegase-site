/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/produits/capacites/factures.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   FILED — catalogue de capacités, cas limites, échelle groupe (14/09/2026)

   Remplace la bande `Chiffres` de la page (« 0 message envoyé en votre
   nom », « 1 boîte mail à brancher ») : quatre faits de fabrication, justes
   mais sans étendue. Le directeur administratif et financier d'un groupe
   ne se décide pas là-dessus, il se décide sur ce que le système couvre et
   sur ce qu'il fait des cas tordus.

   La colonne `atteste` : voir l'en-tête de `types.ts`. Tout ce qui est à
   `false` est écrit et pas construit, à trancher avant tout partage.
   ══════════════════════════════════════════════════════════════════════ */

import type { BlocCasLimites, BlocEchelle, Catalogue } from "@/lib/produits/capacites/types";

export const CATALOGUE: Catalogue = {
  etiquette: "The scope",
  titre: "Everything the agent takes care of.",
  chapo:
    "A supplier invoice goes through six steps before entering the accounts. Here's what the agent handles at each one, including when the document arrives in bad shape.",
  mention:
    "The scope is set at installation: an organization only turns on what its departments need, and the checks stay active whatever the settings.",
  familles: [
    {
      nom: "Intake and reading",
      icone: "inbox",
      lignes: [
        { t: "A dedicated address receives the documents, and the sender is carried over onto the purchase line.", atteste: true },
        { t: "PDF invoices are read the same way, whether native or scanned.", atteste: true },
        { t: "A message without a readable attachment goes to exceptions; it is never filed by guesswork.", atteste: true },
        { t: "A file containing several invoices is split document by document.", atteste: true },
        { t: "Handwritten invoices and till receipts are read and linked.", atteste: false },
        { t: "Structured Factur-X, UBL and CII formats are received and read as they are.", atteste: false },
        { t: "A batch upload arrives from a shared folder or a file transfer.", atteste: false },
        { t: "A history covering several financial years is brought over in one go at installation.", atteste: false },
      ],
    },
    {
      nom: "What is extracted",
      icone: "scan",
      lignes: [
        { t: "The header: supplier, document number, issue date and due date.", atteste: true },
        { t: "The detail lines: description, quantity, unit price and discount.", atteste: false },
        { t: "Multi-rate VAT, reverse charge, exemption and VAT on invoicing basis.", atteste: false },
        { t: "The currency, the exchange rate and the euro equivalent on the issue date.", atteste: false },
        { t: "The order, delivery note and contract references quoted on the document.", atteste: false },
        { t: "The purchase category and a summary of the document, produced on reading.", atteste: true },
        { t: "Early-payment discount, late-payment penalty and fixed recovery fee mentions.", atteste: false },
      ],
    },
    {
      nom: "Checks before filing",
      icone: "shield",
      lignes: [
        { t: "The net total, VAT and gross total are cross-checked at the foot of the invoice.", atteste: true },
        { t: "Duplicates are detected, even when the file has been renamed or rescanned.", atteste: true },
        { t: "A change of bank details at a known supplier triggers an alert.", atteste: false },
        { t: "The EU VAT number and the SIREN number are checked before filing.", atteste: false },
        { t: "The order, the receipt and the invoice are matched before any approval.", atteste: false },
        { t: "A price or quantity difference from the order is flagged, not absorbed.", atteste: false },
        { t: "A document with missing fields or a zero total is put on hold, never filed.", atteste: true },
        { t: "A document received after closing is directed to the next financial year, with a note.", atteste: false },
      ],
    },
    {
      nom: "Approval flow",
      icone: "route",
      lignes: [
        { t: "Approval follows the amount, the cost center and the company concerned.", atteste: false },
        { t: "Above a threshold you set, two separate approvals are required.", atteste: false },
        { t: "An approval delegation is set for an absence, with its end date.", atteste: false },
        { t: "An approver who hasn't replied is reminded, then the document goes up a level.", atteste: false },
        { t: "The comment, the attachment and the reason for rejection stay attached to the invoice.", atteste: false },
        { t: "The person who enters and the person who approves cannot be the same.", atteste: false },
      ],
    },
    {
      nom: "Accounting and archiving",
      icone: "calculator",
      lignes: [
        { t: "Cost allocation is learned from your past entries, supplier by supplier.", atteste: false },
        { t: "Each document is assigned to the chart of accounts and cost center that carry it.", atteste: false },
        { t: "Every document read is written to your space, with its supplier and category.", atteste: true },
        { t: "Filed documents are added to a table that nothing modifies afterwards.", atteste: true },
        { t: "Recurring charges produce their subscription entries without re-entry.", atteste: false },
        { t: "Archiving has evidential value, and the audit trail can always be reconstructed.", atteste: false },
        { t: "The log of received documents is numbered continuously and can't be modified.", atteste: false },
      ],
    },
    {
      nom: "Reporting",
      icone: "chart",
      lignes: [
        { t: "The month's committed spend can be read by supplier, by company and by cost center.", atteste: false },
        { t: "The supplier payment schedule gives the cash-out forecast at thirty and sixty days.", atteste: false },
        { t: "Average processing time is measured from receipt to filing.", atteste: false },
        { t: "Blocked, disputed or pending-approval documents are counted continuously.", atteste: false },
        { t: "Every table can be exported to a spreadsheet, on demand or on a fixed date.", atteste: false },
      ],
    },
  ],
};

export const CAS_LIMITES: BlocCasLimites = {
  etiquette: "The tricky cases",
  titre: "What really happens in accounts payable.",
  chapo:
    "Twelve situations your teams know, and what the agent does with them. None is solved by filing the document anyway.",
  cas: [
    {
      q: "The supplier sends their invoice from a personal address.",
      r: "The document is handled like the others, and the sending address is carried over as is onto the purchase line. The content of the invoice decides the supplier, not the sender.",
    },
    {
      q: "The supplier didn't put a number on their invoice.",
      r: "The document goes to exceptions for a missing field. Without a number, no duplicate check holds, and an invoice paid twice is discovered on the bank statement.",
    },
    {
      q: "The amount is in the body of the message, the attachment is empty.",
      r: "The message goes to exceptions with a note, and nobody files it by guesswork. You know an invoice arrived without its document, and you ask for it.",
    },
    {
      q: "The supplier sends a photo instead of a PDF.",
      r: "The document goes to exceptions rather than being guessed. An amount misread enters the accounts and is only discovered at year-end: that's the risk this refusal rules out.",
    },
    {
      q: "The invoice totals don't add up.",
      r: "Filing stops as soon as the difference between net, VAT and total exceeds five cents. The document waits for a human check rather than going in with a wrong amount.",
    },
    {
      q: "The invoice is in another currency.",
      r: "Amounts are read as they appear on the document, without conversion. The euro equivalent remains your accounting team's job.",
    },
    {
      q: "The invoice carries an unusual VAT rate.",
      r: "The check covers consistency between net, VAT and total, whatever the rate. An unusual rate gets through if it adds up, and stops otherwise.",
    },
    {
      q: "The same invoice arrives twice, through two different channels.",
      r: "The duplicate is recognized even after renaming or rescanning. The second copy is discarded and remains available.",
    },
    {
      q: "A single file contains several invoices.",
      r: "Each invoice becomes a separate document, with its own reading and its own checks. The original file stays attached to each one, so you know where it came from.",
    },
    {
      q: "The invoice total is zero.",
      r: "The document is put on hold. A zero total almost always comes from a failed reading, and filing it would mean losing the invoice.",
    },
    {
      q: "The supplier doesn't exist in your accounts yet.",
      r: "The document is read, then put on hold with the name read on the invoice: a person confirms this supplier once, and their following invoices go through on their own. The agent writes nothing to your chart of accounts.",
    },
    {
      q: "The document arrives long after its issue date.",
      r: "It is filed with both dates, the invoice date and the date received. The gap is visible, and it's up to your accounting team to decide the financial year.",
    },
  ],
};

export const ECHELLE: BlocEchelle = {
  etiquette: "At group scale",
  titre: "Several companies and several approvers share a single flow.",
  chapo:
    "What changes when accounts payable is no longer handled by one person but by a department, across several entities.",
  cartes: [
    {
      icone: "users",
      titre: "One entity, one scope",
      texte:
        "Each company, site or subsidiary has its own space, suppliers and chart of accounts. A finance department reads the consolidated view; a site accountant only sees their own.",
    },
    {
      icone: "route",
      titre: "Roles and delegations",
      texte:
        "Entry, approval, posting and administration are four distinct roles. A delegation is set for an absence and expires on the planned date.",
    },
    {
      icone: "scale",
      titre: "Approval thresholds by amount",
      texte:
        "The amount decides the flow: single approval, double approval, management sign-off. The threshold is a setting, and its history stays readable.",
    },
    {
      icone: "lock",
      titre: "An enforceable log",
      texte:
        "Every reading, every decision and every export goes into a log that can't be modified, not even by us. That's what an auditor asks for.",
    },
    {
      icone: "landmark",
      titre: "A connection to the existing system",
      texte:
        "The agent reads and writes in your accounting and business tools. Where a connector is missing, the exchange goes through file drops or an application programming interface.",
    },
    {
      icone: "chart",
      titre: "Indicators by entity",
      texte:
        "Committed spend, processing time, blocked documents and cash-out forecast can be read by company and consolidated, with a dated export.",
    },
  ],
};
