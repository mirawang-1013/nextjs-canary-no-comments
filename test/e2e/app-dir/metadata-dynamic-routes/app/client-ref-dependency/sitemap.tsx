import React from 'react'
import { clientRef } from './client-component'

export const contentType = 'image/png'
const cachedNoop = React.cache(() => null)

function noopCall(value) {
  return value
}

export default function sitemap() {
  
  noopCall(clientRef)
  cachedNoop()
  return []
}
