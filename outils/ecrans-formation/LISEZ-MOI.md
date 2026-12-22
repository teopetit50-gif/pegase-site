# L'atelier des écrans de la page Formation (dans l'app)

Six maquettes de la page **Formation** de l'app Omega, dessinées le
22/12/2026 à la demande de Teo, pour illustrer `/formation`. **Cette page
n'existe pas encore dans l'app** : ces images montrent ce qu'on veut
construire. Avant d'en mettre une en ligne, vérifier que l'app sait le faire,
ou que Yacer s'y engage.

**Deuxième dessin.** Teo a refusé le premier (« j'aime pas le design ») et
demandé de partir de 21st.dev. L'ambiance est maintenant celle du film de
`/formation` : crème, blanc, noir, et une brume violet-rose-orange. Cinq
écrans ne parlent plus du permis : seul `permis.webp` attend l'accord de Yacer
sur ce point.

| image (`public/formation/ecrans/`) | ce qu'elle montre | place prévue sur `/formation` |
|---|---|---|
| `parcours.webp` | le prochain geste, 3 sur 7, envois fermés | sous le film |
| `gestes.webp` | les sept gestes, chacun avec son image et son état | 02, « Chaque geste a sa vidéo » |
| `video-et-ecran.webp` | la banque, la ligne à décider éclairée, la vidéo à côté | 02, à la place de l'extrait provisoire |
| `permis.webp` | une facture à juger, 5 erreurs trouvées sur 6, un indice | section nouvelle |
| `equipe.webp` | qui est prêt, qui bloque, ouvrir les envois | 03, « Nous ouvrons les envois » |
| `nouveautes.webp` | ce qui a changé, et le geste à refaire | 03, « Chaque nouveauté arrive avec sa vidéo » |

Chaque image fait 2560 × 1600. **Aucune n'est encore posée sur la page.**

Tout est inventé : la société, ses clients, ses fournisseurs, et les six
personnes (Nadia, Hugo, Inès, Karim, Paul, Élise). Les écrans racontent une
seule histoire : Nadia à 3 gestes sur 7, puis au milieu du geste de la banque,
puis devant ses factures d'entraînement, puis prête dans la vue d'Élise.

## Refaire une image

```bash
node outils/ecrans-formation/rendre.mjs
```

```bash
GARDER=1 node outils/ecrans-formation/rendre.mjs permis
```

- `plans.html` : les six plans. `{{coche}}` pose une icône, `{lire}` le triangle.
- `formation.css` : tout le style. Seules la police et les icônes viennent
  d'`outils/ecrans-erx/`.
- `construire.py` : assemble `ecrans.html` (fabriqué, non versionné), avec les
  icônes d'`ecrans-erx` et les espaces insécables.
- `rendre.mjs` : s'arrête en erreur si un texte déborde ou se coupe.

La colonne d'icônes suit le rôle : Nadia ne voit ni les ventes ni le stock.
Aucune durée de vidéo n'est affichée, tant qu'aucune n'est tournée.

## Les composants de 21st.dev qui ont servi de modèle

Redessinés en HTML et CSS pour ces images, sans reprendre leur code. Pour la
vraie page de l'app, repartir du composant : il est en React, animé et
accessible. Vérifier sa licence avant (GooseUI est en MIT).

| écran | composant | numéro |
|---|---|---|
| `parcours` | Learning Streak Tracker, `@codeandchill/ardeo-streak` | 52613 |
| `parcours` (bas) | Video Synced Steps, GooseUI | 52840 |
| `gestes` | Feature Card, `@vora-aryan/prestige-feature-card` | 53437 |
| `video-et-ecran` | Product Tour, `@laziekiki/product-tour` | 26918 |
| `permis` | Card Stack, `@kuratlielia/card-stack` | 35044 |
| `equipe` | Team Directory, `@infiniterraetincelle/team-directory` | 48075 |
| `nouveautes` | What's New Changelog Timeline, `@dhxwhy/changelog-timeline` | 36570 |
