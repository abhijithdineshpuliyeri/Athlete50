import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}",
    "./stores/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#111111",
        card: "#161616",
        primary: "#00FF88",
        secondary: "#00D9FF",
        text: "#FFFFFF",
        muted: "#A1A1AA",
        border: "rgba(255,255,255,0.1)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 255, 136, 0.18)",
        "cyan-glow": "0 0 40px rgba(0, 217, 255, 0.16)",
      },
      borderRadius: {
        xl: "0.75rem",
      },
    },
  },
  plugins: [forms],
};

export default config;
