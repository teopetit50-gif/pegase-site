#!/bin/zsh
# Construit l'app Mac « Kratos » (V1 : l'écoute du R1).
#
#   kratos/construire.sh              → kratos/build/Kratos.app
#   kratos/construire.sh --installer  → la même, puis copiée dans /Applications et ouverte
#
# Il faut les outils de ligne de commande d'Apple (swiftc, codesign) et macOS 14.4 au moins.
# À l'usage, il faut aussi whisper-cpp (brew install whisper-cpp) et le modèle dans
# ~/Library/Application Support/Kratos/modeles/ggml-large-v3-turbo.bin.
set -euo pipefail

ICI="${0:A:h}"
VERSION="1.0.0"
NOM="Kratos"
IDENTIFIANT="fr.omegaai.kratos"
CIBLE="$ICI/build"
INSTALLER=0
ESSAIS=0

case "${1:-}" in
  --installer) INSTALLER=1 ;;
  --essais) ESSAIS=1 ;;
  "") ;;
  *) echo "Option inconnue : $1" >&2; exit 2 ;;
esac

APP="$CIBLE/$NOM.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"

# Sur certains Mac, les outils d'Apple gardent un ancien fichier de module en double, et la compilation s'arrête sur
# « redefinition of module 'SwiftBridging' ». On le masque le temps de compiler, sans toucher au système
# (même parade que app-equipe/mac/construire.sh).
MASQUE=()
DOUBLON="/Library/Developer/CommandLineTools/usr/include/swift/module.modulemap"
if [[ -f "$DOUBLON" && -f "${DOUBLON:h}/bridging.modulemap" ]]; then
  TAMPON="$(mktemp -d)"
  : > "$TAMPON/vide.modulemap"
  print -r -- "{ \"version\": 0, \"roots\": [ { \"name\": \"${DOUBLON:h}\", \"type\": \"directory\", \"contents\": [ { \"name\": \"module.modulemap\", \"type\": \"file\", \"external-contents\": \"$TAMPON/vide.modulemap\" } ] } ] }" > "$TAMPON/masque.yaml"
  MASQUE=(-vfsoverlay "$TAMPON/masque.yaml")
fi

# --essais : avant de construire, les cas d'essai des outils (outils/essais.swift : écho, onglet Google Meet). Un cas raté arrête tout.
if (( ESSAIS )); then
  BANC="$(mktemp -d)"
  cp "$ICI/outils/essais.swift" "$BANC/main.swift"
  swiftc -O -swift-version 5 "${MASQUE[@]}" "$ICI/Sources/Outils.swift" "$BANC/main.swift" -o "$BANC/essai"
  "$BANC/essai"
  rm -rf "$BANC"
fi

swiftc -O -swift-version 5 -parse-as-library -target "$(uname -m)-apple-macos14.4" "${MASQUE[@]}" \
  "$ICI"/Sources/*.swift -o "$APP/Contents/MacOS/$NOM" \
  -framework AppKit -framework SwiftUI -framework Combine -framework AVFoundation -framework CoreAudio -framework AudioToolbox

sed -e "s/__VERSION__/$VERSION/g" "$ICI/Info.plist" > "$APP/Contents/Info.plist"

# Le logo : l'icône de l'app (logo/icone.png), le logo blanc de la fenêtre et le signe de la barre des menus.
# Les trois se refont par outils/logo.py.
JEU="$(mktemp -d)/icone.iconset"
mkdir -p "$JEU"
for taille in 16 32 128 256 512; do
  sips -z $taille $taille "$ICI/logo/icone.png" --out "$JEU/icon_${taille}x${taille}.png" >/dev/null
  sips -z $((taille * 2)) $((taille * 2)) "$ICI/logo/icone.png" --out "$JEU/icon_${taille}x${taille}@2x.png" >/dev/null
done
iconutil --convert icns --output "$APP/Contents/Resources/icone.icns" "$JEU"
rm -rf "${JEU:h}"
cp "$ICI/logo/logo-blanc.png" "$ICI/logo/barre.png" "$APP/Contents/Resources/"

# Signature locale (sans compte développeur). Le Mac redemande les autorisations (micro, son du Mac) après chaque
# reconstruction : pour lui, c'est une nouvelle app.
codesign --force --sign - --identifier "$IDENTIFIANT" "$APP" >/dev/null 2>&1
echo "Construite : $APP"

if (( INSTALLER )); then
  DESTINATION="/Applications/$NOM.app"
  osascript -e "tell application id \"$IDENTIFIANT\" to quit" >/dev/null 2>&1 || true
  rm -rf "$DESTINATION"
  ditto "$APP" "$DESTINATION"
  open "$DESTINATION"
  echo "Installée et ouverte : $DESTINATION"
fi
