'use client'




export default function Page() {
  const clx = typeof window === 'undefined' ? 'server' : 'client'
  return (
    <p className={clx}>
      <p>nest</p>
    </p>
  )
}
