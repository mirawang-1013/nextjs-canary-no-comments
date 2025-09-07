import { Client } from 'components'

export async function Component(a) {
  const b = 1

  return (
    <Client
      
      
      fn1={async (c) => {
        'use cache'

        return a + b + c
      }}
      
      
      fn2={async function () {
        'use cache'

        return a + b
      }}
      
      
      fn3={async (c) => {
        'use server'

        return a + b + c
      }}
      
      
      fn4={async function () {
        'use server'

        return a + b
      }}
    />
  )
}
