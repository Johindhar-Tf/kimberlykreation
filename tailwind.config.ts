import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f7efe2',
        beige: '#efe0cc',
        gold: '#b88b4a',
        blush: '#f4d9e9',
        plum: '#7e517e',
        ink: '#2f241e'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(47, 36, 30, 0.08)'
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 700ms ease both'
      }
    }
  },
  plugins: []
};

export default config;
