



async function foo() {
  'use server'
  console.log(1)
}

export { foo }

export async function bar() {
  'use server'
  console.log(2)
}

export default async function baz() {
  'use server'
  console.log(3)
}

export const qux = async () => {
  'use server'
  console.log(4)
}

export const quux = async function quuux() {
  'use server'
  console.log(5)
}
