'use client'


const { whatever } = await import('next/root-params')

console.log({ whatever })

export default function Page() {
  return null
}
