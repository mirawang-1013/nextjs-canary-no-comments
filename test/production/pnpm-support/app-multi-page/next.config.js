const path = require('path')

module.exports = {
  output: 'standalone',
  experimental: {
    
    outputFileTracingRoot: path.resolve(__dirname, '../'),
  },
}
