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
      sujet: "Appels, mails et devis",
      fonctions: [
        { nom: "Appels transcrits", texte: "Chaque appel devient une fiche : qui, pour quel chantier, ce qui a été dit et ce qu'il reste à faire." },
        { nom: "Mails rangés par chantier", texte: "Ceux des clients et des fournisseurs rejoignent leur chantier, avec une réponse à relire." },
        { nom: "Photos et vocaux lus", texte: "Vos équipes écrivent comme d'habitude, par WhatsApp, SMS ou mail. Omega lit ce qu'elles envoient." },
        { nom: "Devis dicté sur place", texte: "Vous dictez sur le chantier. Le devis sort chiffré sur votre bibliothèque de prix, à relire avant l'envoi." },
        { nom: "Devis envoyé au client", texte: "Le mail est déjà écrit, avec le devis joint. Un devis dont il manque un prix ne part pas." },
        { nom: "Fil du chantier", texte: "Messages, photos et vocaux rejoignent leur chantier. Ceux qui n'ont pas trouvé le leur attendent à part." },
      ],
    },
    {
      sujet: "Travaux supplémentaires",
      fonctions: [
        { nom: "Travaux hors devis repérés", texte: "Un travail qui n'est pas au devis est repéré dans les photos et les vocaux de vos équipes." },
        { nom: "Avenants chiffrés sur vos prix", texte: "Chaque avenant reprend vos prix unitaires et porte ses photos datées." },
        { nom: "Signature sur place", texte: "Le client signe sur le téléphone du chef d'équipe, avant le début des travaux." },
        { nom: "Preuve de signature", texte: "Le nom du signataire, l'heure et le tracé restent avec l'avenant." },
        { nom: "Avenants non signés suivis", texte: "Chacun reste dans la liste du matin jusqu'à sa signature." },
      ],
    },
    {
      sujet: "Planning et sous-traitants",
      fonctions: [
        { nom: "Calendrier des chantiers", texte: "Tous les chantiers sur une même frise, avec les passages prévus et les réponses de chacun." },
        { nom: "Confirmation deux jours avant", texte: "Chaque sous-traitant confirme son passage. Un silence remonte la veille à 17\u00a0h." },
        { nom: "Remplaçants proposés", texte: "Quand un intervenant ne répond pas, Omega propose ceux de votre annuaire." },
        { nom: "Ordre des lots recalé", texte: "Un lot prend du retard : vous voyez ce qui bouge derrière lui avant d'accepter." },
        { nom: "Alerte météo", texte: "Pluie ou gel annoncés : un nouvel ordre d'intervention est proposé pour la semaine." },
        { nom: "Annuaire et disponibilités", texte: "Vos intervenants, leurs lots, leurs absences et leur attestation de vigilance." },
        { nom: "Accord permanent", texte: "Avec votre accord donné une fois, les demandes de confirmation partent sans validation une à une." },
      ],
    },
    {
      sujet: "Approvisionnement",
      fonctions: [
        { nom: "Commandes tirées du devis", texte: "Les quantités du devis et les dates du planning disent quoi commander, et quand." },
        { nom: "Date limite de commande", texte: "Elle est comptée à rebours depuis la pose, avec le délai du fournisseur." },
        { nom: "Livraisons calées sur la pose", texte: "Chaque livraison est proposée pour la veille de la pose. Rien n'attend sous la pluie." },
        { nom: "Bons de livraison comparés", texte: "Ce qui est livré est comparé à la commande. Il manque 25\u00a0m² de carrelage : c'est écrit." },
        { nom: "Matériel à rendre", texte: "La nacelle ou l'échafaudage resté sur le chantier garde sa date de retour." },
      ],
    },
    {
      sujet: "Marché, situations, réception",
      fonctions: [
        { nom: "Marché vérifié ligne à ligne", texte: "Le devis signé est importé, chaque ligne rejoint son lot, et chaque écart est accepté avec son motif." },
        { nom: "Avancement lu dans les photos", texte: "Les photos de la semaine servent de base à la situation de fin de mois." },
        { nom: "Situations de travaux", texte: "Elles se préparent lot par lot, et vous les relisez avant l'envoi." },
        { nom: "Factures par chantier", texte: "Chaque facture émise ou reçue est rattachée à son chantier et à son lot." },
        { nom: "Procès-verbal de réception", texte: "Avec ou sans réserves. Il donne la date de la retenue et celle du décompte." },
        { nom: "Réserves suivies", texte: "Chaque réserve est photographiée et datée. Celles qui sont hors marché sont chiffrées à part." },
        { nom: "Retenue et décompte final", texte: "La retenue de garantie garde sa date, et le projet de décompte se prépare avec son délai." },
      ],
    },
    {
      sujet: "Marge et équipe",
      fonctions: [
        { nom: "Marge à date, lot par lot", texte: "Le facturé, les achats et les heures de chaque lot, pour ceux qui voient les prix." },
        { nom: "Heures pointées", texte: "Une case par jour et par intervenant, avec une alerte au-delà des durées légales." },
        { nom: "Point du matin par personne", texte: "Conducteur, chef d'équipe, bureau, dirigeant : chacun reçoit sa liste." },
        { nom: "Point du mois", texte: "Les travaux repérés sont comparés à ceux qui ont été signés, puis facturés." },
        { nom: "Rôles et droits", texte: "Vous décidez qui valide un avenant et qui voit les prix." },
        { nom: "Journal des validations", texte: "Qui a validé quoi, et à quelle heure." },
        { nom: "Questions en français", texte: "« Qui vient lundi à Jules-Ferry ? » La réponse vient des messages, du planning et du devis du chantier." },
        { nom: "Relevé du chantier", texte: "Tout ce qu'Omega a relevé tient sur une page, à lire, à imprimer ou à garder en PDF." },
      ],
    },
  ],

  architectes: [
    {
      sujet: "Permis et urbanisme",
      fonctions: [
        { nom: "Calendrier du permis", texte: "Dépôt, instruction, accord tacite, affichage et recours : vous savez quand le chantier peut démarrer." },
        { nom: "Demandes de pièces", texte: "Chaque demande de la mairie est datée, avec les pièces à fournir et le délai pour répondre." },
        { nom: "Pièces PC1 à PC8 contrôlées", texte: "Les pièces du permis sont comparées entre elles, et leurs surfaces au Cerfa." },
        { nom: "PLU lu depuis l'adresse", texte: "Omega lit la zone et son règlement, puis en déduit les pièces que le permis demandera." },
        { nom: "Servitudes et risques", texte: "Inondation, argile, sismicité et abords des Monuments historiques, à la même adresse." },
        { nom: "Accessibilité, ERP, RE2020", texte: "Chaque point cite l'article de la règle qu'il invoque." },
      ],
    },
    {
      sujet: "Plans et pièces écrites",
      fonctions: [
        { nom: "Plans croisés", texte: "Planches, coupes et façades sont relues ensemble. Une cote changée est retrouvée partout où elle apparaît." },
        { nom: "Plans contre CCTP et DPGF", texte: "Ce que dit le plan est comparé à ce qu'écrivent les pièces du marché." },
        { nom: "Métré contre la DPGF", texte: "Le plan donne 412\u00a0m² de cloisons, la DPGF en prévoit 360\u00a0: l'écart est relevé." },
        { nom: "Une preuve par point", texte: "La page, les deux valeurs lues et la correction proposée. L'architecte tranche." },
        { nom: "Revérification à chaque indice", texte: "Seuls les écarts nouveaux remontent, même ceux que personne n'avait annoncés." },
        { nom: "Fonds de plan des bureaux d'études", texte: "Ils sont croisés avec les vôtres, à chaque version." },
        { nom: "Rapport PDF annoté et Excel", texte: "Les points relevés sortent dans un document à part, lot par lot." },
        { nom: "Points classés", texte: "Bloquant, majeur ou mineur. Les bloquants viennent en premier." },
      ],
    },
    {
      sujet: "Offres des entreprises",
      fonctions: [
        { nom: "Analyse des offres", texte: "Chaque offre est alignée sur la DPGF et comparée aux autres, ligne par ligne." },
        { nom: "Postes non chiffrés", texte: "Ils ressortent avec les réserves, avant l'attribution." },
        { nom: "Écarts à l'estimation", texte: "Un poste loin de votre estimation est signalé, avec son écart." },
        { nom: "Rapport d'analyse", texte: "Il est prêt à relire, puis à signer." },
        { nom: "Décennales contrôlées", texte: "Activités couvertes, dates et plafond sont comparés au lot attribué." },
        { nom: "Montants comparables", texte: "Un poste oublié est compté au prix médian des autres offres avant le classement." },
      ],
    },
    {
      sujet: "Suivi du chantier",
      fonctions: [
        { nom: "Situations contrôlées", texte: "Chacune est comparée au marché, à la précédente et à l'avancement constaté." },
        { nom: "Révision, retenue, pénalités", texte: "La révision des prix, l'avance, la retenue et les pénalités sont recalculées." },
        { nom: "Ordres de service", texte: "L'effet de chacun sur le montant et sur le délai est calculé." },
        { nom: "Visas des fiches techniques", texte: "Chaque fiche est suivie jusqu'à son avis : sans observation, avec observations ou refus." },
        { nom: "Dates butoirs des visas", texte: "Calées sur les délais de commande. Une fiche encore à viser remonte dix jours avant." },
        { nom: "Questions suivies", texte: "Une question à l'entreprise ou au bureau d'études reste ouverte jusqu'à sa réponse." },
        { nom: "Comptes rendus rédigés", texte: "Ils se préparent à partir de vos notes de visite." },
        { nom: "Points repris à chaque visite", texte: "Un point ouvert revient dans le compte rendu suivant, avec son âge." },
      ],
    },
    {
      sujet: "Réception et garanties",
      fonctions: [
        { nom: "Réserves jusqu'au bout", texte: "Chacune est suivie jusqu'à sa levée, puis jusqu'à la fin du parfait achèvement." },
        { nom: "DOE complet", texte: "Les pièces manquantes du dossier des ouvrages exécutés sont listées à la réception." },
        { nom: "Dossier de défense décennale", texte: "Points signalés, visas et refus, avec la pièce et la date, exportés en une fois." },
        { nom: "Registre des visas", texte: "Chaque visa rendu y garde sa date." },
        { nom: "Pièces du DOE réclamées", texte: "Chaque entreprise est interrogée sur ce qu'elle doit encore, jusqu'à sa réponse." },
        { nom: "Décennales à renouveler", texte: "Un rappel arrive trente jours avant la fin de validité d'une attestation." },
      ],
    },
    {
      sujet: "Vie de l'agence",
      fonctions: [
        { nom: "Honoraires et temps passé", texte: "Une phase qui consomme plus que prévu remonte avant la fin de la mission." },
        { nom: "Courrier à ranger", texte: "Ceux du guichet et des entreprises rejoignent leur projet. Les dates lues dedans sont à confirmer." },
        { nom: "Contrôles réglables", texte: "Vous réglez les tolérances, et vous suspendez un contrôle quand il ne sert pas." },
        { nom: "Décisions gardées", texte: "Vous choisissez qui tranche. Un point écarté ne revient pas à l'indice suivant." },
        { nom: "Historique des indices", texte: "Toutes les versions du dossier restent consultables." },
        { nom: "Tout ce qu'il faut viser", texte: "Situations, visas et réserves de tous vos projets, rangés par date limite." },
      ],
    },
  ],

  "cabinets-dentaires": [
    {
      sujet: "Le point du matin",
      fonctions: [
        { nom: "Trois décisions du jour", texte: "Le créneau à sauver, le plan à planifier, le fauteuil à remplir, avant le premier patient." },
        { nom: "La liste de l'assistante", texte: "Qui appeler, quel laboratoire relancer, quel rendez-vous poser, dans l'ordre." },
        { nom: "Appels à refaire", texte: "Les patients qui n'ont pas répondu reviennent dans la liste, avec le motif." },
        { nom: "Annulations du jour", texte: "Une annulation saisie à 8\u00a0h remonte dans les minutes qui suivent." },
        { nom: "Chiffres du jour", texte: "L'occupation prévue, les heures libres et les annulations de dernière minute." },
        { nom: "Suite des appels", texte: "Un rendez-vous noté pris est confirmé quand il apparaît dans l'agenda du cabinet." },
      ],
    },
    {
      sujet: "Créneaux et contrôles",
      fonctions: [
        { nom: "Créneaux à sauver", texte: "Chaque créneau libéré arrive avec les patients qui peuvent le prendre." },
        { nom: "Votre ordre de priorité", texte: "Un plan accepté, puis la liste d'attente, puis un contrôle dû. Vous le réglez." },
        { nom: "Durée et préférences", texte: "Le soin, sa durée et les préférences connues du patient sont pris en compte." },
        { nom: "Liste d'attente commune", texte: "Une seule pour tout le cabinet, avec ceux qui ont mal en premier." },
        { nom: "Contrôles dus", texte: "Les patients pas revus depuis un an sont placés en face des trous de l'agenda." },
        { nom: "Absences probables", texte: "Les rendez-vous qui risquent d'être manqués sont signalés à l'avance." },
        { nom: "Repartis sans rendez-vous", texte: "Les patients vus ce mois-ci sans prochain rendez-vous sont listés pour être rappelés." },
      ],
    },
    {
      sujet: "Plans et devis",
      fonctions: [
        { nom: "Plans sans rendez-vous", texte: "Les devis signés jamais planifiés remontent, du plus ancien au plus récent." },
        { nom: "Accords des mutuelles", texte: "Un accord reçu sans rendez-vous derrière est signalé." },
        { nom: "Devis à échéance", texte: "Vous êtes prévenu avant qu'il faille le refaire et redemander l'accord." },
        { nom: "Traitements interrompus", texte: "La séance jamais posée remonte, avec la dernière qui a été faite." },
        { nom: "Famille à planifier", texte: "Les proches à revoir sont proposés dans la foulée." },
        { nom: "Schéma dentaire", texte: "Les actes d'un plan se lisent dent par dent, avec le reste à charge." },
        { nom: "Un créneau pour chaque plan", texte: "Jusqu'à trois créneaux libres, de la durée de la séance suivante." },
      ],
    },
    {
      sujet: "Avant les rendez-vous",
      fonctions: [
        { nom: "Retours du laboratoire", texte: "Ils sont vérifiés deux jours avant la pose." },
        { nom: "Implants en stock", texte: "L'implant de chaque chirurgie de la semaine est vérifié, dans la bonne référence." },
        { nom: "Accords d'orthodontie", texte: "Un accord ne vaut que six mois : le traitement qui n'a pas commencé est signalé." },
        { nom: "Semestres d'orthodontie", texte: "Le semestre suivant qui n'a pas été posé remonte aussi." },
      ],
    },
    {
      sujet: "Fauteuils et équipe",
      fonctions: [
        { nom: "Charge par fauteuil", texte: "Vous voyez quel fauteuil tourne à vide, demi-journée par demi-journée." },
        { nom: "Agenda par fauteuil", texte: "Les rendez-vous du jour, un fauteuil par colonne." },
        { nom: "Assistante absente", texte: "Les soins à basculer sur un autre fauteuil sont proposés." },
        { nom: "Demi-journées vides", texte: "Celles des collaborateurs se voient à l'avance." },
        { nom: "Séances longues mal placées", texte: "Sans assistante, ou sur un fauteuil non équipé : elles sont signalées avec la raison." },
        { nom: "Objectifs par fauteuil", texte: "Jamais par personne, et réservés au titulaire." },
        { nom: "Soins à regrouper", texte: "Un fauteuil ouvert pour un ou deux soins : ceux qui peuvent les prendre sont proposés." },
      ],
    },
    {
      sujet: "Pilotage et accès",
      fonctions: [
        { nom: "Synthèse de la semaine", texte: "Une page pour le titulaire ou la direction." },
        { nom: "Taux de réinscription", texte: "La part des patients qui repartent avec leur prochain rendez-vous." },
        { nom: "Acceptation des devis", texte: "Ce qui est signé, ce qui attend et ce qu'il faut relancer." },
        { nom: "Plusieurs cabinets", texte: "Un point du matin par centre, avec les mêmes règles partout." },
        { nom: "Accès par rôle", texte: "Chacun voit ce qui le concerne, et chaque accès est inscrit au journal." },
        { nom: "Aucun message sans accord", texte: "Un patient ne reçoit que des messages que vous avez validés." },
        { nom: "Lecture seule", texte: "Omega lit votre logiciel dentaire et n'y écrit jamais." },
        { nom: "Export de vos données", texte: "Le titulaire peut tout exporter en un fichier, quand il le veut." },
      ],
    },
  ],

  "location-de-voitures": [
    {
      sujet: "Départs et retours",
      fonctions: [
        { nom: "État des lieux guidé", texte: "L'agent suit les angles à photographier. Une photo floue est refusée." },
        { nom: "Signature du client", texte: "Il signe l'état des lieux au départ, puis au retour." },
        { nom: "Retour comparé au départ", texte: "Les dommages sont comparés zone par zone, photos du départ et du retour côte à côte." },
        { nom: "Carburant, retard, kilomètres", texte: "Ils sont relevés au retour et chiffrés avec le reste." },
        { nom: "Facture sur votre barème", texte: "Chaque montant suit votre barème et la franchise du contrat." },
        { nom: "Accord de l'agence", texte: "Aucune facture ne part tant que l'agence ne l'a pas validée." },
      ],
    },
    {
      sujet: "Règlements et litiges",
      fonctions: [
        { nom: "Factures impayées", texte: "Chaque facture de retour est suivie et relancée jusqu'à son règlement." },
        { nom: "Cautions", texte: "Chacune est suivie, de sa prise au départ jusqu'à sa levée." },
        { nom: "Contestations bancaires", texte: "État des lieux signé, photos, barème et contrat partent dans un seul dossier." },
        { nom: "Sinistres et recours", texte: "Du constat au règlement, avec le recours pour les jours d'immobilisation." },
        { nom: "Dommage sans photo", texte: "Il ne se facture pas. L'écran le dit avant l'envoi de la proposition." },
        { nom: "Avoirs", texte: "Un avoir se demande depuis la facture, et reste au dossier du contrat." },
        { nom: "Factures électroniques", texte: "Le fichier de chaque facture est préparé, avec ce qui la ferait rejeter." },
      ],
    },
    {
      sujet: "Parc et atelier",
      fonctions: [
        { nom: "Remise en location", texte: "Inspection, nettoyage et recharge sont lancés dès le retour, avec l'heure du prochain départ." },
        { nom: "Départs menacés", texte: "Le responsable est prévenu quand un véhicule risque de ne pas être prêt." },
        { nom: "Entretien entre deux locations", texte: "Les révisions se placent dans les creux du planning, et l'atelier est prévenu." },
        { nom: "Garage et carrosserie", texte: "Chaque véhicule immobilisé garde sa date de retour. Si elle manque, un transfert est proposé." },
        { nom: "Rappels et contrôle technique", texte: "Le véhicule concerné est signalé, avec les réservations à déplacer." },
        { nom: "Vignette Crit'Air", texte: "Elle est rappelée au comptoir, sur la fiche du contrat." },
        { nom: "Anomalies attribuées", texte: "Chaque anomalie relevée au retour va à une personne nommée." },
      ],
    },
    {
      sujet: "Amendes et incidents",
      fonctions: [
        { nom: "Amendes", texte: "Chaque avis retrouve son contrat, et le conducteur est désigné dans les 45\u00a0jours." },
        { nom: "Frais de dossier", texte: "Ils sont refacturés au locataire." },
        { nom: "Péages sans barrière", texte: "Chaque passage est à payer sous 72\u00a0heures, puis refacturé au client." },
        { nom: "Pannes et accidents", texte: "Le dossier s'ouvre avec le contrat, et la dépanneuse est choisie dans votre grille." },
        { nom: "Alertes avant la limite", texte: "Pour une amende, l'agence est prévenue dix jours avant, puis trois jours avant." },
      ],
    },
    {
      sujet: "Réservations",
      fonctions: [
        { nom: "Réservations à risque", texte: "Celles qui pourraient ne pas être honorées remontent avant le départ." },
        { nom: "Montée en gamme", texte: "Un véhicule supérieur est libre : l'offre est proposée au comptoir." },
        { nom: "Contrats à regarder", texte: "Conducteur, historique et sinistres : ceux qui demandent un regard sont signalés." },
        { nom: "Véhicules inactifs", texte: "Ceux qui risquent de rester trois jours au parking, avec ce qu'on peut faire." },
        { nom: "Transferts entre agences", texte: "Ils sont groupés en une seule tournée, avant le pic de demande." },
      ],
    },
    {
      sujet: "Flotte et pilotage",
      fonctions: [
        { nom: "Fiche de chaque véhicule", texte: "Son revenu, son entretien, ses jours d'arrêt et sa valeur de revente." },
        { nom: "Sortie de flotte", texte: "Vendre, garder ou renouveler : le moment et le canal sont proposés, la direction valide." },
        { nom: "Plan de flotte", texte: "Ce qu'il faudra acheter, renouveler, vendre ou déplacer l'an prochain, agence par agence." },
        { nom: "Indicateurs par agence", texte: "Retours facturés, remise en location, dépannage, véhicules à sortir." },
        { nom: "Audit de vingt retours", texte: "Vingt retours passés sont relus pour voir ce qui n'avait pas été facturé." },
        { nom: "Questions en français", texte: "« Combien de retours abîmés n'ont pas été facturés ce mois-ci ? » La réponse vient avec ses chiffres." },
        { nom: "Point du matin par agence", texte: "L'état du parking et les décisions qui attendent, avant l'ouverture du comptoir." },
        { nom: "Journal des décisions", texte: "Chaque facture, dépanneuse ou mise en vente validée garde son auteur et sa date." },
      ],
    },
  ],

  avocats: [
    {
      sujet: "Pièces et faits",
      fonctions: [
        { nom: "Lecture des pièces", texte: "Conclusions, contrats, expertises et constats sont lus, même scannés." },
        { nom: "Chronologie sourcée", texte: "Chaque fait est daté, résumé et relié à la page de sa pièce." },
        { nom: "Contradictions", texte: "Quand deux pièces divergent, elles sont présentées côte à côte." },
        { nom: "Bordereau contrôlé", texte: "Chaque prétention est rapprochée des pièces invoquées et de leur numéro (art.\u00a0768)." },
        { nom: "Pièces jamais communiquées", texte: "Une pièce citée par le confrère et absente du dossier est relevée, avec la demande à lui faire." },
        { nom: "Pré-lecture", texte: "Faits, prétentions, moyens et pièces visées, pièce par pièce." },
        { nom: "Export Word et PDF", texte: "Le dossier de faits sort dans le format que vous utilisez." },
      ],
    },
    {
      sujet: "Procédure et délais",
      fonctions: [
        { nom: "Délais lus dans les avis RPVA", texte: "Ils sont classés du plus proche au plus lointain, et vous les confirmez." },
        { nom: "Délais d'appel", texte: "La date limite des conclusions est calculée, avec l'article qui la fonde." },
        { nom: "Avis à ranger", texte: "Un avis qui n'a pas trouvé son dossier vous attend dans une liste." },
        { nom: "Audiences", texte: "Elles se lisent dossier par dossier et s'exportent vers votre agenda." },
        { nom: "Expertises", texte: "Consignation, réunion, pré-rapport, dires et rapport : chaque date est suivie." },
        { nom: "Pièces attendues", texte: "Ce que doivent encore le client, l'expert et le confrère, avec la date de relance." },
        { nom: "Bordereau de communication", texte: "Vous choisissez les pièces et leur ordre. Il sort prêt à imprimer." },
      ],
    },
    {
      sujet: "Honoraires",
      fonctions: [
        { nom: "Conventions", texte: "Forfait, temps passé ou abonnement : chaque dossier suit la sienne." },
        { nom: "Forfaits dépassés", texte: "Le temps passé est comparé à la convention avant la facture." },
        { nom: "Temps proposé à la saisie", texte: "Omega propose des temps tirés du dossier. Vous les corrigez avant de les garder." },
        { nom: "Notes d'honoraires", texte: "Elles se préparent depuis les temps validés et sortent en PDF." },
        { nom: "Marge par dossier", texte: "Ce que rapporte chaque dossier, une fois le temps compté." },
        { nom: "Provisions", texte: "Demandées, reçues, puis déduites de la facture." },
        { nom: "Factures impayées", texte: "Celles qui ont plus de trente jours remontent." },
        { nom: "Compte détaillé définitif", texte: "En fin de dossier, il s'établit depuis les temps, les provisions et les factures." },
      ],
    },
    {
      sujet: "Pilotage du cabinet",
      fonctions: [
        { nom: "Charge par avocat", texte: "Les dossiers et les échéances de chacun, sur une page." },
        { nom: "Dossiers sans diligence", texte: "Ceux où rien n'a bougé depuis trente jours." },
        { nom: "Dossiers en série", texte: "Les contentieux qui se ressemblent sont regroupés." },
        { nom: "Point du matin", texte: "Les délais de la semaine et l'action à engager, avant la première audience." },
        { nom: "Tableau des honoraires", texte: "Convention, temps non facturé et reste dû : une ligne par dossier." },
      ],
    },
    {
      sujet: "Conformité",
      fonctions: [
        { nom: "Conflits d'intérêts", texte: "Chaque partie est comparée aux dossiers du cabinet, et votre décision est gardée." },
        { nom: "Vigilance antiblanchiment", texte: "Les dossiers assujettis sont suivis, avec les contrôles qui restent à faire." },
        { nom: "Dossiers cloisonnés", texte: "Un dossier sensible se ferme aux personnes que vous désignez." },
        { nom: "Clôture", texte: "Vous gardez l'export du dossier, puis ses pièces sont effacées." },
      ],
    },
    {
      sujet: "Secret professionnel",
      fonctions: [
        { nom: "Dossiers choisis un par un", texte: "Omega ne lit que ceux que vous lui ouvrez." },
        { nom: "Pièces chiffrées", texte: "Elles le sont sur votre poste, avant de partir." },
        { nom: "Aucun entraînement", texte: "Vos pièces n'entraînent aucun modèle, ni le nôtre ni celui d'un fournisseur." },
        { nom: "Journal des accès", texte: "Qui a consulté quel dossier, et à quelle date. Il s'exporte à tout moment." },
        { nom: "Lecture seule", texte: "Omega n'écrit rien dans vos outils et n'envoie rien en votre nom." },
      ],
    },
  ],

  groupes: [
    {
      sujet: "Le point du matin",
      fonctions: [
        { nom: "Décisions par direction", texte: "Finance, juridique, opérations : chacune voit ce qu'elle doit décider aujourd'hui." },
        { nom: "Le calcul et la pièce", texte: "Chaque proposition arrive avec ce qui la justifie." },
        { nom: "Valider, modifier, refuser", texte: "Rien ne part sans l'accord de la direction concernée." },
        { nom: "Page de la présidence", texte: "Les ventes, la trésorerie et les écarts de chaque société, sur une seule page." },
        { nom: "Questions sur le groupe", texte: "Vous interrogez Omega en français, et la réponse cite ses sources." },
      ],
    },
    {
      sujet: "Fiches communes",
      fonctions: [
        { nom: "Une fiche par client", texte: "Les codes de chaque société sont rangés sous un seul nom." },
        { nom: "Fournisseurs et articles", texte: "Même principe : une fiche pour tout le groupe, reliée aux codes de chacun." },
        { nom: "Rapprochements proposés", texte: "Deux codes désignent le même client : Omega montre pourquoi, une personne confirme." },
        { nom: "Coordonnées bancaires", texte: "Deux IBAN différents pour un même fournisseur sont signalés avant d'être réunis." },
        { nom: "Export", texte: "Les fiches communes s'exportent quand vous le voulez." },
        { nom: "Corrections validées", texte: "Renommer, réunir ou séparer deux fiches : chaque correction demande une validation." },
      ],
    },
    {
      sujet: "Finance du groupe",
      fonctions: [
        { nom: "Encours par client", texte: "Ce qu'un client doit à toutes vos sociétés réunies, échu compris." },
        { nom: "Seuils d'encours", texte: "Un client qui dépasse le seuil du groupe remonte." },
        { nom: "Comptes entre vos sociétés", texte: "Ce que l'une doit à l'autre est comparé des deux côtés, et l'écart est montré." },
        { nom: "Ventes des caisses", texte: "Magasin par magasin, comparées à la semaine d'avant." },
        { nom: "Trésorerie sous le plancher", texte: "Une société qui passe sous le seuil que vous avez fixé remonte le matin." },
        { nom: "Ventes face à l'objectif", texte: "Chaque société est comparée à l'an dernier, à la même date, et à son objectif." },
      ],
    },
    {
      sujet: "Contrats et reportings",
      fonctions: [
        { nom: "Contrats à dénoncer", texte: "La date limite de chaque reconduction tacite est calculée depuis son préavis." },
        { nom: "Fiche de chaque contrat", texte: "La société, l'échéance, le préavis et la décision prise." },
        { nom: "Reportings dus", texte: "Ce que chaque société doit à ses marques et à ses banques, par échéance." },
        { nom: "Reportings en retard", texte: "Reçus, en retard ou manquants, société par société." },
        { nom: "Prestataires en commun", texte: "Vous voyez qu'un même prestataire a trois contrats dans trois sociétés." },
      ],
    },
    {
      sujet: "Livraisons abîmées",
      fonctions: [
        { nom: "Réserves au transporteur", texte: "Trois jours pour l'écrire : Omega compte et vous prévient." },
        { nom: "Photos du constat", texte: "L'emballage, l'étiquette et chaque dommage restent avec la livraison." },
        { nom: "Lettre de protestation", texte: "Elle est prête, à relire puis à envoyer en recommandé." },
        { nom: "Le délai de chaque transport", texte: "Route, international, mer ou avion : le compte à rebours suit la règle du transport." },
      ],
    },
    {
      sujet: "Sources et règles",
      fonctions: [
        { nom: "Lecture seule", texte: "Omega lit vos logiciels, vos caisses et vos tableurs sans rien y écrire." },
        { nom: "Accord de votre informatique", texte: "Chaque source se branche avec son accord, et se débranche de la même façon." },
        { nom: "Une règle pour le groupe", texte: "Un préavis, un délai ou un seuil s'écrit une fois et vaut pour chaque société." },
        { nom: "Société après société", texte: "On commence par un pôle, puis les suivantes rejoignent les mêmes fiches." },
        { nom: "Journal", texte: "Qui a validé quoi, et quand." },
        { nom: "Exports automatiques", texte: "Les exports de chaque logiciel sont lus dès leur arrivée, sans saisie." },
      ],
    },
  ],
};
