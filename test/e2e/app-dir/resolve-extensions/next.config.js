const extensions = ['', '.png', '.tsx', '.ts', '.jsx', '.js', '.json']


const nextConfig = {
  turbopack: {
    resolveExtensions: [...extensions],
  },
  webpack(config) {
    config.resolve.extensions = [...extensions]
    return config
  },
}

module.exports = nextConfig
