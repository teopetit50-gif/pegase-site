/* ══════════════════════════════════════════════════════════════════════
   /formation — section 05, la page Formation de l'ERX (23/12/2026)

   Teo a validé les écrans de cette page à venir, puis : « Mets-les en
   ligne ». Elle n'existe pas encore dans l'ERX : la section le dit
   (« Bientôt », « Nous la préparons »). Les visages sont des photos libres
   de droits (outils/ecrans-formation/visages/CREDITS.txt) : la mention
   « Images d'illustration » reste sous les écrans, et aucun nom ni aucun
   poste n'est donné à ces personnes.
   Images : outils/ecrans-formation/rendre.mjs. Elles sont en français : la
   section n'est pas dans la page anglaise (outils/en/ignorer.json).
   ══════════════════════════════════════════════════════════════════════ */

export const ECRANS = "/formation/ecrans";

export const BIENTOT = {
  pastille: "05 — Bientôt",
  titre: "Une page Formation,",
  suite: "dans votre ERX.",
  chapo: "Les vidéos, les cours et l'avancement de votre équipe, au même endroit. Nous la préparons : voici à quoi elle ressemblera.",
  choix: "Les écrans de la page Formation",
  mention: "Images d'illustration",
  /* `large` et `gauche` cadrent l'écran au téléphone : sa largeur, puis ce qui
     est caché à gauche (le menu d'Omega), en pourcentage du cadre. */
  vues: [
    {
      id: "catalogue",
      titre: "Toutes vos vidéos",
      texte: "Rangées par tâche. Chacun reprend là où il s'est arrêté.",
      alt: "La page Formation dans Omega : une vidéo pour commencer, puis les cours sur les relances, les factures et la banque.",
      large: 208,
      gauche: 34,
    },
    {
      id: "cours",
      titre: "Un cours par tâche",
      texte: "Quelques vidéos, dans l'ordre, et ce que l'on sait faire à la fin.",
      alt: "Le cours « Envoyer les relances » : cinq vidéos, dont trois déjà vues.",
      large: 208,
      gauche: 34,
    },
    {
      id: "equipe",
      titre: "Où en est votre équipe",
      texte: "Qui a regardé quoi, et ce qu'il reste à voir.",
      alt: "La page Votre équipe : les cours terminés, les vidéos regardées et l'avancement de cinq personnes.",
      large: 208,
      gauche: 34,
    },
    {
      id: "attestation",
      titre: "Une attestation de suivi",
      texte: "Elle se télécharge quand le cours est terminé.",
      alt: "L'attestation de suivi d'un cours terminé, avec la date, le numéro et la signature.",
      large: 172,
      gauche: 28,
    },
  ],
  lecons: {
    titre: "Chaque leçon montre votre écran.",
    texte: "On vous dit où regarder, et quoi décider.",
    liste: [
      { id: "visite", titre: "Prendre Omega en main", texte: "Lire son tableau de bord, le premier jour." },
      { id: "lecon", titre: "Envoyer les relances", texte: "Écarter un client qui conteste sa facture." },
      { id: "lecon-facture", titre: "Valider une facture", texte: "Comparer cinq points, toujours dans le même ordre." },
      { id: "lecon-tresorerie", titre: "Suivre la trésorerie", texte: "Voir ce que l'argent encaissé va payer." },
      { id: "lecon-banque", titre: "Rapprocher la banque", texte: "Que faire d'un paiement sans pièce." },
      { id: "lecon-client", titre: "Répondre à un client", texte: "Vérifier l'agenda avant de donner une date." },
    ],
  },
};
