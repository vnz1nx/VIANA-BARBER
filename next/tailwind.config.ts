import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0907",
        smoke: "#141210",
        dust: "#26221d",
        bone: "#f5efe6",
        paper: "#e9e0d2",
        gold: "#c8a25b",
        goldLite: "#e6c98a",
        rust: "#8a4a2b",
      },
      fontFamily: {
        display: ['var(--font-display)', "serif"],
        serif: ['var(--font-serif)', "serif"],
        sans: ['var(--font-sans)', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
