import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors from Shree Kantha Brand Guidelines
        'brand-primary': '#7a0805', // Primary Dark Red
        'brand-secondary': '#F6CB0D', // Primary Yellow
        'brand-bg-light': '#FBF7E6', // Background Light
        'brand-bg-dark': '#E2B58A', // Background Dark
      },
      fontFamily: {
        // Brand Typography
        'sans': ['Lato', 'sans-serif'], // Secondary font for body text
        'serif': ['Bell MT', 'serif'], // Primary font for headlines
        'primary': ['Bell MT', 'serif'], // For brand name and headlines
        'secondary': ['Lato', 'sans-serif'], // For body text and descriptions
      },
    },
  },
  plugins: [
    plugin(function ({ addBase, theme }) {
      addBase({
        ':root': {
          '--color-primary': theme('colors.brand-primary'),
          '--color-secondary': theme('colors.brand-secondary'),
          '--color-bg-light': theme('colors.brand-bg-light'),
          '--color-bg-dark': theme('colors.brand-bg-dark'),
        },
      });
    }),
  ],
};
export default config;