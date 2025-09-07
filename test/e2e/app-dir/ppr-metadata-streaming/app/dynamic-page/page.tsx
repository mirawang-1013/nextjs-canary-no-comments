import { headers } from 'next/headers'


export default function Page() {
  return (
    <div>
      <h1>Dynamic Page</h1>
      <SubComponent />
    </div>
  )
}

async function SubComponent() {
  await headers()
  return <div>Dynamic Headers</div>
}

export async function generateMetadata() {
  
  await new Promise((resolve) => setTimeout(resolve, 2 * 1000))
  return {
    title: `dynamic page`,
  }
}
