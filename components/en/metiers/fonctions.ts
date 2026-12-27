/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/metiers/fonctions.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /metiers/<métier> — toutes les fonctions du métier (27/12/2026)

   Teo : « chaque page métier, pour ceux qu'on avait déjà à l'époque, est
   censée présenter toutes les features qu'on avait pour chaque SaaS ». La
   page n'en montrait que quatre cartes. Six métiers avaient leur logiciel :
   BTP, architectes, cabinets dentaires, loueurs de voitures, avocats et
   groupes. Le commerce de gros n'en a jamais eu ; celui des hôtels est resté
   un brief (docs/briefs-saas/ostelo-v2.md) : pas de liste pour ces deux-là.

   D'où vient chaque ligne : les grilles des anciennes pages
   (components/secteurs/<secteur>/) et les écrans de /espace2/<logiciel>,
   recoupés avec docs/verification/PROMESSES-ECRANS.md. N'est ici que ce que
   le logiciel faisait. Une promesse « sans back-end » de ce relevé n'y est
   pas, et une promesse « à reformuler » y est dans sa forme juste (livraison
   la veille de la pose, dommages comparés zone par zone, véhicule rappelé
   signalé et non retiré…). Pour en ajouter une, vérifier d'abord qu'elle existe.

   Second passage, le même jour : une quarantaine de fonctions manquaient
   encore, retrouvées dans les notes en tête de chaque écran
   (components/espace/<logiciel>). Huit fonctions au plus par sujet, et le
   premier sujet, ouvert d'office, reste court : la page ne s'allonge pas.

   Les noms des anciens logiciels ne se montrent pas (23/12/2026).
   ══════════════════════════════════════════════════════════════════════ */

export type Fonction = { nom: string; texte: string };
export type Sujet = { sujet: string; fonctions: Fonction[] };

