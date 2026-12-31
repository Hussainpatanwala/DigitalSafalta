/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Brand palette, taken from the Digital Safalta logo.
      // The existing teal, cyan and emerald classes are remapped here, so every
      // page picks up the new colours without changing each component.
      //   teal    -> pink    (primary: buttons, active links, accents)
      //   cyan    -> purple  (gradient partner)
      //   emerald -> orange  (focus rings, scrollbar, progress bars)
      colors: {
        canvas: '#FAF8F5',
        teal: {
          50: '#FDF0F3', 100: '#FCE3E9', 200: '#F9CAD6', 300: '#F5AABE', 400: '#EE7292',
          500: '#E9436E', 600: '#C23B62', 700: '#9B3356', 800: '#782C4B', 900: '#552540', 950: '#3B2038',
        },
        cyan: {
          50: '#F4F0FB', 100: '#EBE2F7', 200: '#DAC9EF', 300: '#C4A9E6', 400: '#9C6FD5',
          500: '#7B3FC7', 600: '#6838AB', 700: '#54318E', 800: '#432A75', 900: '#32245C', 950: '#251F49',
        },
        emerald: {
          50: '#FEF6ED', 100: '#FEEFDD', 200: '#FDE1C0', 300: '#FBCE9A', 400: '#F9AE56',
          500: '#F7931E', 600: '#CD7D20', 700: '#A36622', 800: '#7E5324', 900: '#593F26', 950: '#3D3028',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
