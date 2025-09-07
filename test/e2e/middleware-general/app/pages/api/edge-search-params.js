import { NextResponse } from 'next/server'

export const config = { runtime: 'edge', regions: 'auto' }


export default (req) => {
  return NextResponse.json(Object.fromEntries(req.nextUrl.searchParams))
}
