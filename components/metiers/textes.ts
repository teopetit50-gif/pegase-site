/* ══════════════════════════════════════════════════════════════════════
   /metiers — les textes (19/12/2026)

   Une seule page « Métiers », un sélecteur qui change le contenu (Teo,
   19/12). Trois métiers au lancement : commerce de gros et quincaillerie,
   BTP, architectes. Le visiteur doit voir qu'il a Omega, plus ce que son
   métier demande. Le bouton principal mène à l'appel offert d'une heure.
   Les sections suivent le gabarit Relay (acheté par Teo le 19/12) ; ses
   témoignages, chiffres et prix ne sont pas repris (règles du site) : leur
   place porte la journée type et les trois étapes du démarrage.
   Ajouter un métier = ajouter une entrée à METIERS.

   19/12/2026, le soir — textes repris à la manière de Scale AI : un seul
   bouton, « Réserver un appel » ; la rassurance (seuil, validation,
   données) dite une seule fois, dans les questions ; le prix ne se dit
   que sur /tarifs.

   23/12/2026 — chaque métier a sa vraie page. Les trois partageaient 55
   phrases sur 77 et le même grand titre : Google n'en gardait qu'une.
   Chacune a maintenant son grand titre, son chapô et ses questions ; ce qui
   est commun (les dix-neuf modules détaillés, le démarrage) ne vit plus que
   sur /metiers, qui présente les trois métiers côte à côte. Les boutons
   mènent au formulaire de l'appel d'une heure (/reserver-un-audit).
   ══════════════════════════════════════════════════════════════════════ */

export const RESERVER = "/reserver-un-audit";
export const SUR_MESURE = "/sur-mesure";

