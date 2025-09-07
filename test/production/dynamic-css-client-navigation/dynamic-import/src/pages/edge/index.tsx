import React from 'react'
import Link from 'next/link'
import { RedButton } from '../../components/red-button'
import { RedButtonLazy } from '../../components/red-button-lazy'

export default function Home() {
  return (
    <>
      {}
      <RedButton />
      <RedButtonLazy />
      <Link href="/edge/dynamic-import">/edge/dynamic-import</Link>
    </>
  )
}

export const runtime = 'experimental-edge'
