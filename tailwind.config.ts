import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0B1020",
          surface: "#131A2E",
          surfaceAlt: "#1A2340",
          border: "#243056",
          primary: "#FFB400",
          primaryDark: "#E59E00",
          accent: "#5B8CFF",
          success: "#27C28D",
          danger: "#E5484D",
          warning: "#F5A524",
          textPrimary: "#F5F7FB",
          textSecondary: "#A6AECB",
          textMuted: "#6B7494",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
