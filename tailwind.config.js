/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rotary: {
          blue: "#0A2540",      // Deep Rotary Blue
          navy: "#002B49",      // Coastal Navy
          ocean: "#0077B6",     // Ocean Blue
          sky: "#00B4D8",       // Sky Blue
          light: "#E0F2FE",     // Soft Light Blue
          pale: "#F0F9FF",      // Pale Coastal Tint
          gold: "#F59E0B",      // Rotary Gold
          amber: "#D97706",     // Gold Hover / Accent
          yellow: "#FBBF24",    // Bright Accent
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(10, 37, 64, 0.12)',
        'card-hover': '0 20px 40px -15px rgba(0, 119, 182, 0.2)',
      }
    },
  },
  plugins: [],
}
