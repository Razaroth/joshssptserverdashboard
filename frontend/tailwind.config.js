/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Share Tech Mono"', '"Courier New"', 'monospace'],
        display: ['"Exo 2"', 'sans-serif']
      },
      colors: {
        usec: {
          primary: '#4fd1ff',
          glow: '#00b4d8',
          dark: '#071522'
        },
        bear: {
          primary: '#ff4f4f',
          glow: '#d81010',
          dark: '#1a0707'
        },
        scav: {
          primary: '#ffcc00',
          glow: '#d4a017',
          dark: '#1a1500'
        },
        panel: {
          bg: '#0d1117',
          border: '#1e2a3a',
          hover: '#111a26'
        }
      }
    }
  },
  plugins: []
};
