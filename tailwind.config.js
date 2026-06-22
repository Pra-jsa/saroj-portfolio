/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#0B0708',
          soft: '#0F0A0B',
        },
        charcoal: {
          DEFAULT: '#1A1012',
          raised: '#231518',
          border: '#2E1C1F',
        },
        ivory: '#F2EAE6',
        smoke: '#A89B98',
        wine: {
          DEFAULT: '#8B2635',
          light: '#B33B4D',
          deep: '#5C1A24',
        },
        gold: {
          DEFAULT: '#C9A876',
          light: '#DDC79A',
        },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee-slow': 'marquee 40s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
        'vignette':
          'radial-gradient(ellipse at center, transparent 40%, rgba(11,7,8,0.6) 100%)',
      },
    },
  },
  plugins: [],
}
