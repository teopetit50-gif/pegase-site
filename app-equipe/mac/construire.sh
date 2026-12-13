#!/bin/zsh
# Construit l'app Mac « Omega Équipe ».
#
#   mac/construire.sh                 → mac/build/Omega Équipe.app
#   mac/construire.sh --installer     → la même, puis copiée dans /Applications et ouverte
#   mac/construire.sh --recette <instantané.json> <dossier hors du dépôt>
#                                     → « Omega Équipe (recette).app » dans ce dossier : la même fenêtre et le même
#                                       connecteur, sur une copie des données tenue en mémoire (rien n'est écrit en base).
#
# Il faut Node (pour le bundle) et les outils de ligne de commande d'Apple (swiftc, sips, iconutil, codesign).
set -euo pipefail

ICI="${0:A:h}"
RACINE="${ICI:h}"
VERSION="$(node -p "require('$RACINE/package.json').version")"
NOM="Omega Équipe"
IDENTIFIANT="fr.omegaai.equipe"
# Le Mac rend à l'app les liens qui commencent par ce mot : le lien de connexion de l'e-mail revient par là.
SCHEMA="omega-equipe"
CIBLE="$ICI/build"
INSTALLER=0
INSTANTANE=""

case "${1:-}" in
  --installer) INSTALLER=1 ;;
  --recette)
    INSTANTANE="${2:?il manque le chemin de l\'instantané}"
    CIBLE="${3:?il manque le dossier de sortie, hors du dépôt}"
    NOM="Omega Équipe (recette)"
    IDENTIFIANT="fr.omegaai.equipe.recette"
    SCHEMA="omega-equipe-recette" # la recette ne doit jamais recevoir un vrai lien de connexion
    ;;
  "") ;;
  *) echo "Option inconnue : $1" >&2; exit 2 ;;
esac

APP="$CIBLE/$NOM.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"

# 1. Le bundle de l'app, posé dans Resources/app.
cd "$RACINE"
if [[ -n "$INSTANTANE" ]]; then
  node build.mjs --recette "$INSTANTANE" --sortie "$APP/Contents/Resources/app" >/dev/null
else
  node build.mjs >/dev/null
  cp -R "$RACINE/dist" "$APP/Contents/Resources/app"
fi

# 2. L'exécutable : la fenêtre, et le connecteur de Claude (même fichier, option --mcp).
# Sur certains Mac, les outils d'Apple gardent un ancien fichier de module en double, et la compilation
# s'arrête sur « redefinition of module 'SwiftBridging' ». On le masque le temps de compiler, sans toucher au système.
MASQUE=()
DOUBLON="/Library/Developer/CommandLineTools/usr/include/swift/module.modulemap"
if [[ -f "$DOUBLON" && -f "${DOUBLON:h}/bridging.modulemap" ]]; then
  TAMPON="$(mktemp -d)"
  : > "$TAMPON/vide.modulemap"
  print -r -- "{ \"version\": 0, \"roots\": [ { \"name\": \"${DOUBLON:h}\", \"type\": \"directory\", \"contents\": [ { \"name\": \"module.modulemap\", \"type\": \"file\", \"external-contents\": \"$TAMPON/vide.modulemap\" } ] } ] }" > "$TAMPON/masque.yaml"
  MASQUE=(-vfsoverlay "$TAMPON/masque.yaml")
fi
swiftc -O -swift-version 5 -target "$(uname -m)-apple-macos12.0" "${MASQUE[@]}" \
  "$ICI/OmegaEquipe.swift" -o "$APP/Contents/MacOS/OmegaEquipe" \
  -framework AppKit -framework WebKit -framework Network

