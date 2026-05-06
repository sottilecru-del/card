import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        luxe: {
          50: '#faf8f5',
          900: '#0f0d0b'
        }
      }
    }
  },
  plugins: [],
} satisfies Config;
