import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "royal-purple": {
          DEFAULT: "#4B1C6F",
          dark: "#361252",
          light: "#662C91",
        },
        "royal-blue": {
          DEFAULT: "#123985",
          dark: "#0C275C",
          light: "#1E4FA8",
        },
        "antique-gold": {
          DEFAULT: "#C8A03F",
          light: "#DFBE6A",
          dark: "#A47F2A",
        },
        parchment: {
          DEFAULT: "#FAF7EE",
          warm: "#F3ECD8",
        },
        "card-border": "#E8DFC8",
        charcoal: "#231F20",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        crest: "0 10px 30px -10px rgba(75, 28, 111, 0.28)",
        card: "0 4px 20px -4px rgba(35, 31, 32, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
