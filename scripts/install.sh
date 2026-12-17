#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/hermes-mobile"

mkdir -p "$TARGET_DIR"
cp -f "$REPO_ROOT/plugin/hermes-mobile/plugin.js" "$TARGET_DIR/plugin.js"
echo "Installed hermes-mobile to $TARGET_DIR"
