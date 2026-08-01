import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Cinzel", "Georgia", "serif"],
        script: ["var(--font-script)", "Dancing Script", "Great Vibes", "cursive"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
      },
      colors: {
        space: {
          950: "#030308",
          900: "#070712",
          800: "#0d0e24",
          700: "#17183b",
        },
        cosmic: {
          purple: "#9d4edd",
          pink: "#ff85a1",
          gold: "#fb8500",
          cyan: "#4cc9f0",
          teal: "#2ec4b6",
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'aurora': 'aurora 15s ease infinite',
        'spin-slow': 'spin 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 15px rgba(157, 78, 221, 0.5))' },
          '100%': { filter: 'drop-shadow(0 0 35px rgba(76, 201, 240, 0.8))' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
