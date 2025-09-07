import { Suspense } from 'react'
import { connection } from 'next/server'

import { getSentinelValue } from '../../../getSentinelValue'

export default async function Page() {
  return (
    <>
      <Suspense fallback="loading...">
        <Component />
      </Suspense>
      <ComponentTwo />
      <div id="page">{getSentinelValue()}</div>
    </>
  )
}

async function Component() {
  await connection()
  return (
    <div>
      cookie <span id="foo">foo</span>
    </div>
  )
}

function ComponentTwo() {
  return <p>footer</p>
}
