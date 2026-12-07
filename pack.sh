#!/bin/sh
# Sync the converter into the extension and build the store zip (manifest at zip root).
set -e
cd "$(dirname "$0")"
cp index.js extension/converter.js
mkdir -p dist
VERSION=$(node -p "require('./extension/manifest.json').version")
rm -f "dist/litbuy-link-converter-$VERSION.zip"
(cd extension && zip -qr "../dist/litbuy-link-converter-$VERSION.zip" . -x '.*')
echo "dist/litbuy-link-converter-$VERSION.zip"
