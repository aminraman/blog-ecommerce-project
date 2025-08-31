module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warm-beige': '#F6EDE6',
        'deep-plum': '#6F2B6E',
        'muted-taupe': '#6B5B5B',
        'soft-rose': '#F7DADA',
        'soft-gold': '#E8C8A0',
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"],
        inter: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
