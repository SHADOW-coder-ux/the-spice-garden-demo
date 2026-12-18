import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./types/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FAF4EB",
          light: "#FDF9F3",
          warm: "#F2E6D6",
        },
        spiceRed: {
          DEFAULT: "#7C1D1D",
          deep: "#5C1212",
          hover: "#922424",
        },
        darkBrown: {
          DEFAULT: "#2B1810",
          deep: "#1C0F0A",
          muted: "#5A4236",
        },
        gold: {
          DEFAULT: "#C99A3E",
          light: "#E5C67E",
          hover: "#B3842B",
        },
        veg: "#15803D",
        outline: "#E6D9C7",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        warm: "0 18px 45px -15px rgba(43, 24, 16, 0.14)",
        card: "0 10px 30px -10px rgba(43, 24, 16, 0.10)",
        goldGlow: "0 10px 25px -5px rgba(201, 154, 62, 0.35)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
