/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        secondary: {
          50: '#fef7ee',
          100: '#fde6d0',
          200: '#fcd0a0',
          300: '#fab46e',
          400: '#f79342',
          500: '#f27116',
          600: '#e35a0c',
          700: '#bc440c',
          800: '#973810',
          900: '#7a3010',
        }
      }
    },
  },
  plugins: [],
}
