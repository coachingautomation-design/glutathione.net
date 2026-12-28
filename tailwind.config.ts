import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.ts', './lib/**/*.ts'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-inter-ext)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        merri: ['var(--font-merriweather)', 'var(--font-merriweather-ext)', 'ui-serif', 'Georgia', 'serif'],
        serif: ['var(--font-fraunces)', 'var(--font-fraunces-ext)', 'ui-serif', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '1110px',
      },
      colors: {
        // Editorial palette shared with bestnadtreatments.com: copper calls to
        // action, a very dark navy band, cream/sand surfaces. Values live as CSS
        // variables in app/globals.css.
        // Comparison layout (components/hub): bestdebtoptions.com's structure in
        // glutathione.net's blue palette (brand + blue calls to action).
        hj: {
          ink: '#00253D',
          navy: '#00283E',
          soft: '#EAF3F9',
          steel: '#3B6784',
          slate: '#4A5C69',
          mist: '#F5F9FD',
          line: '#D5E2EC',
          gold: '#F5A40C',
          goldSoft: '#FFF4DD',
          goldInk: '#6B4600',
        },
        brand: {
          DEFAULT: '#1e40af',
          dark: '#1e3a8a',
          cta: '#2563eb',
        },
        rule: '#d1d1d1',
        ink: 'var(--ink)',
        inkMuted: 'var(--ink-muted)',
        copper: {
          DEFAULT: 'var(--copper)',
          aa: 'var(--copper-aa)',
          dark: 'var(--copper-dark)',
          tint: 'var(--copper-tint)',
        },
        teal: {
          DEFAULT: 'var(--teal)',
          tint: 'var(--teal-tint)',
          light: 'var(--teal-light)',
        },
        band: {
          DEFAULT: 'var(--band)',
          light: 'var(--band-light)',
        },
        amber: {
          tint: 'var(--amber-tint)',
        },
        cream: 'var(--cream)',
        sand: 'var(--sand)',
        card: 'var(--card)',
        border: 'var(--border)',
        gold: 'var(--gold)',
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
          DEFAULT: '#2563eb',
        },
        secondary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
          DEFAULT: '#22c55e',
        },
        accent: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
          DEFAULT: '#ef4444',
        },
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },
      borderRadius: {
        'sm': '0.375rem',
        'DEFAULT': '0.5rem',
        'md': '0.625rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
        'full': '9999px',
      },
      boxShadow: {
        'hj': '0 1px 2px rgb(0 40 62 / .05), 0 10px 30px -12px rgb(0 40 62 / .18)',
        'hj-lift': '0 2px 4px rgb(0 40 62 / .06), 0 22px 44px -16px rgb(0 40 62 / .32)',
        'xs': '0 1px 2px 0 rgb(0 0 0 / 0.03)',
        'sm': '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        'DEFAULT': '0 2px 4px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)',
        'md': '0 4px 8px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 8px 16px -3px rgb(0 0 0 / 0.12), 0 4px 6px -4px rgb(0 0 0 / 0.12)',
        'xl': '0 12px 24px -5px rgb(0 0 0 / 0.14), 0 8px 10px -6px rgb(0 0 0 / 0.14)',
        '2xl': '0 20px 32px -8px rgb(0 0 0 / 0.16)',
      },
    }
  },
  plugins: []
};

export default config;
