/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        ink: '#090d18',
        panel: '#101827',
        line: '#243247',
        accent: '#8b9cff',
        mint: '#68e0c0',
      },
      boxShadow: {
        glow: '0 0 50px rgba(139, 156, 255, .15)',
      },
    },
  },
  plugins: [],
}
