import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#07070C',
        panel: '#11111A',
        accent: '#7C3AED'
      }
    }
  },
  plugins: []
};

export default config;
