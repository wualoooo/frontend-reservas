/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#3b82f6', // Azul principal para botones y acentos
          600: '#2563eb', // Azul hover
        }
      }
    },
  },
  plugins: [],
}