export const COMMUN = {
  pastille: "Métiers",
  titre: "Omega, réglé pour votre métier.",
  suite: "Le même ERX, plus ce que votre métier demande.",
  texte:
    "Omega est un logiciel de gestion réglé pour votre métier : ses modules partagent les mêmes données, et des agents IA y font le travail qui revient.",
  bouton: "Réserver un appel",
  choisir: "Votre métier",
  liste: {
    sourcil: "Votre métier",
    titre: "Trois métiers, déjà réglés.",
    suite: "Chacun avec ses écrans, ses mots et ses règles.",
    lien: "Voir la page",
  },
  court: {
    sourcil: "Le reste de votre gestion",
    titre: "Tous les autres modules sont là aussi.",
    suite: "Sur les mêmes données, pour toute l'entreprise.",
    lien: "Ce que fait chaque module",
  },
  absent: "Votre métier n'est pas dans la liste ? Omega se règle pour toute entreprise.",
  socle: {
    sourcil: "Pour toute entreprise",
    titre: "Ce que reçoit toute entreprise.",
    suite: "Tous les modules de votre gestion, et des agents qui font le travail répétitif.",
    /* 20/12/2026 (Teo : « l'entreprise a beaucoup plus que 6 modules ») —
       les modules de l'ERX réel de Yacer (relevé du 12/12), plus le stock. */
    /* 21/12/2026 : recalé sur « Omega pour la formation » (Yacer, tiré du code) ;
       Chantiers, Interventions et Assistant ajoutés, les modules fusionnés chez lui
       gardés séparés à la demande de Teo. */
    cases: [
      { nom: "Clients", etiquette: "Fiches", texte: "Chaque client a sa fiche : ses devis, ses factures, ses échanges et ce qu'il vous doit." },
      { nom: "Ventes", etiquette: "Devis · signature", texte: "Devis, commandes et factures au même endroit. Le devis se signe en ligne, avec un code reçu par SMS." },
      { nom: "Chantiers", etiquette: "Situations", texte: "Marchés, situations de travaux, retenues de garantie et sous-traitance, chantier par chantier." },
      { nom: "Achats", etiquette: "Commandes", texte: "Chaque facture fournisseur reçue est lue, ses doublons repérés et son écriture préparée." },
      { nom: "Paiements", etiquette: "Fournisseurs", texte: "Les factures à payer sont prêtes à leur échéance, avec leur pièce." },
      { nom: "Stock", etiquette: "Quantités", texte: "Les quantités suivent chaque vente et chaque arrivage." },
      { nom: "Production", etiquette: "Fabrication", texte: "Votre fabrication se suit en lien avec le stock." },
      { nom: "Banque", etiquette: "Rapprochement", texte: "Vos relevés arrivent seuls chaque jour, et chaque paiement est rapproché de sa facture." },
      { nom: "Trésorerie", etiquette: "Prévisions", texte: "Ce qui va entrer et ce qui va sortir, semaine par semaine." },
      { nom: "Encaissements", etiquette: "Règlements", texte: "Chaque règlement reçu est affecté à la bonne facture." },
      { nom: "Recouvrement", etiquette: "Relances", texte: "Les factures en retard sont relancées, du rappel courtois à la mise en demeure." },
      { nom: "Comptabilité", etiquette: "Écritures · TVA", texte: "Écritures, TVA, FEC et clôture se préparent depuis vos ventes, vos achats et votre banque." },
      { nom: "Immobilisations", etiquette: "Amortissements", texte: "Vos biens sont suivis et amortis, année après année." },
      { nom: "Documents", etiquette: "Pièces", texte: "Chaque pièce est rangée par dossier et par client, et chaque dépôt est tracé." },
      { nom: "Boîte de réception", etiquette: "Courriels", texte: "Chaque courriel arrive trié, avec une réponse prête à partir d'un clic." },
      { nom: "Interventions", etiquette: "Terrain", texte: "Parc d'équipements, contrats d'entretien, planning et bons d'intervention sur téléphone." },
      { nom: "Assistant", etiquette: "Questions", texte: "Vous posez une question sur vos chiffres en français, Omega répond depuis vos données." },
      { nom: "Reprise des données", etiquette: "Ancien logiciel", texte: "Vos clients, votre balance et vos immobilisations sont repris de votre logiciel actuel." },
      { nom: "Journal d'activité", etiquette: "Traçabilité", texte: "Chaque action, d'un agent ou d'une personne, est inscrite avec sa date." },
    ],
  },
  journee: { sourcil: "Une journée", jour: "Aujourd'hui" },
  demarrer: {
    sourcil: "Démarrer",
    titre: "Démarrer avec Omega.",
    suite: "Trois étapes, dont la première se fait sur cette page.",
    etapes: [
      {
        titre: "Vous choisissez votre métier",
        texte: "En haut de cette page. S'il n'y figure pas, dites-le-nous pendant l'appel.",
      },
      {
        titre: "Un appel d'une heure, offert",
        texte: "Nous regardons avec vous ce qu'Omega change chez vous, sur vos propres cas.",
      },
      {
        titre: "Nous installons Omega chez vous",
        texte: "Après une visite sur place, Omega est réglé pour votre métier, avec vos données.",
      },
    ],
    surMesure: "Un besoin que cette page ne montre pas ?",
    surMesureLien: "Nous le construisons sur mesure.",
  },
  faq: {
    titre: "Vos questions, nos réponses.",
    questions: [
      {
        q: "Faut-il quitter notre logiciel actuel ?",
        r: "Non. Omega s'installe aussi à côté du logiciel que vous gardez. Nous décidons ensemble de ce qu'il reprend.",
      },
      {
        q: "Qui décide de ce qui part ?",
        r: "Vous. Sous le seuil que vous réglez, l'envoi part seul ; au-dessus, une personne valide. Vos données restent à Paris, chiffrées.",
      },
      {
        q: "Mon métier n'est pas dans la liste ?",
        r: "Omega se règle pour toute entreprise. Ce que votre métier demande en plus, nous le construisons.",
      },
      {
        q: "Faut-il installer un logiciel sur nos postes ?",
        r: "Non. Omega s'ouvre dans votre navigateur, sur ordinateur comme sur téléphone.",
      },
    ],
  },
  appel: {
    sourcil: "Appel offert",
    titre: "Tout commence par un appel. Une heure, offerte.",
    texte: "Vous nous racontez votre journée. Nous repartons avec les premières tâches à confier aux agents.",
  },
};

