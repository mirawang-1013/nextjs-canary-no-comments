module.exports = {
  onDemandEntries: {
    
    maxInactiveAge: 1000 * 60 * 60,
  },
  poweredByHeader: false,
  serverRuntimeConfig: {
    mySecret: 'secret',
  },
  publicRuntimeConfig: {
    staticFolder: '/static',
  },
  env: {
    customVar: 'hello',
  },
}
