export const HIND_GURU_COLORS = {
  // Requested Primary Brand Anchor (#363C7A) + Glassmorphism Palette
  brandIndigo: "#363C7A",
  brandIndigoDark: "#242856",
  brandIndigoLight: "#4F57A6",
  deepBlue: "#064A91",
  primaryBlue: "#0879CE",
  skyBlue: "#159BEF",
  lightSky: "#EAF5FF",
  softBackground: "#F4F7FF",
  white: "#FFFFFF",
  accentYellow: "#FFD447",
  accentGoldSoft: "#FFF4CC",
  darkText: "#101828",
  secondaryText: "#64748B",
  border: "#DCE6FA",
  success: "#159B72",
  warning: "#F59E0B",
  error: "#D92D20",

  // Glassmorphism Surface Tokens
  glassSurface: "rgba(255, 255, 255, 0.72)",
  glassSurfaceStrong: "rgba(255, 255, 255, 0.88)",
  glassDarkSurface: "rgba(54, 60, 122, 0.82)",
  glassDarkSoft: "rgba(54, 60, 122, 0.12)",
  glassBorderLight: "rgba(255, 255, 255, 0.45)",
  glassBorderIndigo: "rgba(54, 60, 122, 0.18)",
  meshOrb1: "rgba(54, 60, 122, 0.24)",
  meshOrb2: "rgba(21, 155, 239, 0.20)",
  meshOrb3: "rgba(255, 212, 71, 0.18)",
} as const;

export const HIND_GURU_TYPOGRAPHY = {
  fontSans: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
  fontDisplay: "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif",
  scale: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 38,
    "5xl": 48,
  },
} as const;

export const HIND_GURU_SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
} as const;

export const HIND_GURU_RADII = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  "2xl": 32,
  pill: 9999,
} as const;

export const HIND_GURU_SHADOWS = {
  glassCard: "0 12px 38px -8px rgba(54, 60, 122, 0.16)",
  glassHover: "0 20px 48px -10px rgba(54, 60, 122, 0.26)",
  indigoGlow: "0 10px 30px -4px rgba(54, 60, 122, 0.42)",
  goldGlow: "0 8px 24px -4px rgba(255, 212, 71, 0.45)",
} as const;

export const HIND_GURU_MOTION = {
  fastMs: 180,
  normalMs: 320,
  slowMs: 550,
  spring: { stiffness: 260, damping: 24 },
} as const;

export const HIND_GURU_BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;
