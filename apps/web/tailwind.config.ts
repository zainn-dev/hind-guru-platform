import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        hindIndigo: "#363C7A",
        hindGold: "#FFD447",
      },
    },
  },
  plugins: [],
};

export default config;
