const wasm = require('./add.wasm?module')

it('should not instantiate wasm modules when the `module` query param is passed', async () => {
  
  const m = await wasm

  expect(m.default).toBeInstanceOf(WebAssembly.Module)
})
