import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f7f1ed",
        blush: "#ead6cd",
        copper: "#c47f64",
        ink: "#1d1d1d",
        muted: "#777777"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(28, 28, 28, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
