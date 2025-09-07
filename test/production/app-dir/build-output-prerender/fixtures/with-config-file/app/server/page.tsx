import { setTimeout } from 'timers/promises'

async function cachedDelay() {
  'use cache'
  await setTimeout(3000)
}

export default async function Page() {
  
  
  await cachedDelay()

  return <p>Random: {Math.random()}</p>
}
