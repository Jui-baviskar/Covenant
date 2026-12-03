import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070E10',
          900: '#0B1416',
          800: '#101C1E',
          700: '#1A2A2A',
        },
        gold: {
          200: '#F6E7BD',
          300: '#F0D898',
          400: '#E8C875',
          500: '#B8923A',
          600: '#8F6F26',
          700: '#6D531B',
        },
        primary: 'rgba(255, 255, 255, 0.92)',
        muted: '#B9B4A6',
        cream: '#F3EEDF',
        'cream-muted': '#4E4B42',
        hairline: 'rgba(232, 200, 117, 0.30)',
        'hairline-subtle': 'rgba(232, 200, 117, 0.16)',
        'gold-border-subtle': 'rgba(232, 200, 117, 0.20)',
        'card-border': 'rgba(255, 255, 255, 0.20)',
        'cream-50': '#FFFBEA',
        'gold-light': '#E9C96E',
        'navy-700': '#1F4E86',
        'text-dark': 'rgba(43, 43, 43, 0.85)',
        'text-dark-solid': '#2B2B2B',
        'text-dark-title': '#1A1A1A',
        'text-dark-body': '#4A4A4A',
        'text-dark-muted': 'rgba(43, 43, 43, 0.72)',
        'hairline-light': 'rgba(184, 146, 58, 0.35)',
        'quality-card-border': 'rgba(184, 146, 58, 0.25)',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-hero': [
          'clamp(2.5rem, 4.7vw, 4.5rem)',
          { lineHeight: '1.06', letterSpacing: '-0.015em' },
        ],
        'display-section': [
          'clamp(2rem, 3.5vw, 3.25rem)',
          { lineHeight: '1.1', letterSpacing: '-0.01em' },
        ],
        'display-collection': [
          'clamp(2.25rem, 3.8vw, 3.375rem)',
          { lineHeight: '1.08', letterSpacing: '-0.015em' },
        ],
        'display-product': [
          'clamp(1.5rem, 2vw, 1.875rem)',
          { lineHeight: '1.18', letterSpacing: '-0.01em' },
        ],
        'display-strip': [
          'clamp(1.625rem, 2.3vw, 2.125rem)',
          { lineHeight: '1.16', letterSpacing: '-0.01em' },
        ],
        'display-detail': [
          'clamp(1.625rem, 2.35vw, 2.35rem)',
          { lineHeight: '1.1', letterSpacing: '-0.015em' },
        ],
        'display-markets': [
          'clamp(2.125rem, 3.6vw, 3.375rem)',
          { lineHeight: '1.08', letterSpacing: '-0.015em' },
        ],
        'display-quality': [
          'clamp(2.25rem, 4vw, 3.875rem)',
          { lineHeight: '1.06', letterSpacing: '-0.015em' },
        ],
        'display-resources': [
          'clamp(2.25rem, 4vw, 3.875rem)',
          { lineHeight: '1.06', letterSpacing: '-0.015em' },
        ],
        'detail-tagline': [
          'clamp(1.0625rem, 1.35vw, 1.25rem)',
          { lineHeight: '1.4' },
        ],
        'body-fluid': ['clamp(0.9375rem, 1vw, 1rem)', { lineHeight: '1.65' }],
        'label-xs': ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.24em' }],
      },
      backgroundImage: {
        'gold-cta': 'linear-gradient(110deg, #E8C875 0%, #D6B15B 48%, #B8923A 100%)',
        'gold-cta-hover': 'linear-gradient(110deg, #F0D898 0%, #E8C875 50%, #C49B40 100%)',
        'hero-vignette':
          'linear-gradient(90deg, #0B1416 0%, #0B1416 28%, rgba(11, 20, 22, 0.92) 38%, rgba(11, 20, 22, 0.45) 48%, rgba(11, 20, 22, 0) 60%)',
        'hero-bottom-fade':
          'linear-gradient(180deg, rgba(11, 20, 22, 0.35) 0%, rgba(11, 20, 22, 0) 18%, rgba(11, 20, 22, 0) 82%, #0B1416 100%)',
        'hero-mobile-fade':
          'linear-gradient(180deg, rgba(11, 20, 22, 0.55) 0%, rgba(11, 20, 22, 0.72) 45%, #0B1416 88%)',
        'about-surface': 'linear-gradient(135deg, #0B1416 0%, #101C1E 48%, #1A2A2A 100%)',
        'about-gold-glow':
          'radial-gradient(ellipse 62% 72% at 96% 86%, rgba(184, 146, 58, 0.36) 0%, rgba(143, 111, 38, 0.16) 44%, rgba(11, 20, 22, 0) 76%)',
        'collection-surface':
          'linear-gradient(180deg, rgba(11, 20, 22, 0) 0%, #0B1416 12%, #0E191B 58%, #111F21 100%), linear-gradient(90deg, #101C1E 0%, #152324 50%, #1A2A2A 100%)',
        'collection-gold-glow':
          'radial-gradient(ellipse 52% 28% at 96% 0%, rgba(184, 146, 58, 0.28) 0%, rgba(143, 111, 38, 0.12) 44%, rgba(11, 20, 22, 0) 76%), radial-gradient(ellipse 56% 78% at 98% 66%, rgba(184, 146, 58, 0.34) 0%, rgba(143, 111, 38, 0.14) 44%, rgba(11, 20, 22, 0) 76%)',
        'featured-placeholder': 'linear-gradient(145deg, #1A2A2A 0%, #101C1E 100%)',
        'featured-left-fade':
          'linear-gradient(90deg, rgba(11, 20, 22, 0.35) 0%, rgba(11, 20, 22, 0.14) 26%, rgba(11, 20, 22, 0) 56%)',
        'detail-panel': 'linear-gradient(135deg, #101C1E 0%, #0D1719 55%, #0B1416 100%)',
        'detail-gold-glow':
          'radial-gradient(ellipse 68% 88% at 98% 66%, rgba(184, 146, 58, 0.34) 0%, rgba(143, 111, 38, 0.16) 48%, rgba(11, 20, 22, 0) 78%)',
        'detail-photo-blend':
          'linear-gradient(270deg, rgba(11, 20, 22, 0.45) 0%, rgba(11, 20, 22, 0.14) 18%, rgba(11, 20, 22, 0) 42%)',
        'markets-scrim':
          'linear-gradient(90deg, rgba(11, 20, 22, 0.62) 0%, rgba(11, 20, 22, 0.35) 55%, rgba(11, 20, 22, 0.14) 100%)',
        'markets-top-blend':
          'linear-gradient(180deg, rgba(17, 31, 33, 0.92) 0%, rgba(14, 25, 27, 0.52) 10%, rgba(11, 20, 22, 0) 24%)',
        'resources-surface': 'linear-gradient(135deg, #0B1416 0%, #101C1E 52%, #1A2A2A 100%)',
        'resources-gold-glow':
          'radial-gradient(ellipse 64% 76% at 96% 88%, rgba(184, 146, 58, 0.36) 0%, rgba(143, 111, 38, 0.16) 45%, rgba(11, 20, 22, 0) 76%)',
        'card-scrim':
          'linear-gradient(180deg, rgba(11, 20, 22, 0.04) 0%, rgba(11, 20, 22, 0.26) 44%, rgba(11, 20, 22, 0.90) 100%)',
        'nav-gold-glow':
          'radial-gradient(ellipse 36% 140% at 92% 50%, rgba(184, 146, 58, 0.24) 0%, rgba(11, 20, 22, 0) 75%)',
      },
      boxShadow: {
        'warehouse-frame':
          '0 24px 60px -15px rgba(0, 0, 0, 0.65), 0 0 42px -12px rgba(232, 200, 117, 0.18)',
        'quality-card':
          '0 22px 50px -18px rgba(31, 41, 55, 0.14), 0 8px 20px -12px rgba(143, 111, 38, 0.18)',
        'gold-btn': '0 10px 28px -10px rgba(232, 200, 117, 0.32)',
      },
    },
  },
  plugins: [],
};

export default config;
