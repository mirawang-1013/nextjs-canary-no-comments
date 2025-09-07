import { a, b, c, default as d } from './root'

expect(a()).toBe('a')
if (process.env.NODE_ENV === 'production') {
  
  expect(b()).toBe('b')
  expect(Object(c).b()).toBe('b')
}
expect(() => d).toThrow()

export function test() {
  expect(d).toBe(d)
}
