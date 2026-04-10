/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        syne: ['Syne', 'sans-serif'],
      },
      colors: {
        void: '#080807',
        ink: '#111110',
        coal: '#161614',
        rim: '#2A2924',
        mist: '#6B6862',
        dust: '#9B9891',
        cream: '#F0EDE6',
        parchment: '#E8E4DC',
        gold: {
          DEFAULT: '#C9A96E',
          light: '#DFC08A',
          dim: '#8B6E3E',
        },
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.9s ease-out forwards',
        'scroll-line': 'scrollLine 2.2s ease-in-out infinite',
        grain: 'grain 8s steps(10) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(32px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scrollLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-3%,-7%)' },
          '20%': { transform: 'translate(-10%,4%)' },
          '30%': { transform: 'translate(5%,-18%)' },
          '40%': { transform: 'translate(-4%,18%)' },
          '50%': { transform: 'translate(-12%,8%)' },
          '60%': { transform: 'translate(10%,-2%)' },
          '70%': { transform: 'translate(0%,10%)' },
          '80%': { transform: 'translate(2%,25%)' },
          '90%': { transform: 'translate(-8%,7%)' },
        },
      },
    },
  },
  plugins: [],
};
