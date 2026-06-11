/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette (V2 - dark enterprise)
        brand: {
          bg: '#0D0D0D',
          'bg-2': '#161616',
          card: '#1A1A1A',
          'red-section': '#8B1A1A',
          'red-deep': '#8B1A1A',
          'red-mid': '#C41E1E',
          red: '#C8102E',
          'red-light': '#E03030',
          'red-wave': '#CC1A1A',
        },
        // Text
        'text-primary': '#FFFFFF',
        'text-secondary': '#A0A0A0',
        'text-muted': '#666666',
        // Borders
        border: {
          subtle: '#2A2A2A',
          card: '#222222',
          red: 'rgba(200,16,46,0.2)',
        },
        // Legacy alias
        dark: '#0D0D0D',
        costumRed: '#C8102E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      // Sharp corners per spec
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '4px',
        lg: '4px',
        xl: '4px',
        '2xl': '4px',
        '3xl': '4px',
        full: '9999px',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(rgba(255,255,255,.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.015) 1px,transparent 1px)',
      },
      backgroundSize: {
        'grid-md': '64px 64px',
      },
    },
  },
  plugins: [],
}
