/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 15%, 8%)',
        text: 'hsl(0, 0%, 95%)',
        accent: 'hsl(150, 100%, 45%)',
        border: 'hsl(240, 10%, 20%)',
        danger: 'hsl(0, 85%, 55%)',
        primary: 'hsl(280, 100%, 55%)',
        surface: 'hsl(240, 12%, 12%)',
        'text-muted': 'hsl(0, 0%, 60%)',
        'faction-apex': 'hsl(15, 90%, 50%)',
        'faction-chaos': 'hsl(120, 75%, 40%)',
        'faction-shadow': 'hsl(270, 80%, 45%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(280, 100%, 55%, 0.15)',
        'glow': '0 0 40px hsla(150, 100%, 45%, 0.4)',
        'inner': 'inset 0 2px 8px hsla(0, 0%, 0%, 0.3)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'battle-attack': 'battle-attack 0.6s ease-out',
        'stat-fill': 'stat-fill 1s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px hsla(150, 100%, 45%, 0.3)' },
          '50%': { boxShadow: '0 0 40px hsla(150, 100%, 45%, 0.6)' },
        },
        'battle-attack': {
          '0%': { transform: 'scale(1) translateX(0)' },
          '30%': { transform: 'scale(1.1) translateX(-10px)' },
          '100%': { transform: 'scale(1) translateX(0)' },
        },
        'stat-fill': {
          '0%': { width: '0%' },
          '100%': { width: 'var(--stat-width)' },
        },
      }
    },
  },
  plugins: [],
}