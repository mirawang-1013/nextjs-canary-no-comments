import React from 'react'

import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  await new Promise((resolve) => setTimeout(resolve, 1000)) 
  return {
    title: 'Home',
    description: 'Welcome to the home page',
  }
}

export default async function Home({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  
  
  const randomValue = Math.random()

  return (
    <>
      <h1>{slug}</h1>
      <p>{randomValue}</p>
    </>
  )
}
