/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        accent: {
          primary: "#a855f7",    /* purple-500 */
          secondary: "#3b82f6",  /* blue-500 */
        }
      },
      animation: {
        'gradient-pulse': 'gradient-pulse 8s ease infinite',
      },
      keyframes: {
        'gradient-pulse': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      }
    },
  },
  plugins: [],
}
