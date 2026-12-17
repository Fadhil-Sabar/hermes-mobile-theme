# Hermes Midnight Design Tokens

## Color Palette

| Token | Hex | CSS Var / Selector |
| --- | --- | --- |
| Canvas | `#0C0C2C` | `--ui-bg-chrome`, `--portal-skin-window`, `colors.background`, `[data-slot="sidebar"]`, `[data-slot="statusbar"]` |
| Card | `#1D1D42` | `colors.card`, `.portal-session-row[aria-current="page"]` |
| Popover / Controls | `#172343` | `colors.popover`, `colors.input`, `[data-slot="composer-surface"]`, `[data-slot="dropdown-menu-content"]`, `[data-slot="popover-content"]` |
| Divider / Border | `#353653` | `colors.border`, `colors.sidebarBorder`, `[data-slot="settings-row"]` |
| Elevated | `#2A2A42` | `--ui-bg-elevated`, `colors.secondary`, `[data-slot="tooltip-content"]` |
| Segmented Track | `#2D2D4E` | `colors.muted`, `[data-tour="model-pill"]`, `[data-testid="reasoning-pill"]` |
| Selected Segment | `#4F5371` | `colors.accent` |
| User Bubble | `#33334C` | `colors.userBubble`, `[data-slot="aui_user-message-root"] .composer-human-message` |
| Text Primary | `#F2F2F3` | `colors.foreground`, `colors.cardForeground`, `colors.popoverForeground` |
| Text Secondary | `#C5C5D3` | `colors.secondaryForeground`, `[data-sidebar="menu-button"]` |
| Text Muted | `#898AA5` | `colors.mutedForeground`, `[data-slot="statusbar"]` |
| Accent | `#487BF2` | `colors.primary`, `colors.ring`, `colors.midground`, `[data-slot="switch"][data-state="checked"]` |
| Destructive | `#EF4549` | `colors.destructive` |

## Component Shapes

- **Composer pill**: `min-height: 48px`, `border-radius: 24px`, `#172343` (`[data-slot="composer-surface"]`)
- **Model & reasoning pills**: `height: 36px`, `border-radius: 18px`, `#2D2D4E` (`[data-tour="model-pill"]`, `[data-testid="reasoning-pill"]`)
- **Menus & popovers**: `border-radius: 22px`, `#172343`, soft blue glow (`[data-slot="dropdown-menu-content"]`, `[data-slot="popover-content"]`, `[data-slot="context-menu-content"]`, `[data-slot="dialog-content"]`)
- **User message bubble**: `border-radius: 23px`, `17px` text, `#33334C` (`[data-slot="aui_user-message-root"] .composer-human-message`)
- **Switches**: `52px x 32px`, `border-radius: 16px`, `26px` thumb (`[data-slot="switch"]`, `[data-slot="switch-thumb"]`)
