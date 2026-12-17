# Hermes Midnight Theme

A desktop/webapp theme plugin for Hermes Agent featuring deep navy surfaces (`#0C0C2C` / `#1D1D42` / `#172343`), Nunito Sans typography, and soft cobalt (`#487BF2`) accents.

## Install

```bash
bash scripts/install.sh
```

This copies `plugin/hermes-midnight` into `${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/hermes-midnight/`.

Then in Hermes Desktop, open **Settings > Appearance > Hermes Midnight** (or run **Reload desktop plugins** from `Cmd/Ctrl+K` if the app is already open).

## Typography

Nunito Sans (latin subset, variable weight 200-1000) is embedded in `plugin.js` as base64 and registered once through the `FontFace` API under the family name `Hermes Nunito Sans`, so it loads without a network request and never swaps mid-session. The theme also points the portal shell's own font tokens (`--portal-font-body`, `--portal-font-display`, `--portal-font-signal`, which default to Mona Sans, Oswald and the mono face) at the same family. Code, paths and other raw data keep the mono face. A font chosen in Settings > Appearance still takes precedence.

To change the font file, replace `assets/fonts/NunitoSans-latin-var.woff2` and run `python3 scripts/embed-font.py`.

## Limits

- Native icon glyphs cannot be swapped via CSS; only icon size, stroke, and color are styled.
- Characters outside the latin subset fall back to the system sans.

## Credits

Nunito Sans by The Nunito Sans Project Authors, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

Selector patterns inspired by MIT-licensed community themes:
- [amitamit10/hermes-chatgpt-style](https://github.com/amitamit10/hermes-chatgpt-style)
- [hey-yx/hermes-codex-theme](https://github.com/hey-yx/hermes-codex-theme)
