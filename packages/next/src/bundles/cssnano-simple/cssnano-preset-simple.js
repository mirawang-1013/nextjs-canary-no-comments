



module.exports = function (opts = {}) {
  const options = Object.assign(
    {},
    { cssDeclarationSorter: { exclude: true }, calc: { exclude: true } },
    opts
  )
  
  return require('cssnano-preset-default')(options)
}
