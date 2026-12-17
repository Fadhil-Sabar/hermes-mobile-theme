#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/hermes-midnight"

mkdir -p "$TARGET_DIR"
cp -f "$REPO_ROOT/plugin/hermes-midnight/plugin.js" "$TARGET_DIR/plugin.js"
echo "Installed hermes-midnight to $TARGET_DIR"
