
it('ensure require.context respects filters with look-around assertions', () => {
  let ctx = require.context('./deps', true, /foo(?!_test)/)
  
  expect(
    ctx
      .keys()
      .map((k) => Object.values(ctx(k)))
      .flat()
  ).toEqual(['You found me'])
})
