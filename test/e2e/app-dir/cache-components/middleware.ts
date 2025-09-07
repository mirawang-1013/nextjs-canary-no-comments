import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-sentinel', 'hello')
  requestHeaders.set('x-sentinel-path', request.nextUrl.pathname)
  requestHeaders.set(
    'x-sentinel-rand',
    ((Math.random() * 100000) | 0).toString(16)
  )

  const response = NextResponse.next({
    request: {
      
      headers: requestHeaders,
    },
  })
  response.cookies.set('x-sentinel', 'hello', {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, 
    path: '/',
  })
  response.cookies.set('x-sentinel-path', request.nextUrl.pathname, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, 
    path: '/',
  })
  response.cookies.set(
    'x-sentinel-rand',
    ((Math.random() * 100000) | 0).toString(16),
    {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, 
      path: '/',
    }
  )

  return response
}
