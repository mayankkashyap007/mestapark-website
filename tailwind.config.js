/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6B21A8',
          violet: '#7C3AED',
          blue: '#1D4ED8',
          cyan: '#06B6D4',
          teal: '#0891B2',
          dark: '#0A0E1A',
          darker: '#060912',
          navy: '#0F172A',
        }
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Exo 2', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 3s linear infinite',
        'scan': 'scan 4s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #06B6D4, 0 0 20px #06B6D4, 0 0 40px #06B6D4' },
          '100%': { boxShadow: '0 0 10px #7C3AED, 0 0 40px #7C3AED, 0 0 80px #7C3AED' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scan: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        }
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #6B21A8 0%, #1D4ED8 50%, #06B6D4 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0A0E1A 0%, #060912 100%)',
        'grid-pattern': 'linear-gradient(rgba(6,182,212,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.05) 1px, transparent 1px)',
      }
    }
  },
  plugins: []
}
