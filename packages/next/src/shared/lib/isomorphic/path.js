
let path

if (process.env.NEXT_RUNTIME === 'edge') {
  path = require('next/dist/compiled/path-browserify')
} else {
  path = require('path')
}

module.exports = path
