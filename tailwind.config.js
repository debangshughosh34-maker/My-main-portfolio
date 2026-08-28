/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      maxWidth: {
        container: "1280px",
      },
      colors: {
        background: '#050505',
        foreground: '#E2E8F0',
        muted: {
          DEFAULT: '#111622',
          foreground: '#8B949E',
        },
        cyber: {
          pitch: '#050505',
          bg: '#07090E',
          surface: '#0E1117',
          card: '#111622',
          border: '#1F293D',
          borderGlow: '#2A3756',
          amber: '#FFB800',
          'amber-light': '#FFC933',
          lime: '#CCFF00',
          'lime-glow': '#E5FF66',
          cyan: '#00F0FF',
          pink: '#FF0055',
          matrix: '#00FF66',
          text: '#E2E8F0',
          muted: '#8B949E',
          darkMuted: '#484F58'
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Syne', 'sans-serif'],
        display: ['Syne', '"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hud: ['Orbitron', 'sans-serif']
      },
      boxShadow: {
        'neon-amber': '0 0 20px -3px rgba(255, 184, 0, 0.45)',
        'neon-lime': '0 0 20px -3px rgba(204, 255, 0, 0.45)',
        'neon-cyan': '0 0 25px -4px rgba(0, 240, 255, 0.45)',
        'cyber-card': '0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 1px 1px #1F293D',
        'cyber-card-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.9), 0 0 15px 1px rgba(255, 184, 0, 0.3), 0 0 1px 1px #FFB800',
      },
      animation: {
        marquee: 'marquee var(--duration, 40s) linear infinite',
        'marquee-reverse': 'marquee-reverse var(--duration, 40s) linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        glitch: 'glitch 1s linear infinite',
        scanline: 'scanline 8s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'grid-scroll': 'gridScroll 20s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap, 1.5rem)))' }
        },
        'marquee-reverse': {
          from: { transform: 'translateX(calc(-100% - var(--gap, 1.5rem)))' },
          to: { transform: 'translateX(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        gridScroll: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        }
      }
    },
  },
  plugins: [],
}