# 3. Les outils que Claude voit, l'icône, la carte d'identité de l'app.
cp "$ICI/outils.json" "$APP/Contents/Resources/outils.json"
cp "$ICI/whatsapp-robot.js" "$APP/Contents/Resources/whatsapp-robot.js"
JEU="$(mktemp -d)/icone.iconset"
mkdir -p "$JEU"
for taille in 16 32 128 256 512; do
  sips -z $taille $taille "$ICI/icone.png" --out "$JEU/icon_${taille}x${taille}.png" >/dev/null
  sips -z $((taille * 2)) $((taille * 2)) "$ICI/icone.png" --out "$JEU/icon_${taille}x${taille}@2x.png" >/dev/null
done
iconutil --convert icns --output "$APP/Contents/Resources/icone.icns" "$JEU"
rm -rf "${JEU:h}"
sed -e "s/__NOM__/$NOM/g" -e "s/__IDENTIFIANT__/$IDENTIFIANT/g" -e "s/__SCHEMA__/$SCHEMA/g" -e "s/__VERSION__/$VERSION/g" "$ICI/Info.plist" > "$APP/Contents/Info.plist"

# Le lien avec Google (agenda et mail) : mac/google.json donne l'identifiant public de l'application déclarée chez Google.
# Google rend la main à l'app par cet identifiant écrit à l'envers, que le Mac doit connaître. Jamais dans la recette.
if [[ -z "$INSTANTANE" && -f "$ICI/google.json" ]]; then
  CLIENT_GOOGLE="$(node -p "require('$ICI/google.json').client || ''")"
  if [[ "$CLIENT_GOOGLE" == *.apps.googleusercontent.com ]]; then
    SCHEMA_GOOGLE="$(node -p "process.argv[1].split('.').reverse().join('.')" "$CLIENT_GOOGLE")"
    CARTE="$APP/Contents/Info.plist"
    /usr/libexec/PlistBuddy -c "Add :OmegaGoogleClient string $CLIENT_GOOGLE" \
      -c "Add :CFBundleURLTypes:1 dict" \
      -c "Add :CFBundleURLTypes:1:CFBundleURLName string $IDENTIFIANT.google" \
      -c "Add :CFBundleURLTypes:1:CFBundleTypeRole string Viewer" \
      -c "Add :CFBundleURLTypes:1:CFBundleURLSchemes array" \
      -c "Add :CFBundleURLTypes:1:CFBundleURLSchemes:0 string $SCHEMA_GOOGLE" "$CARTE" >/dev/null
    DOMAINE_GOOGLE="$(node -p "require('$ICI/google.json').domaine || ''")"
    [[ "$DOMAINE_GOOGLE" =~ '^[a-z0-9.-]+$' ]] && /usr/libexec/PlistBuddy -c "Add :OmegaGoogleDomaine string $DOMAINE_GOOGLE" "$CARTE" >/dev/null
    echo "Lien Google : $CLIENT_GOOGLE${DOMAINE_GOOGLE:+ (réservé à $DOMAINE_GOOGLE)}"
  fi
fi

# 4. Signature locale (sans compte développeur) : l'app s'ouvre sur ce Mac sans avertissement.
codesign --force --sign - "$APP" >/dev/null 2>&1
echo "Construite : $APP"

# Le Mac ne doit connaître qu'une app pour les liens omega-equipe:// : celle d'Applications, pas la copie de travail.
INSCRIPTION="/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister"
[[ -x "$INSCRIPTION" ]] && "$INSCRIPTION" -u "$APP" >/dev/null 2>&1 || true

if (( INSTALLER )); then
  DESTINATION="/Applications/$NOM.app"
  # L'ancienne version se ferme d'elle-même avant d'être remplacée.
  osascript -e "tell application id \"$IDENTIFIANT\" to quit" >/dev/null 2>&1 || true
  sleep 1
  rm -rf "$DESTINATION"
  ditto "$APP" "$DESTINATION"
  [[ -x "$INSCRIPTION" ]] && "$INSCRIPTION" -f "$DESTINATION" >/dev/null 2>&1 || true
  open "$DESTINATION"
  echo "Installée et ouverte : $DESTINATION"
fi
