
const config = {
  experimental: {
    turbo: {
      resolveAlias: {
        underscore: 'lodash',
      },
      memoryLimit: 4096,
    },
    typedRoutes: true,
  },
};


config.images = {
  formats: ['image/avif', 'image/webp']
};


config.experimental.turbo.sourceMaps = true;

module.exports = config;
