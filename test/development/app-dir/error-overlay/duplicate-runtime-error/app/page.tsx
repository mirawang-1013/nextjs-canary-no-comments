'use client'

import { useEffect } from 'react'

export default function Page() {
  
  useEffect(() => {
    const interval = setInterval(() => {
      throw new Error('This is a test error from the app directory')
    }, 500)

    return () => clearInterval(interval)
  }, [])
  return <p>page</p>
}
