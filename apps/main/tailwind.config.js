/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    '../../packages/shared/src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Source Sans 3', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      colors: {
        emerald: {
          50: 'rgb(var(--e-50) / <alpha-value>)',
          100: 'rgb(var(--e-100) / <alpha-value>)',
          200: 'rgb(var(--e-200) / <alpha-value>)',
          300: 'rgb(var(--e-300) / <alpha-value>)',
          400: 'rgb(var(--e-400) / <alpha-value>)',
          500: 'rgb(var(--e-500) / <alpha-value>)',
          600: 'rgb(var(--e-600) / <alpha-value>)',
          700: 'rgb(var(--e-700) / <alpha-value>)',
          800: 'rgb(var(--e-800) / <alpha-value>)',
          900: 'rgb(var(--e-900) / <alpha-value>)',
          950: 'rgb(var(--e-950) / <alpha-value>)'
        },
        brand: {
          50: '#ecfdf6',
          100: '#d1fae8',
          200: '#a7f3d5',
          300: '#6ee7bc',
          400: '#34d39e',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b'
        },
        surface: {
          0: '#ffffff',
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e9edf3',
          300: '#dde3ec',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a'
        }
      },
      borderRadius: {
        card: '12px'
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 1px 3px 0 rgba(15, 23, 42, 0.03)',
        pop: '0 12px 32px -8px rgba(15, 23, 42, 0.18)'
      },
      fontSize: {
        '2xs': ['11px', '16px']
      }
    }
  },
  plugins: []
}
