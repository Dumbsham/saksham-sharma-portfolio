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
        background: "#0A0A0A",
        primary: "#FF6B2B",
        secondary: "#FF9500",
        surface: "#111111",
        card: "#161616",
        border: "#222222",
        textPrimary: "#FFFFFF",
        textSecondary: "#888888",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        heading: ["var(--font-space-grotesk)"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        scrollLine1: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollLine2: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        }
      },
      animation: {
        'scroll-left': 'scrollLine1 40s linear infinite',
        'scroll-right': 'scrollLine2 40s linear infinite',
      }
    },
  },
  plugins: [],
};
export default config;
