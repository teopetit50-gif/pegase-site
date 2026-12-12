#!/usr/bin/env bash
# ══════════════════════════════════════════════════════════════════════
# Quels projets Vercel déployer après un push sur main ?
#
# Depuis le 12/12/2026, un seul : pegase-site2, qui sert omegaai.fr.
# Teo a fait retirer les six sites dédiés (daliro, lorani, tamila, tiroma,
# tavaro, varelo) : « On a un seul et même site. » Leurs projets Vercel
# ont été mis en pause le 12/12, avant leur suppression, et
# outils/vercel-ignore.sh, qui disait quand les reconstruire, n'existe
# plus. Les six logiciels restent sur omegaai.fr (/espace2/<logiciel>).
#
# Vercel ne déploie toujours rien tout seul sur un push (vercel.json :
# git.deploymentEnabled.main = false) : la session qui a poussé crée le
# déploiement par l'API Vercel (outil create_deployment).
#
# Usage : bash outils/a-deployer.sh [<sha servi par omegaai.fr> [<sha à déployer>]]
#   Les deux sha sont encore acceptés, pour les habitudes prises, mais ne
#   servent plus. Sortie : pegase-site2. Puis create_deployment avec
#   { name: "pegase-site2", project: "pegase-site2", target: "production",
#   gitSource: { type: "github", org: "teopetit50-gif", repo: "pegase-site",
#   ref: "main", sha: <sha à déployer> } } et forceNew = "1".
# ══════════════════════════════════════════════════════════════════════
echo "pegase-site2"
