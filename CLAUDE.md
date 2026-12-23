@AGENTS.md

# « Le dashboard » : celui d'Omega, montré sur omegaai.fr

Règle posée par Teo le 23/12/2026. Quand Teo dit « dashboard », « tableau de
bord » ou « nos dashboards », il parle **du logiciel Omega tel que la page
d'accueil d'omegaai.fr le montre** : `components/accueil-sx/gen/SxFiche.tsx`
(la fiche client complète) et `gen/SxPlateforme.tsx` (relances, factures,
demandes, paiements, trésorerie). Ce qui le fait reconnaître : bandeau
« Résumé de l'IA » en dégradé de fibres (violet, rouge, orange), rayures et
flux violet, bleu, orange et vert, barres en volume, bouton « Demander à
l'IA » à bord dégradé, icônes pleines noires, police Google Sans. Même
famille : les écrans de `/erx` (`public/erx/ecrans/`, `public/produit/`).

**Ce n'est jamais `/espace2`** (ni `/espace3`, ni `/omega`) : ne pas s'en
servir comme modèle pour une vidéo, une image ou une page.

# Mise en ligne : automatique, jamais sur demande

Règle posée par Teo le 15/09/2026 — « tu dois déployer automatiquement sur
omegaai.fr ». **Une modification du site n'est pas finie tant qu'elle n'est
pas en ligne.** Ce dépôt EST la vitrine. Depuis le 11/11/2026 au soir,
`git push origin main` ne déclenche PLUS rien chez Vercel (vercel.json,
`git.deploymentEnabled.main = false`) : c'est la session qui a poussé qui
crée le déploiement par l'API, avec l'outil Vercel `create_deployment`
(voir la section « Mise en ligne par l'API » plus bas). Pas de PR, pas de
CLI Vercel, pas de « veux-tu que je déploie ? ».

La séquence complète, à chaque fois :

1. Écrire la modification.
2. Vérifier : `npx tsc --noEmit`, `npx eslint <les fichiers touchés>`,
   `npm run build`, puis la recette aux cinq largeurs (390 / 768 / 1024 /
   1440 / 1700) avec les scripts de `outils/`.
3. **Commiter CHEMIN PAR CHEMIN** les fichiers qu'on a soi-même écrits.
4. `git push origin main`, puis **créer le déploiement par l'API** : un
   seul projet, `pegase-site2`, avec l'outil Vercel `create_deployment` et
   le sha poussé (détail plus bas).
5. **Vérifier la page servie par `omegaai.fr`** — une phrase qu'on vient
   d'écrire doit s'y trouver — puis donner l'URL.

## Ce qui casse si on l'oublie

- **`git add -A` et `git commit -a` sont interdits ici.** L'arbre porte en
  permanence dix à quinze fichiers modifiés par d'autres sessions ouvertes sur
  le même dossier. Un commit large met leur travail en cours en ligne, sans
  recette et sans qu'elles le sachent. Relire `git status` juste avant de
  commiter : un fichier peut avoir bougé pendant qu'on travaillait.
- **Un `npm run build` rouge ne se pousse pas.** S'il casse sur le travail
  d'une autre session, ne rien pousser et le dire.
- **Ne jamais pousser une modification qu'on n'a pas écrite** « au passage ».

## Mise en ligne par l'API : un déploiement par push

Plafond Vercel gratuit : cent déploiements par vingt-quatre heures, atteint
deux fois le 11/11/2026 (15 h 50, 18 h 15), quand sept projets (omegaai.fr
et six sites dédiés) reliés au même dépôt se déployaient à chaque push de
chaque session. Couper la source Git projet par projet est réservé au plan
Pro, et Teo ne veut aucun geste à la main. Le 12/12/2026, Teo a fait
retirer les six sites dédiés (daliro, lorani, tamila, tiroma, tavaro,
varelo) : « On a un seul et même site. » Il ne reste qu'un projet Vercel,
`pegase-site2`, qui sert omegaai.fr. Les six logiciels, eux, restent sur
omegaai.fr (`/espace2/<logiciel>`) : ne pas les retirer.

- **Vercel n'écoute plus les pushs** : `vercel.json` porte
  `git.deploymentEnabled.main = false`. Rien ne se déploie seul.
- **La session qui pousse crée le déploiement.** Après `git push` :
  1. relever le sha que sert omegaai.fr (outil Vercel `list_deployments`,
     projet `pegase-site2`, premier `READY` en production, champ
     `githubCommitSha`), pour savoir ce qui va partir en ligne ;
  2. `create_deployment` avec `{ name: "pegase-site2", project:
     "pegase-site2", target: "production", gitSource: { type: "github",
     org: "teopetit50-gif", repo: "pegase-site", ref: "main", sha } }` et
     `forceNew: "1"` ; un build passe à la fois (plan gratuit), ~6 min ;
  3. vérifier `READY` (outil `get_deployment`) puis la page servie.
  `bash outils/a-deployer.sh` répond toujours `pegase-site2` : il reste
  pour les habitudes prises.
- **Aucune tâche planifiée ne rattrape un push oublié** : « Vercel :
  rattraper les déploiements en retard » est désactivée depuis le 11/11, sa
  copie « (session unique) » depuis le 13/11. Un push sans déploiement
  reste hors ligne jusqu'au déploiement suivant.
- **L'action GitHub `.github/workflows/deploiement-vercel.yml`** déploie
  omegaai.fr sans session, si un jour le secret `VERCEL_TOKEN` est posé ;
  sans lui, elle ne fait rien et le dit.
- **Si Vercel répond `402 api-deployments-free-per-day`**, le plafond est
  atteint : ne pas insister, le dire, et redéployer quand il se lève
  (vingt-quatre heures glissantes).
- **Un commit qui ne touche que `docs/`, `outils/` ou `.github/`** ne vaut
  aucun déploiement si rien de visible n'a changé.
