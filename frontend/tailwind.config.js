/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        dcplay: {
          yellow: '#FFF515',
          'yellow-hover': '#EDE200',
          'yellow-soft': '#FFF85A',
          gold: '#B2AB0F',
          olive: '#3E3C05',
          black: '#070705',
          surface: '#0E0E0A',
          elevated: '#17160F',
        },
      },
      fontFamily: {
        brand: ['"Fugaz One"', 'Outfit', 'sans-serif'],
        outfit: ['Outfit', 'Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'dcplay': '0 4px 20px rgba(255, 245, 21, 0.25)',
        'dcplay-lg': '0 8px 30px rgba(255, 245, 21, 0.4)',
      },
    },
  },
  plugins: [],
};