import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream:    "#F7F2E8",
        espresso: "#18100A",
        brown:    "#3A1F0E",
        orange:   "#CF5F26",
        "orange-lt": "#E8804A",
        sand:     "#C6AF94",
        "sand-lt":"#EAE0D0",
        matcha:   "#6A8B66",
        offwhite: "#FDFAF4",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body:    ["Jost", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
