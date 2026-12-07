export const HIND_GURU_COLORS = {
  // Academic Crisp White + Hind Guru Logo Green Theme (No Glassmorphism)
  brandIndigo: "#2E9E44",
  brandIndigoDark: "#1E7330",
  brandIndigoLight: "#47B749",
  deepBlue: "#0F2942",
  primaryBlue: "#2E9E44",
  skyBlue: "#47B749",
  lightSky: "#ECF8EE",
  softBackground: "#F8FAF8",
  white: "#FFFFFF",
  accentYellow: "#F59E0B",
  accentGoldSoft: "#FEF3C7",
  darkText: "#0F172A",
  secondaryText: "#475569",
  border: "#E2E8F0",
  success: "#2E9E44",
  warning: "#F59E0B",
  error: "#D92D20",

  // Crisp Academic Card Surface Tokens
  glassSurface: "#FFFFFF",
  glassSurfaceStrong: "#FFFFFF",
  glassDarkSurface: "#1E7330",
  glassDarkSoft: "#ECF8EE",
  glassBorderLight: "#E2E8F0",
  glassBorderIndigo: "#BBF7D0",
  meshOrb1: "rgba(46, 158, 68, 0.08)",
  meshOrb2: "rgba(71, 183, 73, 0.06)",
  meshOrb3: "rgba(15, 41, 66, 0.04)",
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
