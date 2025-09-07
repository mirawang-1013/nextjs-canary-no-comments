import rightHelixPrime from './rightHelixPrime'

export function run() {
  return import( './leftHelix')
}

export default {
  rightHelixPrime: () => rightHelixPrime,
}
