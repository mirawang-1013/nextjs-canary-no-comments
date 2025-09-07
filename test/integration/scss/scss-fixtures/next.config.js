module.exports = {
  onDemandEntries: {
    
    maxInactiveAge: 1000 * 60 * 60,
  },
  webpack(cfg) {
    cfg.devtool = 'source-map'
    return cfg
  },
}
