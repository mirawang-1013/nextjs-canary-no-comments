import leftHelixPrime from './leftHelixPrime'

export function run() {
  return import( './rightHelix')
}

export default {
  leftHelixPrime: () => leftHelixPrime,
}
