const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://evo.dev.theysaid.io',
    video: true,
    screenshotOnRunFailure: true
  }
})