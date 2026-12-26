/* ══════════════════════════════════════════════════════════════════════
   /offres, la page « Logiciel » — textes (24/12/2026)

   L'ordre des blocs vient de vesence.com/platform, le dessin est celui de
   la charte (voir app/offres/page.tsx). Les mots viennent d'Omega : ceux de l'ancienne page (commit 22dfa2f,
   components/offres-archi) et des onglets de /gestion, resserrés à la
   longueur des leurs. Les écrans sont sur données d'exemple
   (outils/ecrans-erx).
   ══════════════════════════════════════════════════════════════════════ */

export const LIENS = {
  audit: "/reserver-un-audit",
  erx: "/erx",
  surMesure: "/sur-mesure",
  agents: "/agents-ia",
  donnees: "/vos-donnees",
};

export const HERO = {
  pastille: "Logiciel",
  marque: "Omega.",
  titre: "Un seul ERX.",
  texte:
    "Ventes, achats, stock, banque, comptabilité et documents, sur les mêmes données. Des agents y font les relances et les saisies du jour.",
  bouton: "Réserver un appel",
  comprendre: "Comprendre l'ERX",
  vues: [
    {
      nom: "Aujourd'hui",
      src: "/produit/tableau-de-bord.webp",
      alt: "Exemple de la vue Aujourd'hui d'Omega, sur des données d'exemple : ventes, banque, décisions à valider et actions faites pendant la nuit.",
    },
    {
      nom: "Boîte mail",
      src: "/offres/ecrans/boite-mail.webp",
      alt: "Exemple de la boîte mail d'Omega : chaque message reçu, ce que l'agent en a fait, et les deux réponses qui attendent votre accord.",
    },
    {
      nom: "Recouvrement",
      src: "/erx/ecrans/enonce-logiciel.webp",
      alt: "Exemple de la vue Recouvrement d'Omega : les factures à échoir et en retard, et les relances préparées par les agents.",
    },
  ],
  pause: "Pause",
  lecture: "Lecture",
  exemple: "Écrans sur données d'exemple",
};

export const QUESTION = {
  pastille: "Vos outils",
  titre: "Branché sur les outils",
  suite: "que vous gardez.",
  texte:
    "Nous branchons Omega sur vos outils et nous reprenons les données de votre ancien logiciel. Vous posez ensuite vos questions avec vos mots.",
  exemple: "Données d'exemple",
  echanges: [
    { q: "Combien de factures ne sont pas payées\u00a0?", r: "7 factures, pour 14\u00a0630,00\u00a0€. Trois sont en retard." },
    { q: "Quels articles sont passés sous leur seuil\u00a0?", r: "La pompe à eau et le raccord laiton de 20\u00a0mm. La commande est préparée." },
    { q: "Qui n'a pas répondu à son devis\u00a0?", r: "Garage du Lac, devis de 2\u00a0214,40\u00a0€. Il a déjà été relancé une fois." },
  ],
};

export type Module = {
  id: string;
  nom: string;
  fort: string;
  texte: string;
  lien: { libelle: string; href: string };
  alt: string;
};

