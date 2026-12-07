import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        hindGreen: "#2E9E44",
        hindGreenDark: "#1E7330",
        hindIndigo: "#2E9E44",
        hindGold: "#FFD447",
      },
    },
  },
  plugins: [],
};

export default config;
