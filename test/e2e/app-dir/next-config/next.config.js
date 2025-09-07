
console.log(require('webpack').sources.RawSource)


const nextConfig = {
  webpack(config) {
    return config
  },
}

module.exports = nextConfig
