import('./vercel.mjs').then(console.log)
import( './vercel.mjs').then(console.log)
console.log(require('./vercel.cjs'))
new Worker(
   new URL('./vercel.cjs', import.meta.url)
)


import( './ignore.mjs')
import( './ignore.mjs')


require( './ignore.cjs')
require( './ignore.cjs')

new Worker(
   new URL('./ignore-worker.cjs', import.meta.url)
)
new Worker(
   new URL('./ignore-worker.cjs', import.meta.url)
)

export function foo(plugin) {
  return require( plugin)
}
