#!/bin/sh
# Sync the converter into the extension and build one zip per store family (manifest at zip root).
#   firefox  → addons.mozilla.org (keeps browser_specific_settings)
#   chromium → Edge Add-ons / Chrome Web Store (browser_specific_settings removed)
set -e
cd "$(dirname "$0")"
cp index.js extension/converter.js
VERSION=$(node -p "require('./extension/manifest.json').version")
rm -rf dist/build && mkdir -p dist/build
for TARGET in firefox chromium; do
  OUT="dist/build/$TARGET"
  mkdir -p "$OUT"
  rsync -a --exclude='.*' extension/ "$OUT/"
  if [ "$TARGET" = chromium ]; then
    node -e "const f='$OUT/manifest.json',m=require('./'+f);delete m.browser_specific_settings;require('fs').writeFileSync(f,JSON.stringify(m,null,2)+'\n')"
  fi
  ZIP="dist/litbuyfinds-link-converter-$VERSION-$TARGET.zip"
  rm -f "$ZIP"
  (cd "$OUT" && zip -qrX "../../../$ZIP" .)
  echo "$ZIP"
done
rm -rf dist/build
