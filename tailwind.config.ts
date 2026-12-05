import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-manrope)", "system-ui", "sans-serif"] },
      colors: { ink: "#0f2a37" },
      boxShadow: { soft: "0 10px 40px -12px rgba(13,116,144,0.18)" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { rise: "rise .7s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
