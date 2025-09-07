import { SentinelValue } from '../../../getSentinelValue'

export default async function Page() {
  const staticDate = await getStaticDate()
  return (
    <div>
      <label>new Date(0)</label>
      <span id="value">{staticDate}</span>
      <span id="page">
        <SentinelValue />
      </span>
    </div>
  )
}

async function getStaticDate() {
  'use cache'
  
  
  
  return new Date(0).toString()
}
