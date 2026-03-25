#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
NODE_BIN="$ROOT/.tooling/node/bin"

if [ -x "$NODE_BIN/npm" ]; then
  export PATH="$NODE_BIN:$PATH"
fi

rm -rf "$ROOT/.next"

if [ -x "$NODE_BIN/npm" ]; then
  exec "$NODE_BIN/npm" run build
fi

exec npm run build
