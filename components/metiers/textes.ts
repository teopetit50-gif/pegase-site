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

   26/12/2026 — cinq métiers de plus (Teo : « rajoute ce qu'on proposait à
   l'époque ») : ceux des anciennes pages /secteurs, fermées le 23/12.
   Cabinets dentaires, loueurs de voitures, cabinets d'avocats, hôtels et
   groupes de sociétés. Le fond vient de ces pages (components/secteurs/),
   réécrit à la mesure d'ici ; leurs logiciels et leurs noms restent fermés.
   Dentaire : /sous-traitance-donnees n'admet les données de santé qu'après
   un accord écrit, la page le dit donc dans ses questions.

   26/12/2026, le soir — Teo : « ça fait trop de modules à défiler ; si demain
   il y en a 15, c'est trop long ». Les cartes de /metiers et les onglets des
   pages deviennent un seul champ avec recherche (ChoixMetier.tsx) : la page
   garde la même longueur quel que soit le nombre de métiers.

   27/12/2026 — Teo : chaque page doit « présenter toutes les features qu'on
   avait à l'époque pour chaque SaaS ». Elles sont dans fonctions.ts, rangées
   par sujet, pour les six métiers qui avaient leur logiciel.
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
    titre: "Choisissez votre métier.",
    suite: "Chacun avec ses écrans, ses mots et ses règles.",
    lien: "Voir la page",
  },
  /* 26/12/2026 — le champ « Votre métier » (ChoixMetier.tsx) */
  champ: {
    invite: "Choisir parmi {n} métiers",
    chercher: "Chercher un métier",
    vide: "Votre métier n'est pas dans la liste ? Omega se règle pour toute entreprise.",
  },
  /* 27/12/2026 — toutes les fonctions du métier (fonctions.ts) */
  fonctions: {
    sourcil: "Toutes les fonctions",
    titre: "Tout ce qu'Omega fait pour {pour}.",
    suite: "{n} fonctions, rangées par sujet.",
  },
  court: {
    sourcil: "Le reste de votre gestion",
    titre: "Tous les autres modules sont là aussi.",
    suite: "Sur les mêmes données, pour toute l'entreprise.",
    lien: "Ce que fait chaque module",
  },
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
  /** 26/12 — les autres mots qui mènent à lui dans la recherche du sélecteur */
  mots: string;
  /** « En plus pour … » */
  pour: string;
  /** 23/12 — le grand titre de la page du métier et son chapô */
  h1: string;
  chapo: string;
  /** le titre et le résumé qu'affiche Google (lib/seo.ts) */
  seo: { titre: string; court: boolean; resume: string };
  /** la phrase sous son aperçu, sur /metiers */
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
  /** `bref` : le même moment en une ligne, pour le téléphone (Teo, 27/12 : « trop de texte ») */
  journee: { titre: string; texte: string; moments: { heure: string; titre: string; bref: string; texte: string }[] };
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
    mots: "grossiste négoce négociant quincaillier matériaux fournitures distributeur dépôt",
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
      voir: "Voir les 2\u00a0devis",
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
          titre: "Au comptoir", bref: "Le devis se prépare aux tarifs du client.",
          texte: "Un artisan demande un devis pour son chantier. Le vendeur le prépare avec les tarifs de ce client et le stock réel du dépôt.",
        },
        {
          heure: "11 h",
          titre: "Les arrivages", bref: "Le stock est à jour, les écarts sont signalés.",
          texte: "Le conteneur est arrivé. Les quantités reçues entrent en stock, et les écarts avec la commande sont signalés au fournisseur.",
        },
        {
          heure: "16 h",
          titre: "Les impayés", bref: "Chaque client en retard reçoit son relevé.",
          texte: "Omega relance les clients en retard, chacun avec son relevé, et prévient le dirigeant pour les gros montants.",
        },
        {
          heure: "17 h",
          titre: "Les clients silencieux", bref: "Un message est prêt pour chacun.",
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
    mots: "bâtiment travaux publics construction chantier artisan maçon plombier électricien",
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
      voir: "Voir les 2\u00a0situations",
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
          titre: "Sur le chantier", bref: "L'avancement se note sur le téléphone.",
          texte: "Le chef de chantier note l'avancement depuis son téléphone. Le dirigeant suit chaque chantier depuis son bureau.",
        },
        {
          heure: "12 h",
          titre: "La situation de travaux", bref: "Elle se calcule, retenue comprise.",
          texte: "Fin du mois : la situation se calcule sur l'avancement réel, retenue de garantie comprise.",
        },
        {
          heure: "17 h",
          titre: "Les sous-traitants", bref: "Leurs factures sont rapprochées des travaux faits.",
          texte: "Les factures des sous-traitants arrivent. Omega les rapproche des travaux faits avant qu'on les paie.",
        },
        {
          heure: "18 h",
          titre: "La marge du chantier", bref: "Elle est à jour avant de rentrer.",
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
    mots: "architecture agence maître d'œuvre permis",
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
      voir: "Voir les 2\u00a0factures",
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
          titre: "Sur le chantier", bref: "Vous dictez, le compte rendu se prépare.",
          texte: "Vous dictez vos remarques en marchant. À votre retour, le compte rendu est prêt, réserves comprises.",
        },
        {
          heure: "14 h",
          titre: "Au cabinet", bref: "Phase validée, facture d'honoraires prête.",
          texte: "Le client valide la phase « avant-projet définitif ». La facture d'honoraires est déjà prête.",
        },
        {
          heure: "17 h",
          titre: "La banque", bref: "Le paiement est rapproché de sa facture.",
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
  {
    slug: "cabinets-dentaires",
    choix: "Cabinets dentaires",
    mots: "dentiste dentaire orthodontiste",
    pour: "les cabinets dentaires",
    h1: "Le logiciel de gestion des cabinets dentaires.",
    chapo:
      "L'agenda, les plans de traitement, les devis et les règlements se suivent ensemble. Un créneau annulé arrive avec les patients qui peuvent le prendre, et chaque plan signé est suivi jusqu'à son dernier règlement.",
    seo: {
      titre: "Logiciel de gestion pour cabinet dentaire",
      court: false,
      resume:
        "Créneaux annulés, plans signés sans rendez-vous, retours du laboratoire, restes à charge : Omega est réglé pour les cabinets dentaires.",
    },
    carte: "Les créneaux annulés, les plans de traitement, le laboratoire et les restes à charge.",
    ecran: {
      titre: "Avant le premier patient.",
      suite: "Les plans signés ont leur prochain créneau. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Plans à planifier",
      filtre: "Tous les praticiens",
      colonnes: ["Patient", "Soin", "Devis", "Reste dû", "Statut"],
      lignes: [
        { initiales: "ML", fond: VERT, nom: "Mme Lacroix", piece: "Couronne · 2 séances", montant: "620 €", reste: "120 €", statut: "Créneau trouvé" },
        { initiales: "MD", fond: BLEU, nom: "M. Dorval", piece: "Implant · 3 séances", montant: "1 950 €", reste: "1 450 €", statut: "Créneau trouvé" },
        { initiales: "MR", fond: BRUN, nom: "Mme Renaud", piece: "Bridge · 3 séances", montant: "1 480 €", reste: "390 €", statut: "Mutuelle à relancer", alerte: true, coche: true },
        { initiales: "MP", fond: ROSE, nom: "M. Perrin", piece: "Composite · 1 séance", montant: "95 €", reste: "0 €", statut: "Créneau trouvé" },
        { initiales: "MF", fond: GRIS, nom: "Mme Faure", piece: "Couronne · 2 séances", montant: "580 €", reste: "80 €", statut: "Devis bientôt échu", alerte: true, coche: true },
        { initiales: "MC", fond: VERT, nom: "M. Colin", piece: "Gouttière · 1 séance", montant: "320 €", reste: "180 €", statut: "Créneau trouvé" },
        { initiales: "MA", fond: BLEU, nom: "Mme Aubry", piece: "Prothèse · 4 séances", montant: "1 260 €", reste: "240 €", statut: "Créneau trouvé" },
        { initiales: "MK", fond: BRUN, nom: "M. Keller", piece: "Inlay · 2 séances", montant: "390 €", reste: "90 €", statut: "Créneau trouvé" },
      ],
      resume:
        "Deux plans demandent un regard. La mutuelle de Mme Renaud n'a pas encore répondu, et le devis de Mme Faure arrive à échéance dans six jours.",
      voir: "Voir les 2\u00a0plans",
      valider: "Proposer les créneaux",
    },
    enPlus: {
      a: {
        titre: "Créneaux annulés repris",
        texte: "Chaque annulation arrive avec les patients qui peuvent prendre la place. L'assistante n'a plus qu'à appeler.",
        colonnes: [
          { nom: "Libéré", cartes: [{ nom: "Jeudi 14 h", note: "1 h" }, { nom: "Vendredi 10 h", note: "45 min" }] },
          { nom: "Proposé", cartes: [{ nom: "Mercredi 11 h", note: "30 min" }] },
          { nom: "Repris", cartes: [{ nom: "Mardi 9 h", note: "45 min" }, { nom: "Mardi 16 h 30", note: "30 min" }] },
        ],
      },
      b: {
        titre: "Laboratoire et implants",
        texte: "Deux jours avant la pose, Omega vérifie que la prothèse est revenue et que l'implant est en stock.",
        lignes: [
          { titre: "Poses de jeudi vérifiées", note: "3 poses", quand: "8 h" },
          { titre: "Une couronne manque", note: "Encore au laboratoire", quand: "8 h" },
          { titre: "Laboratoire relancé", note: "Message relu, puis envoyé", quand: "9 h" },
        ],
      },
      c: {
        titre: "Plans suivis jusqu'au bout",
        texte: "Séances restantes, accord de la mutuelle, reste à charge : un devis signé ne s'oublie plus.",
        etapes: ["Un patient signe son devis", "Ses séances sont proposées", "Ses règlements sont suivis"],
      },
      d: {
        titre: "Contrôles dus",
        texte: "Les patients à revoir remontent en face des trous de l'agenda, du plus ancien au plus récent.",
        lignes: [
          { nom: "Mme Girard", part: 100, note: "14 mois", alerte: true },
          { nom: "M. Lenoir", part: 92, note: "13 mois" },
          { nom: "Famille Weber", part: 86, note: "12 mois" },
          { nom: "Mme Blanc", part: 78, note: "11 mois" },
        ],
      },
    },
    journee: {
      titre: "Une journée au cabinet dentaire",
      texte: "Quatre moments, du premier patient aux restes à charge.",
      moments: [
        {
          heure: "7 h 30",
          titre: "Le point du matin", bref: "Créneaux libérés, plans sans rendez-vous, poses à vérifier.",
          texte: "Avant le premier patient, l'équipe voit les créneaux libérés, les plans signés sans rendez-vous et les poses à vérifier.",
        },
        {
          heure: "10 h",
          titre: "Une annulation", bref: "Omega propose trois patients pour ce créneau.",
          texte: "Un patient annule sa séance de l'après-midi. Omega propose trois patients à qui ce créneau convient, selon la durée du soin et le praticien.",
        },
        {
          heure: "14 h",
          titre: "Le laboratoire", bref: "Couronne en retard : l'assistante est prévenue.",
          texte: "Une couronne attendue pour jeudi n'est pas revenue. L'assistante est prévenue, et le message au laboratoire est prêt.",
        },
        {
          heure: "18 h",
          titre: "Les restes à charge", bref: "Les retards ont leur relance prête.",
          texte: "Les règlements du jour sont rapprochés des plans de traitement. Ceux qui sont en retard ont leur relance prête.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un cabinet dentaire.",
      questions: [
        {
          q: "Faut-il changer de logiciel dentaire ?",
          r: "Non. Omega s'occupe de la gestion du cabinet et laisse en place le logiciel qui contient vos dossiers patients.",
        },
        {
          q: "Que deviennent les données des patients ?",
          r: "Les données de santé n'entrent dans Omega qu'après un accord écrit, qui en fixe les garanties. Omega ne lit aucune radio et ne donne aucun avis médical.",
        },
        {
          q: "Qui prend la place d'un patient qui annule ?",
          r: "Vous fixez l'ordre. Par défaut, un plan accepté passe avant la liste d'attente, puis viennent les contrôles dus. C'est votre assistante qui appelle.",
        },
        {
          q: "Et quand la mutuelle a répondu ?",
          r: "Omega vérifie qu'un rendez-vous a suivi l'accord. Il signale aussi le devis qui arrive à échéance, avant qu'il faille le refaire.",
        },
      ],
    },
  },
  {
    slug: "location-de-voitures",
    choix: "Loueurs de voitures",
    mots: "location automobile auto véhicule utilitaire agence",
    pour: "les loueurs de voitures",
    h1: "Le logiciel de gestion des loueurs de voitures.",
    chapo:
      "Chaque véhicule est suivi du départ au retour, et jusqu'à sa revente. Les photos du retour sont comparées à celles du départ, la facture se chiffre sur votre barème et chaque amende retrouve son contrat.",
    seo: {
      titre: "Logiciel de gestion pour location de voitures",
      court: true,
      resume:
        "États des lieux, dommages facturés, amendes et péages, entretien de la flotte : Omega est réglé pour les agences de location de voitures.",
    },
    carte: "Les états des lieux, les retours à facturer, les amendes et l'entretien de la flotte.",
    ecran: {
      titre: "Lundi, avant l'ouverture.",
      suite: "Les retours du week\u2060-\u2060end sont chiffrés. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Retours du week-end",
      filtre: "Toutes les agences",
      colonnes: ["Véhicule", "Retour", "À facturer", "Dépôt", "Statut"],
      lignes: [
        { initiales: "GK", fond: VERT, nom: "Citadine GK-412", piece: "Carburant manquant", montant: "34 €", reste: "800 €", statut: "Prêt" },
        { initiales: "HD", fond: BLEU, nom: "Utilitaire HD-731", piece: "Retard de 3 h", montant: "45 €", reste: "1 000 €", statut: "Prêt" },
        { initiales: "FB", fond: BRUN, nom: "SUV FB-208", piece: "Rayure sur portière", montant: "290 €", reste: "1 200 €", statut: "Photo à vérifier", alerte: true, coche: true },
        { initiales: "GN", fond: ROSE, nom: "Citadine GN-640", piece: "Jante abîmée", montant: "140 €", reste: "800 €", statut: "Prêt" },
        { initiales: "FW", fond: GRIS, nom: "Monospace FW-319", piece: "Pare-brise fissuré", montant: "420 €", reste: "1 500 €", statut: "Hors barème", alerte: true, coche: true },
        { initiales: "EL", fond: VERT, nom: "Berline EL-056", piece: "Rien à signaler", montant: "0 €", reste: "1 200 €", statut: "Dépôt à rendre" },
        { initiales: "HA", fond: BLEU, nom: "Citadine HA-875", piece: "Nettoyage", montant: "60 €", reste: "800 €", statut: "Prêt" },
        { initiales: "GT", fond: BRUN, nom: "SUV GT-127", piece: "240 km en plus", montant: "72 €", reste: "1 200 €", statut: "Prêt" },
      ],
      resume:
        "Deux retours demandent un regard. La photo de départ du SUV FB-208 ne montre pas toute la portière, et votre barème ne prévoit pas le pare-brise du monospace FW-319.",
      voir: "Voir les 2\u00a0retours",
      valider: "Envoyer les factures",
    },
    enPlus: {
      a: {
        titre: "Remise en location",
        texte: "Dès qu'un véhicule rentre, sa remise en état est lancée, avec l'heure du prochain départ.",
        colonnes: [
          { nom: "Rentré", cartes: [{ nom: "Citadine GK-412", note: "8 h" }, { nom: "SUV FB-208", note: "8 h 30" }] },
          { nom: "Nettoyage", cartes: [{ nom: "Berline EL-056", note: "9 h" }] },
          { nom: "Atelier", cartes: [{ nom: "Monospace FW-319", note: "Jeudi" }] },
          { nom: "Prêt", cartes: [{ nom: "Citadine HA-875", note: "10 h" }, { nom: "Utilitaire HD-731", note: "11 h" }] },
        ],
      },
      b: {
        titre: "États des lieux comparés",
        texte: "Le client signe au départ. Au retour, chaque photo est comparée à celle prise sous le même angle.",
        lignes: [
          { titre: "Départ signé", note: "12 photos", quand: "Vendredi" },
          { titre: "Retour photographié", note: "12 photos", quand: "Dimanche" },
          { titre: "Rayure chiffrée", note: "Sur votre barème", quand: "Dimanche" },
        ],
      },
      c: {
        titre: "Amendes et péages",
        texte: "Chaque avis est rattaché au contrat du jour, et le conducteur est désigné dans le délai.",
        etapes: ["Un avis arrive", "Son contrat est retrouvé", "La désignation est prête"],
      },
      d: {
        titre: "Entretien et sortie de flotte",
        texte: "Les révisions se placent entre deux réservations. Un véhicule qui coûte plus qu'il ne rapporte est signalé.",
        lignes: [
          { nom: "Berline EL-056", part: 80, note: "Révision mardi" },
          { nom: "Utilitaire HD-731", part: 95, note: "Contrôle technique", alerte: true },
          { nom: "Citadine GN-640", part: 60, note: "Pneus jeudi" },
          { nom: "SUV GT-127", part: 100, note: "À revendre" },
        ],
      },
    },
    journee: {
      titre: "Une journée à l'agence",
      texte: "Quatre moments, de l'ouverture aux amendes.",
      moments: [
        {
          heure: "7 h 30",
          titre: "Avant l'ouverture", bref: "Retours à facturer, véhicules à préparer, départs du jour.",
          texte: "L'agence voit les retours à facturer, les véhicules à préparer et les départs du jour.",
        },
        {
          heure: "9 h",
          titre: "Un départ", bref: "Photos, puis signature sur le téléphone.",
          texte: "L'agent photographie le véhicule, angle par angle. Le client signe l'état des lieux sur le téléphone.",
        },
        {
          heure: "15 h",
          titre: "Un retour", bref: "La rayure est chiffrée sur votre barème.",
          texte: "Une rayure n'était pas là au départ. Les deux photos sont côte à côte, et le montant suit votre barème.",
        },
        {
          heure: "17 h",
          titre: "Les amendes", bref: "Le contrat est retrouvé, la désignation est prête.",
          texte: "Un avis de contravention est arrivé. Omega retrouve le contrat et prépare la désignation du conducteur.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un loueur de voitures.",
      questions: [
        {
          q: "Comment un dommage est-il facturé ?",
          r: "La photo du retour est comparée à celle du départ, puis le montant est calculé sur votre barème. L'agence valide avant l'envoi.",
        },
        {
          q: "Que se passe-t-il quand une amende arrive ?",
          r: "Omega la rattache au contrat en cours à cette date et prépare la désignation du conducteur, à faire dans les 45 jours.",
        },
        {
          q: "Et si un client conteste le débit ?",
          r: "L'état des lieux signé, les photos datées, le contrat et le barème sont réunis dans un même dossier, prêt pour la banque.",
        },
        {
          q: "Faut-il remplacer notre logiciel de réservation ?",
          r: "Non. Omega s'installe aussi à côté de lui et suit ce qui se passe entre deux contrats.",
        },
      ],
    },
  },
  {
    slug: "avocats",
    choix: "Cabinets d'avocats",
    mots: "avocate avocat juriste juridique droit",
    pour: "les cabinets d'avocats",
    h1: "Le logiciel de gestion des cabinets d'avocats.",
    chapo:
      "Dossiers, pièces, délais et honoraires au même endroit. Chaque fait renvoie à la pièce et à la page qui le fondent, et chaque note d'honoraires est suivie jusqu'à son règlement.",
    seo: {
      titre: "Logiciel de gestion pour cabinet d'avocats",
      court: false,
      resume:
        "Pièces lues et classées, délais de procédure, conventions et notes d'honoraires : Omega est réglé pour les cabinets d'avocats.",
    },
    carte: "Les pièces, les délais de procédure, les conventions et les notes d'honoraires.",
    ecran: {
      titre: "Fin de mois au cabinet.",
      suite: "Les notes d'honoraires sont préparées. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Notes d'honoraires",
      filtre: "Tous les associés",
      colonnes: ["Dossier", "Convention", "Honoraires", "Reste dû", "Statut"],
      lignes: [
        { initiales: "BM", fond: VERT, nom: "Bail Morel", piece: "Forfait · instance", montant: "2 400 €", reste: "1 200 €", statut: "Prête" },
        { initiales: "SV", fond: BLEU, nom: "Succession Vidal", piece: "Temps passé · 9 h", montant: "1 980 €", reste: "1 980 €", statut: "Prête" },
        { initiales: "LP", fond: BRUN, nom: "Copropriété Les Pins", piece: "Forfait · expertise", montant: "3 200 €", reste: "3 200 €", statut: "Forfait dépassé", alerte: true, coche: true },
        { initiales: "LR", fond: ROSE, nom: "Licenciement Roche", piece: "Forfait · instance", montant: "1 800 €", reste: "900 €", statut: "Prête" },
        { initiales: "CL", fond: GRIS, nom: "Chantier Lambert", piece: "Temps passé · 14 h", montant: "3 080 €", reste: "3 080 €", statut: "Convention à signer", alerte: true, coche: true },
        { initiales: "SD", fond: VERT, nom: "Société Duval", piece: "Abonnement · conseil", montant: "650 €", reste: "650 €", statut: "Prête" },
        { initiales: "RA", fond: BLEU, nom: "Recours Aubin", piece: "Forfait · appel", montant: "2 900 €", reste: "2 900 €", statut: "Prête" },
        { initiales: "DM", fond: BRUN, nom: "Divorce Meyer", piece: "Forfait · amiable", montant: "1 500 €", reste: "750 €", statut: "Prête" },
      ],
      resume:
        "Deux notes demandent un regard. Les heures passées sur la copropriété Les Pins dépassent le forfait prévu, et la convention du chantier Lambert n'est pas encore signée.",
      voir: "Voir les 2\u00a0notes",
      valider: "Envoyer les notes",
    },
    enPlus: {
      a: {
        titre: "Pièces de chaque dossier",
        texte: "Chaque pièce garde son numéro, son origine et sa date. Vous voyez celles que le cabinet attend encore.",
        colonnes: [
          { nom: "Attendue", cartes: [{ nom: "Relevés bancaires", note: "Vidal" }, { nom: "Rapport d'expertise", note: "Les Pins" }] },
          { nom: "Reçue", cartes: [{ nom: "Bail signé", note: "Morel" }] },
          { nom: "Lue", cartes: [{ nom: "Constat du 4 mai", note: "Lambert" }, { nom: "Contrat de travail", note: "Roche" }] },
          { nom: "Communiquée", cartes: [{ nom: "Pièce n° 12", note: "Morel" }] },
        ],
      },
      b: {
        titre: "Chronologie reliée aux pièces",
        texte: "Omega lit chaque pièce, même scannée. Chaque fait est daté et renvoie à la page qui le fonde.",
        lignes: [
          { titre: "Pièces adverses reçues", note: "9 pièces", quand: "8 h" },
          { titre: "14 faits datés", note: "Chacun relié à sa page", quand: "9 h" },
          { titre: "2 contradictions", note: "Présentées côte à côte", quand: "9 h" },
        ],
      },
      c: {
        titre: "Conventions et honoraires",
        texte: "Avant chaque note, le temps passé est comparé à la convention signée avec le client.",
        etapes: ["Une diligence est notée", "Le forfait est vérifié", "La note est préparée"],
      },
      d: {
        titre: "Délais de procédure",
        texte: "Les délais de tous les dossiers sont classés, du plus proche au plus lointain.",
        lignes: [
          { nom: "Conclusions d'appel", part: 90, note: "8 jours", alerte: true },
          { nom: "Dires à l'expert", part: 70, note: "14 jours" },
          { nom: "Réplique Morel", part: 45, note: "25 jours" },
          { nom: "Appel incident", part: 20, note: "43 jours" },
        ],
      },
    },
    journee: {
      titre: "Une journée au cabinet d'avocats",
      texte: "Quatre moments, de l'audience aux honoraires.",
      moments: [
        {
          heure: "7 h",
          titre: "Avant l'audience", bref: "Délais et pièces attendues, dossier par dossier.",
          texte: "Les délais de la semaine et les pièces attendues sont réunis, dossier par dossier.",
        },
        {
          heure: "11 h",
          titre: "Les pièces du confrère", bref: "Omega montre ce qu'elles confirment ou contredisent.",
          texte: "Elles viennent d'arriver. Omega les lit et montre ce qu'elles confirment ou contredisent dans votre dossier.",
        },
        {
          heure: "15 h",
          titre: "Un nouveau client", bref: "La réponse est prête, avec un rendez-vous proposé.",
          texte: "Il vous a écrit par mail. Une réponse est prête, avec une proposition de rendez-vous.",
        },
        {
          heure: "18 h",
          titre: "Les honoraires", bref: "Les notes en retard ont leur relance prête.",
          texte: "Les notes en retard ont leur relance prête, et un forfait dépassé est signalé avant la facture.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un cabinet d'avocats.",
      questions: [
        {
          q: "Omega rédige-t-il nos actes ?",
          r: "Non. Il lit les pièces, date les faits et signale les contradictions. La rédaction et la stratégie restent au cabinet.",
        },
        {
          q: "Et le secret professionnel ?",
          r: "Omega ne lit que les dossiers que vous lui ouvrez, et chaque accès est inscrit au journal. Vos pièces n'entraînent aucun modèle.",
        },
        {
          q: "Lit-il les pièces scannées ?",
          r: "Oui. Chaque fait relevé renvoie à la page de sa pièce, que vous ouvrez pour vérifier.",
        },
        {
          q: "Peut-on suivre plusieurs types de convention ?",
          r: "Oui. Forfait, temps passé ou abonnement : chaque dossier suit la sienne, et un dépassement est signalé.",
        },
      ],
    },
  },
  {
    slug: "hotels",
    choix: "Hôtels",
    mots: "hôtelier hôtellerie chambres réception",
    pour: "les hôtels",
    h1: "Le logiciel de gestion des hôtels.",
    chapo:
      "Omega suit chaque séjour, de la demande au dernier règlement. Les extras sont vérifiés avant le départ, les commissions des plateformes sont contrôlées, et la comptabilité se prépare avec les mêmes données.",
    seo: {
      titre: "Logiciel de gestion pour hôtel : séjours et commissions",
      court: true,
      resume:
        "Demandes des clients, chambres annulées, extras sur la note, commissions des plateformes : Omega est réglé pour les hôtels.",
    },
    carte: "Les demandes des clients, les chambres annulées, les extras et les commissions des plateformes.",
    ecran: {
      titre: "Un matin à la réception.",
      suite: "Les notes des départs sont vérifiées. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Départs du jour",
      filtre: "Toutes les chambres",
      colonnes: ["Client", "Séjour", "Note", "Extras", "Statut"],
      lignes: [
        { initiales: "EF", fond: VERT, nom: "Emma Fischer", piece: "Ch. 8 · 2 nuits", montant: "236 €", reste: "24 €", statut: "Prête" },
        { initiales: "TL", fond: BLEU, nom: "Thomas Lemaire", piece: "Ch. 12 · 1 nuit", montant: "142 €", reste: "18 €", statut: "Prête" },
        { initiales: "FM", fond: BRUN, nom: "Famille Moreau", piece: "Ch. 21 · 3 nuits", montant: "864 €", reste: "54 €", statut: "Parking à ajouter", alerte: true, coche: true },
        { initiales: "CV", fond: ROSE, nom: "Claire Vasseur", piece: "Ch. 14 · 2 nuits", montant: "258 €", reste: "0 €", statut: "Prête" },
        { initiales: "SA", fond: GRIS, nom: "Société Arvel", piece: "Séminaire · 5 ch.", montant: "2 150 €", reste: "310 €", statut: "Acompte à déduire", alerte: true, coche: true },
        { initiales: "PR", fond: VERT, nom: "Paul Renard", piece: "Ch. 3 · 4 nuits", montant: "492 €", reste: "46 €", statut: "Prête" },
        { initiales: "LR", fond: BLEU, nom: "Lucia Romano", piece: "Ch. 17 · 1 nuit", montant: "128 €", reste: "12 €", statut: "Prête" },
        { initiales: "FO", fond: BRUN, nom: "Famille Ortega", piece: "Ch. 5 · 2 nuits", montant: "310 €", reste: "38 €", statut: "Prête" },
      ],
      resume:
        "Deux notes demandent un regard. Trois nuits de parking manquent sur celle de la famille Moreau, et l'acompte de la société Arvel n'est pas encore déduit.",
      voir: "Voir les 2\u00a0notes",
      valider: "Valider les départs",
    },
    enPlus: {
      a: {
        titre: "Chambres annulées reproposées",
        texte: "Une chambre qui se libère est proposée aux clients qui attendaient ces dates. Le premier qui confirme la prend.",
        colonnes: [
          { nom: "Annulée", cartes: [{ nom: "Chambre 14, samedi", note: "17 h 52" }, { nom: "Chambre 6, vendredi", note: "18 h 10" }] },
          { nom: "Proposée", cartes: [{ nom: "Chambre 9, dimanche", note: "3 clients" }] },
          { nom: "Reprise", cartes: [{ nom: "Chambre 21, jeudi", note: "En direct" }, { nom: "Chambre 3, samedi", note: "En direct" }] },
        ],
      },
      b: {
        titre: "Demandes des clients",
        texte: "Un client écrit la nuit, dans sa langue. La réponse vient de vos disponibilités et de vos règles.",
        lignes: [
          { titre: "Question en allemand", note: "Arrivée après minuit", quand: "23 h 40" },
          { titre: "Réponse en allemand", note: "La marche à suivre", quand: "23 h 41" },
          { titre: "Veilleur prévenu", note: "Chambre 8", quand: "23 h 41" },
        ],
      },
      c: {
        titre: "Extras sur la note",
        texte: "Parking, petit-déjeuner, minibar : ce qui a été consommé est comparé à la note avant le départ.",
        etapes: ["Un départ est prévu", "Ses extras sont vérifiés", "La note est complète"],
      },
      d: {
        titre: "Commissions des plateformes",
        texte: "Chaque facture de plateforme est rapprochée des séjours réels. Une commission de trop remonte avec son motif.",
        lignes: [
          { nom: "Séjour annulé", part: 100, note: "À contester", alerte: true },
          { nom: "Séjour écourté", part: 70, note: "À contester", alerte: true },
          { nom: "Client non venu", part: 45, note: "À vérifier" },
          { nom: "38 autres séjours", part: 20, note: "Conformes" },
        ],
      },
    },
    journee: {
      titre: "Une journée à l'hôtel",
      texte: "Quatre moments, de la nuit passée aux factures.",
      moments: [
        {
          heure: "7 h",
          titre: "La réception ouvre", bref: "Les demandes de la nuit ont leur réponse.",
          texte: "Les demandes de la nuit ont leur réponse, et les notes des départs sont vérifiées.",
        },
        {
          heure: "11 h",
          titre: "Une annulation", bref: "Trois clients attendaient cette date.",
          texte: "La chambre 14 se libère pour samedi. Trois clients attendaient cette date, et leur message est prêt.",
        },
        {
          heure: "15 h",
          titre: "Les arrivées", bref: "Heures et demandes particulières sont connues.",
          texte: "Les heures d'arrivée et les demandes particulières sont connues. Le lit bébé de la chambre 22 est déjà noté.",
        },
        {
          heure: "18 h",
          titre: "Les factures", bref: "Elles sont lues et prêtes à payer.",
          texte: "Celles de la blanchisserie et des fournisseurs sont lues, rapprochées des commandes et prêtes à payer.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un hôtelier.",
      questions: [
        {
          q: "Faut-il changer de logiciel de réservation ?",
          r: "Non. Omega s'installe aussi à côté de votre logiciel de réservation et de votre caisse, et vérifie ce qui se perd entre les deux.",
        },
        {
          q: "Comment répond-il aux clients ?",
          r: "À partir de vos disponibilités et des informations que votre équipe a validées. Ce qu'il ne sait pas part à la réception.",
        },
        {
          q: "Comment contrôle-t-il les commissions ?",
          r: "Il compare la facture de la plateforme aux séjours réels. Un écart arrive avec son motif et une contestation à relire.",
        },
        {
          q: "Et pour le restaurant ou le spa ?",
          r: "Ce qui est mis sur la chambre est rapproché de la note avant le départ. Vous voyez les ventes de chaque activité sur la même page.",
        },
      ],
    },
  },
  {
    slug: "groupes",
    choix: "Groupes de sociétés",
    mots: "holding filiale société groupe reporting",
    pour: "les groupes de sociétés",
    h1: "Le logiciel de gestion des groupes de sociétés.",
    chapo:
      "Chaque société garde ses comptes, et la direction voit l'ensemble. Un client, un fournisseur ou un contrat n'a qu'une fiche dans tout le groupe, avec ce qu'il représente pour chaque société.",
    seo: {
      titre: "Logiciel de gestion pour groupe de sociétés",
      court: false,
      resume:
        "Trésorerie de chaque société, clients communs, contrats à dénoncer, reportings : Omega est réglé pour les groupes de plusieurs sociétés.",
    },
    carte: "Les chiffres de chaque société, les clients communs, les contrats et les reportings.",
    ecran: {
      titre: "Le groupe, ce lundi.",
      suite: "Les chiffres de chaque société sont arrivés. Omega signale les deux qui demandent un regard.",
    },
    tableau: {
      titre: "Sociétés du groupe",
      filtre: "Tous les pôles",
      colonnes: ["Société", "Pôle", "Ventes", "Trésorerie", "Statut"],
      lignes: [
        { initiales: "NN", fond: VERT, nom: "Négoce Nord", piece: "Distribution", montant: "412 k€", reste: "186 k€", statut: "À jour" },
        { initiales: "AV", fond: BLEU, nom: "Ateliers Vallon", piece: "Industrie", montant: "268 k€", reste: "94 k€", statut: "À jour" },
        { initiales: "TV", fond: BRUN, nom: "Transports Vallon", piece: "Logistique", montant: "154 k€", reste: "41 k€", statut: "Reporting en retard", alerte: true, coche: true },
        { initiales: "VI", fond: ROSE, nom: "Vallon Immobilier", piece: "Immobilier", montant: "73 k€", reste: "210 k€", statut: "À jour" },
        { initiales: "NS", fond: GRIS, nom: "Négoce Sud", piece: "Distribution", montant: "385 k€", reste: "62 k€", statut: "Écart à expliquer", alerte: true, coche: true },
        { initiales: "VS", fond: VERT, nom: "Vallon Services", piece: "Services", montant: "97 k€", reste: "38 k€", statut: "À jour" },
        { initiales: "GV", fond: BLEU, nom: "Garage Vallon", piece: "Automobile", montant: "121 k€", reste: "55 k€", statut: "À jour" },
        { initiales: "VE", fond: BRUN, nom: "Vallon Énergie", piece: "Énergie", montant: "88 k€", reste: "47 k€", statut: "À jour" },
      ],
      resume:
        "Deux sociétés demandent un regard. Transports Vallon n'a pas rendu son reporting du mois, et les ventes de Négoce Sud ne correspondent pas à ses encaissements.",
      voir: "Voir les 2\u00a0sociétés",
      valider: "Envoyer la synthèse",
    },
    enPlus: {
      a: {
        titre: "Clients et fournisseurs communs",
        texte: "Le même client porte trois noms dans trois sociétés. Omega propose une seule fiche, et une personne confirme.",
        colonnes: [
          { nom: "À réunir", cartes: [{ nom: "Hôtel du Port", note: "3 codes" }, { nom: "Mairie de Vallon", note: "2 codes" }] },
          { nom: "À confirmer", cartes: [{ nom: "SCI Les Palmiers", note: "2 codes" }] },
          { nom: "Réunis", cartes: [{ nom: "Cuisines Morel", note: "4 codes" }, { nom: "Garage Central", note: "2 codes" }] },
        ],
      },
      b: {
        titre: "Contrats à dénoncer",
        texte: "Chaque contrat garde son préavis. La lettre est prête avant la date limite.",
        lignes: [
          { titre: "Entretien ascenseurs", note: "Préavis de 3 mois", quand: "12 janv." },
          { titre: "Location de copieurs", note: "Préavis de 6 mois", quand: "31 janv." },
          { titre: "Assurance de la flotte", note: "Préavis de 2 mois", quand: "28 févr." },
        ],
      },
      c: {
        titre: "Reportings de chaque société",
        texte: "Les chiffres arrivent, ils sont contrôlés, puis ils rejoignent la synthèse du groupe.",
        etapes: ["Une société clôt son mois", "Ses chiffres sont vérifiés", "La synthèse est à jour"],
      },
      d: {
        titre: "Trésorerie du groupe",
        texte: "Vous voyez la trésorerie de chaque société et celle du groupe, semaine par semaine.",
        lignes: [
          { nom: "Vallon Immobilier", part: 100, note: "210 k€" },
          { nom: "Négoce Nord", part: 88, note: "186 k€" },
          { nom: "Négoce Sud", part: 30, note: "62 k€", alerte: true },
          { nom: "Transports Vallon", part: 20, note: "41 k€" },
        ],
      },
    },
    journee: {
      titre: "Une journée au siège",
      texte: "Quatre moments, du point du matin aux reportings.",
      moments: [
        {
          heure: "8 h",
          titre: "Le groupe sur une page", bref: "Ventes, trésorerie et retards, société par société.",
          texte: "Ventes, trésorerie et retards de chaque société sont à jour. Chaque chiffre s'ouvre sur la société d'où il vient.",
        },
        {
          heure: "11 h",
          titre: "Un client commun", bref: "Un total pour trois sociétés, une seule relance.",
          texte: "Il a des factures en retard dans trois sociétés. La direction voit le total et décide d'une seule relance.",
        },
        {
          heure: "15 h",
          titre: "Un contrat", bref: "Le préavis est compté, la lettre est prête.",
          texte: "Sa date limite de dénonciation approche. Omega a compté le préavis et préparé la lettre.",
        },
        {
          heure: "17 h",
          titre: "Les reportings", bref: "Le rappel à la société en retard est prêt.",
          texte: "Il en manque un. Le rappel à la société concernée est prêt, et la synthèse indique ce qui manque.",
        },
      ],
    },
    faq: {
      titre: "Les questions d'un groupe.",
      questions: [
        {
          q: "Chaque société peut-elle garder son logiciel ?",
          r: "Oui. Omega lit alors ses données sans rien y écrire. Une société peut aussi passer sur Omega, à son rythme.",
        },
        {
          q: "Combien un client doit-il à tout le groupe ?",
          r: "Ses comptes dans chaque société sont réunis sous une seule fiche, avec le total dû et le détail par société.",
        },
        {
          q: "Qui réunit deux fiches ?",
          r: "Une personne de chez vous. Omega propose le rapprochement, elle le confirme ou le refuse, et il reste réversible.",
        },
        {
          q: "Par où commence-t-on ?",
          r: "Par quelques sociétés et un premier besoin. Les autres rejoignent le groupe une fois que celui-ci fonctionne.",
        },
      ],
    },
  },
];

export function trouverMetier(slug: string): Metier | undefined {
  return METIERS.find((m) => m.slug === slug);
}
