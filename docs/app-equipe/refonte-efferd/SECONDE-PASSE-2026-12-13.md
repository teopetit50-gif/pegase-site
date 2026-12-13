# Refonte efferd : la seconde passe (13/12/2026)

Teo a refusé la première passe (branche `refonte-efferd`, 9aea275) : elle recolorait les anciennes pages. Dans la seconde, chaque page prend la composition et les composants de la référence (efferd.com/view/dashboard-12), avec les vraies données. Rien n'est supprimé.

## Comment c'est fait

- `src/v2/efferd/tw.css` est généré par `outils/efferd-tw/generer.py`. Il ne garde que les classes Tailwind présentes à la fois dans la référence et dans nos sources, scopées sous `#omega`. Les anciennes feuilles ne s'appliquent pas sous `.efd`.
- Les composants de la référence sont dans `src/v2/efferd/ui.tsx`, `blocs.tsx` et `menus.tsx`. Les pages sont dans `efferd/pages`, les onglets de la fiche dans `efferd/onglets`, les écrans de livraison dans `efferd/livraison`.
- La restitution et la synthèse sont réécrites à la main sur le kit `livraison/kit.tsx`.
- La mise en place, la formation, le démarrage, le suivi mensuel, le jalon, la page d'étape et « À recevoir » sont des copies converties. Le script remplace les classes d'avant par les utilitaires de la référence. `livraison/pont.tsx` refait les pièces partagées avec les mêmes propriétés :
  - la carte au milieu devient la Dialog de la référence ;
  - la note devient une carte ;
  - l'interrupteur devient le Switch ;
  - les menus deviennent le DropdownMenu ;
  - les icônes d'état deviennent celles de lucide.

  La logique est reprise telle quelle. Les fichiers d'origine restent, inutilisés.

## Preuves

- Sonde `anciens-gabarits` (routes de base, sous-vues et pages de détail) : 36 routes, aucun ancien gabarit dans le contenu.
- Gestes : mise en place 7/7 (préparer, cinq vues, fenêtre d'un lot), plus les suites `gestes-pages`, `gestes-agenda` et `gestes-fiche`.
- Captures sur le client fictif « Maison Test » : dossier `captures-2026-12-13/`.
- Gestes : pages 377/377 (24 scénarios), agenda 31/31, fiche 29/29, mise en place 7/7.
- Recette aux 5 largeurs (390, 768, 1024, 1440, 1700), sombre et clair : 280 pages par thème, 0 débordement, 0 erreur, 0 couleur, police ou rayon hors jetons, 0 chevauchement.
- Écarts qui restent : à 1024 px, deux intitulés de colonne sont coupés, « Formé par » (renforts, 8 colonnes) et « WhatsApp » (relances). Le texte entier s'affiche au survol.
- Les fichiers d'origine (daliro/*Equipe, pages/EtapeClient, lin/ListeRegles…) restent dans le dépôt, mais ne sont plus branchés. Une session qui modifiait ces écrans doit désormais modifier `efferd/livraison`.
