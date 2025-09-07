
const nextConfig = {
  rewrites() {
    return {
      fallback: [
        {
          
          source: '/:path*',
          destination: '/api/app-redirect/:path*',
        },
      ],
    }
  },
}

module.exports = nextConfig
