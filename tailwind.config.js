/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'sun-gold': {
          DEFAULT: 'rgb(var(--rgb-sun-gold) / <alpha-value>)',
          hover: 'rgb(var(--rgb-sun-gold-hover) / <alpha-value>)',
          tint: 'rgb(var(--rgb-sun-gold-tint) / <alpha-value>)',
        },
        'sea-blue': {
          DEFAULT: 'rgb(var(--rgb-sea-blue) / <alpha-value>)',
          ink: 'rgb(var(--rgb-sea-blue-ink) / <alpha-value>)',
          tint: 'rgb(var(--rgb-sea-blue-tint) / <alpha-value>)',
        },
        'wave-sky': {
          DEFAULT: 'rgb(var(--rgb-wave-sky) / <alpha-value>)',
          tint: 'rgb(var(--rgb-wave-sky-tint) / <alpha-value>)',
        },
        'ink-navy': {
          DEFAULT: 'rgb(var(--rgb-ink-navy) / <alpha-value>)',
          secondary: 'rgb(var(--rgb-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--rgb-ink-muted) / <alpha-value>)',
        },
        sand: 'rgb(var(--rgb-sand) / <alpha-value>)',
        mist: 'rgb(var(--rgb-mist) / <alpha-value>)',
        pine: {
          DEFAULT: 'rgb(var(--rgb-pine) / <alpha-value>)',
          tint: 'rgb(var(--rgb-pine-tint) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"Source Sans 3 Variable"', '"Source Sans 3"', 'sans-serif'],
        script: ['"Kaushan Script"', 'cursive'],
      },
      borderColor: {
        hairline: 'var(--color-hairline)',
      },
      borderRadius: {
        card: '8px',
        chip: '4px',
      },
      boxShadow: {
        widget: '0 12px 32px rgba(15, 42, 67, 0.12)',
        subtle: '0 1px 2px rgba(15, 42, 67, 0.06)',
        modal: '0 20px 48px rgba(15, 42, 67, 0.18)',
      },
    },
  },
  plugins: [],
};
