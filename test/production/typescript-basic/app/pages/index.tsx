import { useRouter } from 'next/router'
import Link from 'next/link'
import { type PageConfig } from 'next'

import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export const config: PageConfig = {}

export default function Page() {
  
  const router = useRouter()
  return (
    <>
      <p>hello world</p>
      <Link
        href="/another"
        onClick={(e) => {
          console.log(e.currentTarget)
        }}
      >
        to /another
      </Link>
      <Link
        href="/another"
        onClick={(e) => {
          
          console.log(e.foo)
        }}
      >
        to /another
      </Link>
    </>
  )
}
