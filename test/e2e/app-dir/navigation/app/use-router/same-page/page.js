import { connection } from 'next/server'
import { NavigateAndTrackRouterIdentity } from '../navigate'

export default async function Page({ searchParams }) {
  
  await connection()
  const { count: countStr = '0' } = await searchParams
  const count = Number.parseInt(countStr)
  return (
    <>
      {}
      <div id="count-from-server">{count}</div>
      <NavigateAndTrackRouterIdentity
        href={
          '/use-router/same-page' +
          '?' +
          new URLSearchParams({ count: count + 1 })
        }
      />
    </>
  )
}
