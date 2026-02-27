import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gemBlue: '#003f87',
        gemOrange: '#f36f21',
        gemLight: '#f4f7fb',
        gemText: '#212529'
      },
      boxShadow: {
        card: '0 8px 30px rgba(0, 63, 135, 0.1)'
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
