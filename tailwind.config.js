/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cyan: { DEFAULT: '#00f5ff' },
        blue: { DEFAULT: '#0d8fff' },
        purple: { DEFAULT: '#7c3aed' },
        ink: '#03050d',
        ink2: '#060b18',
        ink3: '#080f20',
        paper: '#e8f4ff',
        wa: '#25d366',
      },
      fontFamily: {
        display: ['Orbitron', 'monospace'],
        body: ['Space Grotesk', 'sans-serif'],
        ui: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glowBlue: '0 0 40px rgba(13,143,255,0.35)',
        glowCyan: '0 0 30px rgba(0,245,255,0.3)',
        glowPurple: '0 0 30px rgba(124,58,237,0.35)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0d8fff, #00f5ff)',
      },
    },
  },
  plugins: [],
}
