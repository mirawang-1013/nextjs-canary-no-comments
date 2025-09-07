import 'server-only'
import * as React from 'react'
import { NextResponse } from 'next/server'


export function middleware(request) {
  
  const ReactObject = Object(React)
  if (ReactObject.useState) {
    throw new Error('React.useState should not be defined in server layer')
  }

  if (request.nextUrl.pathname === '/middleware') {
    return Response.json({
      React: Object.keys(ReactObject),
    })
  }

  return NextResponse.next()
}
