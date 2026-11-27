import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

/**
 * 煤航管网主题。
 * Neutral slate surfaces + emerald accent, 10px control radius, 12px cards.
 */
export const MhPipelinePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#ecfdf6',
      100: '#d1fae8',
      200: '#a7f3d5',
      300: '#6ee7bc',
      400: '#34d39e',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
      950: '#022c22'
    },
    colorScheme: {
      light: {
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
          900: '#0f172a',
          950: '#020617'
        },
        primary: {
          color: '#059669',
          contrastColor: '#ffffff',
          hoverColor: '#047857',
          activeColor: '#065f46'
        },
        highlight: {
          background: '#ecfdf6',
          focusBackground: '#d1fae8',
          color: '#047857',
          focusColor: '#065f46'
        }
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '#f8fafc',
          100: '#e9edf3',
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#475569',
          600: '#334155',
          700: '#243044',
          800: '#161f2e',
          900: '#0f172a',
          950: '#080d16'
        },
        primary: {
          color: '#34d39e',
          contrastColor: '#052e22',
          hoverColor: '#6ee7bc',
          activeColor: '#a7f3d5'
        }
      }
    }
  },
  components: {
    button: {
      root: { borderRadius: '10px', paddingX: '1rem', paddingY: '0.5rem', sm: { paddingX: '0.75rem', paddingY: '0.375rem' } },
      colorScheme: {
        light: {
          root: {
            secondary: {
              background: '#ffffff',
              hoverBackground: '#f8fafc',
              activeBackground: '#f1f5f9',
              borderColor: '#e9edf3',
              hoverBorderColor: '#dde3ec',
              color: '#334155',
              hoverColor: '#0f172a'
            }
          }
        }
      }
    },
    card: { root: { borderRadius: '12px' } },
    inputtext: { root: { borderRadius: '10px' } },
    select: { root: { borderRadius: '10px' } },
    dialog: { root: { borderRadius: '14px' } },
    datatable: {
      headerCell: { background: '#f8fafc', color: '#475569', borderColor: '#eef2f6' },
      bodyCell: { borderColor: '#f1f5f9' }
    }
  }
})
