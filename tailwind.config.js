/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-gold': '#FBBF24', // amber-400
        'brand-dark': '#000000', // Pure Black for the main background
        'brand-light': '#F9FAFB', // gray-50
        'brand-secondary': '#4B5563', // gray-600
        // Override default cool grays with neutral grays to remove blue tint
        gray: {
          700: '#333333',
          800: '#1F1F1F',
          900: '#121212',
        }
      },
    },
  },
  plugins: [],
}