/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./web/**/*.js", "./views/**/*.ejs", "./data/**/*.json"],
  theme: {
    extend: {
      fontFamily: {
        'fjalla-one' : ['Fjalla One'],
        'nova-mono' : ['Nova Mono'],
        'modern-antiqua' : ['Modern Antiqua']
      },
      spacing: {
        '128': '32rem',
        '168': '42rem',
      },
      dropShadow: {
        'fantasy-magenta': '1px 1px 20px rgb(255 60 112)',
        'fantasy-blue': '1px 1px 20px rgb(102 158 255)',
        'fantasy-ice': '1px 1px 20px rgb(115 192 255)',
        'fantasy-red': '1px 1px 20px rgb(255 54 54)',
        'fantasy-pink': '1px 1px 20px rgb(255 163 210)',
        'fantasy-yellow': '1px 1px 20px rgb(255 150 0)',
        'fantasy-silver': '1px 1px 20px rgb(225 225 225)',
        'fantasy-brown': '1px 1px 20px rgb(113 84 42)',
      },
      aspectRatio: {
        '4/3': '4 / 3',
      },
      lineClamp: {
        20: '20',
      },
      backgroundSize: {
        'skill': 'auto 130%',
        '200%-100%': '200% 100%',
        '200%': '200% 200%',
      },
      backgroundPosition: {
        'top-center': 'top center'
      },
      backgroundImage: {
        'effect-vessel': 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,.4), transparent 70%)'
      },
      animation: {
        'walk': 'walk 0.6s steps(3) infinite',
        'shine': 'shine 2s linear infinite',
        'fire' : 'fire 1.7s ease-in-out infinite',
        'breathing': 'breathing 3s ease-in-out infinite',
        'splash': 'splash 1.5s ease-in-out infinite',
        'falling-leaf' : 'fallingLeaf 6s linear infinite',
        'glow' : 'glow 4s linear infinite',
      },
      keyframes: {
        walk: {
          'from': {'background-position-x' : 0},
          'to': {'background-position-x': '-150px'}
        },
        shine: {
          'from': {'background-position' : '200% 0'},
          'to': {'background-position': '-200% 0'}
        },
        fire: {
          '0%': {'transform' : 'translateY(0) scale(1)'},
          '25%': {'transform': 'translateX(-2px) scale(1.02, 1.01)'},
          '50%': {'transform': 'translateX(2px) scale(1.01, 1.03)'},
          '75%': {'transform': 'translateX(-1px) scale(1.02, 1.01)'},
          '100%': {'transform': 'translateY(0) scale(1)'}
        },
        breathing: {
          '0%': {'transform' : 'translateY(0) scale(1)'},
          '40%': {'transform': 'translateY(-3px) scale(1.01, 1.02)'},
          '100%': {'transform': 'translateY(0) scale(1)'}
        },
        splash: {
          '0%': {'transform' : 'scale(0.85) translateY(8px))', 'opacity': 0},
          '20%': {'transform': 'scale(0.95) translateY(4px)', 'opacity': 0.8},
          '50%': {'transform': 'scale(1.05) translateY(-2px)', 'opacity': 1},
          '80%': {'transform': 'scale(1.15) translateY(-6px)', 'opacity': 0.6},
          '100%': {'transform': 'scale(1.25) translateY(-10px)', 'opacity': 0}
        },
        fallingLeaf: {
          '0%': {'transform' : 'translateY(-20px) translateX(0) rotate(0deg)', 'opacity': 0},
          '20%': {'opacity': 1},
          '50%': {'transform': 'translateY(120px) translateX(15px) rotate(90deg)'},
          '75%': {'transform': 'translateY(180px) translateX(-10px) rotate(160deg)'},
          '100%': {'transform': 'translateY(260px) translateX(5px) rotate(240deg)', 'opacity': 0}
        },
        glow: {
          '0%, 100%' : {filter: 'drop-shadow(0 0 5px rgba(255,255,150,0.4))'},
          '50%' : {filter: 'drop-shadow(0 0 20px rgba(255,255,150,0.9))'}
        }
      },
      perspective : {
        weapon: 'perspective(900px) translateY(-5%) rotateX(55deg) translateZ(0)'
      },
      zIndex: {
        '5': '5',
        '15': '15',
        '25': '25',
        '35': '35',
        '45': '45',
        '55': '55',
      }
    },
  },
  plugins: [],
}

