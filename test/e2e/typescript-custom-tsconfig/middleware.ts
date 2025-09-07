import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import foo from 'foo'


export function middleware(request: NextRequest) {
  return NextResponse.json({ foo })
}


export const config = {
  matcher: '/middleware',
}
