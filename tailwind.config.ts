import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#2563EB", // Vibrant Blue
          foreground: "#FFFFFF",
          hover: "#1D4ED8",
        },
        secondary: {
          DEFAULT: "#F3F4F6", // Gray 100
          foreground: "#1F2937", // Gray 800
        },
        accent: {
          purple: "#7C3AED", // Violet 600
          yellow: "#FBBF24", // Amber 400
          coral: "#F43F5E", // Rose 500
          green: "#10B981", // Emerald 500
        },
        "brand-blue": "#2563EB",
        "brand-dark": "#111827",
        "brand-gray": "#F9FAFB",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
      },
    },
    animation: {
      blob: "blob 7s infinite",
      float: "float 6s ease-in-out infinite",
      "float-delayed": "float 6s ease-in-out 3s infinite",
      "spin-slow": "spin 20s linear infinite",
      "pulse-slow": "pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
    },
    keyframes: {
      float: {
        "0%, 100%": { transform: "translateY(0)" },
        "50%": { transform: "translateY(-20px)" },
      },
      blob: {
        "0%": { transform: "translate(0px, 0px) scale(1)" },
        "33%": { transform: "translate(30px, -50px) scale(1.1)" },
        "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
        "100%": { transform: "translate(0px, 0px) scale(1)" },
      }
    },
  },
  plugins: [],
};
export default config;
