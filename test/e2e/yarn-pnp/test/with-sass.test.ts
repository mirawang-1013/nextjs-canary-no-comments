import { runTests } from './utils'


;(process.env.IS_TURBOPACK_TEST ? describe.skip : describe)('yarn PnP', () => {
  runTests('with-sass', '/', [
    'Hello World, I am being styled using SCSS Modules',
  ])
})
