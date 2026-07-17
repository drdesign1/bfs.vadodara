import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBlue: "#172554",
        secondarySky: "#06B6D4",
        lightGreen: "#A3E635",
        brightYellow: "#FACC15",
        orangeAccent: "#F97316",
        darkText: "#1E293B",
        lightBg: "#F8FAFC",
      },
    },
  },
  plugins: [],
};
export default config;