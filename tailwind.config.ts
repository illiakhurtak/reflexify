import type { Config } from "tailwindcss"

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#3B82F6", // мозок
          green: "#22C55E", // долоня
          dark: "#0F172A",
          light: "#F9FAFB"
        }
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem"
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" }
        },
        "float": {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
          "100%": { transform: "translateY(0px)" }
        }
      },
      animation: {
        "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite"
      },
      boxShadow: {
        "soft": "0 10px 30px -12px rgba(2,6,23,0.15)"
      }
    },
  },
  plugins: [],
} satisfies Config
