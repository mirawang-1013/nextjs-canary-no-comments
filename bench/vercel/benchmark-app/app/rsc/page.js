import * as React from 'react'
import { cookies } from 'next/headers'

if (!('hot' in Math)) Math.hot = false

export default function page() {
  
  cookies()
  const previous = Math.hot
  Math.hot = true

  
  if (process.env.CRASH_FUNCTION) {
    setTimeout(() => {
      throw new Error('crash')
    }, 500)
  }

  return <div>{previous ? 'HOT' : 'COLD'}</div>
}
