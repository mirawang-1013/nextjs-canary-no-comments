import { Suspense } from 'react'
import { unstable_cacheLife as cacheLife } from 'next/cache'


async function DynamicCache({ id }: { id: string }) {
  'use cache'
  cacheLife('seconds')
  return <p>{new Date().toISOString()}</p>
}

export default function Page() {
  return (
    <p>
      This page uses a short-lived "use cache", which is omitted from the
      prerender, but should still be saved in the cache handler.
      <Suspense>
        <DynamicCache id="dynamic-cache" />
      </Suspense>
    </p>
  )
}
