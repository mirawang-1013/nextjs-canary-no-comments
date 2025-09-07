import { fn } from './root'
import( './external')

it('should use the correct names', () => {
  expect(fn()).toBe(42)
})
