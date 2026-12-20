import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#FF5900",
        "accent-dark": "#E04E00",
        paper: "#F5F0E8",
        "paper-warm": "#FAF8F4",
        charcoal: "#151515",
        "charcoal-deep": "#0F0F0F",
        "charcoal-surface": "#1E1E1E",
        concrete: "#A6A6A6",
        "muted-grey": "#686868",
        blueprint: "#12212E",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        condensed: ["var(--font-oswald)", "sans-serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      transitionTimingFunction: {
        arch: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
