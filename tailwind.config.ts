import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem", xl: "3rem" },
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        // TOMY brand palette — matched from the real reference screenshots
        navy: {
          50:  "#E6EDF5",
          100: "#BCCCDE",
          200: "#8AA6C2",
          300: "#557E9F",
          400: "#23577C",
          500: "#0B3962",
          600: "#082E4F",
          700: "#062340",   // mid navy panel
          800: "#0A1F3D",   // primary dark bg
          900: "#06152A",   // deepest
        },
        // Light section background (pale cool blue-gray)
        paper: {
          50:  "#F2F5F9",
          100: "#E6ECF2",
          200: "#D5DEE8",
        },
        // Brand teal/cyan — the primary accent
        teal: {
          50:  "#E0FAFC",
          100: "#B5F2F6",
          200: "#7FE6EE",
          300: "#3ED5DC",
          400: "#13C5CE",
          500: "#00C2CC",
          600: "#00A0AB",
          700: "#007A82",
          800: "#005A61",
          900: "#003A3F",
        },
        // Card tints used in Products grid
        tint: {
          mint:  "#9CD8A2",
          lilac: "#D7C7E1",
          peach: "#F4C7A3",
        },
      },
      fontFamily: {
        sans: ["var(--font-rubik)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-heebo)", "var(--font-rubik)", "system-ui"],
      },
      fontSize: {
        "display-1": ["clamp(3rem, 7.5vw, 7rem)",   { lineHeight: "0.98", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-2": ["clamp(2.25rem, 5.2vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.015em", fontWeight: "700" }],
        "h1":        ["clamp(2rem, 3.6vw, 3rem)",   { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "700" }],
      },
      backgroundImage: {
        "navy-flat":    "linear-gradient(180deg, #0A1F3D 0%, #0A1F3D 100%)",
        "panel-grad":   "linear-gradient(180deg, #082E4F 0%, #062340 100%)",
        "card-blue":    "linear-gradient(165deg, #0E3A66 0%, #0A1F3D 100%)",
      },
      boxShadow: {
        polaroid: "0 30px 60px -25px rgba(0,0,0,0.65), 0 6px 14px -6px rgba(0,0,0,0.4)",
        glow:     "0 0 0 1px rgba(0,194,204,0.35), 0 20px 60px -20px rgba(0,194,204,0.45)",
        soft:     "0 20px 60px -25px rgba(6,21,42,0.25)",
      },
      animation: {
        float:    "float 7s ease-in-out infinite",
        spinSlow: "spin 60s linear infinite",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
    },
  },
  plugins: [],
};

export default config;
