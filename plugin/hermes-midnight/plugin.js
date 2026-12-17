import { THEMES_AREA } from '@hermes/plugin-sdk'

const MIDNIGHT_COLORS = {
  background: '#0C0C2C',
  foreground: '#F2F2F3',
  card: '#1D1D42',
  cardForeground: '#F2F2F3',
  muted: '#2D2D4E',
  mutedForeground: '#898AA5',
  popover: '#172343',
  popoverForeground: '#F2F2F3',
  primary: '#487BF2',
  primaryForeground: '#F2F2F3',
  secondary: '#2A2A42',
  secondaryForeground: '#C5C5D3',
  accent: '#4F5371',
  accentForeground: '#F2F2F3',
  border: '#353653',
  input: '#172343',
  ring: '#487BF2',
  midground: '#487BF2',
  midgroundForeground: '#F2F2F3',
  composerRing: '#487BF2',
  destructive: '#EF4549',
  destructiveForeground: '#F2F2F3',
  sidebarBackground: '#0C0C2C',
  sidebarBorder: '#353653',
  userBubble: '#33334C',
  userBubbleBorder: '#353653'
}

const MIDNIGHT_CSS = `
:root[data-hermes-theme="hermes-midnight"] {
  --ui-bg-chrome: #0C0C2C;
  --ui-bg-elevated: #2A2A42;
  --portal-skin-window: #0C0C2C;
  --portal-font-sans: "Nunito Sans", ui-sans-serif, system-ui, sans-serif;
  --portal-radius-card: 16px;
  --portal-radius-popover: 22px;
  --portal-shadow-card: 0 0 24px rgba(72, 123, 242, 0.08);
  --portal-shadow-popover: 0 0 28px rgba(72, 123, 242, 0.12);
  font-family: "Nunito Sans", ui-sans-serif, system-ui, sans-serif;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="sidebar"] {
  background-color: #0C0C2C;
  border-color: #353653;
}

:root[data-hermes-theme="hermes-midnight"] [data-sidebar="menu-item"] {
  color: #C5C5D3;
}

:root[data-hermes-theme="hermes-midnight"] [data-sidebar="menu-button"] {
  border-radius: 16px;
  color: #C5C5D3;
}

:root[data-hermes-theme="hermes-midnight"] [data-sidebar="menu-button"]:hover {
  background-color: #1D1D42;
  color: #F2F2F3;
}

:root[data-hermes-theme="hermes-midnight"] .portal-session-row {
  border-radius: 16px;
  color: #C5C5D3;
}

:root[data-hermes-theme="hermes-midnight"] .portal-session-row[aria-current="page"] {
  background-color: #1D1D42;
  color: #F2F2F3;
  box-shadow: 0 0 0 1px #353653;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="composer-dock"] {
  background-color: transparent;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="composer-root"] {
  border-radius: 24px;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="composer-surface"] {
  background-color: #172343;
  border: 1px solid #353653;
  border-radius: 24px;
  min-height: 48px;
  box-shadow: 0 0 24px rgba(72, 123, 242, 0.08);
}

:root[data-hermes-theme="hermes-midnight"] [data-tour="model-pill"],
:root[data-hermes-theme="hermes-midnight"] [data-testid="reasoning-pill"] {
  background-color: #2D2D4E;
  border: 1px solid #353653;
  border-radius: 18px;
  height: 36px;
  color: #F2F2F3;
  font-weight: 700;
  font-size: 13px;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="aui_user-message-root"] .composer-human-message {
  background-color: #33334C;
  border: 1px solid #353653;
  border-radius: 23px;
  color: #F2F2F3;
  font-size: 17px;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="aui_msg-actions"] button {
  color: #898AA5;
  border-radius: 22px;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="aui_msg-actions"] button:hover {
  background-color: #172343;
  color: #F2F2F3;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="dropdown-menu-content"],
:root[data-hermes-theme="hermes-midnight"] [data-slot="popover-content"],
:root[data-hermes-theme="hermes-midnight"] [data-slot="context-menu-content"],
:root[data-hermes-theme="hermes-midnight"] [data-slot="dialog-content"] {
  background-color: #172343;
  border: 1px solid #353653;
  border-radius: 22px;
  color: #C5C5D3;
  box-shadow: 0 0 28px rgba(72, 123, 242, 0.12);
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="tooltip-content"] {
  background-color: #2A2A42;
  border: 1px solid #353653;
  border-radius: 12px;
  color: #F2F2F3;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="settings-row"] {
  border-bottom: 1px solid #353653;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="switch"] {
  width: 52px;
  height: 32px;
  border-radius: 16px;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="switch"][data-state="checked"] {
  background-color: #487BF2;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="switch"][data-state="unchecked"] {
  background-color: #42435D;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="switch-thumb"] {
  width: 26px;
  height: 26px;
  background-color: #F2F2F3;
}

:root[data-hermes-theme="hermes-midnight"] [data-slot="statusbar"] {
  background-color: #0C0C2C;
  border-top: 1px solid #353653;
  color: #898AA5;
}
`

export default {
  id: 'hermes-midnight',
  name: 'Hermes Midnight',
  register(ctx) {
    ctx.register({
      id: 'hermes-midnight-theme',
      area: THEMES_AREA,
      data: {
        name: 'hermes-midnight',
        label: 'Hermes Midnight',
        description: 'Deep navy surfaces, Nunito Sans typography, and soft cobalt accents.',
        colors: MIDNIGHT_COLORS,
        darkColors: MIDNIGHT_COLORS,
        typography: {
          fontSans: '"Nunito Sans", ui-sans-serif, system-ui, sans-serif',
          fontMono: '"JetBrains Mono", "Cascadia Code", "DejaVu Sans Mono", ui-monospace, Menlo, Monaco, Consolas, monospace',
          fontUrl: 'https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&display=swap'
        },
        customCSS: MIDNIGHT_CSS
      }
    })
  }
}
