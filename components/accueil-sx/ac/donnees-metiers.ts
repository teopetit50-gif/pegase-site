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
    // en:retirer-debut
    nom: "BTP",
    // en:retirer-fin
    // en:ajouter nom: "Construction",
    texte: "Situations de travaux, retenues de garantie, marge par chantier.",
    societe: "Maçonnerie Rivière",
    // en:retirer-debut
    menu: ["Chantiers", "Situations", "Retenues de garantie", "Sous-traitants", "Devis", "Achats", "Comptabilité"],
    // en:retirer-fin
    // en:ajouter menu: ["Sites", "Progress bills", "Retentions", "Subcontractors", "Quotes", "Purchasing", "Accounting"],
    titre: "Chantiers en cours",
    sousTitre: "4 chantiers, 1 situation à facturer",
    vue: {
      type: "barres",
      lignes: [
        { nom: "Résidence Les Alizés", note: "Situation n° 4 à facturer", part: 68, valeur: "Marge 21 %" },
        { nom: "École du bourg", note: "Situation n° 2 envoyée", part: 35, valeur: "Marge 18 %" },
        { nom: "Villa Morel", note: "Retenue à libérer le 14 janvier", part: 100, valeur: "Marge 24 %" },
        { nom: "Entrepôt Duval", note: "Le béton a augmenté", part: 52, valeur: "Marge 9 %", alerte: true },
      ],
    },
    omega: "La marge de l'entrepôt Duval a perdu 6 points depuis le dernier achat de béton.",
  },
  {
    nom: "Commerce de gros",
    texte: "Un tarif par client, les arrivages, des milliers de références.",
    societe: "Dépôt Laurent",
    menu: ["Tarifs par client", "Comptoir", "Arrivages", "Stock", "Devis", "Achats", "Comptabilité"],
    titre: "Tarifs par client",
    sousTitre: "Chacun ses prix, au comptoir comme au téléphone",
    vue: {
      type: "tableau",
      colonnes: ["Référence", "Stock", "Joseph Bâtiment", "Plomberie Ramos", "Bâti Services"],
      lignes: [
        ["Ciment 35 kg", "120 sacs", "9,80 €", "9,40 €", "8,90 €"],
        ["Tôle ondulée 3 m", "18 tôles", "24,50 €", "24,50 €", "22,90 €"],
        ["Tube PVC 100", "86 barres", "12,10 €", "10,80 €", "11,60 €"],
        ["Vis inox 5 × 50", "340 boîtes", "7,20 €", "7,60 €", "6,90 €"],
        ["Panneau OSB 18 mm", "64 panneaux", "21,30 €", "22,00 €", "20,40 €"],
      ],
    },
    omega: "Le conteneur arrive jeudi, avec 312 lignes à pointer. La tôle sera de nouveau en stock.",
  },
  {
    nom: "Hôtels",
    texte: "Les séjours, les extras, les commissions des plateformes.",
    societe: "Hôtel des Palmes",
    menu: ["Séjours", "Chambres", "Extras", "Plateformes", "Factures", "Achats", "Comptabilité"],
    titre: "Séjours de la semaine",
    sousTitre: "Du lundi 12 au dimanche 18 janvier",
    vue: {
      type: "planning",
      tetes: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
      lignes: [
        { nom: "101", blocs: [[0, 3, "M. et Mme Morel"], [4, 7, "Famille Duval"]] },
        { nom: "102", blocs: [[1, 5, "Groupe Rivage"]] },
        { nom: "103", blocs: [[0, 2, "Mme Girard"], [3, 7, "M. Lambert"]] },
        { nom: "104", blocs: [[0, 2, "Mme Benali"], [2, 4, "À relouer", "creux"], [4, 7, "M. Roux"]] },
        { nom: "105", blocs: [[2, 6, "Famille Martin", "bleu"]] },
      ],
    },
    omega: "Une annulation libère la 104 mercredi et jeudi. Trois clients attendent ces dates.",
  },
  {
    nom: "Architectes",
    texte: "Les honoraires par phase, les visites, les réserves, les permis.",
    societe: "Atelier Morel",
    menu: ["Projets", "Honoraires", "Visites de chantier", "Réserves", "Permis", "Factures", "Comptabilité"],
    titre: "Les projets, phase par phase",
    sousTitre: "La facture suit la phase validée",
    vue: {
      type: "planning",
      tetes: ["Janv.", "Févr.", "Mars", "Avril", "Mai", "Juin"],
      lignes: [
        { nom: "Maison Rivière", blocs: [[0, 2, "Permis déposé", "bleu"], [2, 6, "Chantier"]] },
        { nom: "Crèche du port", blocs: [[0, 1, "Esquisse"], [1, 4, "Avant-projet"], [4, 6, "Permis", "creux"]] },
        { nom: "Loft Girard", blocs: [[0, 4, "Chantier"], [4, 5, "Réserves", "bleu"]] },
        { nom: "Mairie annexe", blocs: [[1, 3, "Esquisse"], [3, 6, "Avant-projet", "creux"]] },
        { nom: "Villa Lambert", blocs: [[0, 2, "Avant-projet"], [2, 5, "Permis"]] },
      ],
    },
    omega: "L'esquisse de la crèche est validée. La note d'honoraires de 4 200 € est prête.",
  },
  {
    nom: "Dentistes",
    texte: "L'agenda, les plans de traitement, les créneaux à remplir.",
    societe: "Cabinet du Lac",
    menu: ["Agenda", "Plans de traitement", "Devis", "Règlements", "Stock", "Achats", "Comptabilité"],
    titre: "L'agenda de jeudi",
    sousTitre: "Un créneau vient de se libérer",
    vue: {
      type: "planning",
      tetes: ["9 h", "10 h", "11 h", "14 h", "15 h", "16 h"],
      lignes: [
        { nom: "Dr Morel", blocs: [[0, 1, "Contrôle"], [1, 3, "Couronne"], [3, 5, "Implant", "bleu"], [5, 6, "Suivi"]] },
        { nom: "Dr Lambert", blocs: [[0, 2, "Soins"], [2, 3, "Libre", "creux"], [3, 6, "Prothèse"]] },
        { nom: "Dr Girard", blocs: [[0, 3, "Bridge"], [3, 4, "Contrôle"], [4, 6, "Soins"]] },
        { nom: "Assistante", blocs: [[0, 2, "Détartrage"], [2, 4, "Radio"], [4, 6, "Détartrage"]] },
      ],
    },
    omega: "Le créneau de 11 h du Dr Lambert est libre. Deux patients voulaient venir plus tôt.",
  },
  {
    nom: "Avocats",
    texte: "Les dossiers, les pièces, les délais, les honoraires.",
    societe: "Cabinet Girard",
    menu: ["Dossiers", "Pièces", "Délais", "Audiences", "Honoraires", "Factures", "Comptabilité"],
    titre: "Dossiers à suivre",
    sousTitre: "Rangés par délai le plus proche",
    vue: {
      type: "tableau",
      colonnes: ["Dossier", "Prochain délai", "Pièces", "Honoraires"],
      lignes: [
        ["Duval contre Rivage", "Conclusions, 9 janvier", "64 lues", "3 600 €"],
        ["Succession Benali", "Audience, 15 janvier", "28 lues", "1 850 €"],
        ["Bail Martin", "Réponse, 21 janvier", "12 lues", "900 €"],
        ["Licenciement Roux", "Audience, 3 février", "41 lues", "2 400 €"],
        ["Cession Lambert", "Signature, 10 février", "37 lues", "5 200 €"],
      ],
    },
    omega: "Deux pièces du dossier Duval se contredisent sur la date de livraison. Voir les pages 14 et 52.",
  },
  {
    nom: "Loueurs de voitures",
    texte: "Les départs, les retours, les photos, les amendes.",
    societe: "Agence du Port",
    menu: ["Véhicules", "Départs", "Retours", "Photos", "Amendes", "Factures", "Comptabilité"],
    titre: "Le parc cette semaine",
    sousTitre: "22 véhicules, 3 retours aujourd'hui",
    vue: {
      type: "planning",
      tetes: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
      lignes: [
        { nom: "Clio blanche", blocs: [[0, 2, "Mme Girard"], [2, 4, "À contrôler", "bleu"], [4, 7, "M. Roux"]] },
        { nom: "Yaris grise", blocs: [[0, 5, "M. et Mme Martin"], [5, 7, "Libre", "creux"]] },
        { nom: "Duster noir", blocs: [[1, 7, "Famille Benali"]] },
        { nom: "Kangoo", blocs: [[0, 2, "Entretien", "creux"], [2, 6, "Bâti Services"]] },
        { nom: "Zoé", blocs: [[1, 3, "Mme Lambert"], [4, 7, "M. Morel"]] },
      ],
    },
    omega: "Une amende du 6 janvier correspond au contrat de Mme Lambert. Le courrier est prêt.",
  },
  {
    nom: "Groupes de sociétés",
    texte: "Les comptes de chaque société, et l'ensemble d'un seul regard.",
    societe: "Groupe Rivage",
    menu: ["Vue du groupe", "Sociétés", "Clients communs", "Contrats", "Trésorerie", "À valider", "Comptabilité"],
    titre: "Le groupe en décembre",
    sousTitre: "Trois sociétés, chacune ses comptes",
    vue: {
      type: "tableau",
      colonnes: ["Société", "Ventes du mois", "En banque", "À valider"],
      lignes: [
        ["Rivage Distribution", "412 000 €", "96 400 €", "7"],
        ["Rivage Transport", "128 500 €", "31 200 €", "2"],
        ["Rivage Immobilier", "46 000 €", "58 900 €", "0"],
      ],
      total: ["Le groupe", "586 500 €", "186 500 €", "9"],
    },
    omega: "Deux sociétés achètent au même fournisseur à deux prix différents. L'écart est de 8 %.",
  },
];