/* ── Le tableau de bord du haut : celui de l'accueil, au contenu du métier ── */
export type Ligne = {
  initiales: string;
  fond: string;
  nom: string;
  piece: string;
  montant: string;
  reste: string;
  statut: string;
  alerte?: boolean;
  coche?: boolean;
};
export type Tableau = {
  titre: string;
  filtre: string;
  colonnes: [string, string, string, string, string];
  lignes: Ligne[];
  resume: string;
  voir: string;
  valider: string;
};

/* ── Les quatre cartes « en plus pour votre métier » (gabarit Relay) ── */
export type Colonnes = { colonnes: { nom: string; cartes: { nom: string; note: string }[] }[] };
export type Fil = { lignes: { titre: string; note: string; quand: string }[] };
export type Regle = { etapes: [string, string, string] };
export type Barres = { titre: string; lignes: { nom: string; part: number; note: string; alerte?: boolean }[] };

export type Metier = {
  slug: string;
  choix: string;
  /** « En plus pour … » */
  pour: string;
  /** 23/12 — le grand titre de la page du métier, sa suite et son chapô */
  h1: string;
  texte: string;
  chapo: string;
  /** le titre et le résumé qu'affiche Google (lib/seo.ts) */
  seo: { titre: string; court: boolean; resume: string };
  /** la phrase de sa carte sur /metiers */
  carte: string;
  /** le titre de la section de l'écran, et sa suite */
  ecran: { titre: string; suite: string };
  tableau: Tableau;
  enPlus: {
    a: { titre: string; texte: string } & Colonnes;
    b: { titre: string; texte: string } & Fil;
    c: { titre: string; texte: string } & Regle;
    d: { titre: string; texte: string } & Barres;
  };
  journee: { titre: string; texte: string; moments: { heure: string; titre: string; texte: string }[] };
  /** les questions du métier ; « Qui décide de ce qui part ? » s'y ajoute (COMMUN.faq) */
  faq: { titre: string; questions: { q: string; r: string }[] };
};

const VERT = "#5b6b53";
const BRUN = "#8a6a4f";
const BLEU = "#4f6680";
const ROSE = "#8a5566";
const GRIS = "#6b6b66";

