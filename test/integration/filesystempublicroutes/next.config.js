module.exports = {
  onDemandEntries: {
    
    maxInactiveAge: 1000 * 60 * 60,
  },
  useFileSystemPublicRoutes: false,
  exportPathMap() {
    return {
      '/exportpathmap-route': { page: '/exportpathmap-route' },
    }
  },
}
