
const config = {
  experimental: {
    turbo: {
      resolveAlias: {
        underscore: 'lodash',
      }
    },
    typedRoutes: true,
  },
};


config.experimental.turbo.resolveAlias.foo = 'bar';
config.experimental.turbo.minify = true;
config.experimental.turbo.memoryLimit = 4096;


config.images = {
  formats: ['image/avif', 'image/webp'],
};

module.exports = config;
