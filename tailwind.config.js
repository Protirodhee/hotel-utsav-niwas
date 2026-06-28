/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center:  true,
      padding: {
        DEFAULT: '1rem',
        sm:      '1.5rem',
        md:      '2rem',
        lg:      '2rem',
        xl:      '2rem',
      },
    },

    screens: {
      xs:    '480px',
      sm:    '640px',
      md:    '768px',
      lg:    '1024px',
      xl:    '1280px',
      '2xl': '1536px',
    },

    extend: {
      colors: {
        // ── Backgrounds (warm-dark depth layers) ──────────────────────────────
        haveli: {
          night:   '#0D0905', // page floor — deep warm black
          stone:   '#181208', // primary section bg
          teak:    '#241A0F', // card surface / secondary section
          plaster: '#352518', // elevated card, hover surface
          raw:     '#4A3420', // dividers, muted borders
        },

        // ── Type (deep gold flame) ────────────────────────────────────────────
        lantern: '#F0D060',   // primary display type — deep lantern gold
        parchment: {
          DEFAULT: '#D4B87A', // body text — richer warm parchment
          dim:     '#A08858', // secondary / muted text
          ghost:   '#5A4228', // disabled / placeholder
        },

        // ── Accent (rich marigold & deep brass) ───────────────────────────────
        marigold: {
          DEFAULT: '#E8951A', // primary CTA — full marigold saturation
          bright:  '#F4A830', // hover
          dim:     '#B06C10', // pressed
        },
        brass: {
          DEFAULT: '#B08840', // border accent, ornament
          bright:  '#D4AC58', // hover brass
          dim:     '#7A5A20', // subtle brass
        },

        // ── Semantic ──────────────────────────────────────────────────────────
        ember:   '#9C4A2C', // error
        mist:    '#5A7A5A', // success

        // ── Legacy aliases (keep for components that reference old tokens) ───
        primary: {
          50:  '#FDF6EE',
          100: '#F8E9D4',
          200: '#F0D0A8',
          300: '#E4B07A',
          400: '#D4943A',
          500: '#D4943A',
          600: '#A07028',
          700: '#8A6040',
          800: '#6E4A30',
          900: '#52361F',
          DEFAULT: '#D4943A',
        },
        secondary: {
          50:  '#2A1F14',
          100: '#3D2E1E',
          200: '#4A3828',
          300: '#6A5028',
          400: '#9A8068',
          500: '#C8AE87',
          600: '#C8AE87',
          700: '#C8AE87',
          800: '#E8C97A',
          900: '#E8C97A',
          DEFAULT: '#2A1F14',
        },
        background: '#181208',
        surface:    '#241A0F',
        raised:     '#352518',
        ink: {
          primary:   '#F0D060',
          secondary: '#D4B87A',
          muted:     '#A08858',
          inverse:   '#0D0905',
        },
        border: {
          DEFAULT: '#4A3420',
          strong:  '#B08840',
        },
        success: '#5A7A5A',
        warning: '#D4943A',
        error:   '#9C4A2C',
      },

      fontFamily: {
        sans:    ['"DM Sans"',          'system-ui', '-apple-system', 'sans-serif'],
        serif:   ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },

      fontSize: {
        'display': ['clamp(3.5rem,7vw,6rem)',      { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'h1':      ['clamp(2.5rem,4.5vw,3.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h2':      ['clamp(1.875rem,3vw,2.5rem)',  { lineHeight: '1.2',  letterSpacing: '-0.005em' }],
        'h3':      ['clamp(1.25rem,2vw,1.625rem)', { lineHeight: '1.3'  }],
        'h4':      ['clamp(1.05rem,1.5vw,1.25rem)',{ lineHeight: '1.4'  }],
        'body-lg': ['clamp(1rem,1.2vw,1.125rem)',  { lineHeight: '1.7'  }],
        'label':   ['0.7rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
      },

      spacing: {
        '18':  '4.5rem',  '22': '5.5rem',   '26': '6.5rem',
        '30':  '7.5rem',  '34': '8.5rem',   '38': '9.5rem',
        '42':  '10.5rem', '50': '12.5rem',  '54': '13.5rem',
        '58':  '14.5rem', '62': '15.5rem',  '66': '16.5rem',
        '70':  '17.5rem', '74': '18.5rem',  '78': '19.5rem',
        '82':  '20.5rem', '86': '21.5rem',  '90': '22.5rem',
        '94':  '23.5rem', '98': '24.5rem',  '128': '32rem',
      },

      borderRadius: {
        'sm':  '2px',
        'md':  '4px',
        'lg':  '6px',
        'xl':  '10px',
        '2xl': '14px',
        '3xl': '20px',
      },

      boxShadow: {
        // Warm dark shadows — no cool grey
        'haveli-sm':    '0 1px 4px rgba(13,9,5,0.6)',
        'haveli-md':    '0 4px 16px rgba(13,9,5,0.7), 0 1px 3px rgba(13,9,5,0.5)',
        'haveli-lg':    '0 8px 40px rgba(13,9,5,0.8), 0 2px 10px rgba(13,9,5,0.6)',
        'brass-glow':   '0 0 0 2px rgba(176,136,64,0.4)',
        'brass-ambient':'0 0 24px rgba(176,136,64,0.22)',
        'marigold-glow':'0 4px 24px rgba(232,149,26,0.45)',
        // Keep legacy names so existing components don't break
        'heritage-sm':  '0 1px 4px rgba(13,9,5,0.6)',
        'heritage-md':  '0 4px 16px rgba(13,9,5,0.7)',
        'heritage-lg':  '0 8px 32px rgba(13,9,5,0.8)',
        'heritage-glow':'0 0 0 2px rgba(176,136,64,0.4)',
      },

      maxWidth: {
        'xs':  '480px',
        'sm':  '640px',
        'md':  '896px',
        'lg':  '1120px',
        'xl':  '1280px',
        '2xl': '1536px',
      },

      zIndex: {
        'above':    '10',
        'dropdown': '100',
        'sticky':   '200',
        'overlay':  '300',
        'modal':    '400',
        'toast':    '500',
        'tooltip':  '600',
      },

      transitionDuration: {
        '120': '120ms', '250': '250ms', '350': '350ms',
        '400': '400ms', '600': '600ms',
      },
      transitionTimingFunction: {
        'out':    'cubic-bezier(0.0, 0.0, 0.2, 1)',
        'in-out': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'reveal': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },

      aspectRatio: {
        '4/3': '4 / 3',
        '3/2': '3 / 2',
      },

      keyframes: {
        'flame-scroll': {
          '0%':   { transform: 'scaleY(0)', transformOrigin: 'top', opacity: '1' },
          '60%':  { transform: 'scaleY(1)', transformOrigin: 'top', opacity: '1' },
          '100%': { transform: 'scaleY(1)', transformOrigin: 'top', opacity: '0' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'flame-scroll': 'flame-scroll 2s cubic-bezier(0.76, 0, 0.24, 1) infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};
