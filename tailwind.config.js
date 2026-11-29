/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF8F5',
          card: '#FFFFFF',
          muted: '#F4EFEA',
          border: '#E2DDD5',
          darkBorder: '#C9C2B7'
        },
        ink: {
          DEFAULT: '#111827',
          light: '#374151',
          muted: '#6B7280',
          faint: '#9CA3AF'
        },
        navy: {
          DEFAULT: '#1B365D',
          hover: '#132845',
          light: '#EBF2FA',
          border: '#B8CEE8'
        },
        saffron: {
          DEFAULT: '#C2592B',
          hover: '#A3461E',
          light: '#FFF5EE',
          border: '#F8D7C4'
        },
        crimson: {
          DEFAULT: '#B91C1C',
          hover: '#991B1B',
          light: '#FEF2F2',
          border: '#FCA5A5'
        }
      },
      fontFamily: {
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        'paper': '0 1px 3px 0 rgba(17, 24, 39, 0.05), 0 1px 2px -1px rgba(17, 24, 39, 0.05)',
        'paper-md': '0 4px 6px -1px rgba(17, 24, 39, 0.07), 0 2px 4px -2px rgba(17, 24, 39, 0.05)',
        'paper-lg': '0 10px 15px -3px rgba(17, 24, 39, 0.08), 0 4px 6px -4px rgba(17, 24, 39, 0.04)'
      }
    },
  },
  plugins: [],
}
