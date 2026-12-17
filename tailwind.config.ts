import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0F172A", 800: "#1E293B" },
        brand: { DEFAULT: "#10B981", dark: "#059669" },
      },
    },
  },
  plugins: [],
};
export default config;
