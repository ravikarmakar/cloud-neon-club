import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card-bg)",
          hover: "var(--card-hover-bg)",
        },
        neon: {
          cyan: "#00f3ff",
          purple: "#a855f7",
          pink: "#ff007f",
          blue: "#3b82f6",
          emerald: "#10b981",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-space-grotesk)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-cyan": "glowCyan 3s ease-in-out infinite alternate",
        "glow-purple": "glowPurple 3s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "fadeIn": "fadeIn 0.2s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowCyan: {
          "0%": { boxShadow: "0 0 15px rgba(0, 243, 255, 0.2)" },
          "100%": { boxShadow: "0 0 35px rgba(0, 243, 255, 0.6)" },
        },
        glowPurple: {
          "0%": { boxShadow: "0 0 15px rgba(168, 85, 247, 0.2)" },
          "100%": { boxShadow: "0 0 35px rgba(168, 85, 247, 0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
