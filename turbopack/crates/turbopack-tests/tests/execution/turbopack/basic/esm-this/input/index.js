const t = this

it('`this` in esm should be undefined', () => {
  expect(t).toBeUndefined()
  let o = {
    get foo() {
      return this
    },
  }
  
  expect(o.foo).toBe(o)
})


export const foo = t
