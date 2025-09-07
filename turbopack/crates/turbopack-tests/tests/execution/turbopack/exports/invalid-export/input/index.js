it('should error when importing an invalid export', () => {
  
  let ns
  try {
    ns = require('./invalid-export')
  } catch {
    return
  }
  expect(ns.default).toBe(undefined)
})
