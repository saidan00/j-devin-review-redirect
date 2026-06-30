#!/usr/bin/env bash
# Build a Chrome Web Store upload package containing only the extension files.
set -euo pipefail
cd "$(dirname "$0")"

VERSION=$(grep -o '"version": *"[^"]*"' manifest.json | head -1 | sed 's/.*"\([0-9.]*\)".*/\1/')
OUT="devin-review-redirect-${VERSION}.zip"

rm -f "$OUT"
zip -r "$OUT" manifest.json background.js icons \
  -x '*.DS_Store' >/dev/null

echo "Created $OUT"
unzip -l "$OUT"
