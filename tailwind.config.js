/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1746A0",
        "primary-dark": "#14397c",
        header: "#111111",
        "brand-blue": "#0000a8",
        "accent-purple": "#6b21a8",
        "accent-cyan": "#06b6d4",
        "accent-emerald": "#059669",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient-shift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundImage: {
        'gradient-creative': 'linear-gradient(135deg, var(--brand-blue), var(--accent-purple))',
        'gradient-modern': 'linear-gradient(to right, var(--accent-cyan), var(--accent-emerald))',
      },
      boxShadow: {
        'creative': '0 0 30px -10px rgba(0, 0, 168, 0.3)',
        'creative-lg': '0 0 50px -15px rgba(0, 0, 168, 0.5)',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: 'inherit',
            a: {
              color: 'var(--brand-blue)',
              '&:hover': {
                color: 'var(--accent-purple)',
              },
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
