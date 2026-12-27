/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
        panel: '#0d1b2e',
        ice: '#c9d4e2',
        spark: '#8be9fd',
        metal: '#d5dee8',
        'metal-bright': '#f4f7fb',
        'metal-deep': '#7d8b9c',
        polar: '#3b82f6',
        silver: '#c7d2de',
        frost: '#eaf3fb',
      },
      fontFamily: { display: ['"Space Grotesk"', 'ui-sans-serif', 'sans-serif'] },
    },
  },
  plugins: [],
};
