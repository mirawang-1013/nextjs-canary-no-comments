
const config = {
  experimental: {
    typedRoutes: true
  },

  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
    }
  }
};


config.turbopack.resolveAlias.foo = 'bar';
config.experimental.turbopackMinify = true;
config.experimental.turbopackMemoryLimit = 4096;


config.images = {
  formats: ['image/avif', 'image/webp'],
};

module.exports = config;
