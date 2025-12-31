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
        // PESU Brand Colors
        "pesu-blue": "#0f63a2", // Deep PESU Blue - Primary brand color
        "pesu-light": "#0091cd", // Bright Cyan-Blue - Active state
        "pesu-green": "#e8f5e9", // Light Green - Alert/Info backgrounds
        "pesu-gray": "#f4f6f8", // Modern ERP Gray - Background
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

