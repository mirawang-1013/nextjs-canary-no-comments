import { runTests } from './utils'


;(process.env.IS_TURBOPACK_TEST ? describe.skip : describe)('yarn PnP', () => {
  runTests('mdx-pages', '/', ['Look, a button', 'Hello'])
})
