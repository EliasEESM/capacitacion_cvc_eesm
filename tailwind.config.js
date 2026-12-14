/**
 * Tailwind CSS 3 — mapea EXCLUSIVAMENTE los tokens semánticos de `src/index.css`.
 * «Aurora clínica» (DESIGN.md). Sin modo oscuro.
 * @type {import('tailwindcss').Config}
 */
const scaled = (rem) => `calc(var(--font-scale, 1) * ${rem}rem)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: {
    hoverOnlyWhenSupported: true,
    respectDefaultRingColorOpacity: true,
  },
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      canvas: 'var(--bg-canvas)',
      surface: 'var(--bg-surface)',
      subtle: 'var(--bg-subtle)',
      muted: 'var(--bg-muted)',
      border: {
        subtle: 'var(--border-subtle)',
        DEFAULT: 'var(--border-default)',
        strong: 'var(--border-strong)',
      },
      text: {
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted: 'var(--text-muted)',
      },
      action: {
        DEFAULT: 'var(--action-primary)',
        hover: 'var(--action-primary-hover)',
        active: 'var(--action-primary-active)',
        subtle: 'var(--action-primary-subtle)',
        border: 'var(--action-primary-border)',
        text: 'var(--action-primary-text)',
      },
      steel: {
        DEFAULT: 'var(--accent-steel)',
        subtle: 'var(--accent-steel-subtle)',
        border: 'var(--accent-steel-border)',
      },
      glacier: {
        DEFAULT: 'var(--accent-glacier)',
        subtle: 'var(--accent-glacier-subtle)',
      },
      shield: {
        DEFAULT: 'var(--accent-shield)',
        subtle: 'var(--accent-shield-subtle)',
        border: 'var(--accent-shield-border)',
      },
      glass: {
        DEFAULT: 'var(--glass-bg)',
        strong: 'var(--glass-bg-strong)',
        border: 'var(--glass-border)',
      },
      data: {
        1: 'var(--data-1)',
        2: 'var(--data-2)',
        3: 'var(--data-3)',
        4: 'var(--data-4)',
        5: 'var(--data-5)',
        6: 'var(--data-6)',
      },
      focus: 'var(--focus-ring)',
      gray: { 400: 'var(--text-muted)' },
      status: {
        info: 'var(--status-info)',
        'info-subtle': 'var(--status-info-subtle)',
        success: 'var(--status-success)',
        'success-subtle': 'var(--status-success-subtle)',
        warning: 'var(--status-warning)',
        'warning-subtle': 'var(--status-warning-subtle)',
        caution: 'var(--status-caution)',
        'caution-subtle': 'var(--status-caution-subtle)',
        quote: 'var(--status-quote)',
        'quote-subtle': 'var(--status-quote-subtle)',
        critical: 'var(--status-critical)',
        'critical-subtle': 'var(--status-critical-subtle)',
      },
    },
    fontFamily: {
      sans: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      mono: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      xs: [scaled(0.75), { lineHeight: '1.5' }],
      sm: [scaled(0.875), { lineHeight: '1.5' }],
      base: [scaled(1), { lineHeight: '1.5' }],
      lg: [scaled(1.125), { lineHeight: '1.25' }],
      xl: [scaled(1.25), { lineHeight: '1.25' }],
      '2xl': [scaled(1.5), { lineHeight: '1.25' }],
    },
    borderRadius: {
      none: '0',
      sm: 'var(--radius-sm)',
      DEFAULT: 'var(--radius-md)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
      full: '9999px',
    },
    extend: {
      ringColor: { DEFAULT: 'var(--focus-ring)' },
      ringOffsetColor: { DEFAULT: 'var(--bg-surface)' },
      boxShadow: {
        popover: 'var(--shadow-popover)',
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
        'lift-soft': 'var(--shadow-lift-soft)',
      },
    },
  },
  plugins: [],
};
