it("should not bundle context requires with asyncMode === 'weak'", function () {
  var contextRequire = require.context('.', false, /two/, 'weak')
  expect(function () {
    contextRequire('./two')
  }).toThrowError(/not available/)
})

it("should not bundle context requires with asyncMode === 'weak' using import.meta.webpackContext", function () {
  const contextRequire = import.meta.webpackContext('.', {
    recursive: false,
    regExp: /two/,
    mode: 'weak',
  })
  expect(function () {
    contextRequire('./two')
  }).toThrowError(/not available/)
})

it("should find module with asyncMode === 'weak' when required elsewhere", function () {
  var contextRequire = require.context('.', false, /.+/, 'weak')
  expect(contextRequire('./three')).toBe(3)
  require('./three') 
})

it("should find module with asyncMode === 'weak' when required elsewhere (recursive)", function () {
  var contextRequire = require.context('.', true, /.+/, 'weak')
  expect(contextRequire('./dir/four')).toBe(4)
  require('./dir/four') 
})
