
const nextConfig = {
  reactMaxHeadersLength: process.env.TEST_REACT_MAX_HEADERS_LENGTH
    ? parseInt(process.env.TEST_REACT_MAX_HEADERS_LENGTH)
    : undefined,
  experimental: {
    
    ppr: true,
  },
}

module.exports = nextConfig
