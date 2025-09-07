'use cache'

const foo = async () => {
  return 'foo'
}

export { bar }

async function bar() {
  return 'bar'
}


const qux = async function qux() {
  return 'qux'
}

const baz = async function () {
  return qux() + 'baz'
}

const quux = async () => {
  return 'quux'
}

export { foo, baz }
export default quux
