'use client'

import { useEffect } from 'react'





const ERROR_COUNT = 2

export default function Page() {
  const clx = typeof window === 'undefined' ? 'server' : 'client'

  useEffect(() => {
    setTimeout(() => {
      throw new Error('runtime error')
    }, 2000)
  }, [])

  return <p className={clx}>{ERROR_COUNT >= 2 && <p>hey</p>}</p>
}
