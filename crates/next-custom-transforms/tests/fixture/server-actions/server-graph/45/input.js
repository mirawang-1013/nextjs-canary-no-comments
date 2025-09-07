'use cache'


function Foo() {
  const v = Math.random()
  console.log(v)
  return v
}

export async function bar() {
  return <Foo />
}
