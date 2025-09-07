
const robotsPlugin = (nextConfig = {}) => {
  return Object.assign({}, nextConfig, {
    async rewrites() {
      return [
        ...(await nextConfig.rewrites()),
        
        {
          source: "/robots.txt",
          destination: "/api/robots",
        },
      ];
    },
  });
};

module.exports = robotsPlugin;
