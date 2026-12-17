# Hermes Midnight Design Tokens

## Color Palette

| Token | Hex | CSS Var / Selector |
| --- | --- | --- |
| Canvas | `#0C0C2C` | `--ui-bg-chrome`, `--portal-skin-window`, `colors.background`, `[data-slot="sidebar"]`, `[data-slot="statusbar"]`, `.mp-search` |
| Card | `#1D1D42` | `colors.card`, `.portal-session-row[aria-current="page"]`, `.portal-nav-row` active, settings cards (`.portal-card`, `.global-settings-card`), tool/thinking cards, table headers |
| Popover / Controls | `#172343` | `colors.popover`, `colors.input`, `[data-slot="composer-surface"]`, `[data-slot="dropdown-menu-content"]`, `[data-slot="popover-content"]`, `[data-slot="context-menu-content"]`, `.portal-nav-row:hover`, `.mp-menu` |
| Code / Deep Surface | `#111535` | `[data-slot="code-card"]` |
| Divider / Border | `#353653` | `colors.border`, `colors.sidebarBorder`, `[data-slot="settings-row"]`, cards, code blocks, menus, scrollbar thumb |
| Elevated | `#2A2A42` | `--ui-bg-elevated`, `colors.secondary`, `[data-slot="tooltip-content"]` |
| Segmented Track | `#2D2D4E` | `colors.muted`, `[data-slot="segmented-control"]`, `.portal-settings-tabs`, `.mp-control` (resting), inline code |
| Selected Segment | `#4F5371` | `colors.accent`, `[data-slot="segmented-control"] > button[aria-pressed="true"]`, `.mp-control` active/hover, scrollbar thumb hover |
| User Bubble | `#33334C` | `colors.userBubble`, `[data-slot="aui_user-message-root"] .composer-human-message` |
| Text Primary | `#F2F2F3` | `colors.foreground`, `colors.cardForeground`, `colors.popoverForeground` |
| Text Secondary | `#C5C5D3` | `colors.secondaryForeground`, `[data-sidebar="menu-button"]`, rail rows, menu items |
| Text Muted | `#898AA5` | `colors.mutedForeground`, `[data-slot="statusbar"]`, placeholders |
| Accent | `#487BF2` | `colors.primary`, `colors.ring`, `colors.midground`, `[data-slot="switch"][data-state="checked"]`, active rail icon, blockquote border, selected model ring |
| Destructive | `#EF4549` | `colors.destructive` |

## Component Shapes

Shapes follow the desktop implementation (app sizing, not mobile dp) and the
approved FigCraft Midnight frames (`07 Settings`, `08 Session filters`, `21 Model
sheet`, `03 Menus`, `06 Conversation`).

- **Composer pill**: `min-height: 48px`, `border-radius: 24px`, `#172343` (`[data-slot="composer-surface"]`)
- **Model & reasoning pills**: desktop sizing kept, `border-radius: 9999px`, `#2D2D4E` with a `1px solid #353653` rim, `600` weight (`[data-tour="model-pill"]`, `[data-testid="reasoning-pill"]`)
- **Buttons and controls**: pill corners (`border-radius: 9999px`) with `#172343` resting and `#1D1D42` hover for icon buttons and composer chips; desktop heights unchanged
- **Left icon rail**: `.portal-nav-row` rows use `border-radius: 9999px`, `#172343` hover, `#1D1D42` + `1px solid #353653` active row, and a `#487BF2` active icon (`.portal-nav-row-icon`)
- **Menus & popovers**: `border-radius: 22px`, `#172343`, `1px solid #353653`, soft blue glow (`[data-slot="dropdown-menu-content"]`, `[data-slot="dropdown-menu-sub-content"]`, `[data-slot="select-content"]`, `[data-slot="popover-content"]`, `[data-slot="context-menu-content"]`, `[data-slot="dialog-content"]`)
- **Menu items**: `border-radius: 12px`; hover and keyboard highlight (`:hover`, `:focus`, `[data-highlighted]`, `[data-selected="true"]`, `[data-state="open"]`) paint `#1D1D42` with `#F2F2F3` text; destructive items keep `#EF4549`
- **User message bubble**: `border-radius: 16px`, `#33334C`; keeps the app's own text size and line height (no fixed `17px`)
- **Switches**: color-only treatment — `#487BF2` checked, `#42435D` unchecked, `#F2F2F3` thumb; desktop track/thumb geometry is left to the app (no fixed `52px x 32px`)
- **Code blocks**: `[data-slot="code-card"]` uses `#111535`, `1px solid #353653`, `border-radius: 16px`; inline code (`:not(pre) > code`, `[data-slot="aui_user-inline-code"]`) uses `#2D2D4E`, `#F2F2F3`, `border-radius: 6px`
- **Tool & thinking cards**: `[data-slot="tool-block"]` open rows and summarized groups plus `[data-slot="aui_thinking-disclosure"]` use `#1D1D42`, `1px solid #353653`, `border-radius: 16px`
- **Markdown tables & quotes**: `#353653` borders, `#1D1D42` `thead` tint, `#487BF2` blockquote leading border
- **Segmented controls & settings tabs**: `#2D2D4E` track with `#353653` rim, `#4F5371` selected segment with `#F2F2F3` text (`[data-slot="segmented-control"]`, `.portal-settings-tabs`, `.portal-page-tabs[data-variant="segmented"]`); `[data-zone-tabstrip]` keeps its own pill tab rules
- **Settings cards**: `#1D1D42` fill, `border-radius: 22px` (`.portal-card`, `.global-settings-card`, `.global-settings-disclosure`)
- **Model picker**: dialog/command surface `#172343` with `#353653` border and `22px` radius; search field `#0C0C2C` with `9999px` pill corners; filter/sort chips (`mp-control`) `#2D2D4E` resting and `#4F5371` active; model catalog rows (`[data-slot="model-catalog-menu"] [data-slot="dropdown-menu-sub-trigger"]`) `#1D1D42` hover and `#1D1D42` + `#487BF2` inset ring for the keyboard/current row
- **Scrollbars & selection**: scrollbar thumb `#353653` on a transparent track, `#4F5371` on hover; `::selection` `rgba(72, 123, 242, 0.35)` with `#F2F2F3` text
