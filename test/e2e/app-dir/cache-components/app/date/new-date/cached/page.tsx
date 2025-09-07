import { SentinelValue } from '../../../getSentinelValue'

export default async function Page() {
  const newDate = await getNewDate()
  return (
    <div>
      <label>new Date()</label>
      <span id="value">{newDate}</span>
      <span id="page">
        <SentinelValue />
      </span>
    </div>
  )
}

async function getNewDate() {
  'use cache'
  
  
  
  return new Date().toString()
}
