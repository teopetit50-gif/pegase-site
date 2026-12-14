import { LIEN_AUDIT } from "@/components/espace2/portail";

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
  pastille: "Logiciel sur mesure",
  titre: "Votre façon de travailler devient votre logiciel.",
  texte:
    "Vous recopiez les ventes de la veille chaque matin, vous voyez les ruptures de stock trop tard, vos devis restent sans relance. Racontez-nous votre façon de travailler une fois : nous la mettons dans votre logiciel, avec vos règles.",
  audit: "Réserver un audit",
  methode: "Voir la méthode",
  signature: "Vous n'avez aucun cahier des charges à écrire",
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
  ecrire: "Ouvrir l'écran",
  note: "Ajouter une note", fusion: "Relier à un sujet", tache: "Demander un réglage", plus: "Plus",
  essentiel: "L'essentiel", resume: "Résumé", fil: "Ce qui est lu", avenir: "À venir", demande: "Votre demande",
  etape: "Réglage n°", reglages: "Réglages à l'usage", activite: "Histoire de l'écran", details: "Détails",
  nom: "Écran", nature: "Contenu", equipe: "Demandé par", adresse: "Lu dans", sujet: "Sujet", dernier: "Mis à jour",
};

const G = "/sur-mesure/glyphes";

export const ECRANS: Ecran[] = [
  {
    id: "tableau", accentClass: "bg-orange-500", name: "Tableau du matin", role: "Ventes de la veille, par famille",
    equipe: "Direction", location: "Votre logiciel de gestion", sujet: "Sujet n° 9", reponse: "Se construit",
    lastInteraction: "ce matin, 7 h 30", glyphe: `${G}/tableau.svg`, fil: "Les ventes de la veille",
    summary: "Les ventes de la veille sont dans le tableau à 7 h 30, classées par famille d'articles. Plus personne ne recopie le tableur avant la réunion.",
    upcoming: { title: "Prochain envoi", dateLine: "Mar. 9 déc., 7 h 30", day: "MAR", date: "09" },
    reglage: { step: 3, label: "Colonnes par famille", total: 9 },
    activities: [
      { type: "recit", actor: "Direction", action: "a décrit", target: "son tableau du matin", time: "Rendez-vous", glyphe: `${G}/direction.svg` },
      { type: "reponse", actor: "Omega", action: "a construit", target: "le tableau", time: "Proposition", glyphe: "" },
      { type: "validation", actor: "Direction", action: "a validé", target: "les colonnes", time: "En service", glyphe: `${G}/direction.svg`, success: true },
    ],
  },
  {
    id: "relance", accentClass: "bg-emerald-500", name: "Relance des devis", role: "Devis sans réponse, relance préparée",
    equipe: "Commerce", location: "Votre logiciel de gestion", sujet: "Sujet n° 11", reponse: "S'ajoute",
    lastInteraction: "il y a 2 h", glyphe: `${G}/relance.svg`, fil: "6 devis sans réponse",
    summary: "Six devis sont sans réponse depuis sept jours. Pour chacun, la relance est écrite avec vos formules habituelles. Vous la relisez, puis elle part.",
    upcoming: { title: "Relances à valider", dateLine: "Lun. 8 déc., 9 h 00", day: "LUN", date: "08" },
    reglage: { step: 2, label: "Délai passé à sept jours", total: 9 },
    activities: [
      { type: "recit", actor: "Commerce", action: "a demandé", target: "une relance des devis", time: "Rendez-vous", glyphe: `${G}/commerce.svg` },
      { type: "reponse", actor: "Omega", action: "a ajouté", target: "la relance", time: "Proposition", glyphe: "" },
      { type: "validation", actor: "Commerce", action: "valide", target: "chaque envoi", time: "En service", glyphe: `${G}/commerce.svg`, success: true },
    ],
  },
  {
    id: "stock", accentClass: "bg-blue-500", name: "Alerte de stock", role: "Articles passés sous leur seuil",
    equipe: "Magasin", location: "Votre logiciel de gestion", sujet: "Sujet n° 10", reponse: "Se règle",
    lastInteraction: "il y a 1 h", glyphe: `${G}/stock.svg`, fil: "4 articles sous le seuil",
    summary: "Quatre articles sont passés sous leur seuil cette nuit. La liste arrive au magasin avant l'ouverture, avec la quantité restante de chacun.",
    upcoming: { title: "Prochaine vérification", dateLine: "Mar. 9 déc., 6 h 00", day: "MAR", date: "09" },
    reglage: { step: 5, label: "Seuil revu par article", total: 9 },
    activities: [
      { type: "recit", actor: "Magasin", action: "a signalé", target: "des ruptures vues trop tard", time: "Rendez-vous", glyphe: `${G}/magasin.svg` },
      { type: "reponse", actor: "Omega", action: "a réglé", target: "l'alerte par seuil", time: "Proposition", glyphe: "" },
      { type: "validation", actor: "Magasin", action: "a revu", target: "les seuils", time: "En service", glyphe: `${G}/magasin.svg`, success: true },
    ],
  },
  {
    id: "documents", accentClass: "bg-rose-500", name: "Documents classés", role: "Pièces reçues, renommées et rangées",
    equipe: "Administratif", location: "Votre boîte de réception", sujet: "Sujet n° 12", reponse: "S'ajoute",
    lastInteraction: "il y a 20 min", glyphe: `${G}/documents.svg`, fil: "14 pièces classées ce jour",
    summary: "Chaque pièce reçue est renommée selon votre règle et rangée dans le dossier de son client. Quand le dossier n'est pas sûr, la pièce reste de côté jusqu'à ce que vous la rangiez.",
    upcoming: { title: "Pièces à vérifier", dateLine: "Lun. 8 déc., 17 h 00", day: "LUN", date: "08" },
    reglage: { step: 1, label: "Noms des dossiers", total: 9 },
    activities: [
      { type: "recit", actor: "Administratif", action: "a montré", target: "sa règle de nommage", time: "Rendez-vous", glyphe: `${G}/administratif.svg` },
      { type: "reponse", actor: "Omega", action: "a ajouté", target: "le classement", time: "Proposition", glyphe: "" },
      { type: "validation", actor: "Administratif", action: "vérifie", target: "les pièces en doute", time: "En service", glyphe: `${G}/administratif.svg`, success: true },
    ],
  },
];

