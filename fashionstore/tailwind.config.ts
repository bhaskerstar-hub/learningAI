import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-clash)", "system-ui", "sans-serif"],
        body: ["var(--font-source)", "system-ui", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#b4532a",
          light: "#d4734a",
          dark: "#8b3d1f",
        },
        neutral: {
          850: "#1f1f1f",
          925: "#141414",
        },
      },
    },
  },
  plugins: [],
};
export default config;
