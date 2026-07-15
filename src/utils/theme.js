/**
 * JavaScript theme constants — mirrors src/styles/theme.css.
 * Keep both files in sync when updating tokens.
 */

export const colors = {
  background: '#060608',
  backgroundSecondary: '#0b0b0e',
  backgroundTertiary: '#101014',
  surface: '#121216',
  surfaceElevated: '#18181e',
  surfaceOverlay: '#1f1f26',
  surfaceHover: '#22222a',
  border: 'rgb(255 255 255 / 0.08)',
  borderSubtle: 'rgb(255 255 255 / 0.04)',
  borderStrong: 'rgb(255 255 255 / 0.14)',
  borderAccent: 'rgb(212 188 138 / 0.25)',
  foreground: '#f5f5f4',
  foregroundMuted: '#a8a8ad',
  foregroundSubtle: '#6e6e73',
  foregroundFaint: '#45454a',
  foregroundInverse: '#060608',
  primary: '#d4bc8a',
  primaryHover: '#e8d4a8',
  primaryActive: '#c4a872',
  primaryMuted: 'rgb(212 188 138 / 0.12)',
  primarySubtle: 'rgb(212 188 138 / 0.06)',
  primaryForeground: '#060608',
  accent: '#c9a87c',
  accentHover: '#dbb992',
  accentMuted: 'rgb(201 168 124 / 0.14)',
  accentSubtle: 'rgb(201 168 124 / 0.06)',
  success: '#6ee7a0',
  successMuted: 'rgb(110 231 160 / 0.12)',
  warning: '#f5c76a',
  warningMuted: 'rgb(245 199 106 / 0.12)',
  error: '#f08787',
  errorMuted: 'rgb(240 135 135 / 0.12)',
  info: '#87b4f0',
  infoMuted: 'rgb(135 180 240 / 0.12)',
}

export const fonts = {
  sans: "'DM Sans', system-ui, -apple-system, sans-serif",
  display: "'Playfair Display', 'Georgia', serif",
  heading: "'Playfair Display', 'Georgia', serif",
  mono: "ui-monospace, 'SF Mono', 'Cascadia Code', monospace",
}

export const typography = {
  display2xl: { size: '4.5rem', lineHeight: 1.05, letterSpacing: '-0.03em' },
  displayXl: { size: '3.75rem', lineHeight: 1.08, letterSpacing: '-0.025em' },
  displayLg: { size: '3rem', lineHeight: 1.1, letterSpacing: '-0.02em' },
  headingXl: { size: '2.25rem', lineHeight: 1.15, letterSpacing: '-0.02em' },
  headingLg: { size: '1.875rem', lineHeight: 1.2, letterSpacing: '-0.015em' },
  headingMd: { size: '1.5rem', lineHeight: 1.25, letterSpacing: '-0.01em' },
  headingSm: { size: '1.25rem', lineHeight: 1.3 },
  bodyLg: { size: '1.125rem', lineHeight: 1.7 },
  bodyMd: { size: '1rem', lineHeight: 1.65 },
  bodySm: { size: '0.875rem', lineHeight: 1.6 },
  caption: { size: '0.75rem', lineHeight: 1.5, letterSpacing: '0.04em' },
  overline: { size: '0.6875rem', lineHeight: 1.4, letterSpacing: '0.14em' },
}

export const spacing = {
  4.5: '1.125rem',
  13: '3.25rem',
  15: '3.75rem',
  18: '4.5rem',
  22: '5.5rem',
  26: '6.5rem',
  30: '7.5rem',
  section: '7.5rem',
  sectionSm: '5rem',
  sectionLg: '10rem',
}

export const radius = {
  xs: '0.25rem',
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.25rem',
  '3xl': '1.5rem',
  '4xl': '2rem',
  full: '9999px',
}

export const shadows = {
  xs: '0 1px 2px rgb(0 0 0 / 0.4)',
  sm: '0 2px 8px -2px rgb(0 0 0 / 0.45)',
  md: '0 4px 16px -4px rgb(0 0 0 / 0.5)',
  lg: '0 8px 32px -8px rgb(0 0 0 / 0.55)',
  xl: '0 16px 48px -12px rgb(0 0 0 / 0.6)',
  '2xl': '0 24px 64px -16px rgb(0 0 0 / 0.65)',
  inner: 'inset 0 1px 0 rgb(255 255 255 / 0.04)',
  card: '0 4px 24px -4px rgb(0 0 0 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.04)',
  elevated: '0 12px 40px -8px rgb(0 0 0 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.04)',
  glow: '0 0 48px -12px rgb(212 188 138 / 0.12)',
  glowSm: '0 0 24px -8px rgb(212 188 138 / 0.12)',
}

export const motion = {
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInOutExpo: [0.87, 0, 0.13, 1],
  easeLuxury: [0.25, 0.46, 0.45, 0.94],
  duration: {
    instant: 0.1,
    fast: 0.15,
    normal: 0.3,
    slow: 0.5,
    slower: 0.7,
  },
  spring: {
    default: { type: 'spring', stiffness: 300, damping: 30 },
    gentle: { type: 'spring', stiffness: 120, damping: 20 },
    snappy: { type: 'spring', stiffness: 400, damping: 25 },
    luxury: { type: 'spring', stiffness: 200, damping: 28 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  fadeUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  fadeDown: {
    initial: { opacity: 0, y: -12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
  hover: {
    lift: { y: -2, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
    scale: { scale: 1.02, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
  },
  stagger: {
    container: {
      animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
    },
    item: {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  },
}

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

export const layout = {
  maxWidth: '72rem',
  maxWidthNarrow: '48rem',
  sectionPadding: '7.5rem',
  sectionPaddingSm: '5rem',
  sectionPaddingLg: '10rem',
}

export const theme = {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  shadows,
  motion,
  breakpoints,
  layout,
}

export default theme