export const ONGLETS: Record<string, string> = {
  tableau: "Tableau du matin",
  relance: "Relance préparée",
  stock: "Alerte de stock",
  documents: "Documents classés",
};

/* Grille sous le héros : ce que nous entendons en rendez-vous, en mots typographiques (aucun logo).
   Sur téléphone la case fait 139 px de large et le mot ne se coupe pas : rester sous 17 signes. */
export const LU = {
  aria: "Ce que nous entendons en rendez-vous",
  items: [
    { name: "Tableau du matin", fontFamily: "var(--font-jakarta)", fontWeight: 600, fontSize: 16 },
    { name: "Alerte de stock", fontFamily: "var(--font-geist-mono)", fontWeight: 500, fontSize: 13, uppercase: true, letterSpacing: "0.06em" },
    { name: "Relances", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" },
    { name: "Frais bancaires", fontFamily: "var(--font-jakarta)", fontWeight: 500, fontSize: 17, italic: true },
    { name: "Classement", fontWeight: 600, fontSize: 16, uppercase: true, letterSpacing: "0.06em" },
    { name: "Balance client", fontWeight: 500, fontSize: 16, letterSpacing: "-0.01em" },
    { name: "Entre sociétés", fontFamily: "var(--font-geist-mono)", fontWeight: 600, fontSize: 14 },
    { name: "Vente en ligne", fontFamily: "var(--font-jakarta)", fontWeight: 700, fontSize: 17 },
    { name: "Devis", fontWeight: 800, fontSize: 20, letterSpacing: "0.08em" },
    { name: "Banque", fontFamily: "var(--font-geist-mono)", fontWeight: 500, fontSize: 16, uppercase: true, letterSpacing: "0.14em" },
  ],
};

/* Les trois points de départ. Aucun prix : chacun est chiffré à l'audit. */
export const FORMULES = {
  titre: "Vous choisissez par où commencer",
  sous: "Un module, un logiciel sur mesure à côté du vôtre, ou tout votre logiciel : chaque point de départ est chiffré à l'audit.",
  renvoi: { avant: "Garder votre logiciel ou le remplacer : les deux chemins sont comparés sur la page", label: "Garder ou remplacer", href: "/garder-ou-remplacer" },
  prix: "Chiffré à l'audit",
  prixSous: "d'après votre récapitulatif",
  repere: "Sans migration",
  plans: [
    {
      id: "module", name: "Un module", cta: "Réserver un audit",
      pour: "Pour régler une demande précise, sans toucher au reste.",
      lignes: [
        "Un sujet de votre récapitulatif, traité de bout en bout",
        "Relié à votre logiciel de gestion actuel",
        "Vos règles, vos mots, vos modèles de documents",
        "Vous relisez chaque message avant l'envoi",
        "Installation par nos soins, assistance en français",
      ],
    },
    {
      id: "a-cote", name: "À côté du vôtre", cta: "Réserver un audit", popular: true,
      pour: "Un logiciel sur mesure posé à côté de votre logiciel de gestion, qui reste en place.",
      lignes: [
        "Plusieurs sujets réunis dans un seul logiciel",
        "Vos écrans du matin, vos alertes, vos relances",
        "Votre logiciel de gestion continue de servir",
        "Rôles et droits par service",
        "Réglages poursuivis à l'usage",
      ],
    },
    {
      id: "tout", name: "Tout votre logiciel", cta: "Réserver un audit",
      pour: "Votre logiciel de gestion remplacé par un seul, construit sur votre façon de travailler.",
      lignes: [
        "Ventes, achats, stock, banque et comptabilité",
        "Vos demandes sur mesure dans le même logiciel",
        "Vos clients, articles et factures en cours repris",
        "Un seul endroit pour toute l'entreprise",
        "Données hébergées à Paris, en France",
      ],
    },
  ],
};

export type Question = { question: string; answer: string; lien?: { href: string; label: string } };

export const FAQ: { titre: string; sous: string; aria: string; categories: { id: string; label: string; onglet: string; items: Question[] }[] } = {
  titre: "Questions fréquentes",
  sous: "Les questions que pose une direction avant de confier sa façon de travailler.",
  aria: "Catégories de questions",
  categories: [
    { id: "methode", label: "La méthode", onglet: "Méthode", items: [
      { question: "Qui écrit le cahier des charges ?", answer: "Nous. Vous racontez votre façon de travailler avec vos mots, et nous vous la rendons par écrit, en sujets numérotés. Vous corrigez ce qui est faux : « le 11 est faux » suffit. Ce récapitulatif corrigé tient lieu de cahier des charges." },
      { question: "Faut-il préparer quelque chose avant le rendez-vous ?", answer: "Non. Venez avec ce que vous avez en tête, même dans le désordre. Un tableau que vous refaites, un message que vous retapez, une capture d'écran : cela suffit pour commencer." },
      { question: "Et si ma demande n'existe nulle part ?", answer: "Elle se construit. Ce qui n'existe que chez vous est bâti sur le même socle que le reste et arrive dans le même logiciel. Vous la lisez d'abord dans le récapitulatif, puis dans la proposition, avant toute construction. Des exemples de ce qui se construit sont décrits sur la page", lien: { href: "/offres/sur-mesure", label: "Le sur-mesure en détail" } },
    ] },
    { id: "logiciel", label: "Votre logiciel", onglet: "Logiciel", items: [
      { question: "Dois-je changer de logiciel ?", answer: "Non. Un module ou un logiciel sur mesure se pose à côté de votre logiciel de gestion, qui reste en place. Vous pouvez aussi choisir de le remplacer. Les deux chemins sont comparés sur la page", lien: { href: "/garder-ou-remplacer", label: "Garder ou remplacer" } },
      { question: "Que se passe-t-il quand mon organisation change ?", answer: "Vous nous le dites, et le changement est traité comme les autres demandes. Les règles s'ajustent aussi à l'usage : ce que vos équipes remarquent après la mise en service est repris." },
      { question: "Qui valide ce qui part vers mes clients ?", answer: "Vous, ou la personne que vous désignez. Au départ, tout passe par elle. Ensuite, vous réglez le seuil sous lequel une relance ou un message part seul." },
    ] },
    { id: "prix", label: "Prix et données", onglet: "Prix", items: [
      { question: "Combien cela coûte ?", answer: "Le prix dépend de ce que vous demandez : un réglage, un ajout et une construction ne représentent pas le même travail. Il est chiffré à l'audit, d'après votre récapitulatif, et vous le lisez par écrit avant de vous engager." },
      { question: "À qui appartient ce qui est construit, et où sont mes données ?", answer: "Vos données restent les vôtres : elles sont hébergées à Paris, en France, ou sur vos propres serveurs, et vous pouvez les exporter ou les faire supprimer sur demande. Vos automatisations s'exportent en fichiers lisibles, sans format propriétaire. Les conditions de propriété et de reprise de ce qui est construit pour vous sont fixées au devis, avant la construction. Le détail se lit sur la page", lien: { href: "/vos-donnees", label: "Où vont vos données" } },
    ] },
  ],
};
