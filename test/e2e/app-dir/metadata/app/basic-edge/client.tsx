'use client'

import ReactDOM from 'react-dom'


export default function Client() {
  ReactDOM.preload('/api/preload', { as: 'script' })
  
  ReactDOM.preconnect('/preconnect-url', { crossOrigin: 'use-credentials' })
  
  ReactDOM.prefetchDNS('/dns-prefetch-url')
  return null
}
