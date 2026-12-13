# Omega Équipe : inventaire complet avant la refonte efferd

- **Date** : 12/12/2026 (heure de Guadeloupe), avant la première ligne de code de la refonte.
- **Demande** : refaire tout le design de l'app Omega Équipe (`app-equipe/`) en copie 1:1 de la DA de `efferd.com/view/dashboard-12`, sombre par défaut avec la bascule clair / sombre, sans rien supprimer. Le relevé de la référence est dans `RELEVE-EFFERD-2026-12-12.md`, à côté.
- **Méthode** : lecture du code (`src/lib/route.js`, `src/v2/Coquille.tsx`, `src/v2/navigation.tsx`, `src/ecrans/Fiche.jsx`, chaque écran monté), puis vérification de chaque import. Les écrans qui ne sont plus montés sont listés à part (§ 10) : ils ne se refont pas, puisque personne ne peut les ouvrir.
- **Colonne « Refonte »** : remplie au fil du chantier (date et état de la page dans la nouvelle DA).
- **État au 13/12** : chaque adresse de cet inventaire est dans la nouvelle DA, dans les deux thèmes. La recette (`RECETTE-2026-12-12.md`, à côté) a parcouru les 56 routes, les 36 sous-vues, puis 17 pages de détail et 7 pages du suivi chargées avec des données fictives, aux cinq largeurs (390, 768, 1024, 1440, 1700). Les écrans de connexion autres que l'entrée n'ont pas été déclenchés (§ 3 de la recette).

