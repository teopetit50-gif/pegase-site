import type { ContenuQuestionnaire } from "./questionnaire-page";

/* Maison Lavigne n'existe pas : c'est l'exemple qu'on montre (29/12/2026).
   Les questions d'un vrai client ne s'écrivent jamais dans ce dépôt. */
export const EXEMPLE: ContenuQuestionnaire = {
  "client": "Maison Lavigne",
  "titre": "Préparons votre visio.",
  "intro": "À notre premier rendez-vous, vous nous avez expliqué comment vous travaillez. Avec ces réponses, nous chiffrons ce que vous gagnez et nous vous montrons le logiciel sur vos propres cas.",
  "duree": "une dizaine de minutes",
  "limite": "15 janvier",
  "parties": [
    {
      "picto": "envoi",
      "titre": "Vos devis",
      "rappel": [
        "34 devis",
        "attendaient une réponse",
        "Ils partent par mail, et personne n’a le temps de rappeler."
      ],
      "questions": [
        {
          "q": "Combien de devis envoyez-vous par mois ?",
          "type": "nombre",
          "aide": "par mois",
          "pourquoi": "Pour savoir quelle part de vos devis reste sans réponse."
        },
        {
          "q": "Sur dix devis, combien sont acceptés ?",
          "type": "nombre",
          "aide": "sur 10",
          "pourquoi": "Pour estimer combien de ventes une relance peut vous ramener."
        },
        {
          "q": "Quel est le montant d’un devis moyen ?",
          "type": "nombre",
          "aide": "€",
          "pourquoi": "Pour passer d’un nombre de devis à une somme."
        }
      ]
    },
    {
      "picto": "dossier",
      "titre": "Votre stock",
      "rappel": [
        "6 h",
        "par semaine à recopier les ventes",
        "Chaque vendredi, les ventes du magasin sont tapées une seconde fois dans le tableau du dépôt."
      ],
      "questions": [
        {
          "q": "Qui recopie les ventes dans le tableau ?",
          "type": "texte",
          "aide": "Prénom et poste",
          "pourquoi": "Pour préparer l’écran de la personne qui s’en servira le plus."
        },
        {
          "q": "Combien de livraisons partent avec une erreur ?",
          "type": "nombre",
          "aide": "par mois",
          "pourquoi": "Pour compter ce que coûte un stock qui n’est pas à jour."
        },
        {
          "q": "Quand une livraison est fausse, que faites-vous ?",
          "type": "long",
          "aide": "Racontez la dernière fois",
          "pourquoi": "Pour vous montrer le logiciel sur ce cas précis."
        }
      ]
    },
    {
      "picto": "horloge",
      "titre": "Vos paiements",
      "rappel": [
        "2 jours",
        "par mois à relancer les clients",
        "Vos relances se font à la main, quand quelqu’un a le temps."
      ],
      "questions": [
        {
          "q": "En ce moment, combien de factures sont en retard ?",
          "type": "nombre",
          "aide": "factures",
          "pourquoi": "Pour savoir combien de relances préparer."
        },
        {
          "q": "Pour quel montant, à peu près ?",
          "type": "nombre",
          "aide": "€",
          "pourquoi": "C’est l’argent qui pourrait rentrer plus tôt."
        },
        {
          "q": "Avant qu’une relance parte, qui doit la valider ?",
          "type": "texte",
          "aide": "Prénom et poste",
          "pourquoi": "Le logiciel prépare la relance, une personne de chez vous garde la main."
        }
      ]
    },
    {
      "picto": "donnees",
      "titre": "Vos logiciels",
      "rappel": [
        "3 logiciels",
        "qui ne se parlent pas",
        "Une caisse, un tableau et Sage. La même vente est tapée deux fois."
      ],
      "questions": [
        {
          "q": "Combien vous coûtent-ils ensemble ?",
          "type": "nombre",
          "aide": "€ par an",
          "pourquoi": "Pour comparer avec ce que vous payez déjà."
        },
        {
          "q": "L’un de ces contrats se termine-t-il bientôt ?",
          "type": "texte",
          "aide": "Lequel, et quand",
          "pourquoi": "Pour choisir la bonne date, sans payer deux fois."
        },
        {
          "q": "Combien de personnes s’en serviront chaque jour ?",
          "type": "nombre",
          "aide": "personnes",
          "pourquoi": "Pour prévoir les accès et la formation."
        }
      ]
    },
    {
      "picto": "coche",
      "titre": "Votre visio",
      "rappel": [
        "Avant juin",
        "le début de votre saison",
        "Vous ne voulez pas changer de logiciel en pleine saison."
      ],
      "questions": [
        {
          "q": "Dans six mois, qu’est-ce qui vous ferait dire « ça valait le coup » ?",
          "type": "long",
          "aide": "Avec vos mots",
          "pourquoi": "Ce sera l’objectif écrit de notre travail."
        },
        {
          "q": "Qu’est-ce qui doit marcher dès le premier jour ?",
          "type": "long",
          "aide": "Le plus important d’abord",
          "pourquoi": "Pour commencer par là."
        },
        {
          "q": "Quel budget avez-vous en tête pour l’année ?",
          "type": "nombre",
          "aide": "€",
          "pourquoi": "Pour vous proposer quelque chose qui tient dedans."
        },
        {
          "q": "Qui sera là pendant la visio ?",
          "type": "long",
          "aide": "Prénom, poste, et ce que chacun veut voir",
          "pourquoi": "Pour que chacun voie ce qui le concerne."
        }
      ]
    }
  ]
};
