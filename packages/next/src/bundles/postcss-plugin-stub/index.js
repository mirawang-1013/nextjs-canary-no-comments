



function pluginCreator() {
  return {
    postcssPlugin: 'postcss-plugin-stub',
    prepare() {
      return {}
    },
  }
}
pluginCreator.postcss = true

Object.defineProperty(exports, '__esModule', {
  value: true,
})

module.exports = pluginCreator
module.exports.default = pluginCreator
