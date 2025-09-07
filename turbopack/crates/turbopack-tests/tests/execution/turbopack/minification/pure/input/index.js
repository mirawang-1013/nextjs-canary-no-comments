let state = 0

const unused =  (() => {
  state++
})()

it('should remove unused PURE statements', () => {
  expect(state).toBe(0)
})
