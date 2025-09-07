import { NextResponse } from 'next/server'


export default () => {
  return NextResponse.next()
}

export const config = {
  matcher: '/',
}