export const FONCTIONS: Record<string, Sujet[]> = {
  btp: [
    {
      sujet: "Calls, emails and quotes",
      fonctions: [
        { nom: "Calls transcribed", texte: "Every call becomes a record: who, for which site, what was said and what is left to do." },
        { nom: "Emails filed by site", texte: "Customer and supplier emails join their site, with a reply for you to review." },
        { nom: "Photos and voice notes read", texte: "Your crews write as usual, by WhatsApp, text or email. Omega reads what they send." },
        { nom: "Quote dictated on site", texte: "You dictate on site. The quote comes out priced from your price library, for you to review before sending." },
        { nom: "Quote sent to the customer", texte: "The email is already written, with the quote attached. A quote with a missing price does not go out." },
        { nom: "Site feed", texte: "Messages, photos and voice notes join their site. Those that have not found theirs wait to one side." },
      ],
    },
    {
      sujet: "Extra work",
      fonctions: [
        { nom: "Work outside the quote spotted", texte: "Work that is not in the quote is spotted in your crews' photos and voice notes." },
        { nom: "Change orders at your prices", texte: "Each change order uses your unit prices and carries its dated photos." },
        { nom: "Signature on site", texte: "The customer signs on the crew leader's phone, before the work starts." },
        { nom: "Proof of signature", texte: "The signer's name, the time and the signature stay with the change order." },
        { nom: "Unsigned change orders tracked", texte: "Each one stays on the morning list until it is signed." },
      ],
    },
    {
      sujet: "Schedule and subcontractors",
      fonctions: [
        { nom: "Site calendar", texte: "All your sites on one timeline, with planned visits and everyone's answers." },
        { nom: "Confirmed two days ahead", texte: "Each subcontractor confirms their visit. No answer, and you know the day before at 5 pm." },
        { nom: "Replacements suggested", texte: "When someone does not answer, Omega suggests people from your directory." },
        { nom: "Trades rescheduled", texte: "One trade falls behind: you see what moves after it before you accept." },
        { nom: "Weather alert", texte: "Rain or frost ahead: a new order of work is suggested for the week." },
        { nom: "Directory and availability", texte: "Your contractors, their trades, their absences and their compliance certificate." },
        { nom: "Standing approval", texte: "You approve once, and confirmation requests go out without one-by-one approval." },
      ],
    },
    {
      sujet: "Supplies",
      fonctions: [
        { nom: "Orders taken from the quote", texte: "The quantities in the quote and the dates in the schedule say what to order, and when." },
        { nom: "Order deadline", texte: "It is counted back from installation day, with the supplier's lead time." },
        { nom: "Deliveries timed to installation", texte: "Each delivery is suggested for the day before installation. Nothing waits in the rain." },
        { nom: "Delivery notes compared", texte: "What is delivered is compared with the order. 25 m² of tiles are missing: it says so." },
        { nom: "Equipment to return", texte: "The lift or scaffolding left on site keeps its return date." },
      ],
    },
    {
      sujet: "Contract, progress bills, handover",
      fonctions: [
        { nom: "Contract checked line by line", texte: "The signed quote is imported, each line joins its trade, and each difference is accepted with its reason." },
        { nom: "Progress read from photos", texte: "The week's photos are the basis for the month-end progress bill." },
        { nom: "Progress bills", texte: "They are prepared trade by trade, and you review them before sending." },
        { nom: "Invoices by site", texte: "Every invoice sent or received is linked to its site and its trade." },
        { nom: "Handover certificate", texte: "With or without punch list items. It sets the dates for the retention and the final account." },
        { nom: "Punch list tracked", texte: "Each item is photographed and dated. Those outside the contract are priced separately." },
        { nom: "Retention and final account", texte: "The retention keeps its date, and the draft final account is prepared with its deadline." },
      ],
    },
    {
      sujet: "Margin and team",
      fonctions: [
        { nom: "Margin to date, trade by trade", texte: "Billing, purchases and hours for each trade, for those who can see prices." },
        { nom: "Hours logged", texte: "One box per day and per person, with an alert above legal working hours." },
        { nom: "Morning briefing for each person", texte: "Site supervisor, crew leader, office, owner: each gets their own list." },
        { nom: "Monthly briefing", texte: "Work spotted is compared with what was signed, then billed." },
        { nom: "Roles and permissions", texte: "You decide who approves a change order and who sees prices." },
        { nom: "Approval log", texte: "Who approved what, and at what time." },
        { nom: "Questions in plain language", texte: "“Who is coming to Jules-Ferry on Monday?” The answer comes from the site's messages, schedule and quote." },
        { nom: "Site summary", texte: "Everything Omega noted fits on one page, to read, print or keep as a PDF." },
      ],
    },
  ],

  architectes: [
    {
      sujet: "Permits and planning",
      fonctions: [
        { nom: "Permit calendar", texte: "Filing, review, tacit approval, posting and appeals: you know when work can start." },
        { nom: "Requests for documents", texte: "Each request from the town hall is dated, with the documents to provide and the time to answer." },
        { nom: "Permit documents PC1 to PC8 checked", texte: "The permit documents are compared with each other, and their areas with the application form." },
        { nom: "Zoning rules read from the address", texte: "Omega reads the zone and its rules, then works out which documents the permit will need." },
        { nom: "Easements and risks", texte: "Flooding, clay soil, earthquakes and listed buildings nearby, from the same address." },
        { nom: "Accessibility, public buildings, RE2020", texte: "Each point cites the article of the rule it relies on." },
      ],
    },
    {
      sujet: "Drawings and specifications",
      fonctions: [
        { nom: "Drawings cross-checked", texte: "Plans, sections and elevations are reviewed together. A changed dimension is found everywhere it appears." },
        { nom: "Drawings against the specifications", texte: "What the drawing says is compared with what the contract documents say." },
        { nom: "Takeoff against the price schedule", texte: "The drawing shows 412 m² of partitions, the price schedule plans for 360: the gap is noted." },
        { nom: "Proof for every point", texte: "The page, the two values read and the suggested correction. The architect decides." },
        { nom: "Checked again at each revision", texte: "Only new differences come up, even those nobody had announced." },
        { nom: "Engineers' base drawings", texte: "They are cross-checked with yours, at each version." },
        { nom: "Annotated PDF and Excel report", texte: "The points found come out in a separate document, trade by trade." },
        { nom: "Points ranked", texte: "Blocking, major or minor. The blocking ones come first." },
      ],
    },
    {
      sujet: "Contractors' bids",
      fonctions: [
        { nom: "Bid analysis", texte: "Each bid is lined up with the price schedule and compared with the others, line by line." },
        { nom: "Items left unpriced", texte: "They come up with the reservations, before the contract is awarded." },
        { nom: "Gaps with your estimate", texte: "An item far from your estimate is flagged, with its gap." },
        { nom: "Analysis report", texte: "It is ready to review, then to sign." },
        { nom: "Ten-year insurance checked", texte: "Activities covered, dates and ceiling are compared with the trade awarded." },
        { nom: "Comparable amounts", texte: "A forgotten item is counted at the median price of the other bids before ranking." },
      ],
    },
    {
      sujet: "Site follow-up",
      fonctions: [
        { nom: "Progress bills checked", texte: "Each one is compared with the contract, the previous one and the progress seen on site." },
        { nom: "Price revision, retention, penalties", texte: "The price revision, advance payment, retention and penalties are recalculated." },
        { nom: "Work orders", texte: "The effect of each one on the amount and the deadline is worked out." },
        { nom: "Product data approvals", texte: "Each data sheet is tracked until its review: no comments, with comments or rejected." },
        { nom: "Approval deadlines", texte: "Set from order lead times. A sheet still to review comes up ten days before." },
        { nom: "Questions tracked", texte: "A question to the contractor or the engineer stays open until it is answered." },
        { nom: "Site reports written", texte: "They are prepared from your visit notes." },
        { nom: "Points carried over at each visit", texte: "An open point comes back in the next report, with its age." },
      ],
    },
    {
      sujet: "Handover and warranties",
      fonctions: [
        { nom: "Punch list to the end", texte: "Each item is tracked until it is cleared, then until the first-year warranty ends." },
        { nom: "Complete as-built file", texte: "Documents missing from the as-built file are listed at handover." },
        { nom: "Ten-year liability defense file", texte: "Points raised, approvals and rejections, with the document and the date, exported in one go." },
        { nom: "Approval register", texte: "Each approval given keeps its date there." },
        { nom: "As-built documents requested", texte: "Each contractor is asked for what they still owe, until they answer." },
        { nom: "Ten-year insurance to renew", texte: "A reminder arrives thirty days before a certificate expires." },
      ],
    },
    {
      sujet: "Running the firm",
      fonctions: [
        { nom: "Fees and time spent", texte: "A phase that takes more time than planned comes up before the project ends." },
        { nom: "Mail to file", texte: "Mail from the planning office and contractors joins its project. The dates read in it are yours to confirm." },
        { nom: "Adjustable checks", texte: "You set the tolerances, and you pause a check when it is not useful." },
        { nom: "Decisions kept", texte: "You choose who decides. A point set aside does not come back at the next revision." },
        { nom: "Revision history", texte: "Every version of the file stays available." },
        { nom: "Everything to approve", texte: "Progress bills, approvals and punch lists for all your projects, sorted by deadline." },
      ],
    },
  ],

  "cabinets-dentaires": [
    {
      sujet: "The morning briefing",
      fonctions: [
        { nom: "Three decisions for today", texte: "The slot to save, the plan to schedule, the chair to fill, before the first patient." },
        { nom: "The assistant's list", texte: "Who to call, which lab to chase, which appointment to book, in order." },
        { nom: "Calls to try again", texte: "Patients who did not answer come back on the list, with the reason." },
        { nom: "Today's cancellations", texte: "A cancellation entered at 8 am comes up within minutes." },
        { nom: "Today's figures", texte: "Expected occupancy, free hours and last-minute cancellations." },
        { nom: "After the calls", texte: "An appointment noted as booked is confirmed when it appears in the practice's calendar." },
      ],
    },
    {
      sujet: "Slots and check-ups",
      fonctions: [
        { nom: "Slots to save", texte: "Each freed slot arrives with the patients who can take it." },
        { nom: "Your order of priority", texte: "An accepted plan, then the waiting list, then a check-up due. You set it." },
        { nom: "Length and preferences", texte: "The treatment, its length and the patient's known preferences are taken into account." },
        { nom: "Shared waiting list", texte: "One for the whole practice, with those in pain first." },
        { nom: "Check-ups due", texte: "Patients not seen for a year are matched with gaps in the calendar." },
        { nom: "Likely no-shows", texte: "Appointments at risk of being missed are flagged in advance." },
        { nom: "Left without an appointment", texte: "Patients seen this month with no next appointment are listed for a call." },
      ],
    },
    {
      sujet: "Plans and quotes",
      fonctions: [
        { nom: "Plans without an appointment", texte: "Signed quotes never scheduled come up, from the oldest to the newest." },
        { nom: "Insurer approvals", texte: "An approval received with no appointment after it is flagged." },
        { nom: "Quotes about to expire", texte: "You are told before you have to redo it and ask for approval again." },
        { nom: "Interrupted treatments", texte: "The session that was never booked comes up, with the last one done." },
        { nom: "Family to schedule", texte: "Relatives due for a visit are suggested at the same time." },
        { nom: "Dental chart", texte: "The procedures in a plan are shown tooth by tooth, with the patient's share." },
        { nom: "A slot for each plan", texte: "Up to three free slots, as long as the next session." },
      ],
    },
    {
      sujet: "Before the appointments",
      fonctions: [
        { nom: "Back from the lab", texte: "Work is checked two days before fitting." },
        { nom: "Implants in stock", texte: "The implant for each surgery this week is checked, with the right reference." },
        { nom: "Orthodontic approvals", texte: "An approval lasts only six months: a treatment that has not started is flagged." },
        { nom: "Orthodontic half-years", texte: "The next half-year that has not been booked comes up too." },
      ],
    },
    {
      sujet: "Chairs and team",
      fonctions: [
        { nom: "Load per chair", texte: "You see which chair sits idle, half-day by half-day." },
        { nom: "Calendar by chair", texte: "Today's appointments, one column per chair." },
        { nom: "Assistant away", texte: "Treatments to move to another chair are suggested." },
        { nom: "Empty half-days", texte: "Associates' empty half-days show up in advance." },
        { nom: "Long sessions in the wrong place", texte: "Without an assistant, or on a chair without the equipment: they are flagged with the reason." },
        { nom: "Targets per chair", texte: "Never per person, and only the owner sees them." },
        { nom: "Treatments to group", texte: "A chair open for one or two treatments: chairs that can take them are suggested." },
      ],
    },
    {
      sujet: "Management and access",
      fonctions: [
        { nom: "Weekly summary", texte: "One page for the owner or management." },
        { nom: "Rebooking rate", texte: "The share of patients who leave with their next appointment." },
        { nom: "Quote acceptance", texte: "What is signed, what is waiting and what to follow up." },
        { nom: "Several practices", texte: "One morning briefing per center, with the same rules everywhere." },
        { nom: "Access by role", texte: "Everyone sees what concerns them, and every access is logged." },
        { nom: "No message without approval", texte: "A patient only receives messages you have approved." },
        { nom: "Read only", texte: "Omega reads your dental software and never writes to it." },
        { nom: "Export of your data", texte: "The owner can export everything in one file, at any time." },
      ],
    },
  ],

  "location-de-voitures": [
    {
      sujet: "Pickups and returns",
      fonctions: [
        { nom: "Guided vehicle inspection", texte: "The agent follows the angles to photograph. A blurry photo is refused." },
        { nom: "Customer signature", texte: "They sign the inspection at pickup, then at return." },
        { nom: "Return compared with pickup", texte: "Damage is compared area by area, pickup and return photos side by side." },
        { nom: "Fuel, lateness, mileage", texte: "They are recorded at return and priced with the rest." },
        { nom: "Invoice from your price list", texte: "Each amount follows your price list and the contract's deductible." },
        { nom: "Agency approval", texte: "No invoice goes out until the agency has approved it." },
      ],
    },
    {
      sujet: "Payments and disputes",
      fonctions: [
        { nom: "Unpaid invoices", texte: "Each return invoice is tracked and followed up until it is paid." },
        { nom: "Deposits", texte: "Each one is tracked, from the hold at pickup to its release." },
        { nom: "Card disputes", texte: "Signed inspection, photos, price list and contract go out in a single file." },
        { nom: "Claims and recovery", texte: "From the accident report to the payment, with recovery for the days off the road." },
        { nom: "Damage without a photo", texte: "It is not billed. The screen says so before the proposal goes out." },
        { nom: "Credit notes", texte: "A credit note is requested from the invoice, and stays in the contract file." },
        { nom: "E-invoices", texte: "Each invoice's file is prepared, with whatever would get it rejected." },
      ],
    },
    {
      sujet: "Fleet and workshop",
      fonctions: [
        { nom: "Back on the road", texte: "Inspection, cleaning and charging start as soon as the car returns, with the time of the next pickup." },
        { nom: "Pickups at risk", texte: "The manager is told when a vehicle might not be ready." },
        { nom: "Servicing between two rentals", texte: "Services fit into the quiet spots in the schedule, and the workshop is told." },
        { nom: "Garage and body shop", texte: "Each vehicle off the road keeps its return date. If it is missing, a transfer is suggested." },
        { nom: "Recalls and roadworthiness tests", texte: "The vehicle concerned is flagged, with the bookings to move." },
        { nom: "Crit'Air sticker", texte: "There is a reminder at the counter, on the contract record." },
        { nom: "Issues assigned", texte: "Each issue noted at return goes to a named person." },
      ],
    },
    {
      sujet: "Fines and incidents",
      fonctions: [
        { nom: "Fines", texte: "Each notice finds its contract, and the driver is named within 45 days." },
        { nom: "Admin fees", texte: "They are charged back to the customer." },
        { nom: "Barrier-free tolls", texte: "Each toll is due within 72 hours, then charged back to the customer." },
        { nom: "Breakdowns and accidents", texte: "The file opens with the contract, and the tow truck is chosen from your list." },
        { nom: "Alerts before the deadline", texte: "For a fine, the agency is told ten days before, then three days before." },
      ],
    },
    {
      sujet: "Bookings",
      fonctions: [
        { nom: "Bookings at risk", texte: "Those that might not be honored come up before pickup." },
        { nom: "Upgrades", texte: "A better vehicle is free: the offer is suggested at the counter." },
        { nom: "Contracts to look at", texte: "Driver, history and claims: those that need a look are flagged." },
        { nom: "Idle vehicles", texte: "Those that may sit in the lot for three days, with what can be done." },
        { nom: "Transfers between agencies", texte: "They are grouped into a single trip, before the peak in demand." },
      ],
    },
    {
      sujet: "Fleet and management",
      fonctions: [
        { nom: "A record for each vehicle", texte: "Its revenue, its servicing, its days off the road and its resale value." },
        { nom: "Leaving the fleet", texte: "Sell, keep or renew: the timing and the channel are suggested, management approves." },
        { nom: "Fleet plan", texte: "What to buy, renew, sell or move next year, agency by agency." },
        { nom: "Figures by agency", texte: "Returns billed, back on the road, breakdowns, vehicles to retire." },
        { nom: "Review of twenty returns", texte: "Twenty past returns are reviewed to see what was never billed." },
        { nom: "Questions in plain language", texte: "“How many damaged returns were not billed this month?” The answer comes with its figures." },
        { nom: "Morning briefing by agency", texte: "The state of the lot and the decisions waiting, before the counter opens." },
        { nom: "Decision log", texte: "Each invoice, tow truck or sale approved keeps its author and its date." },
      ],
    },
  ],

  avocats: [
    {
      sujet: "Documents and facts",
      fonctions: [
        { nom: "Documents read", texte: "Pleadings, contracts, expert reports and official records are read, even scanned." },
        { nom: "Sourced timeline", texte: "Each fact is dated, summarized and linked to the page of its document." },
        { nom: "Contradictions", texte: "When two documents disagree, they are shown side by side." },
        { nom: "Exhibit list checked", texte: "Each claim is matched with the exhibits cited and their number (art. 768)." },
        { nom: "Exhibits never disclosed", texte: "An exhibit cited by opposing counsel and missing from the file is noted, with the request to send them." },
        { nom: "First read", texte: "Facts, claims, arguments and exhibits cited, document by document." },
        { nom: "Word and PDF export", texte: "The statement of facts comes out in the format you use." },
      ],
    },
    {
      sujet: "Procedure and deadlines",
      fonctions: [
        { nom: "Deadlines read in court notices", texte: "They are sorted from nearest to furthest, and you confirm them." },
        { nom: "Appeal deadlines", texte: "The deadline for filing is worked out, with the article it rests on." },
        { nom: "Notices to file", texte: "A notice that has not found its case waits for you in a list." },
        { nom: "Hearings", texte: "They are listed case by case and export to your calendar." },
        { nom: "Expert reviews", texte: "Deposit, meeting, draft report, comments and report: every date is tracked." },
        { nom: "Documents expected", texte: "What the client, the expert and opposing counsel still owe, with the follow-up date." },
        { nom: "List of exhibits to disclose", texte: "You choose the exhibits and their order. It comes out ready to print." },
      ],
    },
    {
      sujet: "Fees",
      fonctions: [
        { nom: "Fee agreements", texte: "Flat fee, time spent or retainer: each case follows its own." },
        { nom: "Flat fees exceeded", texte: "Time spent is compared with the agreement before the invoice." },
        { nom: "Time suggested for entry", texte: "Omega suggests times taken from the case. You correct them before keeping them." },
        { nom: "Fee invoices", texte: "They are prepared from approved time and come out as PDFs." },
        { nom: "Margin by case", texte: "What each case brings in, once time is counted." },
        { nom: "Advances", texte: "Requested, received, then deducted from the invoice." },
        { nom: "Unpaid invoices", texte: "Those more than thirty days old come up." },
        { nom: "Final detailed account", texte: "At the end of the case, it is drawn up from the time, the advances and the invoices." },
      ],
    },
    {
      sujet: "Running the firm",
      fonctions: [
        { nom: "Workload by lawyer", texte: "Everyone's cases and deadlines, on one page." },
        { nom: "Cases with no activity", texte: "Those where nothing has moved for thirty days." },
        { nom: "Similar cases", texte: "Disputes that look alike are grouped." },
        { nom: "Morning briefing", texte: "This week's deadlines and the action to take, before the first hearing." },
        { nom: "Fee table", texte: "Agreement, unbilled time and balance due: one line per case." },
      ],
    },
    {
      sujet: "Compliance",
      fonctions: [
        { nom: "Conflicts of interest", texte: "Each party is compared with the firm's cases, and your decision is kept." },
        { nom: "Anti-money laundering checks", texte: "Cases that fall under the rules are tracked, with the checks still to do." },
        { nom: "Restricted cases", texte: "A sensitive case is closed to the people you name." },
        { nom: "Closing", texte: "You keep the case export, then its documents are erased." },
      ],
    },
    {
      sujet: "Professional secrecy",
      fonctions: [
        { nom: "Cases chosen one by one", texte: "Omega reads only the ones you open to it." },
        { nom: "Documents encrypted", texte: "They are encrypted on your computer, before they leave it." },
        { nom: "No training", texte: "Your documents train no model, neither ours nor a supplier's." },
        { nom: "Access log", texte: "Who viewed which case, and on what date. It can be exported at any time." },
        { nom: "Read only", texte: "Omega writes nothing in your tools and sends nothing in your name." },
      ],
    },
  ],

  groupes: [
    {
      sujet: "The morning briefing",
      fonctions: [
        { nom: "Decisions by department", texte: "Finance, legal, operations: each sees what it has to decide today." },
        { nom: "The calculation and the document", texte: "Each suggestion arrives with what supports it." },
        { nom: "Approve, edit, refuse", texte: "Nothing goes out without approval from the department concerned." },
        { nom: "The chair's page", texte: "Each company's sales, cash and gaps, on a single page." },
        { nom: "Questions about the group", texte: "You ask Omega in plain language, and the answer cites its sources." },
      ],
    },
    {
      sujet: "Shared records",
      fonctions: [
        { nom: "One record per customer", texte: "Each company's codes are filed under a single name." },
        { nom: "Suppliers and items", texte: "Same idea: one record for the whole group, linked to each company's codes." },
        { nom: "Matches suggested", texte: "Two codes refer to the same customer: Omega shows why, a person confirms." },
        { nom: "Bank details", texte: "Two different IBANs for the same supplier are flagged before the records are merged." },
        { nom: "Export", texte: "The shared records can be exported whenever you like." },
        { nom: "Corrections approved", texte: "Rename, merge or split two records: each correction needs approval." },
      ],
    },
    {
      sujet: "Group finance",
      fonctions: [
        { nom: "Balance by customer", texte: "What a customer owes all your companies together, overdue included." },
        { nom: "Balance limits", texte: "A customer above the group's limit comes up." },
        { nom: "Accounts between your companies", texte: "What one owes the other is compared on both sides, and the gap is shown." },
        { nom: "Till sales", texte: "Store by store, compared with the week before." },
        { nom: "Cash below the floor", texte: "A company that falls below the limit you set comes up in the morning." },
        { nom: "Sales against target", texte: "Each company is compared with last year, on the same date, and with its target." },
      ],
    },
    {
      sujet: "Contracts and reports",
      fonctions: [
        { nom: "Contracts to end", texte: "The deadline before each automatic renewal is worked out from its notice period." },
        { nom: "A record for each contract", texte: "The company, the end date, the notice period and the decision made." },
        { nom: "Reports due", texte: "What each company owes its brands and its banks, by due date." },
        { nom: "Late reports", texte: "Received, late or missing, company by company." },
        { nom: "Shared service providers", texte: "You see that the same provider has three contracts in three companies." },
      ],
    },
    {
      sujet: "Damaged deliveries",
      fonctions: [
        { nom: "Claims to the carrier", texte: "Three days to write it: Omega counts and warns you." },
        { nom: "Photos of the damage", texte: "The packaging, the label and each damage stay with the delivery." },
        { nom: "Claim letter", texte: "It is ready, to review and then send by registered mail." },
        { nom: "The deadline for each type of transport", texte: "Road, international, sea or air: the countdown follows the rule for that transport." },
      ],
    },
    {
      sujet: "Sources and rules",
      fonctions: [
        { nom: "Read only", texte: "Omega reads your software, your tills and your spreadsheets without writing to them." },
        { nom: "Your IT team's approval", texte: "Each source is connected with their approval, and disconnected the same way." },
        { nom: "One rule for the group", texte: "A notice period, a deadline or a limit is written once and applies to every company." },
        { nom: "One company at a time", texte: "We start with one division, then the others join the same records." },
        { nom: "Log", texte: "Who approved what, and when." },
        { nom: "Automatic exports", texte: "Each software's exports are read as soon as they arrive, with nothing to type." },
      ],
    },
  ],
};
