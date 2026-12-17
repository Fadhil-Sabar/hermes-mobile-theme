#!/usr/bin/env python3
"""Embed assets/fonts/NunitoSans-latin-var.woff2 into plugin.js as base64.

The desktop plugin loader accepts a single ESM file, so the font travels inside it.
Run after replacing the woff2: python3 scripts/embed-font.py
"""
import base64
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent.parent
font = root / "assets/fonts/NunitoSans-latin-var.woff2"
plugin = root / "plugin/hermes-midnight/plugin.js"

data = base64.b64encode(font.read_bytes()).decode("ascii")
src = plugin.read_text()
pattern = re.compile(r"^const NUNITO_WOFF2_BASE64 = '[^']*'$", re.M)
if not pattern.search(src):
    raise SystemExit("NUNITO_WOFF2_BASE64 line not found in plugin.js")
plugin.write_text(pattern.sub(lambda _: f"const NUNITO_WOFF2_BASE64 = '{data}'", src, count=1))
print(f"embedded {font.name}: {font.stat().st_size} bytes -> {len(data)} base64 chars")
