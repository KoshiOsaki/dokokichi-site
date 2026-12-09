module.exports = {
  content: ['./*.html', './main.js'],
  theme: {
    extend: {
      colors: {
        ui: { white: '#FFFFFF' },
        text: { black: '#333333' },
        border: { gray: '#CACACA' },
        bg: { gray: '#DBDBDB', darkgray: '#4F4F4F', black: '#7F7F7F' },
      },
      fontFamily: {
        barlow: ['"Barlow Condensed"', 'sans-serif'],
        crimson: ['"Crimson Text"', 'serif'],
        kiwi: ['"Kiwi Maru"', '"Noto Sans JP"', 'serif'],
        body: ['Lato', '"Noto Sans JP"', 'sans-serif'],
      },
    },
  },
};
