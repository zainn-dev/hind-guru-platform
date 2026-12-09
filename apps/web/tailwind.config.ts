import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // Tighter corners site-wide: big pill-like radii were reading as "template".
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "0.875rem",
        "3xl": "1.125rem",
      },
      colors: {
        // Vedantu-like blue-grey text ramp (deep navy #01202B headings) instead of cool slate.
        slate: {
          ...colors.slate,
          400: "#8A9AA1",
          500: "#5F747D",
          600: "#465F6A",
          700: "#344E5A",
          800: "#1B3540",
          900: "#01202B",
        },
        hindGreen: "#2E9E44",
        hindGreenDark: "#1E7330",
        hindIndigo: "#2E9E44",
        hindGold: "#FFD447",
        // shadcn/ui tokens, mapped onto the Hind Guru palette (used by components/ui/*).
        background: "#FFFFFF",
        foreground: "#01202B",
        card: { DEFAULT: "#FFFFFF", foreground: "#01202B" },
        muted: { DEFAULT: "#ECF8EE", foreground: "#5F747D" },
        border: "#D6ECDA",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap)))" },
        },
      },
      animation: {
        marquee: "marquee var(--duration) infinite linear",
        "marquee-vertical": "marquee-vertical var(--duration) linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
