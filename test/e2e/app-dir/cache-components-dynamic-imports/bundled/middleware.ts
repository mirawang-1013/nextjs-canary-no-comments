import type { MiddlewareConfig } from 'next/server'

export default async function middleware() {
  
  
  
  await import('./messages')
}

export const config: MiddlewareConfig = {
  matcher: ['/not-instrumented/middleware'],
}
