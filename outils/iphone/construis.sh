#!/bin/bash
# construis.sh [banc|defile] : construit l'outil une fois (quelques secondes) et rend son chemin. Demande les outils en ligne de commande d'Apple, pas Xcode.
set -e; ICI="$(cd "$(dirname "$0")" && pwd)"; N="${1:-banc}"; APP="$HOME/Library/Caches/omega-banc-iphone/$N.app"; BIN="$APP/Contents/MacOS/$N"
if [ ! -x "$BIN" ] || [ "$ICI/$N.m" -nt "$BIN" ]; then
  mkdir -p "$APP/Contents/MacOS"; sed "s|<string>banc</string>|<string>$N</string>|" "$ICI/Info.plist" > "$APP/Contents/Info.plist"; S="$(xcrun --show-sdk-path)"
  clang -w -target arm64-apple-ios17.0-macabi -isysroot "$S" -iframework "$S/System/iOSSupport/System/Library/Frameworks" -isystem "$S/System/iOSSupport/usr/include" -L"$S/System/iOSSupport/usr/lib" \
    -fobjc-arc -framework Foundation -framework UIKit -framework WebKit -framework QuartzCore "$ICI/$N.m" -o "$BIN" >&2
  codesign -s - -f "$APP" 2>/dev/null
fi
echo "$BIN"
