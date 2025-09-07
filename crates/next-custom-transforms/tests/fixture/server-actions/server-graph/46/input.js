


async function f1(a, b) {
  'use cache'
  return [a, b]
}


async function f2(a, b) {
  'use server'
  return [a, b]
}


async function f3(a, b, ...rest) {
  'use cache'
  return [a, b, rest]
}


async function f4(a, b, c, d, e) {
  'use server'
  return [a, b, c, d, e]
}


async function f5(a, b, c, d, e, f) {
  'use server'
  return [a, b, c, d, e, f]
}


async function f6(a, b, c, d, e, f, g) {
  'use cache'
  return [a, b, c, d, e, f, g]
}
