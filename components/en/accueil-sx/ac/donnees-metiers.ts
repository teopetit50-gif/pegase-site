/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/donnees-metiers.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   L'accueil, « Omega connaît votre métier » (27/12/2026).

   Pour chaque métier de /metiers : la phrase, le menu du logiciel avec ses
   mots à lui, et un écran. Entreprises, noms et montants sont inventés.
   Trois dessins : un tableau, des barres d'avancement, un planning.
   ══════════════════════════════════════════════════════════════════════ */

export type Vue =
  | { type: "tableau"; colonnes: string[]; lignes: string[][]; total?: string[] }
  | { type: "barres"; lignes: { nom: string; note: string; part: number; valeur: string; alerte?: boolean }[] }
  | { type: "planning"; tetes: string[]; lignes: { nom: string; blocs: [de: number, a: number, texte: string, ton?: "creux" | "bleu"][] }[] };

export type MetierAccueil = {
  nom: string;
  texte: string;
  societe: string;
  menu: string[];
  titre: string;
  sousTitre: string;
  vue: Vue;
  omega: string;
};

export const METIERS_ACCUEIL: MetierAccueil[] = [
  {
    nom: "Construction",
    texte: "Progress billing, retentions, margin per site.",
    societe: "Rivière Masonry",
    menu: ["Sites", "Progress bills", "Retentions", "Subcontractors", "Quotes", "Purchasing", "Accounting"],
    titre: "Active sites",
    sousTitre: "4 sites, 1 progress bill to issue",
    vue: {
      type: "barres",
      lignes: [
        { nom: "Les Alizés Residence", note: "Progress bill no. 4 to issue", part: 68, valeur: "Margin 21%" },
        { nom: "Town school", note: "Progress bill no. 2 sent", part: 35, valeur: "Margin 18%" },
        { nom: "Villa Morel", note: "Retention due January 14", part: 100, valeur: "Margin 24%" },
        { nom: "Duval warehouse", note: "Concrete went up", part: 52, valeur: "Margin 9%", alerte: true },
      ],
    },
    omega: "The margin on the Duval warehouse has lost 6 points since the last concrete purchase.",
  },
  {
    nom: "Wholesale",
    texte: "A price list per customer, inbound shipments, thousands of items.",
    societe: "Laurent Depot",
    menu: ["Prices per customer", "Counter", "Inbound", "Inventory", "Quotes", "Purchasing", "Accounting"],
    titre: "Prices per customer",
    sousTitre: "Everyone has their own prices, at the counter and on the phone",
    vue: {
      type: "tableau",
      colonnes: ["Item", "Inventory", "Joseph Building", "Ramos Plumbing", "Bâti Services"],
      lignes: [
        ["Cement 35 kg", "120 bags", "€9.80", "€9.40", "€8.90"],
        ["Corrugated sheet 3 m", "18 sheets", "€24.50", "€24.50", "€22.90"],
        ["PVC pipe 100", "86 lengths", "€12.10", "€10.80", "€11.60"],
        ["Stainless screws 5 × 50", "340 boxes", "€7.20", "€7.60", "€6.90"],
        ["OSB panel 18 mm", "64 panels", "€21.30", "€22.00", "€20.40"],
      ],
    },
    omega: "The container lands Thursday, with 312 lines to check in. Corrugated sheet will be back in stock.",
  },
  {
    nom: "Hotels",
    texte: "Stays, extras, platform commissions.",
    societe: "Hôtel des Palmes",
    menu: ["Stays", "Rooms", "Extras", "Platforms", "Invoices", "Purchasing", "Accounting"],
    titre: "This week's stays",
    sousTitre: "Monday, January 12 to Sunday, January 18",
    vue: {
      type: "planning",
      tetes: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      lignes: [
        { nom: "101", blocs: [[0, 3, "Mr. & Mrs. Morel"], [4, 7, "Duval family"]] },
        { nom: "102", blocs: [[1, 5, "Rivage group"]] },
        { nom: "103", blocs: [[0, 2, "Ms. Girard"], [3, 7, "Mr. Lambert"]] },
        { nom: "104", blocs: [[0, 2, "Ms. Benali"], [2, 4, "To rebook", "creux"], [4, 7, "Mr. Roux"]] },
        { nom: "105", blocs: [[2, 6, "Martin family", "bleu"]] },
      ],
    },
    omega: "A cancellation frees room 104 on Wednesday and Thursday. Three guests are waiting for those dates.",
  },
  {
    nom: "Architects",
    texte: "Fees by phase, site visits, punch lists, permits.",
    societe: "Atelier Morel",
    menu: ["Projects", "Fees", "Site visits", "Punch list", "Permits", "Invoices", "Accounting"],
    titre: "Projects, phase by phase",
    sousTitre: "The invoice follows the approved phase",
    vue: {
      type: "planning",
      tetes: ["Jan", "Feb", "March", "Apr", "May", "Jun"],
      lignes: [
        { nom: "Rivière house", blocs: [[0, 2, "Permit filed", "bleu"], [2, 6, "Construction"]] },
        { nom: "Harbor nursery", blocs: [[0, 1, "Sketch"], [1, 4, "Schematic design"], [4, 6, "Permits", "creux"]] },
        { nom: "Girard loft", blocs: [[0, 4, "Construction"], [4, 5, "Punch list", "bleu"]] },
        { nom: "Town hall annex", blocs: [[1, 3, "Sketch"], [3, 6, "Schematic design", "creux"]] },
        { nom: "Villa Lambert", blocs: [[0, 2, "Schematic design"], [2, 5, "Permits"]] },
      ],
    },
    omega: "The nursery sketch is approved. The €4,200 fee invoice is ready.",
  },
  {
    nom: "Dentists",
    texte: "The schedule, treatment plans, slots to fill.",
    societe: "Lakeside Dental",
    menu: ["Calendar", "Treatment plans", "Quotes", "Payments", "Inventory", "Purchasing", "Accounting"],
    titre: "Thursday's schedule",
    sousTitre: "A slot just opened up",
    vue: {
      type: "planning",
      tetes: ["9 am", "10 am", "11 am", "2 pm", "3 pm", "4 pm"],
      lignes: [
        { nom: "Dr. Morel", blocs: [[0, 1, "Check-up"], [1, 3, "Crown"], [3, 5, "Implant", "bleu"], [5, 6, "Follow-up"]] },
        { nom: "Dr. Lambert", blocs: [[0, 2, "Care"], [2, 3, "Free", "creux"], [3, 6, "Denture"]] },
        { nom: "Dr. Girard", blocs: [[0, 3, "Bridge"], [3, 4, "Check-up"], [4, 6, "Care"]] },
        { nom: "Assistant", blocs: [[0, 2, "Scaling"], [2, 4, "X-ray"], [4, 6, "Scaling"]] },
      ],
    },
    omega: "Dr. Lambert's 11 am slot is free. Two patients wanted to come in sooner.",
  },
  {
    nom: "Lawyers",
    texte: "Cases, documents, deadlines, fees.",
    societe: "Girard Law",
    menu: ["Files", "Documents", "Deadlines", "Hearings", "Fees", "Invoices", "Accounting"],
    titre: "Cases to follow",
    sousTitre: "Sorted by nearest deadline",
    vue: {
      type: "tableau",
      colonnes: ["Case", "Next deadline", "Documents", "Fees"],
      lignes: [
        ["Duval v. Rivage", "Filing, January 9", "64 read", "€3,600"],
        ["Benali estate", "Hearing, January 15", "28 read", "€1,850"],
        ["Martin lease", "Reply, January 21", "12 read", "€900"],
        ["Roux dismissal", "Hearing, February 3", "41 read", "€2,400"],
        ["Lambert sale", "Signing, February 10", "37 read", "€5,200"],
      ],
    },
    omega: "Two documents in the Duval case disagree on the delivery date. See pages 14 and 52.",
  },
  {
    nom: "Car rental",
    texte: "Pickups, returns, photos, fines.",
    societe: "Harbor Rentals",
    menu: ["Vehicles", "Pickups", "Returns", "Photos", "Fines", "Invoices", "Accounting"],
    titre: "The fleet this week",
    sousTitre: "22 vehicles, 3 returns today",
    vue: {
      type: "planning",
      tetes: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      lignes: [
        { nom: "White Clio", blocs: [[0, 2, "Ms. Girard"], [2, 4, "To inspect", "bleu"], [4, 7, "Mr. Roux"]] },
        { nom: "Gray Yaris", blocs: [[0, 5, "Mr. & Mrs. Martin"], [5, 7, "Free", "creux"]] },
        { nom: "Black Duster", blocs: [[1, 7, "Benali family"]] },
        { nom: "Kangoo", blocs: [[0, 2, "Service", "creux"], [2, 6, "Bâti Services"]] },
        { nom: "Zoé", blocs: [[1, 3, "Ms. Lambert"], [4, 7, "Mr. Morel"]] },
      ],
    },
    omega: "A fine dated January 6 matches Ms. Lambert's contract. The letter is ready.",
  },
  {
    nom: "Company groups",
    texte: "Each company's books, and the whole group at a glance.",
    societe: "Rivage group",
    menu: ["Group view", "Companies", "Shared customers", "Contracts", "Cash flow", "To approve", "Accounting"],
    titre: "The group in December",
    sousTitre: "Three companies, each with its own books",
    vue: {
      type: "tableau",
      colonnes: ["Company", "Sales this month", "In the bank", "To approve"],
      lignes: [
        ["Rivage Distribution", "€412,000", "€96,400", "7"],
        ["Rivage Transport", "€128,500", "€31,200", "2"],
        ["Rivage Real Estate", "€46,000", "€58,900", "0"],
      ],
      total: ["The group", "€586,500", "€186,500", "9"],
    },
    omega: "Two companies buy from the same supplier at two different prices. The gap is 8%.",
  },
];
