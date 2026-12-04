import { HIND_GURU_COLORS } from "@hind-guru/config";

export const GLASSMORPHISM_PRESETS = {
  lightCard: {
    background: HIND_GURU_COLORS.glassSurface,
    borderColor: HIND_GURU_COLORS.glassBorderLight,
    backdropBlur: 18,
  },
  indigoCard: {
    background: HIND_GURU_COLORS.glassDarkSurface,
    borderColor: "rgba(255, 255, 255, 0.22)",
    backdropBlur: 20,
  },
  pill: {
    background: "rgba(54, 60, 122, 0.10)",
    borderColor: "rgba(54, 60, 122, 0.24)",
  },
} as const;

export function formatInr(amount: number | null): string {
  if (amount === null) return "Contact for Scholarship Fee";
  if (amount === 0) return "Free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