export const MODULES = {
  etiquette: "Dans le logiciel",
  titre: "Tous vos modules.",
  suite: "Les mêmes données.",
  sommaire: "Les modules",
  liste: [
    {
      id: "ventes",
      nom: "Ventes",
      fort: "Du devis à l'encaissement.",
      texte: "Une vente validée met à jour le stock et la comptabilité.",
      lien: { libelle: "Voir les relances", href: "/agents-ia#relances" },
      alt: "Exemple du module Ventes : les devis, leur montant et leur statut, du brouillon à la facture.",
    },
    {
      id: "achats",
      nom: "Achats",
      fort: "De la commande à la facture.",
      texte: "Une livraison réceptionnée met à jour le stock, et la facture est rapprochée de sa commande.",
      lien: { libelle: "Voir les factures", href: "/agents-ia#factures" },
      alt: "Exemple du module Achats : les commandes fournisseurs, leur date et leur état, de la proposition à la facture rapprochée.",
    },
    {
      id: "stock",
      nom: "Stock",
      fort: "Chaque article, par dépôt.",
      texte: "Ventes et achats y inscrivent leurs mouvements, sans ressaisie. Sous le seuil, une commande est proposée.",
      lien: { libelle: "Voir la gestion", href: "/gestion" },
      alt: "Exemple du module Stock : les articles par dépôt, leur seuil, et deux articles passés dessous avec une commande préparée.",
    },
    {
      id: "banque",
      nom: "Banque",
      fort: "Une pièce pour chaque ligne de relevé.",
      texte: "Omega propose le rapprochement, et vous voyez ce qui va rentrer et sortir sous trente jours.",
      lien: { libelle: "Voir la gestion", href: "/gestion" },
      alt: "Exemple du module Banque : le solde, ce qui reste à encaisser et à payer, et les opérations rapprochées de leur facture.",
    },
    {
      id: "comptabilite",
      nom: "Comptabilité",
      fort: "Toujours validée par une personne.",
      texte: "Ventes et achats y passent leurs écritures, et Omega suit votre TVA.",
      lien: { libelle: "Voir la gestion", href: "/gestion" },
      alt: "Exemple du module Comptabilité : la TVA du mois et les écritures, dont trois attendent une validation.",
    },
    {
      id: "documents",
      nom: "Documents",
      fort: "Renommés et classés à l'arrivée.",
      texte: "Facture, bon de livraison ou relevé : chaque pièce rejoint le dossier de son client ou de son fournisseur.",
      lien: { libelle: "Voir ce qu'il lit", href: "/il-analyse" },
      alt: "Exemple des documents reçus : leur nouveau nom, leur nom d'arrivée et le dossier où ils sont classés.",
    },
    {
      id: "catalogue",
      nom: "Agents",
      fort: "Vous réglez ce qui part seul.",
      texte: "Sous votre seuil, l'envoi part seul. Au-dessus, une personne valide. Chaque action est inscrite au journal.",
      lien: { libelle: "Voir les agents", href: "/agents-ia" },
      alt: "Exemple du journal des décisions : trois envois préparés par les agents attendent votre accord, et la liste de ce qui a été décidé.",
    },
  ] as Module[],
  agents: [
    { nom: "Relances", texte: "Les devis sans réponse et les factures échues", href: "/agents-ia#relances" },
    { nom: "Clients inactifs", texte: "La reprise de contact avec vos anciens clients", href: "/agents-ia#clients-inactifs" },
    { nom: "Demandes clients", texte: "Une réponse à chaque demande, à toute heure", href: "/agents-ia#demandes" },
    { nom: "Factures fournisseurs", texte: "Chaque facture lue, contrôlée et transmise", href: "/agents-ia#factures" },
  ],
  surMesure: {
    titre: "Il vous manque un module ?",
    suite: "Nous le construisons dans votre ERX.",
    bouton: "Découvrir le sur-mesure",
  },
};

export const POURQUOI = {
  etiquette: "Pourquoi",
  titre: "Une seule base.",
  texte:
    "Ventes, stock et comptabilité lisent les mêmes chiffres. Rien à installer : Omega s'ouvre dans le navigateur, au bureau, au dépôt ou chez un client.",
  outils: [
    { nom: "Gmail", logo: "gmail" },
    { nom: "WhatsApp", logo: "whatsapp" },
    { nom: "Drive", logo: "drive" },
    { nom: "Sheets", logo: "sheets" },
    { nom: "Agenda", logo: "agenda" },
    { nom: "Sage", logo: "sage" },
    { nom: "QuickBooks", logo: "quickbooks" },
    { nom: "Shopify", logo: "shopify" },
    { nom: "Stripe", logo: "stripe" },
    { nom: "Notion", logo: "notion" },
  ],
  modules: ["Ventes", "Achats", "Stock", "Banque", "Comptabilité", "Documents"],
  pause: "Pause",
  lecture: "Lecture",
};

export const PAROLE = {
  phrase: "Le chiffre qui manque en fin de mois, c'est un devis sans réponse ou une facture jamais relancée.",
  titre: "Le problème que les agents règlent",
  texte: "Les demandes arrivent plus vite qu'on ne les traite. Les relances dépendent d'une seule personne.",
  lien: "Voir ce qu'ils reprennent",
};

export const APPEL = {
  titre: "Tout commence par un appel.",
  texte: "Une heure, offerte.",
  bouton: "Réserver un appel",
};
