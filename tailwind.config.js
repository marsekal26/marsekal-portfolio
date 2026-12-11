/** Marsekal ID — Tailwind config (dipindah dari inline <script> di index.html, 24 Nov 2026).
 *  Build ulang setelah menambah class Tailwind baru:
 *    npx tailwindcss -c tailwind.config.js -i tailwind-input.css -o assets/tailwind.css --minify
 *  (jalankan dari root repo; butuh tailwindcss@3)
 *  @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './index.redesign.html',
    './layanan/**/*.html',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1B1814',
          secondary: '#656058',
          accent: '#A4461F',
          accentDark: '#7E3517',
          accentTint: '#F3E2D3',
          background: '#F4EBDD',
          foreground: '#1B1814',
          card: '#FFF4E6',
          muted: '#EDE0CC',
          mutedfg: '#656058',
          border: '#DED2BE',
          destructive: '#A4461F',
          wa: '#25D366',
        },
      },
      fontFamily: {
        heading: ['Gloock', 'sans-serif'],
        body: ['Figtree', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 2px rgba(20,10,4,0.05)',
        md: '0 4px 6px rgba(20,10,4,0.1)',
        lg: '0 10px 15px rgba(20,10,4,0.1)',
        xl: '0 20px 25px rgba(20,10,4,0.15)',
      },
    },
  },
  plugins: [],
};
