/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f', // deep navy
        panel: '#0d1b2e',
        ice: '#e8eef5', // bright silver
        spark: '#c7d2de', // silver accent (replaces cyan)
        metal: '#d5dee8', // primary silver
        'metal-bright': '#f4f7fb',
        'metal-deep': '#8a97a8',
        polar: '#a8b8c8', // muted silver-blue
        silver: '#c7d2de',
        frost: '#eaf3fb',
      },
      fontFamily: { display: ['"Space Grotesk"', 'ui-sans-serif', 'sans-serif'] },
    },
  },
  plugins: [],
};
