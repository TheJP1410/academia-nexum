import type { Config } from 'tailwindcss';

/**
 * Tokens de diseño NEXUM.
 * Copiados tal cual del `tailwind.config` embebido en el prototipo de Stitch
 * (docs/prototipo/.../code.html) y de docs/06_guia_de_estilo.md.
 * Tailwind v4 lo carga desde src/index.css con `@config`.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'emerald-deep': '#0B3D2E',
        'on-emerald-deep': '#F6F0E1',
        'emerald-glass': '#124B39',
        'on-emerald-glass': '#F6F0E1',
        primary: '#10734F',
        'on-primary': '#FFFFFF',
        'emerald-bright': '#2BB673',
        'on-emerald-bright': '#002113',
        cream: '#F6F0E1',
        'on-cream': '#1A1A1A',
        'cream-dark': '#E9DFC7',
        'on-cream-dark': '#1A1A1A',
        gold: '#C9A45C',
        'on-gold': '#1A1A1A',
        'muted-light': '#49473C',
        'muted-dark': '#BCEDD7',
        'outline-light': '#D5C9AD',
        'outline-dark': '#215946',
        white: '#FFFFFF',
        error: '#BA1A1A',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-lg': '80px',
        'page-margin': '24px',
      },
      maxWidth: {
        contenido: '1240px',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        headline: ['"Fraunces"', 'serif'],
        title: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        label: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'display-md': ['44px', { lineHeight: '52px', letterSpacing: '-0.4px', fontWeight: '700' }],
        'display-md-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.2px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg-mobile': ['26px', { lineHeight: '34px', letterSpacing: '-0.15px', fontWeight: '600' }],
        'headline-md': ['28px', { lineHeight: '36px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'headline-sm': ['22px', { lineHeight: '30px', letterSpacing: '0px', fontWeight: '600' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
        'title-md': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.3px', fontWeight: '600' }],
        'mono-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'mono-sm': ['13px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms',
        'surface-exit': '150ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
} satisfies Config;
