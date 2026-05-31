export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        book: { dark:'#1A0F0A', warm:'#2D1810', gold:'#C9962A', cream:'#F5EDD6', spice:'#8B3A2A' }
      },
      fontFamily: {
        serif: ['Playfair Display','Georgia','serif'],
        sans:  ['Inter','sans-serif']
      }
    }
  },
  plugins: []
}
