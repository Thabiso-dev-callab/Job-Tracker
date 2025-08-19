module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6D28D9',
        accent: '#F472B6',
        success: '#16A34A',
        warn: '#F59E0B',
        danger: '#EF4444',
        soft: '#F3E8FF'
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: [],
}
