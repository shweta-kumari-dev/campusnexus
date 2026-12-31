/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E14",
          950: "#06080C",
          900: "#0B0E14",
          800: "#11151E",
          700: "#171C28",
          600: "#212838",
          500: "#2D3548",
        },
        paper: {
          DEFAULT: "#F7F8FA",
          50: "#FFFFFF",
          100: "#F7F8FA",
          200: "#ECEEF2",
          300: "#DEE1E8",
        },
        mist: {
          100: "#E7E9EF",
          200: "#C7CCDA",
          300: "#A1A8B8",
          400: "#7B8296",
          500: "#5C6378",
        },
        indigo: {
          50: "#EEF0FF",
          100: "#DEE1FF",
          200: "#BCC1FF",
          300: "#9499FF",
          400: "#7478F5",
          500: "#5B5FEF",
          600: "#474BD6",
          700: "#3539AD",
          800: "#262A82",
          900: "#1B1E5C",
        },
        mint: {
          50: "#E8FBF5",
          100: "#CFF7E9",
          200: "#9CECD2",
          300: "#62DDB6",
          400: "#34CD9F",
          500: "#22D3A8",
          600: "#16A887",
          700: "#117F69",
        },
        amber: {
          400: "#F5B656",
          500: "#F0A93C",
        },
        coral: {
          400: "#F2685C",
          500: "#E84F44",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "10xl": ["9rem", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(91,95,239,0.18), 0 8px 30px -8px rgba(91,95,239,0.35)",
        "glow-lg": "0 0 0 1px rgba(91,95,239,0.18), 0 24px 60px -16px rgba(91,95,239,0.45)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 48px -24px rgba(0,0,0,0.55)",
        "card-light": "0 1px 0 rgba(255,255,255,0.6) inset, 0 16px 40px -20px rgba(17,21,30,0.18)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "grid-pattern-light":
          "linear-gradient(to right, rgba(11,14,20,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,14,20,0.05) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(91,95,239,0.25), transparent 60%)",
      },
      animation: {
        "spin-slow": "spin 14s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 7s ease-in-out 1.2s infinite",
        marquee: "marquee 32s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        blink: "blink 1.1s steps(2) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      maxWidth: {
        "8xl": "92rem",
      },
    },
  },
  plugins: [],
};
