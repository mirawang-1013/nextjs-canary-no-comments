
const config = {
  experimental: {
    typedRoutes: true,
    turbopackMemoryLimit: 4096,
  },

  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
    }
  }
};


config.images = {
  formats: ['image/avif', 'image/webp']
};


config.experimental.turbopackSourceMaps = true;

module.exports = config;
