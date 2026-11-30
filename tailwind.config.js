/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#080E0C',
        sidebar: '#0B1411',
        card: '#111D18',
        card2: '#17251F',
        green: {
          primary: '#00E59B',
          lime: '#B8F36B',
          border: '#24362D',
        },
        text: {
          main: '#F1F7F3',
          secondary: '#91A49A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