Adresses en `#/…` (l'app route par le hash). Chemins relatifs à `app-equipe/`.

---

## 1. Démarrage et connexion (`src/App.jsx`, `src/ecrans/Seuil.jsx`)

| Phase | Écran | Contenu à garder | Refonte |
|---|---|---|---|
| `deconnecte`, étape `entree` | `Connexion` | « Espace interne de l'équipe… », champs Adresse e-mail et Mot de passe, boutons « Se connecter » (« Un instant… ») et « Pas de mot de passe ? Recevoir un lien par e-mail », erreurs traduites | ✓ 12/12 — carte nova de 384 px (composant `Carte`) ; capturée à 1440 et 390 px, sombre et clair |
| `deconnecte`, étape `lien` | `Connexion` | « Un e-mail vient de partir à … », champ « Ou le lien copié, ou le code reçu », boutons « Valider » et « Retour » | ✓ 12/12 — même `Carte`, mêmes champs et boutons (non déclenché : il faudrait envoyer un e-mail de connexion) |
| `refuse` | `Refuse` | message d'accès réservé, bouton « Changer de compte » | ✓ 12/12 — même `Carte` (non déclenché : il faudrait un compte sans accès) |
| `erreur` | `Erreur` | « Les données n'ont pas pu être lues. », bouton « Réessayer » | ✓ 12/12 — même `Carte` (non déclenché : il faudrait couper la base) |
| autre | `Attente` | « Chargement… » | ✓ 12/12 — même fond que la carte (passage de moins d'une seconde) |

## 2. La coquille (`src/v2/Coquille.tsx`, `src/v2/navigation.tsx`)

Ce qui l'entoure chaque page et qui doit rester, fonction par fonction :

| Élément | Fonction à garder | Refonte |
|---|---|---|
| Lien d'évitement | « Aller au contenu » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Rail des sections | Accueil, Clients, Agenda, Terrain, Pilotage, Équipe, Documents (+ Réglages), avec compteurs | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Volet des pages | titre et sous-titre de section, groupes de liens, compteurs, liens « vide » grisés, liens « bientôt » à cadenas « à venir » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Menu Organisation (logo) | « Omega » coché, « Actualiser les données » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Aide (popover) | raccourcis ⌘K et Échap, la phrase « Rien ne s'efface pour de bon… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Alertes (popover, cloche) | comptes rendus en retard, prochaines actions en retard ; vide « Rien d'urgent. » ; pastille quand la liste n'est pas vide | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Menu du compte | nom et rôle ; Apparence Sombre / Clair ; Relier ou Délier Google ; Recharger WhatsApp ; Oublier WhatsApp sur ce Mac ; Actualiser les données ; Se déconnecter | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Barre du haut | bouton du tiroir (mobile), flèches Page précédente / suivante (fenêtre du Mac), titre de la page (`titreDe`) | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Portée | « Toute l'équipe » ; Modules Terrain et Pilotage ; dix modules « à venir » à cadenas (FILED, CASHD, REPUT, OFFLOAD, VARELO, TAVARO, LORANI, TIROMA, TAMILA, DALIRO) ; « Clients récents » (six) | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Rechercher | bouton « Rechercher… ⌘K », raccourcis ⌘K / Ctrl+K et F hors saisie | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Nouveau… | Nouveau client ; Nouveau rendez-vous (client prérempli sur une fiche) ; Noter dans le suivi (sur une fiche) | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Assistant (popover) | « Ouvrir Claude » dans l'app du Mac, sinon l'explication | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Tiroir (mobile) | même navigation, croix « Fermer la navigation », fermeture à chaque changement de page | ✓ 12/12 — feuille de 288 px comme le Sheet d'efferd ; la croix devient le bouton du panneau, même rôle (« Fermer la navigation ») ; recette 5 largeurs × 2 thèmes sans écart |
| Palette (`Palette.tsx`) | champ « Rechercher un client, un rendez-vous, une page… » ; sections Créer, Pages, Clients, Rendez-vous à venir ; pied ↑↓ / ↵ ; vide « Aucun résultat. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Dialogues globaux (`src/coquille/Dialogues.jsx`) | `DialogueRdv` (Nouveau / Modifier le rendez-vous, Supprimer), `DialogueGoogle` (lecture seule), `DialogueClient` (Nouveau client / Modifier la fiche), `Confirmation` | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Messages (`Communs.jsx`) | un message à la fois, 2,4 s (6 s pour une erreur) | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| Pont de Claude | `brancherInterface({ libre, confirmer })`, `useCouvert()` qui masque la vue native de WhatsApp sous un voile | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

Confirmations recensées (titres exacts, à garder mot pour mot) : « Supprimer ce compte rendu ? », « Retirer cette action du plan ? », « Marquer ce mail comme envoyé ? », « Supprimer cette entrée ? », « Mettre la mission à la corbeille ? », « Refaire le programme ? », « Mettre cette pièce à la corbeille ? », « Mettre cette transcription à la corbeille ? », « Supprimer cette fiche poste ? », « Supprimer ces réponses ? », « Supprimer cette proposition ? », « Retirer la page ? », « Noter l'envoi ? », « Plan validé ? », « Feu vert pour le lot N ? », « PV du lot N signé ? », « Fiche « … » remise ? », « Prêt à démarrer ? », « Go pour la bascule ? », « <agent> en réel ? », « Retirer la clôture ? », « Retirer ce document de la liste ? », « Mettre cette ligne à la corbeille ? », « Retirer cette absence ? », « Supprimer ce rendez-vous ? », « Délier Google ? », « Oublier WhatsApp sur ce Mac ? ».

## 3. Accueil

| Adresse | Écran | Sous-vues, menus, modales | États vides | Refonte |
|---|---|---|---|---|
| `#/` (et `#/a-valider`) | `VueEnsembleEquipe` (`v2/daliro`) + `JourneeAccueil` | onglet « Vue d'ensemble », menu Actions (Nouveau client, Nouveau rendez-vous) ; « Vos clients » ; « Actions à faire » (cases, `CarteValidation`, bascules équipe / toutes) ; « Cette semaine » ; « Ta journée » ; « Les prochains jours » ; volet Membres et Aller à | « Aucun client suivi… », « Rien en attente », « Aucun rendez-vous aujourd'hui » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/activite` | `ActiviteEquipe` (`v2/pages`) | périodes 24 h / 7 j / 30 j / Depuis le début ; filtres type et client ; panneau Détail ; cartes Propriétés, Clients, Activité | « Aucun événement », « Rien ne correspond à ces filtres… », « Aucun client sur la période. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/relances` | `RelancesEquipe` (`v2/daliro`) | vues À faire / Tous, filtre de semaine, carte centrale, fenêtre « Noter faites » | « Rien à faire », « Aucune relance préparée aujourd'hui… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

## 4. Clients, groupes, parcours

| Adresse | Écran | Sous-vues, menus, modales | États vides | Refonte |
|---|---|---|---|---|
| `#/clients[?statut=…]` | `ListeClients` (`v2/daliro`) | menu Vues (Tous, six statuts, Au fond) ; colonnes épinglables, tri, recherche ; « Nouveau client » | « Aucun client pour l'instant… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/groupes` | `ListeGroupes` | liste des groupes | « Aucun groupe pour l'instant… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/groupes/<id>?onglet=apercu\|schema\|societes` | `FicheGroupe` (+ `Schema`, `Societes`, `Groupe` de `ecrans/Groupes.jsx`) | onglets Aperçu, Schéma, Sociétés ; volet Propriétés, Avancement (Statuts / Sociétés / Rendez-vous), Rendez-vous, Activité ; nouveau rendez-vous | « Aucun territoire, et le schéma est vide. », « Aucune fiche client dans ce groupe. », « Aucun rendez-vous… », « Aucune note ni aucun appel… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/etapes/<clé>` | `EtapeEquipe` (`v2/pages`) | Aperçu / Clients / En cours / Fait ; menus Clients en cours, Clients qui l'ont passée, Qui s'en charge ; « À faire à cette étape » ; aside Les chiffres ; à l'étape R2, cartes `FicheDemo` | « Aucun client à cette étape. », « Aucun client n'a encore passé cette étape. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/etapes/<clé>?vue=clients[&etat=encours\|fait]` | `EtapeEquipe` (table) | fil d'Ariane, onglets par santé, filtre, tri, Options d'affichage, panneau Détails (Santé / Suivi par) | « Aucun client ne correspond. », « Aucun client n'en est là » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

Les quinze clés (`src/lib/parcours.js`) : vendre `mise-en-relation`, `r1`, `compte-rendu`, `r2`, `proposition`, `signature` ; livrer `lancement`, `audit-sur-site`, `synthese`, `restitution`, `mise-en-place`, `formation`, `demarrage`, `jalon-direction`, `suivi-mensuel`.

## 5. La fiche client (`src/ecrans/Fiche.jsx` dans le cadre `v2/daliro/FicheClient.tsx`)

`#/clients/<id>` (`dernier` = la dernière fiche ouverte). Fiche inconnue : « Cette fiche n'existe pas ou a été retirée. » + « Revenir aux clients ».

**Le cadre** : fil d'Ariane ; menu « Actions sur la fiche » (Modifier la fiche…, Nouveau rendez-vous…, Noter dans le suivi, Ranger une pièce, Détails du client, Groupe) ; ronds téléphone, WhatsApp, e-mail, rendez-vous ; pilules des pages (`pagesDuClient`, grisées quand rien n'est rangé) ; volet `VoletClient` sur l'aperçu et le suivi (Propriétés, Avancement Étapes / Documents / Rendez-vous, Rendez-vous, Activité).

| Adresse (`#/clients/<id>…`) | Écran | Sous-vues et blocs | États vides | Refonte |
|---|---|---|---|---|
| (rien) | `ApercuClient` | Aperçu, Propriétés, Maintenant, Ressources, Notes, Ses problèmes, Ce qui s'est dit, Le reste de la fiche, dépliant chiffres / choix, tableau des étapes, menu Étape | « Aucune prochaine action », « Aucun document rangé », « Aucun problème rangé… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=suivi` | `PointAffaire` | Le point | « Rien ne presse sur cette affaire. », « Aucune relance faite… », « Aucun échange noté », « Aucun rendez-vous à venir. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=suivi&vue=historique` | `BoiteSuivi` | filtres de statut, « Seulement ce qui est à traiter », panneau détail | « Aucune entrée de suivi… », « Aucune entrée ne correspond. », « Aucune entrée choisie » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=rendez-vous` | `RendezVous` | à venir, passés | « Aucun rendez-vous à venir », « Aucun rendez-vous passé avec ce client. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=pieces[&poste=…]` | `Pieces` (+ `DocumentsAttendus`, `EditionPiece`) | dépôt, brouillons, « Documents à recevoir », fenêtre « Modifier la pièce » | « Aucune pièce pour {client}. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=transcription[&tr=…]` | `Transcriptions` | vue, ajout, fenêtre « Modifier la transcription » | « Pas encore de transcription rangée… », « Rien ne correspond à cette recherche. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=audit[&fiche=…&etape=r1\|r2\|lancement\|restitution]` | `Audit` (+ `Salle`, `SalleR2`) | fiche d'audit, fiche R2, visio de lancement, préparer la restitution ; salle repliable, Démarrer / Terminer / Reprendre + chrono | jamais vide (fiche vierge) | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=compte-rendu[&cr=…]` | `CompteRendu` | contrôles de chiffres, `PlanAction`, `MailDeSuivi`, `MailParti`, `SourcesRdv` | « Pas encore de compte rendu pour ce client… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=reponses[&rep=…&porte=1]` | `Reponses` (+ `PlacePorteR2`) | réponses par problème, porte « Prêts pour la R2 » | « Pas encore de réponses… », « Aucun problème coché… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=proposition[&prop=…]` | `Proposition` | `PageEnLigne`, `ATrancher` | « Pas encore de proposition… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=sur-site[&poste=…]` | `SurSite` / mission (`Mission.jsx`) | Ma journée, Dates et équipe, Avant J-10 à J-1, Programme, Boucles, Après J+1 à J+10 ; Problèmes relevés ; fiche poste | « Aucun entretien prévu… » (+ Préparer la mission, Nouvelle fiche poste) | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=sur-site&poste=<synthèse>` | `SyntheseEquipe` | Problèmes et chiffrage, Circuits (pleine page), Réponses, Plan de mise en place, Compte rendu et plan | « Pas encore de synthèse », « Aucun circuit… », « Pas encore de plan… », « Pas encore écrit… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=restitution[&poste=reunion\|support]` | `RestitutionEquipe` | Réunion de restitution, Support de la restitution | « Pas encore de synthèse », « Pas encore de fiche de restitution » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=mise-en-place[&poste=…]` | `MiseEnPlaceEquipe` | tableau, Reprise des données, Agents à blanc, Recette, Point de la semaine | « Aucun agent dans la mise en place… », « Rien de noté depuis lundi… », « Rien n'attend de son côté. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=formation[&poste=…]` | `FormationEquipe` | Qui apprend quoi, Les séances (à venir / passées), Il sait faire (À noter, Absents, Faits seul), Les fiches au poste, Prêt à démarrer | « Aucun métier… », « Aucune séance… », « Aucune absence notée… », « Aucun critère rempli… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=demarrage[&poste=…]` | `DemarrageEquipe` | Veille et jour J (À faire, Faits, Pas justes, Tout), Agents en réel, Questions et incidents (Bloquants, Gênes, Questions, Résolus), Les 30 jours | « Rien dans cet onglet », « Aucun contrôle ne correspond » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?onglet=suivi-mensuel[&poste=…&mois=]` | `SuiviMensuelEquipe` / `JalonDirection` | Le mois, La santé, L'historique, Améliorations et demandes (Tout, Améliorations, Ce qui coince, Demandes en plus), Jalon de direction | « Aucun point tenu… », « Rien ne coince. », « Aucun mois mesuré », « Rien dans cet onglet. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `?etape=<clé>` | `EtapeClient` | onglets, menus Les étapes du bloc, Les documents de l'étape, Qui s'en charge | « Rien de rangé pour l'instant. », « Rien ne manque. », « Pas encore : {client} est à l'étape … » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

## 6. Agenda, mail, WhatsApp

| Adresse | Écran | Sous-vues, menus, modales | États vides | Refonte |
|---|---|---|---|---|
| `#/agenda[?onglet=…&vue=liste\|calendrier…]` | `AgendaEquipe` (`v2/teo`) | onglets Planning, À venir, À préparer, À boucler, Plusieurs jours, Passés, Annulés ; bascule Liste / Calendrier (le calendrier = `PlanningEquipe`) ; filtres genre et client ; pages ; panneau Détail (précédent / suivant, Modifier, Caler) ; sélection multiple (Copier, Ajouter au calendrier) | « Aucun rendez-vous cette semaine. », « Aucun rendez-vous à venir », « Aucune fiche à préparer », « Rien à boucler », « Aucun rendez-vous sur plusieurs jours », « Aucun rendez-vous passé », « Aucun rendez-vous annulé », « Rien pour ce filtre », « Aucun lieu noté. », « Aucune note. » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/mail[/<fil>]?boite=recus\|nonlus\|envoyes` | `MailsEquipe` (`v2/teo`) | boîtes Réception, Non lus, Envoyés ; Filtres, Affichage (grouper, tri) ; carte du fil, Répondre à tous ; Nouveau message ; brouillons à relire (relance, cr, syn, lan, man, rst, mep, fo, dem, sm, rappel) | Google non déclaré, non relié (« Relier Google »), accès refusé (« Relier de nouveau »), « Gmail n'a pas répondu. », « Aucun mail », « Aucun mail ne correspond », « Aucune conversation ici. », « Mail introuvable », « Lecture… », envoi non autorisé | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/whatsapp` | `WhatsApp` (`ecrans/WhatsApp.jsx`) | en-tête et puce Relié / À relier / Ouverture ; cadre de la vue native du Mac | version web, « WhatsApp Web ne répond pas », QR à scanner, erreur + Réessayer, « WhatsApp revient dès que cette fenêtre est fermée. », « Ouverture de WhatsApp… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

## 7. Terrain et pilotage

| Adresse | Écran | Sous-vues, menus, modales | États vides | Refonte |
|---|---|---|---|---|
| `#/terrain/choisir\|signer\|resultats\|ventes-suivantes` | `TerrainEquipe` (`v2/tamila`) | Choisir (six sections), Ce qui manque pour signer, Résultats, Ventes suivantes ; pied Clients suivis | « Aucun prospect », « Aucune date notée », « Aucune alerte », « Aucune mise en relation », « Aucun prospect contacté », « Aucun export attendu », « Aucun mandat attendu », « Aucune proposition », « Aucun client signé », « Rien à signaler », « Rien de relevé » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/audits` | `AuditsSurSite` (`v2/daliro`) | frise Mois / Trimestre / Année ; phases | « Aucun audit sur site… », « Aucune mission ne correspond au filtre. », « Rien dans cette phase. », « Rien de pressé », « Aucun constructeur nommé » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/chiffres[?vue=couts]` | `ChiffresEquipe` (`v2/tamila`) | filtre client, Période, menu Noter… (quatre dialogues : jours, chiffre d'affaires, coût, code client) ; Vue d'ensemble, Le socle, La vente, L'opération ; vue coûts : marge et jours, marge par client, trois coûts | « Pas encore mesuré », « Aucun client suivi dans une étape datée. », « Aucun montant saisi… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/socle[?vue=revue&onglet=…&id=…]` | `RegistreSocle` (`v2/pages`) | Revue du lundi, À trancher, Entrent au socle, Attendent un 2e client, Restent chez le client, Tous ; filtres sorte, modèles, terrain ; recherche ; cartes DEMANDE et REMONTÉE ; « Nouvelle demande » | « Aucune demande ne correspond », « Rien à trancher lundi… », « Rien à trancher », « Aucune demande ici », « Rien n'entre au socle avant deux clients », « Aucun client pour l'instant » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

## 8. Équipe

| Adresse | Écran | Sous-vues, menus, modales | États vides | Refonte |
|---|---|---|---|---|
| `#/equipe/planning?lundi=…&densite=…&type=…` | `PlanningEquipe` (`v2/daliro`) | Semaines / Mois ; Personnes montrées ; flèches ; « Noter une absence » (fenêtre, Retirer) | « Aucun renfort pour l'instant… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/equipe/membres` | `MembresEquipe` (`v2/lin`) | filtre Tous / Associés / Renforts ; fenêtres absence, renfort, rôle | « Aucun membre trouvé », « Aucun renfort pour l'instant… », « Aucun membre ne correspond à ce filtre. », « Personne ce mois-ci », « Rien de prévu sur les sept prochains jours » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/equipe` | `EquipeRenforts` | onglets Tous / Renforts / Associés ; tris Nom, Prochaine mission, Priorité, Santé ; fenêtre « Ajouter un renfort » / « Modifier » | « Aucun renfort pour l'instant… », « Rien de prévu » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/equipe/renforts/<id>` | `FicheRenfort` | Les tests, Missions à venir, Missions faites | « Aucune mission prévue. », « Aucune mission faite… », « Aucun test ni avis noté… » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

## 9. Documents et réglages

| Adresse | Écran | Sous-vues, menus, modales | États vides | Refonte |
|---|---|---|---|---|
| `#/documents[/<clé>][?partie=N]` | `DocumentsOmega` (`v2/pages`) | barre « Texte du Doc, version N… », Ouvrir le PDF, Ouvrir le Doc ; volet Nos documents + Dans ce document | « Aucun document rangé », « Ce document n'est pas rangé » + lien | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| `#/reglages/skills[/<dossier>]` | `SkillsClaude` (`v2/lin`) | familles (Tous + sept), recherche ; page d'un skill : fil d'Ariane, plan, infos, Copier | « Aucun skill sur ce Mac… », « Aucun skill ne correspond… », « Skill introuvable » | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |
| volet Réglages | (pas d'écran) | Général, Accessibilité, Données : liens « à venir » à cadenas ; Équipe → `#/equipe/membres` ; Skills de Claude | | ✓ 12/12 — DA efferd ; recette 5 largeurs × 2 thèmes sans écart |

## 10. Écrans qui ne sont plus montés (ne se refont pas)

Vérifié import par import : `src/coquille/Coquille.jsx` (l'ancienne coquille) et ce qu'elle seule tire (`ecrans/Clients.jsx`, `ecrans/Agenda.jsx` semaine / jour, `ecrans/Mail.jsx`, `coquille/Recherche.jsx`) ; la fonction `Aujourdhui` ; `EcranEtape` et `Relances` de `Parcours.jsx` ; `ecrans/Relances.jsx` ; `coquille/Carte.jsx`, `coquille/Resume.jsx` ; la page `ValidationsEquipe` (ses exports restent utilisés par l'accueil) ; dans `Fiche.jsx`, `Entete`, `VueEnsemble`, `ONGLETS_FICHE`, `BarreEtape`, `CorpsEtape`, `Suivi`, `Echanges`, `ProchaineAction`, `Redaction` ; la liste de `Groupes.jsx` ; `v2/espace2/Toasts.tsx` (aucun import).

Deux remarques sans conséquence pour la refonte : `#/reglages` seul n'est lu par aucune route (la branche `reglages` de la coquille ne s'affiche jamais) ; `?vue=jour|semaine` est encore lu par `route.js` mais l'agenda actuel l'ignore.

## 11. Les feuilles de style concernées

Environ 75 feuilles, 35 000 lignes : `styles/*.css` (base, omega, app, accueil, r2, mission, synthese, proposition), `v2/espace2/espace2.css` (la coquille et les jetons `--v2-*`), `v2/espace2/client.css`, `v2/habillage.css`, et les familles par page : `lin/*` (Linear : lin, linear-pulse, linear-initiative, linear-reglages, linear-docs, linear-cycle…), `daliro/*` (Attio, Cal.com, Float, Plain : dal-*, plain-*, float-planning…), `tamila/*` (tamp-*), `teo/*`, `varelo/*`, `tavaro/*`, `pages/*` (eq-*). Les couleurs passent déjà presque toutes par les jetons `--v2-*` (directement, ou par `--lin-*`, `--dal-*`, `--p-*`…), et `outils/habillage-v2.mjs` remplace au build les couleurs écrites en dur de `styles/*.css`.
