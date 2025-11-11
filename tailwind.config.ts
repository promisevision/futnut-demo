import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        futnut: {
          gold: "#FFD700",
          "gold-light": "#FFE55C",
          "gold-dark": "#CCB000",
          dark: "#0A0A0A",
          "dark-light": "#1A1A1A",
          gray: "#2A2A2A",
          "gray-light": "#3A3A3A",
          green: "#00FF88",
          "green-dark": "#00CC6A",
          red: "#FF4444",
          "red-dark": "#CC0000",
          blue: "#4477FF",
          purple: "#9944FF",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-gold": "linear-gradient(135deg, #FFD700 0%, #FFE55C 100%)",
        "gradient-dark": "linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)",
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2s infinite",
      },
      boxShadow: {
        "gold": "0 0 20px rgba(255, 215, 0, 0.3)",
        "gold-lg": "0 0 40px rgba(255, 215, 0, 0.5)",
        "neon-gold": "0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700",
      },
    },
  },
  plugins: [],
};

export default config;
