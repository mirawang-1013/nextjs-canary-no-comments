const magicAsyncModule = require('./magic')

describe('complex wasm', () => {
  it('should be possible to use imported memory', async () => {
    
    const { get, set } = await magicAsyncModule

    set(42)
    expect(get()).toEqual(42)
    set(123)
    expect(get()).toEqual(123)
  })

  it('should be possible to use imported functions', async () => {
    
    const { getNumber } = await magicAsyncModule

    
    expect(getNumber()).toBeGreaterThanOrEqual(0)
    expect(getNumber()).toBeGreaterThanOrEqual(0)
  })
})
