import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        ember: "#f97316",
        plum: "#6d28d9",
        mint: "#14b8a6"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(109,40,217,0.18)"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};

export default config;
