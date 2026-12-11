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
        brand: {
          // Premium Chef Styled Culinary Palette
          red: "#8F1D22",          // Deep Bordeaux / Aged Crimson
          darkRed: "#5C1014",      // Rich Pinot Noir / Mahogany
          yellow: "#C59B27",       // Burnished Brass / Caramelized Glaze
          gold: "#D4AF37",         // Metallic Champagne Gold
          cream: "#F6F0E6",        // Warm Linen Parchment
          dark: "#141316",         // Roasted Espresso Charcoal
          black: "#0C0C0E",        // Deep Obsidian Slate
          card: "#141418",         // Matte Luxury Slate
          cardHover: "#1E1E26",    // Lifted Chef Slate with Silk Sheen
          border: "#2C2A33",       // Hairline Bronze/Gold Border
          brass: "#E5C07B",        // Highlight Brass
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        display: ["system-ui", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        receipt: ["'Courier New'", "Courier", "monospace"],
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        bounceSubtle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        wiggle: "wiggle 0.3s ease-in-out infinite",
        bounceSubtle: "bounceSubtle 2s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
export default config;
