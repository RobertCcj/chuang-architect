/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jp: {
          dark: '#1c1b18',    // 煤炭黑 - charcoal black
          stone: '#595751',   // 墨柘灰 - dark warm stone
          sand: '#8c867a',    // 桑褐 - brownish gray accent
          gold: '#bda784',    // 金橡 - muted soft gold
          wood: '#eaddca',    // 木綿 - warm beige
          cream: '#faf8f5',   // 練色 - warm soft cream white
          bg: '#fcfbfa',      // 粉米 - ultra soft white background
          border: '#e8e2d5',  // 檽色 - thin light khaki-beige border
          moss: '#4a574d',    // 苔綠 - soft moss green
        }
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', '"Noto Serif CJK TC"', 'serif'],
        sans: ['"Noto Sans TC"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        custom: '.15em',
      },
      writingMode: {
        'vertical': 'vertical-rl',
      }
    },
  },
  plugins: [],
}

