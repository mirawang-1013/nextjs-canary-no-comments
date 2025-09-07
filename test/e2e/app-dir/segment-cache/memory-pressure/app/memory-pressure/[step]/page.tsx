import { Suspense } from 'react'

type Params = { step: string }

async function Content({ params }: { params: Promise<Params> }) {
  const { step } = await params
  return (
    <div id="memory-pressure-step-page">
      <h1>{`Page ${step}.`}</h1>
      {}
      <p>{'a'.repeat(1024 * 1024)}</p>
    </div>
  )
}

export default async function Page({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback="Loading...">
      <Content params={params} />
    </Suspense>
  )
}

export async function generateStaticParams(): Promise<Array<Params>> {
  
  
  
  
  const result: Array<Params> = []
  for (let i = 0; i < 60; i++) {
    result.push({ step: i.toString() })
  }
  return result
}
