/**
 * AURUM design tokens for the Framer component kit.
 *
 * This mirrors src/styles/tokens.css. Edit values here to restyle every
 * component at once; individual instances can still override colours, fonts
 * and max width from the Framer properties panel.
 */

export const theme = {
  color: {
    background: '#080706',
    backgroundAlt: '#0e0c0b',
    surface: '#181512',
    surfaceRaised: '#1e1a17',
    border: '#28231e',
    ink: '#f9f6ec',
    muted: '#bcbbb9',
    gold: '#bfa045',
    goldHover: '#ac903e',
    goldLight: '#ebe2c5',
    onGold: '#080706',
    glow: '#725716',
    ghost: '#281e08',
    ticker: '#6e6e6e',
  },
  font: {
    display: '"Cinzel Decorative", "Times New Roman", serif',
    serif: '"Cormorant Garamond", Georgia, serif',
    body: '"Manrope Variable", "Manrope", "Segoe UI", sans-serif',
    label: '"Anton", "Arial Narrow", sans-serif',
  },
  layout: {
    maxWidth: 1488,
  },
} as const

export type ThemeColor = keyof typeof theme.color
