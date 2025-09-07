


'use client'

function noop() {}

export default function Page() {
  import('./comp').then((m) => {
    noop(m)
  })
  return null
}
