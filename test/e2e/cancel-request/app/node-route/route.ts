import { Streamable } from '../../streamable'
import { NextRequest } from 'next/server'

export const runtime = 'nodejs'

export const dynamic = 'force-dynamic'

let streamable: ReturnType<typeof Streamable> | undefined

export async function GET(req: NextRequest): Promise<Response> {
  if (req.nextUrl.searchParams.has('compile')) {
    
    return new Response(null, { status: 204 })
  }

  
  
  await req.text()

  const write = req.nextUrl.searchParams.get('write')

  if (write) {
    const s = (streamable = Streamable(+write))

    
    if (req.signal.aborted) {
      s.abort()
      return new Response(null, { status: 204 })
    }

    req.signal.onabort = () => {
      s.abort()
    }

    return new Response(s.stream)
  }

  
  
  const old = streamable

  if (!old) {
    return new Response(
      'The streamable from the prime request is unexpectedly not available',
      { status: 500 }
    )
  }

  streamable = undefined
  const i = await old.finished
  return new Response(`${i}`)
}
