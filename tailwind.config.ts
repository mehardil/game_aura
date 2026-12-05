import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#07070D',
          soft: '#0A0A12',
          card: '#0D0D17',
          elevated: '#12121F',
        },
        ink: {
          DEFAULT: '#F5F3FF',
          soft: '#C9C5E3',
          muted: '#8E89AD',
          faint: '#5D597A',
        },
        neon: {
          purple: '#8B5CF6',
          violet: '#6D4AFF',
          blue: '#4F7CFF',
          cyan: '#22D3EE',
          pink: '#F472B6',
          rose: '#FB3B8C',
        },
        line: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          bright: 'rgba(255,255,255,0.14)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '420px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(139, 92, 246, 0.65)',
        'glow-cyan': '0 0 50px -14px rgba(34, 211, 238, 0.6)',
        'glow-pink': '0 0 50px -14px rgba(244, 114, 182, 0.55)',
        card: '0 24px 70px -30px rgba(0, 0, 0, 0.9)',
        inset: 'inset 0 1px 0 0 rgba(255,255,255,0.08)',
      },
      backgroundImage: {
        'neon-gradient':
          'linear-gradient(110deg, #8B5CF6 0%, #4F7CFF 38%, #22D3EE 68%, #F472B6 100%)',
        'neon-soft':
          'linear-gradient(120deg, rgba(139,92,246,0.22), rgba(34,211,238,0.14) 50%, rgba(244,114,182,0.18))',
        'mesh':
          'radial-gradient(60% 60% at 15% 20%, rgba(109,74,255,0.22) 0%, transparent 60%), radial-gradient(50% 50% at 85% 15%, rgba(34,211,238,0.16) 0%, transparent 60%), radial-gradient(60% 60% at 70% 90%, rgba(244,114,182,0.14) 0%, transparent 60%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -28px, 0) rotate(2deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(4%, -3%, 0) scale(1.06)' },
          '66%': { transform: 'translate3d(-3%, 4%, 0) scale(0.97)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        ticker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-3px, 2px)' },
          '40%': { transform: 'translate(3px, -2px)' },
          '60%': { transform: 'translate(-2px, -1px)' },
          '80%': { transform: 'translate(2px, 1px)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marquee-reverse 36s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.2, 0.8, 0.4, 1) infinite',
        ticker: 'ticker 2s ease-in-out infinite',
        glitch: 'glitch 0.35s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
