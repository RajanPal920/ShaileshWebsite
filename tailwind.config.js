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
          navy: '#123D70',
          navyDark: '#0B284D',
          red: '#D51F2A',
          redHover: '#B51822',
          white: '#FFFFFF',
          offwhite: '#F5F6F8',
          ink: '#172536',
          muted: '#4A5B70',
          border: '#DCE2EB',
        },
      },
      fontFamily: {
        // Logo-style heavy geometric display font
        display: ['"Montserrat"', 'system-ui', 'sans-serif'],
        // Clean modern industrial body font
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        // Mono removed — fallback to same clean sans font everywhere
        mono: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};