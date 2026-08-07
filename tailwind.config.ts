import type { Config } from "tailwindcss";

// Design tokens — see 06_UI_UX_SPECIFICATION.md §21 (Design System) and
// 07_COMPONENT_LIBRARY.md. Palette is drawn from the sweet shop's own
// world: festive maroon gift-box card, temple gold foil, turmeric-tinted
// paper, pistachio barfi. 8-point spacing scale throughout.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#2B1810",
          soft: "#5C4433",
          faint: "#8A7360",
        },
        paper: {
          DEFAULT: "#FBF3DE",
          deep: "#F2E4BE",
          line: "#E2D2A8",
        },
        maroon: {
          DEFAULT: "#7A1D2B",
          dark: "#54121C",
          tint: "#F3E1E1",
        },
        gold: {
          DEFAULT: "#B8842A",
          dark: "#8F661E",
          tint: "#F6EAD1",
        },
        pistachio: {
          DEFAULT: "#6F8B57",
          dark: "#55703F",
          tint: "#E7EEDF",
        },
        rose: {
          DEFAULT: "#B4415A",
          tint: "#F5E2E7",
        },
        teal: {
          DEFAULT: "#2E8B87",
          tint: "#DFEEED",
        },
        success: {
          DEFAULT: "#3F7D4A",
          tint: "#E4EFDF",
        },
        danger: {
          DEFAULT: "#B23A3A",
          tint: "#F5E2DE",
        },
        warning: {
          DEFAULT: "#B8842A",
          dark: "#8F661E",
          tint: "#F6EAD1",
        },
        info: {
          DEFAULT: "#3E6B8A",
          tint: "#E1EBF0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-utility)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["3rem", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display-lg": ["2.25rem", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
        "display-md": ["1.75rem", { lineHeight: "1.15" }],
        "display-sm": ["1.375rem", { lineHeight: "1.2" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "22px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(43,24,16,0.06), 0 6px 16px -4px rgba(43,24,16,0.10)",
        raised: "0 10px 30px -8px rgba(43,24,16,0.25)",
        focus: "0 0 0 3px rgba(122,29,43,0.35)",
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "spin-slow": "spin-slow 0.9s linear infinite",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
