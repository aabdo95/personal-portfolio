import type { Config } from "tailwindcss";

/**
 * Design tokens live here so the whole site stays cohesive.
 * Palette: near-black base, violet primary + cyan secondary accents (used sparingly).
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Layered near-blacks for depth.
        base: {
          DEFAULT: "#0a0a0f",
          deep: "#07070b",
          raised: "#0d0d14",
          elevated: "#12121c",
        },
        // Violet — primary accent.
        violet: {
          DEFAULT: "#8b5cf6",
          soft: "#a78bfa",
          deep: "#7c3aed",
        },
        // Cyan — secondary accent (the spark).
        cyan: {
          DEFAULT: "#22d3ee",
          soft: "#67e8f9",
          deep: "#06b6d4",
        },
        ink: {
          DEFAULT: "#e7e7ef", // primary text
          muted: "#a1a1b5", // secondary text
          faint: "#6b6b80", // tertiary / captions
        },
        line: "rgba(255,255,255,0.08)", // hairline borders
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(139,92,246,0.5)",
        "glow-cyan": "0 0 40px -10px rgba(34,211,238,0.45)",
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 20px 60px -20px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "violet-cyan": "linear-gradient(120deg, #a78bfa 0%, #8b5cf6 45%, #22d3ee 100%)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(139,92,246,0.18), transparent 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "0.3", transform: "translateY(0)" },
          "50%": { opacity: "1", transform: "translateY(-3px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 3s linear infinite",
        "pulse-dot": "pulse-dot 1.2s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
