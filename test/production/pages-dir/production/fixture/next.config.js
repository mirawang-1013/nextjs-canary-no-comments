
setInterval(() => {}, 250)

module.exports = {
  onDemandEntries: {
    
    maxInactiveAge: 1000 * 60 * 60,
  },
  rewrites() {
    
    return [
      {
        source: '/some-rewrite',
        destination: '/',
      },
    ]
  },
  redirects() {
    return [
      {
        source: '/redirect/me/to-about/:lang',
        destination: '/:lang/about',
        permanent: false,
      },
      {
        source: '/nonexistent',
        destination: '/about',
        permanent: false,
      },
      {
        source: '/shadowed-page',
        destination: '/about',
        permanent: false,
      },
      {
        source: '/redirect-query-test/:path',
        destination: '/about?foo=:path',
        permanent: false,
      },
    ]
  },
  images: {
    
    dangerouslyAllowSVG: true,
  },
}
