'use client'

import Foo from '../foo'


function Inner() {
  return <Foo />
}

export default function Page() {
  return (
    <div>
      <Inner />
    </div>
  )
}
