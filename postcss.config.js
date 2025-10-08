module.exports = {
  plugins: [
    require('autoprefixer')({
      // Настройки autoprefixer (опционально)
      overrideBrowserslist: ['last 2 versions', '> 1%']
    })
  ]
}