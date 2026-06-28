// ─── Design Tokens for Hotel Utsav Niwas ────────────────────────────────────
// All values derived from the Jaipur heritage material palette.
// Reference these in tailwind.config.js — never hardcode in components.

export const colors = {
  // Primary — Sandstone
  primary: {
    50:  '#FDF6EE',
    100: '#F8E9D4',
    200: '#F0D0A8',
    300: '#E4B07A',
    400: '#D4954A',
    500: '#C4956A', // Sandstone — main CTA color
    600: '#A67A50', // Aged Copper — hover state
    700: '#8A6040',
    800: '#6E4A30',
    900: '#52361F',
  },
  // Secondary — Haveli Shadow (deep warm brown)
  secondary: {
    50:  '#F5F0EB',
    100: '#EAE0D6',
    200: '#D4C0AB',
    300: '#BFA082',
    400: '#8A6A50',
    500: '#6B4E38',
    600: '#523B29',
    700: '#3D2B1F', // Haveli Shadow — primary text
    800: '#2A1F15', // Teak — darkest text
    900: '#1A1209',
  },
  // Accent — Marigold Dusk
  accent: {
    400: '#E8A855',
    500: '#D4954A', // Marigold Dusk — highlights, star ratings
    600: '#B87A30',
  },
  // Backgrounds
  background: {
    DEFAULT: '#FAF7F2', // Morning Plaster
    surface: '#F2EDE5', // Cotton Weave — cards
    raised:  '#EDE5D8', // Linen — elevated cards
  },
  // Text
  text: {
    primary:   '#2A1F15', // Teak
    secondary: '#6B5744', // Aged Ink
    muted:     '#A09080', // Dusty Sand
    inverse:   '#FAF7F2', // For text on dark surfaces
  },
  // Borders
  border: {
    DEFAULT: '#DDD5C8', // Stone Vein
    strong:  '#C4B8A8', // Grout
  },
  // Semantic
  success: '#5A8A5A', // Pistachio
  warning: '#C8883A', // Saffron Pale
  error:   '#B85A45', // Brick Dust
  // Overlay
  overlay: 'rgba(42,31,21,0.45)', // Veil — for image overlays
} as const;

export const typography = {
  fonts: {
    display: '"Cormorant Garamond", Georgia, serif',
    body:    '"DM Sans", system-ui, -apple-system, sans-serif',
  },
  sizes: {
    'display': ['clamp(3rem,6vw,4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
    'h1':      ['clamp(2.5rem,4.5vw,3.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
    'h2':      ['clamp(2rem,3.5vw,2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
    'h3':      ['clamp(1.25rem,2vw,1.625rem)', { lineHeight: '1.3', letterSpacing: '0' }],
    'h4':      ['clamp(1.05rem,1.5vw,1.25rem)', { lineHeight: '1.4', letterSpacing: '0' }],
    'body-lg': ['clamp(1.0rem,1.2vw,1.125rem)', { lineHeight: '1.65' }],
    'body':    ['1rem', { lineHeight: '1.6' }],
    'body-sm': ['0.875rem', { lineHeight: '1.55' }],
    'label':   ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.06em' }],
  },
  weights: {
    light:   '300',
    regular: '400',
    medium:  '500',
  },
} as const;

export const spacing = {
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '24px',
  6:  '32px',
  7:  '48px',
  8:  '64px',
  9:  '96px',
  10: '128px',
} as const;

export const borderRadius = {
  sm:   '4px',  // Tags, badges
  md:   '8px',  // Buttons, inputs
  lg:   '12px', // Cards, images
  xl:   '16px', // Lightbox, modals
  full: '9999px',
} as const;

export const shadows = {
  sm:   '0 1px 3px rgba(42,31,21,0.08)',
  md:   '0 4px 16px rgba(42,31,21,0.10)',
  lg:   '0 8px 32px rgba(42,31,21,0.14)',
  glow: '0 0 0 3px rgba(196,149,106,0.25)', // Focus ring
} as const;

export const containers = {
  xs:  '480px',
  sm:  '640px',
  md:  '896px',
  lg:  '1120px',
  xl:  '1280px',
  '2xl': '1536px',
} as const;

export const breakpoints = {
  xs:  '480px',
  sm:  '640px',
  md:  '768px',
  lg:  '1024px',
  xl:  '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  base:      0,
  above:     10,
  dropdown:  100,
  sticky:    200,
  overlay:   300,
  modal:     400,
  toast:     500,
  tooltip:   600,
} as const;

export const motion = {
  duration: {
    fast:    '120ms',
    normal:  '250ms',
    slow:    '350ms',
    reveal:  '600ms',
    page:    '500ms',
  },
  easing: {
    out:    'cubic-bezier(0.0, 0.0, 0.2, 1)',
    inOut:  'cubic-bezier(0.4, 0.0, 0.2, 1)',
    in:     'cubic-bezier(0.4, 0.0, 1, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  transitions: {
    default: '250ms cubic-bezier(0.0, 0.0, 0.2, 1)',
    slow:    '350ms cubic-bezier(0.0, 0.0, 0.2, 1)',
    fast:    '120ms cubic-bezier(0.4, 0.0, 1, 1)',
  },
} as const;

// Framer Motion reusable variants
export const motionVariants = {
  fadeInUp: {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.0, 0.0, 0.2, 1] } },
  },
  fadeIn: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1] } },
  },
  staggerContainer: {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  },
  cardHover: {
    rest:  { y: 0, boxShadow: shadows.sm },
    hover: { y: -4, boxShadow: shadows.md, transition: { duration: 0.25, ease: [0.0, 0.0, 0.2, 1] } },
  },
} as const;
