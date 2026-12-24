#!/bin/bash
# construis.sh : construit le banc une fois (quelques secondes) et rend son chemin. Demande les outils en ligne de commande d'Apple, pas Xcode.
set -e; ICI="$(cd "$(dirname "$0")" && pwd)"; APP="$HOME/Library/Caches/omega-banc-iphone/Banc.app"; BIN="$APP/Contents/MacOS/banc"
if [ ! -x "$BIN" ] || [ "$ICI/banc.m" -nt "$BIN" ]; then
  mkdir -p "$APP/Contents/MacOS"; cp "$ICI/Info.plist" "$APP/Contents/Info.plist"; S="$(xcrun --show-sdk-path)"
  clang -w -target arm64-apple-ios17.0-macabi -isysroot "$S" -iframework "$S/System/iOSSupport/System/Library/Frameworks" -isystem "$S/System/iOSSupport/usr/include" -L"$S/System/iOSSupport/usr/lib" \
    -fobjc-arc -framework Foundation -framework UIKit -framework WebKit "$ICI/banc.m" -o "$BIN" >&2
  codesign -s - -f "$APP" 2>/dev/null
fi
echo "$BIN"
