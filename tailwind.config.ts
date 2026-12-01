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
        saffron: {
          50: "#fff9f2",
          100: "#fff0de",
          200: "#feddb8",
          300: "#fdc286",
          400: "#fb9d4b",
          500: "#f77313",
          600: "#e85809",
          700: "#c13e08",
          800: "#99320e",
          900: "#7b2a0f",
        },
        primary: {
          DEFAULT: "#e85809", // Warm Indian Saffron
          dark: "#b84205",
          light: "#ff7f32",
        },
        secondary: {
          DEFAULT: "#15803d", // Deep Tiranga Green
          dark: "#166534",
          light: "#22c55e",
        },
        gold: {
          DEFAULT: "#d97706",
          dark: "#b45309",
          light: "#fbbf24",
        },
        navy: {
          900: "#0b1528",
          800: "#13233f",
          700: "#1e355b",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