export const METIERS: Metier[] = [
  {
    slug: "commerce-de-gros",
    choix: "Commerce de gros et quincaillerie",
    pour: "le commerce de gros",
    h1: "Le logiciel de gestion des grossistes et des quincailleries.",
    chapo:
      "Omega réunit le comptoir, les achats, le stock et la comptabilité. Chaque client a ses tarifs, chaque arrivage entre en stock, et les clients qui ne commandent plus vous sont signalés.",
    seo: {
      titre: "Logiciel de gestion pour grossiste et quincaillerie",
      court: true,
      resume:
        "Tarifs par client, arrivages, stock du comptoir, clients qui ne commandent plus : Omega est réglé pour les grossistes et les quincailleries.",
    },
    carte: "Le comptoir, les arrivages, les tarifs par client et des milliers de références en stock.",
    texte: "Le comptoir, les arrivages et des milliers de références, dans le même ERX que votre comptabilité.",
    ecran: {
      titre: "Un matin au dépôt.",
      suite: "Les devis du comptoir sont prêts. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Devis du comptoir",
      filtre: "Tous les artisans",
      colonnes: ["Client", "Pièce", "Montant", "Remise", "Statut"],
      lignes: [
        { initiales: "ML", fond: VERT, nom: "Menuiserie Laurent", piece: "Devis · 42 réf.", montant: "3 180 €", reste: "8 %", statut: "Prêt" },
        { initiales: "PR", fond: BLEU, nom: "Plomberie Ramos", piece: "Devis · 17 réf.", montant: "1 240 €", reste: "5 %", statut: "Prêt" },
        { initiales: "JB", fond: BRUN, nom: "Joseph Bâtiment", piece: "Devis · 64 réf.", montant: "7 920 €", reste: "10 %", statut: "Stock à vérifier", alerte: true, coche: true },
        { initiales: "EH", fond: ROSE, nom: "Électricité Hugues", piece: "Devis · 23 réf.", montant: "2 310 €", reste: "5 %", statut: "Prêt" },
        { initiales: "CM", fond: GRIS, nom: "Carrelages Marie", piece: "Devis · 31 réf.", montant: "4 060 €", reste: "12 %", statut: "Remise inhabituelle", alerte: true, coche: true },
        { initiales: "TM", fond: VERT, nom: "Terrassement Marc", piece: "Devis · 9 réf.", montant: "980 €", reste: "3 %", statut: "Prêt" },
        { initiales: "AR", fond: BLEU, nom: "Atelier Rosier", piece: "Devis · 12 réf.", montant: "1 560 €", reste: "5 %", statut: "Prêt" },
        { initiales: "BS", fond: BRUN, nom: "Bâti Services", piece: "Devis · 28 réf.", montant: "3 740 €", reste: "8 %", statut: "Prêt" },
      ],
      resume:
        "Deux devis demandent un regard. Joseph Bâtiment commande plus que ce que le dépôt a en stock, et la remise de Carrelages Marie dépasse son tarif habituel.",
      voir: "Voir les 2 devis",
      valider: "Envoyer les devis",
    },
    enPlus: {
      a: {
        titre: "Comptoir et devis aux artisans",
        texte: "Chaque devis du comptoir suit son chemin, du premier prix à la livraison.",
        colonnes: [
          { nom: "Devis", cartes: [{ nom: "Menuiserie Laurent", note: "3,2 k€" }, { nom: "Atelier Rosier", note: "1,6 k€" }] },
          { nom: "Accepté", cartes: [{ nom: "Plomberie Ramos", note: "1,2 k€" }, { nom: "Bâti Services", note: "3,7 k€" }] },
          { nom: "Préparé", cartes: [{ nom: "Joseph Bâtiment", note: "7,9 k€" }] },
          { nom: "Livré", cartes: [{ nom: "Carrelages Marie", note: "4,1 k€" }, { nom: "Terrassement Marc", note: "0,9 k€" }] },
        ],
      },
      b: {
        titre: "Arrivages et achats fournisseurs",
        texte: "Le conteneur arrive : les quantités entrent en stock, les écarts partent au fournisseur.",
        lignes: [
          { titre: "Conteneur reçu", note: "312 lignes pointées", quand: "8 h" },
          { titre: "2 écarts trouvés", note: "Signalés au fournisseur", quand: "9 h" },
          { titre: "Stock à jour", note: "Prix de revient recalculé", quand: "10 h" },
        ],
      },
      c: {
        titre: "Tarifs par client",
        texte: "Chaque artisan a ses prix. Ils s'appliquent tout seuls, au comptoir comme au téléphone.",
        etapes: ["Un artisan passe au comptoir", "Ses tarifs s'appliquent au devis", "Le devis part avec ses remises"],
      },
      d: {
        titre: "Stock de milliers de références",
        texte: "Vous voyez ce qui reste, ce qui arrive et ce qu'il faut recommander, référence par référence.",
        lignes: [
          { nom: "Ciment 35 kg", part: 72, note: "120 sacs" },
          { nom: "Tôle ondulée 3 m", part: 18, note: "À recommander", alerte: true },
          { nom: "Tube PVC 100", part: 55, note: "86 barres" },
          { nom: "Vis inox 5×50", part: 34, note: "Arrive jeudi" },
        ],
      },
    },
    journee: {
      titre: "Une journée au dépôt",
      texte: "Quatre moments, du comptoir aux clients qui ne commandent plus.",
      moments: [
        {
          heure: "7 h 30",
          titre: "Au comptoir",
          texte: "Un artisan demande un devis pour son chantier. Le vendeur le prépare avec les tarifs de ce client et le stock réel du dépôt.",
        },
        {
          heure: "11 h",
          titre: "Les arrivages",
          texte: "Le conteneur est arrivé. Les quantités reçues entrent en stock, et les écarts avec la commande sont signalés au fournisseur.",
        },
        {
          heure: "16 h",
          titre: "Les impayés",
          texte: "Omega relance les clients en retard, chacun avec son relevé, et prévient le dirigeant pour les gros montants.",
        },
        {
          heure: "17 h",
          titre: "Les clients silencieux",
          texte: "Trois artisans réguliers n'ont rien commandé depuis deux mois. Omega les signale et prépare un message pour chacun.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un grossiste.",
      questions: [
        {
          q: "Que se passe-t-il à l'arrivée d'un conteneur ?",
          r: "Les quantités reçues entrent en stock et le prix de revient est recalculé. Les écarts avec la commande sont signalés au fournisseur.",
        },
        {
          q: "Peut-on garder un tarif différent pour chaque client ?",
          r: "Oui. Ses prix et ses remises s'appliquent au comptoir, au téléphone et sur ses devis.",
        },
        {
          q: "Comment repérer un client qui ne commande plus ?",
          r: "Omega connaît le rythme de commande de chaque client. Quand l'un d'eux s'arrête, vous êtes prévenu et un message est prêt.",
        },
        {
          q: "Peut-on garder notre logiciel actuel ?",
          r: "Oui. Omega s'installe aussi à côté du logiciel que vous gardez, et nous décidons ensemble de ce qu'il reprend.",
        },
      ],
    },
  },
  {
    slug: "btp",
    choix: "BTP",
    pour: "le BTP",
    h1: "Le logiciel de gestion des entreprises du BTP.",
    chapo:
      "Devis, situations de travaux, retenues de garantie et sous-traitants se suivent chantier par chantier, avec la marge de chacun. La comptabilité se prépare avec les mêmes données.",
    seo: {
      titre: "Logiciel de gestion BTP : chantiers, devis, situations",
      court: true,
      resume:
        "Devis, situations de travaux, retenues de garantie, sous-traitants, marge par chantier : Omega est réglé pour les entreprises du BTP.",
    },
    carte: "Les chantiers, les situations de travaux, les retenues de garantie et les sous-traitants.",
    texte: "Les chantiers, les situations de travaux et les sous-traitants, dans le même ERX que votre comptabilité.",
    ecran: {
      titre: "Fin novembre.",
      suite: "Les situations sont calculées. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Situations de novembre",
      filtre: "Tous les chantiers",
      colonnes: ["Chantier", "Situation", "Montant", "Retenue", "Statut"],
      lignes: [
        { initiales: "MR", fond: VERT, nom: "Maison Rolland", piece: "Situation n° 4 · 65 %", montant: "18 400 €", reste: "920 €", statut: "Prête" },
        { initiales: "RT", fond: BLEU, nom: "Résidence Les Tilleuls", piece: "Situation n° 7 · 90 %", montant: "42 600 €", reste: "2 130 €", statut: "Prête" },
        { initiales: "EJ", fond: BRUN, nom: "École Jean-Moulin", piece: "Situation n° 2 · 30 %", montant: "26 100 €", reste: "1 305 €", statut: "Avenant à signer", alerte: true, coche: true },
        { initiales: "BM", fond: ROSE, nom: "Boulangerie Ma Mie", piece: "Situation n° 3 · 80 %", montant: "9 750 €", reste: "488 €", statut: "Prête" },
        { initiales: "VD", fond: GRIS, nom: "Villa Duret", piece: "Situation n° 1 · 15 %", montant: "6 300 €", reste: "315 €", statut: "Avancement à confirmer", alerte: true, coche: true },
        { initiales: "CS", fond: VERT, nom: "Cabinet Saint-Clair", piece: "Situation n° 5 · 70 %", montant: "12 900 €", reste: "645 €", statut: "Prête" },
        { initiales: "MG", fond: BLEU, nom: "Maison Garnier", piece: "Situation n° 2 · 40 %", montant: "8 200 €", reste: "410 €", statut: "Prête" },
        { initiales: "LP", fond: BRUN, nom: "Local Part-Dieu", piece: "Situation n° 6 · 85 %", montant: "15 300 €", reste: "765 €", statut: "Prête" },
      ],
      resume:
        "Deux situations demandent un regard. L'avenant de l'École Jean-Moulin n'est pas signé, et l'avancement de la Villa Duret n'a pas été confirmé sur place.",
      voir: "Voir les 2 situations",
      valider: "Envoyer les situations",
    },
    enPlus: {
      a: {
        titre: "Suivi de chaque chantier",
        texte: "Chaque chantier avance d'une colonne à l'autre. Le dirigeant voit où en est chacun.",
        colonnes: [
          { nom: "À démarrer", cartes: [{ nom: "Villa Duret", note: "janv." }, { nom: "Local Part-Dieu", note: "févr." }] },
          { nom: "En cours", cartes: [{ nom: "Maison Rolland", note: "65 %" }, { nom: "École Jean-Moulin", note: "30 %" }] },
          { nom: "Réception", cartes: [{ nom: "Les Tilleuls", note: "90 %" }] },
          { nom: "Terminé", cartes: [{ nom: "Boulangerie Ma Mie", note: "100 %" }, { nom: "Maison Garnier", note: "100 %" }] },
        ],
      },
      b: {
        titre: "Sous-traitants",
        texte: "Leurs factures arrivent par mail. Omega les rapproche des travaux faits avant le paiement.",
        lignes: [
          { titre: "Facture plomberie reçue", note: "Lot 07 · Maison Rolland", quand: "8 h" },
          { titre: "Rapprochée des travaux", note: "80 % du lot fait", quand: "9 h" },
          { titre: "Prête à payer", note: "Montant conforme", quand: "10 h" },
        ],
      },
      c: {
        titre: "Devis et situations de travaux",
        texte: "En fin de mois, la situation se calcule sur l'avancement réel du chantier.",
        etapes: ["Fin du mois", "Situation calculée sur l'avancement", "Envoyée au client"],
      },
      d: {
        titre: "Retenues de garantie",
        texte: "Chaque retenue garde sa date de libération. Omega vous prévient avant l'échéance.",
        lignes: [
          { nom: "Résidence Les Tilleuls", part: 88, note: "Libérée en janv.", alerte: true },
          { nom: "Boulangerie Ma Mie", part: 60, note: "Mai 2027" },
          { nom: "Maison Garnier", part: 35, note: "Sept. 2027" },
          { nom: "Cabinet Saint-Clair", part: 12, note: "Nov. 2027" },
        ],
      },
    },
    journee: {
      titre: "Une journée dans l'entreprise",
      texte: "Quatre moments, du chantier à la marge.",
      moments: [
        {
          heure: "7 h",
          titre: "Sur le chantier",
          texte: "Le chef de chantier note l'avancement depuis son téléphone. Le dirigeant suit chaque chantier depuis son bureau.",
        },
        {
          heure: "12 h",
          titre: "La situation de travaux",
          texte: "Fin du mois : la situation se calcule sur l'avancement réel, retenue de garantie comprise.",
        },
        {
          heure: "17 h",
          titre: "Les sous-traitants",
          texte: "Les factures des sous-traitants arrivent. Omega les rapproche des travaux faits avant qu'on les paie.",
        },
        {
          heure: "18 h",
          titre: "La marge du chantier",
          texte: "Achats, heures et sous-traitance sont à jour. Le dirigeant voit la marge de chaque chantier avant de rentrer.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'une entreprise du BTP.",
      questions: [
        {
          q: "Comment se calcule une situation de travaux ?",
          r: "Sur l'avancement noté au chantier, retenue de garantie déduite. Vous la relisez avant qu'elle parte chez le client.",
        },
        {
          q: "Voit-on la marge de chaque chantier ?",
          r: "Oui. Les achats, les heures et la sous-traitance sont comptés sur le chantier, et la marge se lit pendant les travaux.",
        },
        {
          q: "Qui contrôle les factures des sous-traitants ?",
          r: "Omega les rapproche des travaux faits, lot par lot. Vous validez avant le paiement.",
        },
        {
          q: "Peut-on garder notre logiciel de devis ?",
          r: "Oui. Omega s'installe aussi à côté du logiciel que vous gardez, et nous décidons ensemble de ce qu'il reprend.",
        },
      ],
    },
  },
  {
    slug: "architectes",
    choix: "Architectes",
    pour: "les architectes",
    h1: "Le logiciel de gestion des cabinets d'architectes.",
    chapo:
      "Honoraires par phase, visites de chantier, réserves et permis au même endroit. La facture suit la phase validée, et le compte rendu est prêt à votre retour au cabinet.",
    seo: {
      titre: "Logiciel de gestion pour cabinet d'architectes",
      court: false,
      resume:
        "Honoraires par phase, visites de chantier, réserves et comptes rendus : Omega est réglé pour les cabinets d'architectes.",
    },
    carte: "Les phases, les honoraires, les visites de chantier et le calendrier des permis.",
    texte: "Les phases, les honoraires et les visites de chantier, dans le même ERX que votre comptabilité.",
    ecran: {
      titre: "Début décembre.",
      suite: "Les factures d'honoraires sont prêtes. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Honoraires de décembre",
      filtre: "Tous les projets",
      colonnes: ["Projet", "Phase", "Honoraires", "Reste dû", "Statut"],
      lignes: [
        { initiales: "PE", fond: VERT, nom: "Pôle enfance", piece: "APD · validée", montant: "12 400 €", reste: "12 400 €", statut: "Prête" },
        { initiales: "ML", fond: BLEU, nom: "Maison Lemoine", piece: "PC · déposé", montant: "6 800 €", reste: "3 400 €", statut: "Prête" },
        { initiales: "GS", fond: BRUN, nom: "Groupe scolaire", piece: "DCE · en cours", montant: "21 600 €", reste: "21 600 €", statut: "Phase non validée", alerte: true, coche: true },
        { initiales: "VB", fond: ROSE, nom: "Villa Bellevue", piece: "APS · validée", montant: "4 200 €", reste: "4 200 €", statut: "Prête" },
        { initiales: "CM", fond: GRIS, nom: "Clôture Martin", piece: "DP · accordée", montant: "1 100 €", reste: "1 100 €", statut: "Montant à vérifier", alerte: true, coche: true },
        { initiales: "IA", fond: VERT, nom: "Immeuble Les Alizés", piece: "Esquisse · validée", montant: "3 900 €", reste: "3 900 €", statut: "Prête" },
        { initiales: "ER", fond: BLEU, nom: "Extension Rolland", piece: "APS · validée", montant: "2 700 €", reste: "1 350 €", statut: "Prête" },
        { initiales: "SD", fond: BRUN, nom: "Surélévation Dubois", piece: "PC · déposé", montant: "5 300 €", reste: "5 300 €", statut: "Prête" },
      ],
      resume:
        "Deux factures demandent un regard. La phase DCE du groupe scolaire n'est pas encore validée par le client, et le montant de la clôture Martin dépasse celui prévu à sa mission.",
      voir: "Voir les 2 factures",
      valider: "Envoyer les factures",
    },
    enPlus: {
      a: {
        titre: "Réserves suivies d'une visite à l'autre",
        texte: "Chaque réserve garde son lot, sa photo et sa date. À la visite suivante, vous voyez ce qui est levé.",
        colonnes: [
          { nom: "Signalée", cartes: [{ nom: "Fissure enduit", note: "Lot 02" }, { nom: "Seuil de porte", note: "Lot 05" }] },
          { nom: "Transmise", cartes: [{ nom: "Garde-corps", note: "Lot 04" }] },
          { nom: "En cours", cartes: [{ nom: "Prise salle 2", note: "Lot 08" }, { nom: "Joint carrelage", note: "Lot 06" }] },
          { nom: "Levée", cartes: [{ nom: "Volet roulant", note: "Lot 03" }, { nom: "Peinture hall", note: "Lot 09" }] },
        ],
      },
      b: {
        titre: "Visite de chantier dictée",
        texte: "Vous dictez en marchant. Le compte rendu se prépare pendant que vous rentrez.",
        lignes: [
          { titre: "Visite du 12 décembre", note: "Dictée · 6 min", quand: "9 h" },
          { titre: "Compte rendu prêt", note: "8 réserves, 3 photos", quand: "10 h" },
          { titre: "Envoyé aux entreprises", note: "Une par lot", quand: "11 h" },
        ],
      },
      c: {
        titre: "Honoraires facturés par phase",
        texte: "Une phase validée prépare sa facture d'honoraires, au bon pourcentage de la mission.",
        etapes: ["Phase APD validée par le client", "Facture d'honoraires préparée", "Envoyée au client"],
      },
      d: {
        titre: "Calendrier des permis",
        texte: "Chaque dépôt, chaque délai d'instruction et chaque fin de recours, au même endroit.",
        lignes: [
          { nom: "PC Pôle enfance", part: 64, note: "Instruction · 21 janv." },
          { nom: "PCMI Maison Lemoine", part: 86, note: "Pièces à fournir", alerte: true },
          { nom: "DP Clôture Martin", part: 100, note: "Accord tacite" },
          { nom: "PC Surélévation Dubois", part: 22, note: "Déposé · 2 déc." },
        ],
      },
    },
    journee: {
      titre: "Une journée au cabinet",
      texte: "Trois moments, du chantier à la banque.",
      moments: [
        {
          heure: "9 h",
          titre: "Sur le chantier",
          texte: "Vous dictez vos remarques en marchant. À votre retour, le compte rendu est prêt, réserves comprises.",
        },
        {
          heure: "14 h",
          titre: "Au cabinet",
          texte: "Le client valide la phase « avant-projet définitif ». La facture d'honoraires est déjà prête.",
        },
        {
          heure: "17 h",
          titre: "La banque",
          texte: "Le paiement d'un client arrive. Omega le rapproche de sa facture et relance ceux qui sont en retard.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un cabinet d'architectes.",
      questions: [
        {
          q: "Comment se facturent les honoraires par phase ?",
          r: "Quand le client valide une phase, la facture est préparée au pourcentage prévu à la mission. Vous la relisez avant l'envoi.",
        },
        {
          q: "Faut-il écrire le compte rendu après la visite ?",
          r: "Non. Vous dictez vos remarques en marchant, et le compte rendu est prêt avec ses réserves et ses photos.",
        },
        {
          q: "Faut-il changer de logiciel de dessin ?",
          r: "Non. Omega s'occupe de la gestion du cabinet et laisse vos outils de dessin en place.",
        },
        {
          q: "Que se passe-t-il si une pièce de permis manque ?",
          r: "Elle est signalée dans le calendrier des permis, avec le délai d'instruction en cours.",
        },
      ],
    },
  },
];

export function trouverMetier(slug: string): Metier | undefined {
  return METIERS.find((m) => m.slug === slug);
}
