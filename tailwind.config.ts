import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark, calm aesthetic colors
        "diary-bg": "#0a0a0a",
        "diary-surface": "#141414",
        "diary-text": "#e8e8e8",
        "diary-text-dim": "#9a9a9a",
        "diary-accent": "#2a2a2a",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
