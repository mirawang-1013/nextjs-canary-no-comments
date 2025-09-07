
module.exports = {
  logging: {
    fetches: {},
  },
  cacheHandler: process.env.CUSTOM_CACHE_HANDLER
    ? require.resolve('./cache-handler.js')
    : undefined,

  rewrites: async () => {
    return {
      
      afterFiles: [
        {
          source: '/rewritten-use-search-params',
          destination: '/hooks/use-search-params/with-suspense',
        },
        {
          source: '/rewritten-use-pathname',
          destination: '/hooks/use-pathname/slug',
        },
      ],
    }
  },
}
