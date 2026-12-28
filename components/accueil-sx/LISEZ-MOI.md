# L'accueil « sx » — décalque 1:1 d'une référence (25/11/2026)

Demande de Teo : « refaire celle-là en 1:1, sans faute, vérifier avant/après
chaque petit détail ; l'arc de la première section en bleu, c'est le seul
changement ».
Référence : `https://synnax-ai-native-software-landing-template-v1.21st.app/`
(un gabarit de page d'accueil « logiciel IA » publié sur 21st.dev).

## Comment la page est faite

| pièce | rôle |
|---|---|
| `gen/Sx*.tsx` | 15 blocs **générés** depuis le HTML rendu de la référence, classes intactes. Ne pas les éditer à la main : `outils/sx/convertir.py`. |
| `sx.css` | ses règles maison, recopiées et scopées sous `.sx` (`:where(.sx)`, spécificité inchangée), sa couche `ui-sdk` (sous le preflight), et — à la fin — les **écarts et raccords**. |
| `RubanFibre.tsx` | l'arc du héros (shader WebGL porté) ; palette `BLEU`, le seul écart de dessin voulu. Les bandeaux « résumé de l'IA » gardent la palette d'origine. Sur l'accueil, ils sont des images (point 21). |
| `SxRegles.tsx` | les hachures des marges, mesurées dans le navigateur. |
| `SxBarres.tsx` | la jauge à barres de la fiche (nombre de barres = largeur mesurée). |
| `SxMotSymbole.tsx` | le mot géant du pied, dessiné lettre par lettre (« OMEGA »). |
| `SxMenuMobile.tsx` | le panneau du bouton « menu », sous 1280 px (absent de la référence). |
| `SxComportements.tsx` | tout ce qui bouge : barre resserrée, apparitions, FAQ, onglets, compteurs, tarifs, graphiques mesurés, menu mobile. |

Le contenu vit dans **`outils/sx/textes.py`** (753 textes alignés sur ceux de
la référence). Pour changer une phrase :

```bash
python3 -I outils/sx/textes.py                # réécrit outils/sx/textes-fr.json
python3 -I outils/sx/convertir.py <releve>/index.html components/accueil-sx/gen \
        --vivant <releve>/vivant-1440.json --textes outils/sx/textes-fr.json
```

Le relevé (HTML rendu + instantané du DOM vivant) se refait avec
`outils/relever.sh` et `node outils/sx/instantane.mjs <url> 1440 <sortie.json>`.

## Comment elle a été vérifiée

`node outils/sx/compare.mjs <largeur>` marche la référence et notre page
élément par élément (≈ 3 750 éléments, ~120 propriétés calculées, les
pseudo-éléments, les positions).

- **Port littéral** (texte d'origine) : **0 écart** à 390, 768, 1024, 1440 et
  1700 px. Seul résidu, aléatoire : une animation d'entrée que la référence n'a
  pas toujours fini de jouer au moment de la mesure.
- **Contenu Omega** (`--sans-rect`) : mêmes styles ; hauteur de page
  **identique** à 1440 et 1700 px (15 040 et 15 042 px), à moins de 1 % près
  à 1024, 768 et 390 — le français ne coupe pas ses lignes aux mêmes endroits.

## Écarts assumés (ne pas « corriger »)

1. **L'arc du héros est bleu** — demandé.
2. **Le contenu est celui d'Omega**, pas celui du gabarit, et rien n'y est
   inventé : pas de client, pas de témoignage (la section « Customers »
   montre des *situations*), pas de logo de société (le bandeau défilant
   fait passer nos modules), pas de certification (les quatre insignes sont
   des engagements de `/vos-donnees`), prix de `components/tarifs/TroisPrix.tsx`.
   Les écrans dessinés sont des exemples à données fictives.
3. **Les boutons d'appel sont de vrais liens** (`next/link`) là où la
   référence a des `<button>` sans action — d'où `text-center` ajouté et les
   règles « 4. LA BARRE » de `sx.css`.
4. **Tarifs** : la référence bascule mensuel / annuel ; Omega n'a pas d'annuel.
   La bascule oppose « chaque mois » à « installation » (payée une fois).
5. **Aucun fichier de la référence n'est servi** : avatars à initiales,
   vignettes d'outils du client, chevrons, burger et halo sont redessinés
   par `outils/sx/dessiner.mjs` dans `public/accueil-sx/`.
6. **Pied** : cinq lettres au lieu de six ; l'écart entre lettres est élargi
   pour garder la hauteur du mot. La « marque » qui suit le pointeur (le X
   de la référence) n'a pas d'équivalent dans OMEGA.
7. **Google Sans** (SIL OFL) pour cette page seule : `app/_polices/google-sans-accueil.ts`.
8. L'en-tête du site ne se monte pas sur « / » (`components/Header.tsx`).
9. **Un menu mobile existe** (`SxMenuMobile.tsx`) : le bouton « menu » de la
   référence est inerte, ce qui laisserait un visiteur au téléphone sans
   navigation. Le bouton est le sien, au pixel ; le panneau est le nôtre.

10. **Les boutons d'appel sont le bouton originui, variante « link »**
    (Teo, 25/11, capture de « Parler à l'équipe › / Commencer » à l'appui :
    « remplace tous les boutons similaires par le code que je t'ai donné »).
    Les seize liens au dessin de bouton (barre, héros, sections, tarifs,
    FAQ, appel final, pied) sont rendus par `convertir.py` en
    `<Button asChild variant="link">` (components/ui/button.tsx) avec un
    `ChevronRight` lucide de 16 px à 60 % ; le menu mobile suit. Avant :
    tous blancs (fond blanc, liseré, rayon 10), et avant encore gris et
    sombres comme la référence. Les boutons des écrans d'exemple gardent
    leur dessin.
11. **07/12/2026 : plus aucun prix public** (Teo : « il ne faut plus qu'on
    affiche de prix publics, il faut qu'on fasse comme eux »). La ligne sous
    le héros dit « Votre prix se fixe pendant un **audit offert**, sur vos
    chiffres. » ; les tarifs n'ont plus de montant (Offert, Au mois, À la
    pièce, Sur devis) ; la bascule « chaque mois / installation » et le
    curseur du nombre de personnes ne sont plus rendus (`convertir.py` saute
    `.pr-controls`, `sx.css` § 9 passe l'en-tête sur une colonne, le § 9 de
    `SxComportements.tsx` est vidé). Ce qui suit décrit l'état du 25/11.
    **Le prix était sous la phrase du héros** (Teo, 25/11 : « dans la phrase,
    juste en dessous, en plus petit, mais qu'il se voie ») : « À partir de
    **34,90 € HT** par personne et par mois. », ligne ajoutée par
    `convertir.py` (clé `__prix_hero__` de `textes.py`), absente de la
    référence. La pastille garde « Nouveau · Des agents sur mesure ».
12. **Au téléphone, quatre défauts de la référence sont corrigés** (Teo,
    25/11 : « la version mobile est moche et buggée ») : montants de la fiche
    qui se recouvraient, en-tête de fiche sous ses icônes, infobulle et
    étiquettes du graphique de trésorerie empilées. Plus deux défauts venus
    de notre texte : « Partager » (le CSS masquait `aria-label=Share`) et la
    rangée « Intégrations / Parler à l'équipe » trop large. Tout est dans
    `sx.css`, « 7. LE TÉLÉPHONE », sous 600 px (900 pour « Partager »).
    Pour revérifier : `node outils/sx/defauts.mjs <url> 390` sur la
    référence puis sur nous.

13. **« Les meilleures IA. Une seule gestion. »** (Teo, 25/11 : Omega est un
    ERP, il ne « se branche » plus ; « mets les gros noms de l'IA, on
    travaille avec eux », confirmé pour Anthropic, OpenAI, Google et
    Mistral). Le bloc des intégrations garde sa géométrie ; ses dix
    vignettes sont des mots-symboles typographiques (`ia-*.svg`, dessinés
    par `outils/sx/dessiner.mjs`), jamais les logos des marques. Le
    premier bouton mène à `/offres` (« Voir les agents »).
14. **La section des documents en sobre** (Teo, 25/11 : « trop enfantin ») :
    une seule encre, plus de rangées « Couleur » ni « Angles », carte du
    téléphone sans bulle, devis droit. `sx.css`, « 8. ». Les pastilles
    portaient d'abord les signes de nos logiciels métier ; depuis le point
    16, elles portent l'initiale de la société, à l'encre de la page.
15. **Les tarifs sont juste au-dessus de « Prêt dès le jour J »** (Teo,
    25/11 : « tu ne les échanges pas, tu les mets au-dessus ») : déplacés
    dans `app/page.tsx`, entre la plateforme et la fiche.
16. **Aucun exemple métier** (Teo, 25/11, après le point 14 : « arrête de
    parler ou montrer comme exemple les trucs BTP etc, les SaaS métier ;
    focus sur l'ERP, les agents qu'on vend »). La fiche client suit le
    projet d'une société quelconque (Maison Laurent SAS, client Roux
    Conseil) ; la section qui présentait les modules métier (Daliro,
    Tamila…) présente les documents à l'en-tête de chaque société du
    groupe, pastilles à initiales ; les « Situations » nomment les modules
    Ventes, Banque et Stock et l'agent des factures fournisseurs ; la barre
    et le pied mènent aux agents et à la gestion, plus à /secteurs.
    Textes : `outils/sx/textes.py` ; menu : `SxMenuMobile.tsx` ; pastilles :
    `sx.css`, « 8. ».
17. **Au téléphone, les écrans d'exemple sont ceux de l'ordinateur, entiers
    et réduits** (Teo, 24/12 : « que tout soit la même chose, juste en plus
    réduit et pas modifié », comme sur scale.com). Remplace la version
    courte du 25/11 (deux colonnes par tableau, agenda en pastilles), et les
    corrections du point 12 qui recomposaient la fiche. La règle est
    commune à tout le site : `app/telephone.css`, « 9. ».
    Une retouche le même jour, sur la seule fiche client (Teo : « les
    textes sont un petit peu compliqués à lire, fais-les un tout petit peu
    plus visibles ») : gris foncés, trait à 500, un demi-point aux plus
    petites lignes, sans rien déplacer. `sx.css`, « 13. ».
    **La mémoire de l'iPhone** (Teo, 24/12 : « à chaque fois qu'on descend
    ça réinitialise la page »). Dans un écran réduit, un seul morceau
    flouté, dessiné en WebGL, ou animé par `transform` ou `opacity` (une
    transition suffit) oblige Safari à garder tout l'écran à la taille de
    l'ordinateur : 25 Mo pour un point de 6 px. L'accueil montait à
    1 190 Mo et l'iPhone de Teo rechargeait la page ; à 380, il la gardait.
    Les flous y sont retirés d'office, les cinq bandeaux dégradés
    deviennent leur propre image (`RubanFibre`), les listes de la fiche ne
    défilent pas, le point « Aperçu » est peint, la barre de l'écran de
    marque se découvre par `clip-path`. Avant de toucher aux animations de
    l'accueil : `outils/iphone/memoire.sh 430 819 /`, sous 380 Mo.
    **La fluidité** (Teo, le même jour : « ça laguait, c'était pas
    fluide »). Ce qui bouge en boucle dans un SVG, un masque, un flou ou
    une ombre se recalcule à chaque image, où qu'on soit dans la page :
    l'accueil prenait 25 ms par image sur tout son long, il en prend 5. Une
    boucle se fait donc en HTML, par-dessus le dessin, et s'arrête hors de
    l'écran (`components/Veille.tsx`). Au doigt, ni Lenis ni
    `touch-action` : Safari attendrait la page avant de la faire défiler.
    Ni écoute de la molette (`app/layout.tsx`) : elle lui faisait reparcourir
    toute la page à chaque image. L'arrivée des graphiques (`entrees.ts`) :
    la carte garde sa taille en pixels le temps de son entrée, sinon chaque
    nombre qui monte recalcule la page entière ; un mouvement répété dans un
    SVG s'écrit dans l'attribut `transform`, pas dans le style ; une ombre
    retirée revient quand plus aucun graphique ne bouge (`auCalme`).
    `FLUIDE=1` donne le temps par image (en-tête d'`outils/iphone/memoire.sh`).

18. **Les graphiques sont vivants** (Teo, 25/11, captures du flux et de la
    jauge : « c'est censé s'afficher en mode vivant, ça se met au fur et à
    mesure, là c'est figé »). Les trois graphiques rejouent la chronologie
    d'entrée de la référence (relevée dans son code : mêmes étapes, mêmes
    instants, mêmes courbes), une fois, quand un quart en est visible :
    `entrees.ts` (moteur, sans bibliothèque), `SxComportements.tsx` § 11
    (flux, colonnes), `SxBarres.tsx` (jauge). Survol du flux : bande et
    barres visées pleines, le reste pâlit, l'info-bulle glisse et recompte.
    Survol de la jauge : la ligne se soulève, info-bulle « poste, montant,
    part du facturé » (la référence y met aussi le libellé de la ligne,
    que nos textes n'ont pas). Rien ne bouge si le visiteur a demandé moins
    d'animations.
19. **Section ERP : un logo et cinq passages surlignés** (Yacer, 07/12/2026,
    captures à l'appui : « un logo Omega là, pas affiché sur mobile », « un
    fond derrière les VA des phrases qui expliquent le logiciel »). Le logo
    (`/logo-pegase.png`) occupe la droite de l'en-tête de la section à partir
    de 1001 px, et le paragraphe d'introduction reste alors sous le titre (la
    référence le passait à droite dès 1400 px) ; jusqu'à 1000 px, téléphone
    et tablette, il n'est pas rendu. Chaque
    phrase d'un volet a un passage dans `<mark class="platform-va">`.
    `sx.css`, « 12. ». Ces deux ajouts sont écrits à la main dans
    `gen/SxPlateforme.tsx` : `convertir.py` ne les connaît pas, une
    régénération les efface.
20. **Un cinquième lien dans la barre : « ERX »** (Teo, 12/12/2026 : les
    pages /erx, /garder-ou-remplacer et /sur-mesure étaient en ligne mais
    introuvables depuis l'accueil). Il passe en tête, vers `/erx`, au même
    dessin que les quatre autres. Écrit à la main dans `gen/SxNav.tsx`
    (la référence n'a que quatre liens) ; recopié dans `SxMenuMobile.tsx`
    et dans `LIENS_BARRE` de `components/Header.tsx`, qui doivent rester
    identiques. Le même jour, « Sur mesure » (pied) et « Découvrir le
    sur-mesure » (tarifs) mènent à la nouvelle page `/sur-mesure`.
    **Retiré le 27/12/2026** (Teo : « trop de pages dans le menu ») : /erx
    a rejoint la page Logiciel et mène à `/offres#erx`.

21. **Le graphique de trésorerie ne fait plus recharger la page** (Teo,
    24/12/2026, capture sur Mac : « c'est surtout cette animation qui fait
    crasher le site »). Suite du point 17, qui réglait l'iPhone et l'iPad.
    Dans le moteur de Safari, arriver sur ce graphique prenait encore
    400 Mo d'un coup au téléphone et 840 à 950 sur Mac ; il en reste 230 et
    490. Avec un plafond de 1 400 Mo, l'ancienne page est tuée juste avant
    le graphique, celle-ci le passe. Quatre écarts avec la référence, sans
    changement de dessin :
    - `entrees.ts` écrit les entrées dans le style, image par image, au lieu
      de `Element.animate` (un calque par élément, 155 en attente) ;
    - le flux se dévoile sous un voile blanc au bord fondu, plus sous un
      masque SVG, et ses trois ombres floues sont ôtées pendant le
      mouvement (`devoiler`, `SxComportements.tsx`) ;
    - le verre flou des cadres est retiré à toutes les largeurs : il
      floutait un fond uni (`sx.css`, `.platform-glass:before`) ;
    - les cinq bandeaux « résumé de l'IA » sont des images, à toutes les
      largeurs (prop `photo` de `RubanFibre`, refaites par
      `outils/sx/photographier-bandeaux.mjs`).
    Écrits à la main dans `gen/` et `sx.css` : une régénération par
    `convertir.py` les efface. Une animation d'ici se vérifie dans le moteur
    de Safari, pas seulement dans Chrome, où ce défaut ne se voyait pas.

22. **Les agents se suivent au défilement** (Teo, 28/12/2026 : « j'aimais
    bien l'idée où ça défilait automatiquement, là on doit cliquer sur des
    boutons »). À partir de 1280 px de large et 640 de haut, la liste reste
    calée, les six écrans s'empilent en glissant l'un sur l'autre, et la
    ligne active suit ; un clic y descend. C'est la mécanique d'avant le
    27/12. En dessous, les onglets avancent seuls toutes les 6,5 s.
    `ac/ac.css` (la pile) et `ac/moteur.ts` (`suit`, `descend`).
23. **Les sections arrivent au défilement** (Teo, 28/12/2026 : « avant, les
    sections apparaissaient au fur et à mesure du défilement, là elles sont
    toutes fixes depuis le début »). Même réglage que
    `components/Apparitions.tsx`, que l'accueil ne monte pas. La liste
    `UNITES` de `ac/moteur.ts` dit ce qui arrive : le contenu, jamais les
    cases ni les filets, et rien qui porte déjà une `animation`. Une section
    ajoutée à l'accueil doit y être ajoutée aussi.
    Au téléphone, une maquette arrive avec son cadre déjà réduit : animée
    elle-même, elle portait la page de 268 à 388 Mo ; ainsi, 292.

## Ce qui n'est pas porté

Les autres micro-interactions des écrans d'exemple de la référence :
boutons des démonstrations (« valider », « voir le détail »), clic sur une
bande ou une colonne pour la fixer, navigation au clavier dans les
graphiques, filtre des agents, effet de brouillage des liens du pied. La
page est fidèle au repos, à l'entrée et au survol de ses graphiques ; ces
gestes-là restent à faire si Teo y tient.

## Hors de ce dossier

- `app/globals.css` : `@layer sx-ui-sdk;` en première ligne, trois points
  d'arrêt nommés (`ipad`, `desktop-sm`, `laptop`), et `a/button.rounded-full`
  qui épargne `.sx`.
- `app/echelle-mobile.css` : `.text-[17px]` et voisins épargnent `.sx`.
