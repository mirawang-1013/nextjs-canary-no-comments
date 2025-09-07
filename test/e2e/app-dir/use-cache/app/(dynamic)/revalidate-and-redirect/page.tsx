import React from 'react'
import { unstable_cacheTag as cacheTag } from 'next/cache'
import Link from 'next/link'
import { connection } from 'next/server'

async function getCachedValue() {
  'use cache'
  cacheTag('revalidate-and-redirect')

  return Math.random()
}

export default async function Page() {
  
  await connection()

  const a = await getCachedValue()
  const b = await getCachedValue()

  return (
    <div>
      <p id="a">{a}</p>
      <p id="b">{b}</p>
      <Link href="/revalidate-and-redirect/redirect">
        Go to /revalidate-and-redirect/redirect
      </Link>
    </div>
  )
}
